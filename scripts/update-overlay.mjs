#!/usr/bin/env node
// 2027-01-01 · Safe GitHub Release updater for t3code-prism-ui (GPL-3.0-only).
// Modeled on Obsidian Prism's update-service.mjs: HTTPS-only, trusted GitHub hosts,
// bounded redirects/size, mandatory SHA-256 verification and symlink refusal.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

export const REPO = "AlexLIAOPOLY/t3code-prism-ui";
export const TRUSTED_RELEASE_HOSTS = Object.freeze([
  "github.com",
  "api.github.com",
  "objects.githubusercontent.com",
  "release-assets.githubusercontent.com",
  "github-releases.githubusercontent.com",
]);
export const MAX_REDIRECTS = 5;
export const MAX_ASSET_BYTES = 32 * 1024 * 1024;
export const MAX_SUMS_BYTES = 1024 * 1024;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

export function parseSemver(raw) {
  if (typeof raw !== "string") return null;
  const m = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/i.exec(raw.trim());
  if (!m) return null;
  const major = Number(m[1]);
  const minor = Number(m[2]);
  const patch = Number(m[3]);
  if (!Number.isSafeInteger(major) || !Number.isSafeInteger(minor) || !Number.isSafeInteger(patch)) return null;
  const pre = m[4] ? m[4].split(".").filter(Boolean) : [];
  if (m[4] && !pre.length) return null;
  return { major, minor, patch, pre };
}

function comparePrereleaseId(a, b) {
  const an = /^\d+$/.test(a);
  const bn = /^\d+$/.test(b);
  if (an && bn) {
    const na = Number(a);
    const nb = Number(b);
    return na < nb ? -1 : na > nb ? 1 : 0;
  }
  if (an !== bn) return an ? -1 : 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

export function compareSemver(a, b) {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  if (!pa || !pb) return 0;
  for (const k of ["major", "minor", "patch"]) {
    if (pa[k] !== pb[k]) return pa[k] < pb[k] ? -1 : 1;
  }
  if (!pa.pre.length && !pb.pre.length) return 0;
  if (!pa.pre.length) return 1;
  if (!pb.pre.length) return -1;
  const len = Math.max(pa.pre.length, pb.pre.length);
  for (let i = 0; i < len; i++) {
    if (i >= pa.pre.length) return -1;
    if (i >= pb.pre.length) return 1;
    const c = comparePrereleaseId(pa.pre[i], pb.pre[i]);
    if (c !== 0) return c;
  }
  return 0;
}

export function isTrustedReleaseUrl(rawUrl, repo = REPO) {
  if (typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 4096) return false;
  let u;
  try { u = new URL(trimmed); } catch { return false; }
  if (u.protocol !== "https:") return false;
  if (u.username || u.password) return false;
  if (u.port && u.port !== "443") return false;
  const host = u.hostname.toLowerCase();
  if (!TRUSTED_RELEASE_HOSTS.includes(host)) return false;
  if (host === "github.com") {
    return u.pathname.toLowerCase().startsWith(`/${String(repo).toLowerCase()}/releases/`);
  }
  return true;
}

export function parseSha256Sums(text) {
  const map = new Map();
  if (typeof text !== "string" || !text) return map;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const m = /^([0-9a-fA-F]{64})\s+[* ]?(.+)$/.exec(line);
    if (!m) continue;
    let filePart = m[2].trim();
    if (filePart.startsWith("./") || filePart.startsWith(".\\")) filePart = filePart.slice(2);
    const base = filePart.split(/[\\/]/).filter(Boolean).pop();
    if (base) map.set(base, m[1].toLowerCase());
  }
  return map;
}

export function selectReleaseAsset(rel, platform = process.platform) {
  const assets = Array.isArray(rel?.assets) ? rel.assets : [];
  const tarAsset = assets.find((a) => /\.tar\.gz$/i.test(String(a?.name || ""))) || null;
  const zipAsset = assets.find((a) => /\.zip$/i.test(String(a?.name || ""))) || null;
  const sumsAsset = assets.find((a) => /^SHA256SUMS(\.txt)?$/i.test(String(a?.name || ""))) || null;
  const chosen = platform === "win32" ? (zipAsset || tarAsset) : (tarAsset || zipAsset);
  return {
    asset: chosen,
    sumsAsset: sumsAsset && isTrustedReleaseUrl(sumsAsset.browser_download_url) ? sumsAsset : null,
  };
}

async function trustedFetch(rawUrl, opts = {}, fetchFn = globalThis.fetch, redirectCount = 0) {
  if (!isTrustedReleaseUrl(rawUrl, opts.repo || REPO)) {
    throw new Error(`untrusted_release_url: ${String(rawUrl).slice(0, 120)}`);
  }
  const signal = opts.signal || (typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(opts.timeoutMs || 20000) : undefined);
  const res = await fetchFn(rawUrl, {
    headers: opts.headers || { "User-Agent": "t3code-prism-ui-updater" },
    redirect: "manual",
    ...(signal ? { signal } : {}),
  });
  const status = Number(res?.status || 0);
  if ([301, 302, 303, 307, 308].includes(status)) {
    try { await res.body?.cancel?.(); } catch {}
    if (redirectCount >= MAX_REDIRECTS) throw new Error("too_many_redirects");
    const loc = String(res.headers?.get?.("location") || "").trim();
    if (!loc) throw new Error("redirect_without_location");
    const nextUrl = new URL(loc, rawUrl).toString();
    if (!isTrustedReleaseUrl(nextUrl, opts.repo || REPO)) {
      throw new Error(`untrusted_redirect_url: ${nextUrl.slice(0, 120)}`);
    }
    return trustedFetch(nextUrl, opts, fetchFn, redirectCount + 1);
  }
  return res;
}

async function readBufferWithLimit(res, maxBytes) {
  const cl = Number(res.headers?.get?.("content-length") || 0);
  if (Number.isFinite(cl) && cl > maxBytes) throw new Error("asset_too_large");
  if (res.body && typeof res.body.getReader === "function") {
    const reader = res.body.getReader();
    const chunks = [];
    let total = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const buf = Buffer.from(value);
        total += buf.byteLength;
        if (total > maxBytes) {
          try { await reader.cancel(); } catch {}
          throw new Error("asset_too_large");
        }
        chunks.push(buf);
      }
    } finally {
      try { reader.releaseLock(); } catch {}
    }
    return Buffer.concat(chunks, total);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.byteLength > maxBytes) throw new Error("asset_too_large");
  return buf;
}

export async function resolveExpectedSha256(rel, fetchFn = globalThis.fetch, platform = process.platform) {
  const { asset, sumsAsset } = selectReleaseAsset(rel, platform);
  if (!asset) return null;
  const dm = /^sha256:([0-9a-f]{64})$/i.exec(String(asset.digest || "").trim());
  if (dm) return dm[1].toLowerCase();
  if (!sumsAsset?.browser_download_url || !asset.name) return null;
  const res = await trustedFetch(sumsAsset.browser_download_url, { timeoutMs: 15000 }, fetchFn);
  if (!res.ok) throw new Error(`sha256sums_http_${res.status}`);
  const text = (await readBufferWithLimit(res, MAX_SUMS_BYTES)).toString("utf8");
  const map = parseSha256Sums(text);
  if (map.has(asset.name)) return map.get(asset.name);
  const lower = asset.name.toLowerCase();
  for (const [k, v] of map.entries()) if (k.toLowerCase() === lower) return v;
  return null;
}

function readCurrentVersion() {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
    return String(pkg.version || "0.0.0").trim().replace(/^v/i, "");
  } catch {
    return "0.0.0";
  }
}

function isT3Running() {
  if (process.platform !== "darwin") return false;
  const r = spawnSync("ps", ["-ax", "-o", "command="], { encoding: "utf8", timeout: 8000 });
  if (r.status !== 0) return false;
  return String(r.stdout || "").split("\n").some((line) => {
    const cmd = line.trim();
    return cmd === "/Applications/T3 Code (Beta).app/Contents/MacOS/T3 Code (Beta)"
      || cmd.startsWith("/Applications/T3 Code (Beta).app/Contents/MacOS/T3 Code (Beta) -psn_");
  });
}

function findExtractedRoot(tmpDir) {
  const pkgHere = path.join(tmpDir, "package.json");
  if (fs.existsSync(pkgHere) && fs.existsSync(path.join(tmpDir, "scripts", "install-overlay.mjs"))) return tmpDir;
  for (const ent of fs.readdirSync(tmpDir, { withFileTypes: true })) {
    if (!ent.isDirectory() || ent.isSymbolicLink()) continue;
    const sub = path.join(tmpDir, ent.name);
    if (fs.existsSync(path.join(sub, "package.json")) && fs.existsSync(path.join(sub, "scripts", "install-overlay.mjs"))) {
      return sub;
    }
  }
  return null;
}

function parseArgs(argv) {
  const opts = { mode: "check", enhancerDir: "", noCompanions: false, rebuild: false, force: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--check") opts.mode = "check";
    else if (a === "--apply") opts.mode = "apply";
    else if (a === "--enhancer-dir" && argv[i + 1]) opts.enhancerDir = path.resolve(argv[++i]);
    else if (a === "--no-companions") opts.noCompanions = true;
    else if (a === "--rebuild") opts.rebuild = true;
    else if (a === "--force") opts.force = true;
    else if (a === "-h" || a === "--help") {
      console.log("Usage: node scripts/update-overlay.mjs [--check | --apply --enhancer-dir <dir> [--no-companions] [--rebuild] [--force]]");
      process.exit(0);
    }
  }
  return opts;
}

async function fetchLatestReleaseViaRedirect(fetchFn = globalThis.fetch) {
  const latestUrl = `https://github.com/${REPO}/releases/latest`;
  const signal = typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(15000) : undefined;
  const res = await fetchFn(latestUrl, {
    method: "HEAD",
    headers: { "User-Agent": "t3code-prism-ui-updater" },
    redirect: "manual",
    ...(signal ? { signal } : {}),
  });
  try { await res.body?.cancel?.(); } catch {}
  const status = Number(res?.status || 0);
  if (![301, 302, 303, 307, 308].includes(status)) throw new Error(`release_redirect_http_${status}`);
  const loc = String(res.headers?.get?.("location") || "").trim();
  if (!isTrustedReleaseUrl(loc)) throw new Error(`untrusted_redirect_url: ${loc.slice(0, 120)}`);
  const escaped = REPO.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = new RegExp(`^https://github\\.com/${escaped}/releases/tag/(v\\d+\\.\\d+\\.\\d+)$`).exec(loc);
  if (!m) throw new Error(`invalid_release_redirect: ${loc.slice(0, 120)}`);
  const latestTag = m[1];
  const latestVersion = latestTag.slice(1);
  const base = `https://github.com/${REPO}/releases/download/${latestTag}`;
  const rel = {
    tag_name: latestTag,
    html_url: loc,
    draft: false,
    prerelease: false,
    assets: [
      { name: `t3code-prism-ui-${latestTag}.tar.gz`, browser_download_url: `${base}/t3code-prism-ui-${latestTag}.tar.gz` },
      { name: `t3code-prism-ui-${latestTag}.zip`, browser_download_url: `${base}/t3code-prism-ui-${latestTag}.zip` },
      { name: "SHA256SUMS.txt", browser_download_url: `${base}/SHA256SUMS.txt` },
    ],
  };
  return { rel, latestTag, latestVersion };
}

async function fetchLatestRelease(fetchFn = globalThis.fetch) {
  const url = `https://api.github.com/repos/${REPO}/releases/latest`;
  const res = await trustedFetch(url, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "t3code-prism-ui-updater" },
    timeoutMs: 15000,
  }, fetchFn);
  if (res.status === 403 || res.status === 429) {
    try { await res.body?.cancel?.(); } catch {}
    return fetchLatestReleaseViaRedirect(fetchFn);
  }
  if (!res.ok) throw new Error(`release_api_http_${res.status}`);
  const rel = await res.json();
  if (!rel || rel.draft || rel.prerelease) throw new Error("no_stable_release");
  const latestTag = String(rel.tag_name || "").trim();
  const latestVersion = latestTag.replace(/^v/i, "");
  if (!/^\d+\.\d+\.\d+$/.test(latestVersion)) throw new Error(`invalid_release_tag: ${latestTag}`);
  return { rel, latestTag, latestVersion };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const currentVersion = readCurrentVersion();
  const { rel, latestTag, latestVersion } = await fetchLatestRelease();
  const { asset } = selectReleaseAsset(rel);
  const hasUpdate = compareSemver(latestVersion, currentVersion) > 0;
  const expectedSha = asset ? await resolveExpectedSha256(rel) : null;
  const releaseUrl = isTrustedReleaseUrl(rel.html_url) ? rel.html_url : `https://github.com/${REPO}/releases/latest`;

  if (opts.mode === "check") {
    console.log(JSON.stringify({
      ok: true,
      currentVersion,
      latestVersion,
      latestTag,
      hasUpdate,
      releaseUrl,
      assetName: asset?.name || null,
      sha256: expectedSha,
    }, null, 2));
    return;
  }

  if (!opts.enhancerDir || !fs.existsSync(path.join(opts.enhancerDir, "package.json"))) {
    throw new Error("--enhancer-dir must point to a valid t3code-enhancer directory");
  }
  if (!hasUpdate && !opts.force) {
    console.log(JSON.stringify({ ok: true, applied: false, upToDate: true, currentVersion, latestVersion, latestTag }, null, 2));
    return;
  }
  if (!asset?.browser_download_url || !isTrustedReleaseUrl(asset.browser_download_url)) {
    throw new Error("release_asset_unavailable");
  }
  if (!expectedSha) {
    throw new Error("sha256_unavailable");
  }

  const dlRes = await trustedFetch(asset.browser_download_url, { timeoutMs: 60000 });
  if (!dlRes.ok) throw new Error(`download_http_${dlRes.status}`);
  const buf = await readBufferWithLimit(dlRes, MAX_ASSET_BYTES);
  const actualSha = crypto.createHash("sha256").update(buf).digest("hex").toLowerCase();
  if (actualSha !== expectedSha) throw new Error("sha256_mismatch");

  const tmpRoot = os.tmpdir();
  if (fs.lstatSync(tmpRoot).isSymbolicLink()) throw new Error("refused_symlink_tmpdir");
  const work = fs.mkdtempSync(path.join(tmpRoot, "t3code-prism-upd-"));
  try {
    const archivePath = path.join(work, path.basename(asset.name));
    fs.writeFileSync(archivePath, buf, { mode: 0o600 });
    const extractDir = path.join(work, "extracted");
    fs.mkdirSync(extractDir, { recursive: true });
    if (/\.tar\.gz$/i.test(archivePath)) {
      execFileSync("tar", ["-xzf", archivePath, "-C", extractDir], { stdio: "pipe" });
    } else if (process.platform === "darwin") {
      execFileSync("ditto", ["-x", "-k", archivePath, extractDir], { stdio: "pipe" });
    } else if (process.platform === "win32") {
      execFileSync("powershell", ["-NoProfile", "-Command", `Expand-Archive -LiteralPath '${archivePath.replace(/'/g, "''")}' -DestinationPath '${extractDir.replace(/'/g, "''")}' -Force`], { stdio: "pipe" });
    } else {
      execFileSync("unzip", ["-q", archivePath, "-d", extractDir], { stdio: "pipe" });
    }

    const extracted = findExtractedRoot(extractDir);
    if (!extracted) throw new Error("extracted_package_invalid");
    const extPkg = JSON.parse(fs.readFileSync(path.join(extracted, "package.json"), "utf8"));
    const extVer = String(extPkg.version || "").trim().replace(/^v/i, "");
    if (extVer !== latestVersion) throw new Error(`version_mismatch: ${extVer} != ${latestVersion}`);

    const installArgs = [
      path.join(extracted, "scripts", "install-overlay.mjs"),
      "--enhancer-dir", opts.enhancerDir,
      "--apply",
      "--protect",
    ];
    if (opts.noCompanions) installArgs.push("--no-companions");
    execFileSync(process.execPath, installArgs, { stdio: "inherit" });

    let statsRefreshed = false;
    if (process.platform === "darwin") {
      const plist = path.join(os.homedir(), "Library", "LaunchAgents", "io.github.t3code-prism-ui.stats.plist");
      if (fs.existsSync(plist)) {
        execFileSync("python3", [path.join(extracted, "server", "install_service.py")], { stdio: "inherit" });
        statsRefreshed = true;
      }
    }

    let rebuilt = false;
    let pendingRestart = false;
    if (opts.rebuild) {
      if (isT3Running()) {
        pendingRestart = true;
      } else {
        execFileSync(process.execPath, ["cli.cjs", "repair"], { cwd: opts.enhancerDir, stdio: "inherit" });
        rebuilt = true;
      }
    }

    console.log(JSON.stringify({
      ok: true,
      applied: true,
      previousVersion: currentVersion,
      version: latestVersion,
      latestTag,
      sha256: actualSha,
      statsRefreshed,
      rebuilt,
      pendingRestart,
      ...(pendingRestart ? { nextStep: "Quit T3 Code and run node cli.cjs repair" } : {}),
    }, null, 2));
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((err) => {
    console.error(JSON.stringify({ ok: false, error: String(err?.message || err) }));
    process.exit(1);
  });
}
