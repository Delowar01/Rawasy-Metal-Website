/**
 * Server configuration for the admin (Phase A2), read from environment variables only. Values never appear in errors or
 * logs: a problem names the variable, not what it holds.
 *
 * Framework-free on purpose: the Next.js admin, the command-line tools (scripts/*.mjs) and the integration tests import
 * this module, so it uses explicit `.ts` imports and no Next.js API (Node 22 runs it through type stripping).
 *
 * Variable names and their meaning: docs/admin/A1-SECURITY-RBAC.md §12 and `.env.example`.
 */
import { readFileSync } from "node:fs";
import { isIP } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { z } from "zod";

export type AppEnv = "local" | "staging" | "production";

type Env = Record<string, string | undefined>;

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

const APP_ENVS = ["local", "staging", "production"] as const;

/**
 * The environment the app runs in. Without APP_ENV a production build counts as `production` (the strictest), and only
 * `next dev` (or a script outside Next) counts as `local`: forgetting the variable never unlocks local-only behaviour.
 */
export function appEnv(env: Env = process.env): AppEnv {
  const raw = env.APP_ENV?.trim();
  if (raw) {
    if (!(APP_ENVS as readonly string[]).includes(raw)) throw new ConfigError("APP_ENV must be local, staging or production.");
    return raw as AppEnv;
  }
  return env.NODE_ENV === "production" ? "production" : "local";
}

export const isLocal = (env: Env = process.env) => appEnv(env) === "local";

function parse<T>(schema: z.ZodType<T>, value: unknown, name: string, rule: string): T {
  const result = schema.safeParse(value);
  if (!result.success) throw new ConfigError(`${name} ${rule}.`);
  return result.data;
}

const intIn = (min: number, max: number) => z.coerce.number().int().min(min).max(max);

// ---------------------------------------------------------------------------------------------------------------------
// Database (A1-DATABASE-SCHEMA §4)

export interface DbConfig {
  host: string;
  port: number;
  socketPath?: string;
  user: string;
  password: string;
  database: string;
  /** Connections one app process may open. Production default 2 until the account is measured (A1 §4.2); cap 4. */
  poolLimit: number;
  /**
   * Verified TLS to the server (`DB_SSL=require`, vercel-test branch): the certificate chain is checked against `ca`
   * (`DB_SSL_CA`), or against Node's public roots when unset, and the certificate must name `host`. Unset: no TLS, as on
   * Namecheap, where the database is on the same machine.
   */
  tls?: { ca?: string };
}

export const DB_POOL_LIMIT_DEFAULT = 2;
export const DB_POOL_LIMIT_MAX = 4;

const PEM_CERTIFICATE = /-----BEGIN CERTIFICATE-----[A-Za-z0-9+/=\s]+-----END CERTIFICATE-----/;

/**
 * `DB_SSL_CA`: the certificate authority's PEM text (a hosting dashboard's environment variable; `\n` written as two
 * characters is accepted), or the path of a PEM file (a command run on a computer). Anything else is refused.
 */
export function readCaCertificate(value: string): string {
  const text = value.includes("-----BEGIN") ? value.replace(/\\n/g, "\n") : readCaFile(value);
  if (!PEM_CERTIFICATE.test(text)) throw new ConfigError("DB_SSL_CA must be a PEM certificate (or the path of a PEM file).");
  return text;
}

function readCaFile(path: string): string {
  try {
    // `turbopackIgnore`: a path known only at run time (a CLI's argument), never part of the build.
    return readFileSync(/* turbopackIgnore: true */ path, "utf8");
  } catch {
    throw new ConfigError("DB_SSL_CA must be a PEM certificate (or the path of a readable PEM file).");
  }
}

function readDbTls(env: Env, host: string, socketPath: string | undefined): DbConfig["tls"] {
  const mode = env.DB_SSL?.trim() || undefined;
  const ca = env.DB_SSL_CA?.trim() || undefined;
  if (mode !== undefined && mode !== "require") throw new ConfigError("DB_SSL must be require (or unset).");
  if (ca && !mode) throw new ConfigError("DB_SSL_CA needs DB_SSL=require.");
  // On Vercel the database is reached over the internet: never without verified TLS.
  if (env.VERCEL && !mode) throw new ConfigError("DB_SSL must be require on Vercel (the database is reached over the internet).");
  if (!mode) return undefined;
  if (socketPath) throw new ConfigError("DB_SSL=require needs DB_HOST, not DB_SOCKET_PATH.");
  // The certificate is checked against the host name; an IP address would skip that check (mysql2, Node's TLS).
  if (isIP(host)) throw new ConfigError("DB_SSL=require needs DB_HOST to be the server's host name, not an IP address.");
  return ca ? { ca: readCaCertificate(ca) } : {};
}

export function readDbConfig(env: Env = process.env): DbConfig {
  const required = (name: string) => {
    const value = env[name];
    if (value === undefined || value === "") throw new ConfigError(`${name} is not set (database configuration).`);
    return value;
  };
  const database = required("DB_NAME");
  if (!/^[A-Za-z0-9_]{1,64}$/.test(database)) throw new ConfigError("DB_NAME may hold letters, digits and _ only.");
  const host = env.DB_HOST?.trim() || "127.0.0.1";
  const socketPath = env.DB_SOCKET_PATH?.trim() || undefined;
  const tls = readDbTls(env, host, socketPath);
  return {
    host,
    port: parse(intIn(1, 65535), env.DB_PORT ?? 3306, "DB_PORT", "must be a port number"),
    socketPath,
    ...(tls ? { tls } : {}),
    user: required("DB_USER"),
    password: env.DB_PASSWORD ?? "",
    database,
    poolLimit: parse(
      intIn(1, DB_POOL_LIMIT_MAX),
      env.DB_POOL_LIMIT ?? DB_POOL_LIMIT_DEFAULT,
      "DB_POOL_LIMIT",
      `must be a whole number from 1 to ${DB_POOL_LIMIT_MAX} (connection budget: A1-DATABASE-SCHEMA §4.2)`,
    ),
  };
}

// ---------------------------------------------------------------------------------------------------------------------
// TOTP secret encryption keys (A1-SECURITY-RBAC §12.2)

export interface KeyRing {
  activeVersion: number;
  /** Every key the app may decrypt with, by version; the active one included. */
  keys: ReadonlyMap<number, Buffer>;
}

function decodeKey(value: string, name: string): Buffer {
  const trimmed = value.trim();
  if (!/^[A-Za-z0-9+/_-]+={0,2}$/.test(trimmed)) throw new ConfigError(`${name} must be base64 (32 random bytes).`);
  const key = Buffer.from(trimmed.replace(/-/g, "+").replace(/_/g, "/"), "base64");
  if (key.length !== 32) throw new ConfigError(`${name} must decode to exactly 32 bytes.`);
  return key;
}

/**
 * The active key (AUTH_ENCRYPTION_KEY + AUTH_ENCRYPTION_KEY_VERSION) and the retired versions still needed
 * (AUTH_ENCRYPTION_RETIRED_KEYS = "1:base64,2:base64"). Throws ConfigError when the active key is missing.
 */
export function readKeyRing(env: Env = process.env): KeyRing {
  const raw = env.AUTH_ENCRYPTION_KEY;
  if (!raw) throw new ConfigError("AUTH_ENCRYPTION_KEY is not set (needed for two-factor authentication).");
  const activeVersion = parse(
    intIn(1, 255),
    env.AUTH_ENCRYPTION_KEY_VERSION ?? "",
    "AUTH_ENCRYPTION_KEY_VERSION",
    "must be a whole number from 1 to 255",
  );
  const keys = new Map<number, Buffer>([[activeVersion, decodeKey(raw, "AUTH_ENCRYPTION_KEY")]]);
  const retired = env.AUTH_ENCRYPTION_RETIRED_KEYS?.trim();
  if (retired) {
    for (const entry of retired.split(",").map((s) => s.trim()).filter(Boolean)) {
      const separator = entry.indexOf(":");
      if (separator < 1) throw new ConfigError("AUTH_ENCRYPTION_RETIRED_KEYS must list version:base64 pairs.");
      const version = parse(intIn(1, 255), entry.slice(0, separator), "AUTH_ENCRYPTION_RETIRED_KEYS", "has a version outside 1–255");
      if (keys.has(version)) throw new ConfigError("AUTH_ENCRYPTION_RETIRED_KEYS repeats a version (or the active one).");
      keys.set(version, decodeKey(entry.slice(separator + 1), "AUTH_ENCRYPTION_RETIRED_KEYS"));
    }
  }
  return { activeVersion, keys };
}

// ---------------------------------------------------------------------------------------------------------------------
// Requests, links, mail, hashing

/**
 * How many X-Forwarded-For entries the host's own proxies add (A1-SECURITY-RBAC §3.4). Local default 0; staging and
 * production must set it explicitly once verified on the account (A1-ARCHITECTURE §7.3).
 */
export function trustedProxyHops(env: Env = process.env): number {
  const raw = env.TRUSTED_PROXY_HOPS;
  if (raw === undefined || raw === "") {
    if (appEnv(env) === "local") return 0;
    throw new ConfigError("TRUSTED_PROXY_HOPS must be set outside local development (verify it on the host first).");
  }
  return parse(intIn(0, 5), raw, "TRUSTED_PROXY_HOPS", "must be a whole number from 0 to 5");
}

/**
 * Where the admin is reached, for links printed by the CLI or sent by email (never taken from the request). Local
 * default http://localhost:3000; elsewhere the public origin (NEXT_PUBLIC_SITE_URL) unless ADMIN_BASE_URL says otherwise.
 */
export function adminBaseUrl(env: Env = process.env): string {
  const raw = env.ADMIN_BASE_URL?.trim() || (appEnv(env) === "local" ? "http://localhost:3000" : env.NEXT_PUBLIC_SITE_URL?.trim());
  if (!raw) throw new ConfigError("ADMIN_BASE_URL (or NEXT_PUBLIC_SITE_URL) is not set.");
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new ConfigError("ADMIN_BASE_URL must be an absolute URL.");
  }
  if (appEnv(env) !== "local" && url.protocol !== "https:") throw new ConfigError("ADMIN_BASE_URL must use https outside local development.");
  return url.origin;
}

export type MailTransport = "disabled" | "sink";

/**
 * Outgoing mail (A2): `disabled` (default — nothing is sent and the admin says so) or `sink` (local development and
 * tests only: messages are written as JSON files to MAIL_SINK_DIR). A real SMTP transport is not part of A2.
 */
export function mailConfig(env: Env = process.env): { transport: MailTransport; sinkDir: string } {
  const transport = (env.MAIL_TRANSPORT?.trim() || "disabled") as MailTransport;
  if (transport !== "disabled" && transport !== "sink") throw new ConfigError("MAIL_TRANSPORT must be disabled or sink (A2).");
  if (transport === "sink" && appEnv(env) !== "local") throw new ConfigError("MAIL_TRANSPORT=sink is allowed only with APP_ENV=local.");
  return { transport, sinkDir: env.MAIL_SINK_DIR?.trim() || join(tmpdir(), "rawasy-mail-sink") };
}

export type PasswordHasherKind = "argon2id" | "scrypt";

/** Argon2id by default; `scrypt` (Node's built-in) only where the native Argon2 module cannot load (A1 §3.2). */
export function passwordHasherKind(env: Env = process.env): PasswordHasherKind {
  const raw = env.AUTH_PASSWORD_HASHER?.trim() || "argon2id";
  if (raw !== "argon2id" && raw !== "scrypt") throw new ConfigError("AUTH_PASSWORD_HASHER must be argon2id or scrypt.");
  return raw;
}
