#!/usr/bin/env node
// 2027-01-01 · Package a clean, reproducible release archive + SHA256SUMS.txt for t3code-prism-ui (GPL-3.0-only).
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const INCLUDE = [
  "package.json",
  "LICENSE",
  "README.md",
  "README.zh-CN.md",
  "README.zh-TW.md",
  "README.ja.md",
  "README.ko.md",
  "install.sh",
  "src",
  "vendor",
  "server",
  "scripts",
  "test",
  "docs/ai-install.md",
];

function parseOutDir(argv) {
  let out = path.join(ROOT, "dist");
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--out" && argv[i + 1]) out = path.resolve(argv[++i]);
  }
  return out;
}

function sha256File(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function copyFiltered(src, dst) {
  const st = fs.lstatSync(src);
  if (st.isSymbolicLink()) return;
  if (st.isDirectory()) {
    const base = path.basename(src);
    if (base === ".git" || base === "__pycache__" || base === "node_modules" || base === ".prism-ui-backups" || base === "dist") return;
    fs.mkdirSync(dst, { recursive: true });
    for (const ent of fs.readdirSync(src)) copyFiltered(path.join(src, ent), path.join(dst, ent));
    return;
  }
  const base = path.basename(src);
  if (base === ".DS_Store" || base.endsWith(".pyc") || base.endsWith(".tmp") || base.endsWith(".bak") || base.endsWith(".log")) return;
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  if (base === "install.sh" || base.endsWith(".mjs")) {
    try { fs.chmodSync(dst, st.mode & 0o777); } catch {}
  }
}

function hasCommand(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function main() {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const version = String(pkg.version || "").trim();
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`Invalid package.json version: ${version}`);
  }
  const uiSrc = fs.readFileSync(path.join(ROOT, "src", "usage-rings-ui.mjs"), "utf8");
  const expectedExport = `export const T3_PRISM_VERSION = "${version}";`;
  if (!uiSrc.includes(expectedExport)) {
    throw new Error(`src/usage-rings-ui.mjs does not contain: ${expectedExport}`);
  }

  const outDir = parseOutDir(process.argv.slice(2));
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const stageBase = fs.mkdtempSync(path.join(os.tmpdir(), "t3code-prism-ui-pack-"));
  const folderName = `t3code-prism-ui-v${version}`;
  const stageDir = path.join(stageBase, folderName);

  try {
    fs.mkdirSync(stageDir, { recursive: true });
    for (const rel of INCLUDE) {
      const srcPath = path.join(ROOT, rel);
      if (!fs.existsSync(srcPath)) throw new Error(`Missing release entry: ${rel}`);
      copyFiltered(srcPath, path.join(stageDir, rel));
    }

    const tarName = `${folderName}.tar.gz`;
    const zipName = `${folderName}.zip`;
    const tarPath = path.join(outDir, tarName);
    const zipPath = path.join(outDir, zipName);

    execFileSync("tar", ["-czf", tarPath, "-C", stageBase, folderName], { stdio: "pipe" });
    if (hasCommand("zip")) {
      execFileSync("zip", ["-qr", zipPath, folderName], { cwd: stageBase, stdio: "pipe" });
    } else if (process.platform === "darwin" && hasCommand("ditto")) {
      execFileSync("ditto", ["-c", "-k", "--sequesterRsrc", "--keepParent", stageDir, zipPath], { stdio: "pipe" });
    } else {
      throw new Error("Neither zip nor ditto is available to build the release zip archive");
    }

    const assets = [tarName, zipName].map((name) => {
      const fp = path.join(outDir, name);
      return { name, size: fs.statSync(fp).size, sha256: sha256File(fp) };
    });
    const sumsFile = path.join(outDir, "SHA256SUMS.txt");
    const sumsText = assets.map((a) => `${a.sha256}  ${a.name}\n`).join("");
    fs.writeFileSync(sumsFile, sumsText, "utf8");

    console.log(JSON.stringify({ version, tag: `v${version}`, outDir, assets, sumsFile }, null, 2));
  } finally {
    fs.rmSync(stageBase, { recursive: true, force: true });
  }
}

main();
