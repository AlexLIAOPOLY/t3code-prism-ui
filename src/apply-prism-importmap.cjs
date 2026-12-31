"use strict";

/*
 * Cache-busting import-map post-processor for T3 Code ASAR builds.
 *
 * The host's ChatView-*.js and usagePagePreferences-*.js URLs are cached as
 * immutable across local rebuilds.  This step inserts a small
 * `<script type="importmap" data-t3e-prism>` before the first module script so
 * browsers and Electron immediately load the rebuilt runtime chunks, and adds
 * lightweight re-export shims for open tabs still requesting prior hashes.
 */

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const INDEX_KEY = "apps/server/dist/client/index.html";
const ASSET_PREFIX = "apps/server/dist/client/assets/";
const IMPORT_MAP_RE = /<script type="importmap" data-t3e-prism>.*?<\/script>\n?/;

const REMAP_TARGETS = [
  {
    re: /^apps\/server\/dist\/client\/assets\/ChatView-[\w-]+\.js$/,
    runtimeRe: /t3e-usage-rings-ui-[a-f\d]{8}\.js/,
    compatPrefix: "t3e-usage-rings-ui-",
  },
  {
    re: /^apps\/server\/dist\/client\/assets\/usagePagePreferences-[\w-]+\.js$/,
    runtimeRe: /t3e-usage-by-account-ui-[a-f\d]{8}\.js/,
    compatPrefix: "t3e-usage-by-account-ui-",
  },
];

function apply(asarPath, opts = {}) {
  const log = opts.log || (() => {});
  const asarLib = opts.asarLib;
  if (!asarLib) {
    throw new Error("asarLib ({ readAsar, readEntryBuffer, writePatchedAsar }) is required");
  }
  const { readAsar, readEntryBuffer, writePatchedAsar } = asarLib;
  const archive = readAsar(asarPath);
  const rec = archive.entries.find(
    (e) => e.key === INDEX_KEY && !e.entry.unpacked && e.entry.size !== undefined && !e.entry.files
  );
  if (!rec) throw new Error("index.html not found in ASAR: " + INDEX_KEY);

  const html = readEntryBuffer(archive, rec).toString("utf8");
  const imports = {};
  const additions = [];
  const compatHashes = opts.compatHashes || {};

  for (const spec of REMAP_TARGETS) {
    const entry = archive.entries.find((e) => spec.re.test(e.key));
    if (!entry) throw new Error("Missing Prism host module for " + spec.compatPrefix);
    const bytes = readEntryBuffer(archive, entry);
    const target = bytes.toString("utf8").match(spec.runtimeRe)?.[0];
    if (!target || !archive.byKey.has(ASSET_PREFIX + target)) throw new Error("Missing Prism runtime for " + spec.compatPrefix);
    const version = crypto.createHash("sha256").update(bytes).digest("hex").slice(0, 16);
    const url = "/assets/" + path.basename(entry.key);
    imports[url] = `${url}?prism=${version}`;

    const extra = compatHashes[spec.compatPrefix];
    if (Array.isArray(extra)) {
      for (const hash of extra) {
        const key = ASSET_PREFIX + spec.compatPrefix + hash + ".js";
        if (!archive.byKey.has(key)) {
          additions.push({ key, content: Buffer.from(`export * from "./${target}";\n`) });
        }
      }
    }
  }

  let next = html;
  if (Object.keys(imports).length > 0) {
    const map = `<script type="importmap" data-t3e-prism>${JSON.stringify({ imports })}</script>`;
    next = next.replace(IMPORT_MAP_RE, "");
    if (!next.includes('<script type="module"')) {
      throw new Error("Cannot locate <script type=\"module\"> anchor in index.html");
    }
    next = next.replace('<script type="module"', `${map}\n<script type="module"`);
  }

  if (next === html && additions.length === 0) {
    return { applied: true, already: true, key: INDEX_KEY, remapped: Object.keys(imports).length };
  }

  const tmpOut = asarPath + ".prism";
  fs.rmSync(tmpOut, { force: true });
  writePatchedAsar(archive, [{ key: INDEX_KEY, replacement: Buffer.from(next, "utf8") }], tmpOut, additions);
  fs.chmodSync(tmpOut, fs.statSync(asarPath).mode & 0o777);
  fs.renameSync(tmpOut, asarPath);
  log(`prism import map applied (${Object.keys(imports).length} module remaps, ${additions.length} shims)`);
  return { applied: true, already: false, key: INDEX_KEY, remapped: Object.keys(imports).length };
}

module.exports = { apply, INDEX_KEY, REMAP_TARGETS };
