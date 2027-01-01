#!/usr/bin/env node
// 2027-01-01 · Test, package, tag, and publish a GitHub Release for t3code-prism-ui (GPL-3.0-only).
import fs from "node:fs";
import path from "node:path";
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

  console.log(JSON.stringify({ ok: true, version, tag, assets: assetNames }, null, 2));
}

main();
