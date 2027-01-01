#!/usr/bin/env node
// 2027-01-01 · Test, package, tag, and publish a GitHub Release for t3code-prism-ui (GPL-3.0-only).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function findGh() {
  const candidates = [
    process.env.GH_BIN,
    "/opt/homebrew/bin/gh",
    "/usr/local/bin/gh",
    "gh",
  ].filter(Boolean);
  for (const bin of candidates) {
    try {
      execFileSync(bin, ["--version"], { stdio: "ignore" });
      return bin;
    } catch {}
  }
  throw new Error("GitHub CLI (gh) not found. Install gh or set GH_BIN.");
}

function run(cmd, args, opts = {}) {
  return execFileSync(cmd, args, {
    cwd: ROOT,
    stdio: opts.stdio || "inherit",
    encoding: opts.encoding,
    env: opts.env || process.env,
  });
}

function hasTag(tag) {
  try {
    run("git", ["rev-parse", "-q", "--verify", `refs/tags/${tag}`], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function releaseExists(gh, tag) {
  try {
    run(gh, ["release", "view", tag], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function main() {
  const args = new Set(process.argv.slice(2));
  const skipCleanCheck = args.has("--skip-clean-check");
  const allowClobber = args.has("--clobber");
  const repo = "AlexLIAOPOLY/t3code-prism-ui";

  if (!skipCleanCheck) {
    const status = run("git", ["status", "--porcelain"], { stdio: "pipe", encoding: "utf8" }).trim();
    if (status) {
      throw new Error(`Working tree is not clean:\n${status}`);
    }
  }

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const version = String(pkg.version || "").trim();
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`Invalid package.json version: ${version}`);
  }
  const tag = `v${version}`;
  const gh = findGh();

  run(process.execPath, ["--test", "test/prism.test.mjs"]);

  // Published versions are immutable: clients only compare version numbers, so rewriting an
  // existing release would never reach machines that already installed it.
  const head = run("git", ["rev-parse", "HEAD"], { stdio: "pipe", encoding: "utf8" }).trim();
  if (hasTag(tag)) {
    const tagged = run("git", ["rev-parse", `${tag}^{commit}`], { stdio: "pipe", encoding: "utf8" }).trim();
    if (tagged !== head) {
      throw new Error(`Tag ${tag} already exists on ${tagged.slice(0, 12)} but HEAD is ${head.slice(0, 12)}; bump package.json version instead of moving a published tag.`);
    }
  }
  if (releaseExists(gh, tag) && !allowClobber) {
    throw new Error(`Release ${tag} already exists on ${repo}; bump package.json version and publish a new version (pass --clobber only for an intentional same-version hotfix).`);
  }

  const distDir = path.join(ROOT, "dist");
  run(process.execPath, ["scripts/release-pack.mjs", "--out", distDir]);

  const assetNames = [
    `t3code-prism-ui-${tag}.tar.gz`,
    `t3code-prism-ui-${tag}.zip`,
    "SHA256SUMS.txt",
  ];
  const assetPaths = assetNames.map((name) => {
    const fp = path.join(distDir, name);
    if (!fs.existsSync(fp)) throw new Error(`Missing packed asset: ${fp}`);
    return fp;
  });

  if (!hasTag(tag)) {
    run("git", ["tag", "-a", tag, "-m", `t3code-prism-ui ${tag}`]);
  }
  run("git", ["push", "origin", tag]);

  if (releaseExists(gh, tag)) {
    run(gh, ["release", "upload", tag, ...assetPaths, "--clobber"]);
  } else {
    run(gh, [
      "release",
      "create",
      tag,
      ...assetPaths,
      "--title",
      `t3code-prism-ui ${tag}`,
      "--generate-notes",
      "--latest",
    ]);
  }

  // Read the release back: never report success unless GitHub serves exactly what was packed.
  const viewRaw = run(gh, ["release", "view", tag, "--repo", repo, "--json", "tagName,isDraft,isPrerelease,assets"], { stdio: "pipe", encoding: "utf8" });
  const view = JSON.parse(viewRaw);
  if (view.tagName !== tag || view.isDraft || view.isPrerelease) {
    throw new Error(`Release verification failed: unexpected metadata tag=${view.tagName} draft=${view.isDraft} prerelease=${view.isPrerelease}`);
  }
  const served = Object.fromEntries((view.assets || []).map((a) => [a.name, a]));
  for (const name of assetNames) {
    const fp = path.join(distDir, name);
    const got = served[name];
    if (!got || Number(got.size) !== fs.statSync(fp).size) {
      throw new Error(`Release verification failed: asset ${name} missing or size mismatch`);
    }
    const localSha = createHash("sha256").update(fs.readFileSync(fp)).digest("hex");
    const remoteDigest = String(got.digest || "");
    if (remoteDigest && remoteDigest !== `sha256:${localSha}`) {
      throw new Error(`Release verification failed: asset digest mismatch for ${name}`);
    }
  }
  const verifyDir = fs.mkdtempSync(path.join(os.tmpdir(), "t3code-prism-verify-"));
  try {
    run(gh, ["release", "download", tag, "--repo", repo, "-p", "SHA256SUMS.txt", "-D", verifyDir, "--clobber"], { stdio: "pipe" });
    const localSums = fs.readFileSync(path.join(distDir, "SHA256SUMS.txt"));
    const remoteSums = fs.readFileSync(path.join(verifyDir, "SHA256SUMS.txt"));
    if (!localSums.equals(remoteSums)) {
      throw new Error("Release verification failed: published SHA256SUMS.txt differs from the local one");
    }
  } finally {
    fs.rmSync(verifyDir, { recursive: true, force: true });
  }

  console.log(JSON.stringify({ ok: true, verified: true, version, tag, assets: assetNames }, null, 2));
}

main();
