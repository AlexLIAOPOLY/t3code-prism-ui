#!/usr/bin/env node
// 2027-01-01 · Independent T3 Code adaptation with Obsidian Prism by RMvdesi (GPL-3.0-only). See vendor/obsidian-prism/NOTICE.
"use strict";

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const OVERLAY_MAP = [
  ["src/usage-rings-ui.mjs", "lib/runtime/usage-rings-ui.mjs"],
  ["src/usage-rings.cjs", "lib/patches/usage-rings.cjs"],
  ["src/usage-by-account-ui.mjs", "lib/runtime/usage-by-account-ui.mjs"],
  ["src/usage-by-account.cjs", "lib/patches/usage-by-account.cjs"],
];

const MARKER_UPDATES = [
  [/T3_USAGE_RINGS_V\d+/g, "T3_USAGE_RINGS_V54"],
  [/T3_USAGE_BY_ACCOUNT_V\d+/g, "T3_USAGE_BY_ACCOUNT_V4"],
];

const VENDOR = [
  ["t3PrismToolStepVerbs", "tool-step-verbs.js"],
  ["t3PrismInlineDiffSyntax", "inline-diff-syntax.js"],
  ["t3PrismReducedMotionGuard", "reduced-motion-guard.js"],
  ["t3PrismWinterDecor", "mascot-winter-decor.js"],
  ["t3PrismBondI18n", "mascot-bond-i18n.js"],
  ["t3PrismBondCore", "mascot-bond-core.js"],
  ["t3PrismCodexUi", "mascot-codex-ui.js"],
  ["t3PrismMascotHop", "mascot-hop-transition.js"],
  ["t3PrismRig", "dual-mascot-rig.js"],
  ["t3PrismRipple", "ripple-core.js"],
  ["t3PrismCaret", "smooth-caret.js"],
  ["t3PrismScroll", "middle-autoscroll.js"],
  ["t3PrismFocus", "strict-input-focus.js"],
  ["t3PrismOpticsColor", "optics-color.js"],
  ["t3PrismOpticsDna", "optics-dna.js"],
  ["t3PrismHomePlaque", "home-plaque.js"],
  ["t3PrismRim", "prism-rim-canvas.js"],
  ["t3PrismMotion", "motion-engine.js"],
  ["t3PrismConvAura", "conv-aura.js"],
  ["t3PrismCrystal", "crystal-prism-core.js"],
  ["t3PrismTavernAtlas", "tavern-atlas-data.js"],
  ["t3PrismStageWebGL", "octopath-stage-webgl.js"],
  ["t3PrismMasterShaders", "master-shaders.js"],
  ["t3PrismProceduralWp", "wallpaper-procedural.js"],
  ["t3PrismCtxMenuI18n", "context-menu-i18n.js"],
  ["t3PrismShareCard", "context-menu-share-card.js"],
  ["t3PrismTildeGuard", "markdown-single-tilde-guard.js"],
  ["t3PrismBatteryGuard", "battery-power-guard.js"],
  ["t3PrismWpAdmire", "wallpaper-admire.js"],
  ["t3PrismVialCore", "vial-core.js"],
  ["t3PrismAnnotationBasket", "annotation-basket.js"],
];
const BEGIN = "// ---- vendor:obsidian-prism begin (GPL-3.0, see vendor/obsidian-prism) ----\n";
const END = "// ---- vendor:obsidian-prism end ----\n";
const MARK = "// ---- Landing stats card";

// The vendored Obsidian Prism engines live in vendor/ under GPL-3.0-only.
// --no-companions is an optional lightweight mode that leaves them out.
function content(srcRel, companions) {
  const text = fs.readFileSync(path.join(ROOT, srcRel), "utf8");
  if (!companions || !srcRel.endsWith("usage-rings-ui.mjs")) return Buffer.from(text);
  const block = VENDOR.map(([name, file]) => {
    const ret = name === "t3PrismConvAura"
      ? "return (module.exports && Object.keys(module.exports).length) ? module.exports : (globalThis.__agPrismConvAura || module.exports);"
      : "return module.exports;";
    const req = name === "t3PrismVialCore" ? "const require = () => null;\n" : "";
    return "var " + name + " = (function () {\nconst module = { exports: {} };\n" + req +
      fs.readFileSync(path.join(ROOT, "vendor", "obsidian-prism", file), "utf8").replace(/^\uFEFF/, "") +
      "\n" + ret + "\n})();\n";
  }).join("");
  const at = text.indexOf(MARK);
  return Buffer.from(text.slice(0, at) + BEGIN + block + END + text.slice(at));
}

function sha256(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function parseArgs(argv) {
  const opts = { enhancerDir: "", mode: "check", protect: false, companions: true };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--enhancer-dir" && argv[i + 1]) opts.enhancerDir = path.resolve(argv[++i]);
    else if (a === "--apply") opts.mode = "apply";
    else if (a === "--restore") opts.mode = "restore";
    else if (a === "--check") opts.mode = "check";
    else if (a === "--protect") opts.protect = true;
    else if (a === "--no-companions") opts.companions = false;
    else if (a === "-h" || a === "--help") {
      console.log("Usage: node scripts/install-overlay.mjs --enhancer-dir <path> [--check|--apply|--restore] [--protect] [--no-companions]");
      process.exit(0);
    }
  }
  if (!opts.enhancerDir) {
    console.error("Error: --enhancer-dir <path-to-t3code-enhancer> is required");
    process.exit(2);
  }
  return opts;
}

function backupDirFor(enhancerDir) {
  return path.join(enhancerDir, ".prism-ui-backups");
}

function updateArchitectureDoc(enhancerDir) {
  const docPath = path.join(enhancerDir, "docs", "ARCHITECTURE.md");
  if (!fs.existsSync(docPath)) return false;
  const before = fs.readFileSync(docPath, "utf8");
  let after = before;
  for (const [re, rep] of MARKER_UPDATES) after = after.replace(re, rep);
  if (after === before) return false;
  fs.writeFileSync(docPath, after, "utf8");
  return true;
}

function writeProtectManifest(enhancerDir) {
  const target = path.join(path.dirname(enhancerDir), "local-overlay.json");
  const manifest = {
    schema: 1,
    protected: true,
    name: "t3code-prism-ui",
    repo: "https://github.com/AlexLIAOPOLY/t3code-prism-ui",
    files: OVERLAY_MAP.map(([src]) => path.basename(src)),
    runtimePaths: OVERLAY_MAP.map(([, rel]) => path.join(path.basename(enhancerDir), rel)),
    updatedAt: new Date().toISOString(),
    note: "Protected local overlay. Remove this file or set protected=false to allow automatic upstream enhancer updates.",
  };
  fs.writeFileSync(target, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`Wrote protection manifest: ${target}`);
}

const opts = parseArgs(process.argv.slice(2));
if (!fs.existsSync(path.join(opts.enhancerDir, "package.json"))) {
  console.error(`Error: ${opts.enhancerDir} does not look like a t3code-enhancer source directory`);
  process.exit(2);
}

if (opts.mode === "check") {
  let aligned = true;
  for (const [srcRel, dstRel] of OVERLAY_MAP) {
    const dst = path.join(opts.enhancerDir, dstRel);
    const same = fs.existsSync(dst) && content(srcRel, opts.companions).equals(fs.readFileSync(dst));
    if (!same) aligned = false;
    console.log(`${same ? "OK  " : "DIFF"} ${dstRel}`);
  }
  process.exit(aligned ? 0 : 1);
}

if (opts.mode === "restore") {
  const bdir = backupDirFor(opts.enhancerDir);
  if (!fs.existsSync(bdir)) {
    console.error("No backup directory found:", bdir);
    process.exit(1);
  }
  const latest = fs.readdirSync(bdir).sort().at(-1);
  if (!latest) {
    console.error("No backups found in:", bdir);
    process.exit(1);
  }
  const snap = path.join(bdir, latest);
  for (const [, dstRel] of OVERLAY_MAP) {
    const bk = path.join(snap, path.basename(dstRel));
    if (fs.existsSync(bk)) {
      fs.copyFileSync(bk, path.join(opts.enhancerDir, dstRel));
      console.log(`Restored ${dstRel} from ${latest}`);
    }
  }
  process.exit(0);
}

const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const snap = path.join(backupDirFor(opts.enhancerDir), stamp);
fs.mkdirSync(snap, { recursive: true });
for (const [srcRel, dstRel] of OVERLAY_MAP) {
  const dst = path.join(opts.enhancerDir, dstRel);
  if (fs.existsSync(dst)) fs.copyFileSync(dst, path.join(snap, path.basename(dstRel)));
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  const tmp = `${dst}.prism-tmp`;
  fs.writeFileSync(tmp, content(srcRel, opts.companions));
  fs.renameSync(tmp, dst);
  console.log(`Installed ${dstRel} (${sha256(dst).slice(0, 12)})`);
}
if (updateArchitectureDoc(opts.enhancerDir)) {
  console.log("Updated docs/ARCHITECTURE.md markers");
}
if (opts.protect) writeProtectManifest(opts.enhancerDir);
console.log(`Backup saved at ${snap}`);
