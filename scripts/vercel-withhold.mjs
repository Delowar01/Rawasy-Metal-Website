/**
 * Vercel test deployments only (the vercel-test branch): keeps the held-back release files out of every Vercel build.
 * vercel.json's build command runs it before `next build`; nothing in the website imports it.
 *
 *   node scripts/vercel-withhold.mjs            removes the held-back files from public/, then fails if one remains
 *   node scripts/vercel-withhold.mjs --list     prints them (nothing removed)
 *
 * `.vercelignore` already keeps these files out of `vercel deploy`'s upload; this step covers any other way a tree could
 * reach Vercel's builder (a Git connection, a hand-made upload) and fails the build rather than publish one. Without it,
 * Vercel serves every file of public/ as is and traces the release photos into the admin's functions.
 *
 * The files are the Namecheap packaging script's (scripts/package-namecheap.mjs): `withheldMedia`, every photo of a
 * project `projectDetailMedia` shows none of, and HELD_BACK_MEDIA (src/content/held-back.ts), mapped to files through the
 * media registry. The same list must also be the release baseline's restricted items (src/server/media/release-baseline.json,
 * which the content import and the media library read); any difference, an unknown ID or a missing file fails the run.
 * Needs Node 22.18 or later (the content modules are TypeScript, read with Node's type stripping).
 */
import { existsSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export class WithholdError extends Error {
  constructor(message) {
    super(message);
    this.name = "WithholdError";
  }
}

/** The held-back release files under `root`, as `public/media/…` paths, sorted. Throws WithholdError when the sources disagree. */
export async function heldBackFiles(root = ROOT) {
  const { projects, withheldMedia, projectDetailMedia } = await import(pathToFileURL(join(root, "src/content/projects.ts")).href);
  const { mediaRegistry } = await import(pathToFileURL(join(root, "src/content/media.generated.ts")).href);
  const { HELD_BACK_MEDIA } = await import(pathToFileURL(join(root, "src/content/held-back.ts")).href);
  const ids = new Set(withheldMedia);
  for (const project of projects) {
    const shown = new Set(projectDetailMedia(project));
    for (const id of project.media) if (!shown.has(id)) ids.add(id);
  }
  for (const id of HELD_BACK_MEDIA) ids.add(id);
  const files = [...ids].sort().map((id) => {
    const src = mediaRegistry[id]?.src;
    if (!src) throw new WithholdError(`${id}: not in the media registry.`);
    return `public${src}`;
  });
  const baseline = JSON.parse(readFileSync(join(root, "src/server/media/release-baseline.json"), "utf8"));
  const restricted = baseline.items.filter((item) => item.status === "restricted").map((item) => `public${item.src}`).sort();
  if (files.length === 0 || JSON.stringify(files) !== JSON.stringify(restricted)) {
    throw new WithholdError(`the held-back files (${files.length}) differ from the release baseline's restricted items (${restricted.length}).`);
  }
  return files;
}

/**
 * Removes the held-back files (computed from `root`'s sources) found under `tree` (the folder being built: `root` itself
 * in a build) and returns them; throws WithholdError if one is still there.
 */
export async function withhold(root = ROOT, tree = root) {
  const files = await heldBackFiles(root);
  const removed = files.filter((file) => existsSync(join(tree, file)));
  for (const file of removed) rmSync(join(tree, file));
  const left = files.filter((file) => existsSync(join(tree, file)));
  if (left.length) throw new WithholdError(`still present: ${left.join(", ")}.`);
  return { files, removed };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  // Node warns that the content modules are TypeScript in a package without "type"; that warning only (others print).
  const warn = process.rawListeners("warning");
  process.removeAllListeners("warning");
  process.on("warning", (w) => w.code === "MODULE_TYPELESS_PACKAGE_JSON" || warn.forEach((listener) => listener(w)));
  const args = process.argv.slice(2);
  if (args.some((a) => a !== "--list")) {
    console.error("Usage: node scripts/vercel-withhold.mjs [--list]");
    process.exit(2);
  }
  try {
    if (args.includes("--list")) {
      for (const file of await heldBackFiles()) console.log(file);
    } else {
      const { files, removed } = await withhold();
      console.log(`Held back ${files.length} release files: ${removed.length} removed from this build's public/, ${files.length - removed.length} already absent.`);
    }
  } catch (error) {
    console.error(`vercel-withhold: ${error instanceof WithholdError ? error.message : error}`);
    console.error("FAIL: the build stops so that no held-back file is published.");
    process.exit(1);
  }
}
