/**
 * One mysql2 connection pool per Node process, created on first use (A1-DATABASE-SCHEMA §4.1–§4.3).
 *
 * - `DB_POOL_LIMIT` connections at most (production default 2 until the hosting account is measured; never derived
 *   from an assumed process count), `maxIdle` one less so idle connections are closed, a bounded queue that fails fast.
 * - Every new connection runs `SET time_zone = '+00:00'`, a strict `sql_mode` and the REPEATABLE READ isolation level
 *   before its first query. The level is set, not assumed from the server (A2 Correction 1, fifth review): a request
 *   reads its session, roles and second factor in one transaction as one snapshot (`readSessionState`), which READ
 *   COMMITTED — a server default some hosts use — would silently split into separate reads.
 * - vercel-test branch (the Owner's decision D-3, MariaDB 12.3): the same statement sets the connection collation and
 *   turns snapshot isolation off, so a 12.x server behaves as the 11.4 the app is built and tested on (below).
 * - Never during `next build`: the build machine has no database, and the public site is static (T1, Option B). Any
 *   attempt throws `BuildPhaseDatabaseError`, so a page that would need the database fails the build loudly.
 * - Errors name a class or code only, never the host, user, database name, SQL or the driver's message.
 *
 * Framework-free (explicit `.ts` imports): the CLIs and the integration tests use it too.
 */
import { createPool, type Pool, type PoolOptions } from "mysql2/promise";
import { readDbConfig, type DbConfig } from "../config/env.ts";

/**
 * vercel-test branch (D-3), measured on MariaDB Cloud's 12.3.3:
 * - `SET NAMES … COLLATE utf8mb4_unicode_520_ci`: the handshake's collation id (246, `CONNECTION_CHARSET`) did not reach
 *   the server behind the provider's proxy, which gave the connection `utf8mb4_uca1400_ai_ci` (12.x's default). Set
 *   explicitly, the connection collation is the tables' again, as on 11.4.
 * - `innodb_snapshot_isolation = OFF`: 12.x turns it on by default (since 11.6.2). A locking read of a row another
 *   transaction changed after this one's snapshot then fails with ER_CHECKREAD (1020), which `inTransaction` does not
 *   retry; off, it returns the latest row, as 11.4 does. The variable exists from 11.4.2 on (off there), so it is set
 *   inside a MariaDB versioned comment that servers before 11.4.2 skip.
 */
export const CONNECTION_SETUP =
  "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_520_ci, time_zone = '+00:00', SESSION sql_mode = 'STRICT_ALL_TABLES,NO_ZERO_DATE,NO_ZERO_IN_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION', SESSION transaction_isolation = 'REPEATABLE-READ' /*M!110402 , SESSION innodb_snapshot_isolation = OFF */";

/** Connection collation = table collation (mysql2 sends its id, 246, in the handshake; `CONNECTION_SETUP` sets it too). */
export const CONNECTION_CHARSET = "utf8mb4_unicode_520_ci";

/**
 * How long an unused pooled connection is kept (vercel-test branch, D-3). Well below the server's `wait_timeout`
 * (30 s on MariaDB Cloud's serverless tier): mysql2 checks once a second, so a connection is closed by the pool after
 * at most 16 s of idleness, never handed out just as the server closes it.
 */
export const POOL_IDLE_TIMEOUT_MS = 15_000;

export class BuildPhaseDatabaseError extends Error {
  constructor() {
    super("The database must not be used during `next build` (A1-DATABASE-SCHEMA §4.3): render this route at request time.");
    this.name = "BuildPhaseDatabaseError";
  }
}

/** Throws during `next build` (Next sets NEXT_PHASE before it prerenders pages). */
export function assertNotBuildPhase(env: Record<string, string | undefined> = process.env): void {
  if (env.NEXT_PHASE === "phase-production-build") throw new BuildPhaseDatabaseError();
}

/**
 * mysql2's TLS options for `DB_SSL=require` (vercel-test branch): the chain verified (`rejectUnauthorized`), the
 * certificate checked against the host name (`verifyIdentity`: mysql2 skips that check without it), TLS 1.2 or later.
 * mysql2 refuses a server that offers no TLS (HANDSHAKE_NO_SSL_SUPPORT).
 */
export function tlsOptions(config: DbConfig): PoolOptions["ssl"] | undefined {
  if (!config.tls) return undefined;
  return { rejectUnauthorized: true, verifyIdentity: true, minVersion: "TLSv1.2", ...(config.tls.ca ? { ca: config.tls.ca } : {}) };
}

export function poolOptions(config: DbConfig): PoolOptions {
  const ssl = tlsOptions(config);
  return {
    host: config.socketPath ? undefined : config.host,
    port: config.socketPath ? undefined : config.port,
    socketPath: config.socketPath,
    ...(ssl ? { ssl } : {}),
    user: config.user,
    password: config.password,
    database: config.database,
    connectionLimit: config.poolLimit,
    maxIdle: Math.max(0, config.poolLimit - 1),
    idleTimeout: POOL_IDLE_TIMEOUT_MS,
    queueLimit: 50,
    waitForConnections: true,
    connectTimeout: 10_000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10_000,
    charset: CONNECTION_CHARSET,
    timezone: "Z",
    supportBigNumbers: true,
    bigNumberStrings: false,
    multipleStatements: false,
    maxPreparedStatements: 64,
    gracefulEnd: true,
  };
}

const HOLDER = Symbol.for("rawasy.admin.dbPool");
type Holder = { [HOLDER]?: Pool };

/** Creates a pool for the given configuration (tests and CLIs); the app uses `getPool()`. */
export function createAppPool(config: DbConfig): Pool {
  assertNotBuildPhase();
  const pool = createPool(poolOptions(config));
  // The core pool emits each new connection before handing it out; commands queue per connection, so the setup runs
  // first. A connection whose setup fails is destroyed (its queued query then fails instead of running unprepared).
  pool.pool.on("connection", (connection) => {
    connection.query(CONNECTION_SETUP, (err) => {
      if (err) connection.destroy();
    });
  });
  return pool;
}

/** This process's pool, created on first use from the DB_* environment variables. */
export function getPool(): Pool {
  assertNotBuildPhase();
  const holder = globalThis as Holder;
  holder[HOLDER] ??= createAppPool(readDbConfig());
  return holder[HOLDER];
}

/** Closes this process's pool (tests, CLIs, shutdown). */
export async function closePool(): Promise<void> {
  const holder = globalThis as Holder;
  const pool = holder[HOLDER];
  holder[HOLDER] = undefined;
  if (pool) await pool.end();
}

/**
 * The driver's error code (e.g. ER_DUP_ENTRY) or number behind an error, looking through Drizzle's wrapper (whose
 * message holds the SQL and its parameters, so it is never logged or shown).
 */
export function dbErrorInfo(error: unknown): { code?: string; errno?: number } {
  for (let current = error, depth = 0; current && typeof current === "object" && depth < 4; depth++) {
    const { code, errno, cause } = current as { code?: unknown; errno?: unknown; cause?: unknown };
    if ((typeof code === "string" && /^[A-Z0-9_]{2,64}$/.test(code)) || typeof errno === "number") {
      return { code: typeof code === "string" ? code : undefined, errno: typeof errno === "number" ? errno : undefined };
    }
    current = cause;
  }
  return {};
}

/** A short, safe description of a database error for logs: its code, never its message. */
export function describeDbError(error: unknown): string {
  const { code, errno } = dbErrorInfo(error);
  if (code) return code;
  if (errno !== undefined) return `errno ${errno}`;
  return error instanceof Error ? error.name : "unknown error";
}
