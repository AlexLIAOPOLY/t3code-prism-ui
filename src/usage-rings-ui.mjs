// 2027-01-01 · Independent T3 Code adaptation with Obsidian Prism by RMvdesi (GPL-3.0-only). See vendor/obsidian-prism/NOTICE.
/**
 * Pure ES Module Runtime for T3 Code Usage Rings & Composer Enhancements.
 * Contains ZERO minified host variable names for cross-version resilience.
 */

// --- Pure Helper Functions ---

export const T3_PRISM_VERSION = "1.0.8";
export const T3_PRISM_REPO = "AlexLIAOPOLY/t3code-prism-ui";

function t3ParseSemver(raw) {
  if (typeof raw !== "string") return null;
  const m = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/i.exec(raw.trim());
  if (!m) return null;
  const major = Number(m[1]), minor = Number(m[2]), patch = Number(m[3]);
  if (!Number.isSafeInteger(major) || !Number.isSafeInteger(minor) || !Number.isSafeInteger(patch)) return null;
  const pre = m[4] ? m[4].split(".").filter(Boolean) : [];
  if (m[4] && !pre.length) return null;
  return { major, minor, patch, pre };
}

function t3CmpPreId(a, b) {
  const an = /^\d+$/.test(a), bn = /^\d+$/.test(b);
  if (an && bn) { const na = Number(a), nb = Number(b); return na < nb ? -1 : na > nb ? 1 : 0; }
  if (an !== bn) return an ? -1 : 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

export function t3CompareSemver(a, b) {
  const pa = t3ParseSemver(a), pb = t3ParseSemver(b);
  if (!pa || !pb) return 0;
  for (const k of ["major", "minor", "patch"]) if (pa[k] !== pb[k]) return pa[k] < pb[k] ? -1 : 1;
  if (!pa.pre.length && !pb.pre.length) return 0;
  if (!pa.pre.length) return 1;
  if (!pb.pre.length) return -1;
  const len = Math.max(pa.pre.length, pb.pre.length);
  for (let i = 0; i < len; i++) {
    if (i >= pa.pre.length) return -1;
    if (i >= pb.pre.length) return 1;
    const c = t3CmpPreId(pa.pre[i], pb.pre[i]);
    if (c !== 0) return c;
  }
  return 0;
}

function t3ClassifyWindow(w) {
  const mins = Number.isFinite(w?.windowMinutes)
    ? w.windowMinutes
    : Number.isFinite(w?.windowDurationMinutes)
      ? w.windowDurationMinutes
      : Number.isFinite(w?.windowDurationMins)
        ? w.windowDurationMins
        : Number.isFinite(w?.durationMinutes)
          ? w.durationMinutes
          : null;
  if (mins !== null) {
    if (mins <= 24 * 60) return "short";
    if (mins <= 14 * 24 * 60) return "long";
    return "month";
  }
  const text = `${w?.id || ""} ${w?.label || ""}`.toLowerCase();
  if (/(?:5[- ]?hour|\b5h\b|session|hourly|\b1[- ]?h(?:our)?\b|short)/.test(text)) return "short";
  if (/(?:weekly|7[- ]?day|\b7d\b|long)/.test(text)) return "long";
  if (/(?:monthly|30[- ]?day|\b30d\b)/.test(text)) return "month";
  return "unknown";
}

export function t3WindowShortTag(w, isZh = false) {
  const mins = Number.isFinite(w?.windowMinutes)
    ? w.windowMinutes
    : Number.isFinite(w?.windowDurationMinutes)
      ? w.windowDurationMinutes
      : Number.isFinite(w?.windowDurationMins)
        ? w.windowDurationMins
        : Number.isFinite(w?.durationMinutes)
          ? w.durationMinutes
          : null;
  if (mins !== null && mins > 0) {
    if (mins % (24 * 60) === 0) return `${mins / (24 * 60)}d`;
    if (mins % 60 === 0) return `${mins / 60}h`;
    return `${mins}m`;
  }
  const text = `${w?.id || ""} ${w?.label || ""}`.toLowerCase();
  const hMatch = /\b(\d+)[- ]?h(?:ours?)?\b/.exec(text);
  if (hMatch) {
    const h = Number(hMatch[1]);
    return h === 24 ? "1d" : `${h}h`;
  }
  if (/\bhourly\b/.test(text)) return "1h";
  const dMatch = /\b(\d+)[- ]?d(?:ays?)?\b/.exec(text);
  if (dMatch) return `${Number(dMatch[1])}d`;
  if (/\bdaily\b/.test(text)) return "1d";
  if (/\bweekly\b/.test(text)) return "7d";
  if (/\bmonthly\b/.test(text)) return "30d";
  if (/\bsession\b/.test(text)) return isZh ? "会话" : "Session";
  if (/\bshort\b/.test(text)) return isZh ? "短期" : "Short";
  if (/\blong\b/.test(text)) return isZh ? "长期" : "Long";
  return "";
}

function t3BaseWindowName(label) {
  const cleaned = String(label || "")
    .replace(/\s*[·•\-–(]?\s*(?:\d+[- ]?hours?|\d+h|hourly|session|weekly|\d+[- ]?days?|\d+d|daily|monthly)\s*\)?/gi, "")
    .replace(/\s*[·•\-–]+\s*$/g, "")
    .replace(/^\s*[·•\-–]+\s*/g, "")
    .trim();
  const zh = typeof document !== "undefined" && /^zh/i.test(document.documentElement?.lang || (typeof navigator !== "undefined" ? navigator.language : "") || "");
  return cleaned || (zh ? "配额" : "Quota");
}

function quotaModelIds(window) {
  return Array.isArray(window.modelIds) ? window.modelIds.map((id) => String(id).trim().toLowerCase()) : [];
}

function quotaWindows(item) {
  return item.kind === "dual" ? [item.shortWindow, item.longWindow] : [item.window];
}

export function t3PairUsageWindows(windows, forSelectedModel = false) {
  const groups = new Map();
  for (const w of windows || []) {
    const base = t3BaseWindowName(w.label);
    if (!groups.has(base)) groups.set(base, []);
    groups.get(base).push(w);
  }
  const result = [];
  for (const [base, list] of groups) {
    const [a, b] = list;
    const ca = t3ClassifyWindow(a);
    const cb = b ? t3ClassifyWindow(b) : "unknown";
    const aModels = forSelectedModel ? [] : quotaModelIds(a);
    const bModels = !b || forSelectedModel ? [] : quotaModelIds(b);
    const sameModels = aModels.every((id) => bModels.includes(id)) && bModels.every((id) => aModels.includes(id));
    if (list.length === 2 && sameModels && ((ca === "short" && cb === "long") || (ca === "long" && cb === "short"))) {
      let shortW = a;
      let longW = b;
      if (ca === "long" && cb === "short") {
        shortW = b;
        longW = a;
      }
      result.push({ kind: "dual", key: `${shortW.id}:${longW.id}`, title: base, shortWindow: shortW, longWindow: longW });
    } else {
      for (const w of list) {
        result.push({ kind: "single", key: w.id, title: w.label || base, window: w });
      }
    }
  }
  return result;
}

export function t3SelectPrimaryQuotaForModel(windows, activeModel) {
  const model = String(activeModel ?? "").trim().toLowerCase();
  if (!model || !windows?.length) return null;
  const words = (text) => text.split(/[^a-z0-9]+/).filter(Boolean);
  const modelWords = words(model);
  const families = [
    /^(claude|opus|sonnet|haiku|3p)$/,
    /^(gpt|codex|openai|o1|o3|o4|3p)$/,
    /^(gemini|neon|argon|carbon|hydrogen|flash)$/,
  ];
  const modelFamilies = families.filter((family) => modelWords.some((word) => family.test(word)));
  const variant = /^(argon|neon|carbon|hydrogen|flash|opus|sonnet|haiku|spark|mini|nano|pro|ultra)$/;
  const priorities = new Map();
  for (const window of windows) {
    const assignedModels = quotaModelIds(window);
    if (assignedModels.length) {
      if (assignedModels.includes(model)) priorities.set(window, 4);
      continue;
    }
    const poolWords = words(`${window.label ?? ""} ${window.id ?? ""}`.toLowerCase());
    const poolFamilies = families.filter((family) => poolWords.some((word) => family.test(word)));
    const poolVariants = poolWords.filter((word) => variant.test(word));
    const matchesFamily = poolFamilies.some((family) => modelFamilies.includes(family));
    const matchesVariant = poolVariants.some((word) => modelWords.includes(word));
    if (poolFamilies.length && !matchesFamily || poolVariants.length && !matchesVariant) continue;
    priorities.set(window, matchesVariant ? 3 : matchesFamily ? 2 : 1);
  }

  let winners = [];
  let best = 0;
  for (const item of t3PairUsageWindows(priorities.keys(), true)) {
    const priority = Math.max(...quotaWindows(item).map((window) => priorities.get(window)));
    const score = 2 * priority + Number(item.kind === "dual");
    if (score > best) {
      best = score;
      winners = [item];
    } else if (score === best) {
      winners.push(item);
    }
  }
  if (winners.length <= 1) return winners[0] ?? null;
  const name = t3BaseWindowName(winners[0].title);
  if (!winners.every((item) => t3BaseWindowName(item.title) === name)) return null;
  return winners.find((item) => item.kind === "single" && t3ClassifyWindow(item.window) === "short")
    ?? winners.find((item) => item.kind === "single" && t3ClassifyWindow(item.window) === "long")
    ?? winners[0];
}

export function t3PromptHasToken(prompt, prefix, value) {
  if (!prompt || !value) return false;
  const needle = prefix + value;
  let idx = prompt.indexOf(needle);
  while (idx !== -1) {
    const prev = idx > 0 ? prompt[idx - 1] : "";
    const next = idx + needle.length < prompt.length ? prompt[idx + needle.length] : "";
    const prevOk = !prev || /\s|[(\[{,"']/.test(prev);
    const nextOk = !next || /\s|[)\]},;:"']/.test(next);
    if (prevOk && nextOk) return true;
    idx = prompt.indexOf(needle, idx + 1);
  }
  return false;
}

export function t3ThreadCtxKey(tc) {
  if (!tc) return "";
  const envId = tc.threadRef?.environmentId ?? tc.ref?.environmentId ?? tc.thread?.environmentId ?? tc.environmentId;
  const tid = tc.threadRef?.threadId ?? tc.ref?.threadId ?? tc.thread?.threadId ?? tc.threadId;
  if (envId && tid) return envId + ":" + tid;
  if (typeof tc.contextId === "string") {
    if (tc.contextId.startsWith("thread:")) return tc.contextId.slice(7);
    return tc.contextId;
  }
  return "";
}

export function t3ReviewCommentPrNum(rc) {
  if (!rc) return null;
  if (typeof rc.number === "number") return rc.number;
  if (typeof rc.prNumber === "number") return rc.prNumber;
  if (typeof rc.pullRequestNumber === "number") return rc.pullRequestNumber;
  if (typeof rc.pullRequest?.number === "number") return rc.pullRequest.number;
  if (typeof rc.url === "string") {
    const m = rc.url.match(/\/(?:pull|pulls|merge_requests)\/(\d+)/);
    if (m) return Number(m[1]);
  }
  return null;
}

export function t3EnvCtxId(ec) {
  if (!ec) return "";
  if (ec.environmentId) return ec.environmentId;
  if (ec.env?.environmentId) return ec.env.environmentId;
  if (typeof ec.contextId === "string") {
    const idx = ec.contextId.indexOf(":");
    return idx >= 0 ? ec.contextId.slice(idx + 1) : ec.contextId;
  }
  return "";
}

/**
 * Parse timestamps from T3 Code client projections.
 * Effect Schema DateTimeUtc decodes into `DateTime.Utc` objects with `.epochMilliseconds`
 * whose `.toString()` is `"DateTime.Utc(...)"` (which makes `Date.parse(obj)` return `NaN`).
 */
export function t3ParseTimestamp(v) {
  if (v == null) return NaN;
  if (typeof v === "number") return Number.isFinite(v) ? v : NaN;
  if (typeof v === "object") {
    if (typeof v.epochMilliseconds === "number" && Number.isFinite(v.epochMilliseconds)) return v.epochMilliseconds;
    if (typeof v.epochMillis === "number" && Number.isFinite(v.epochMillis)) return v.epochMillis;
    if (typeof v.getTime === "function") {
      const ms = v.getTime();
      return Number.isFinite(ms) ? ms : NaN;
    }
    if (typeof v.toJSON === "function") {
      const jsonVal = v.toJSON();
      if (typeof jsonVal === "string") return Date.parse(jsonVal);
      if (typeof jsonVal === "number" && Number.isFinite(jsonVal)) return jsonVal;
    }
    return NaN;
  }
  if (typeof v === "string") return Date.parse(v);
  return NaN;
}

/* Output speed. Providers report token counts per turn (and, for some, per model call) but no first-token
 * time, so every figure is "output tokens / time not spent in tools or waiting".
 * Without reported counts nothing is shown: text-length estimates were off by up to 5x on real turns. */
const T3_RATE_MIN_ACTIVE_MS = 1000;
const T3_RATE_MIN_CALL_MS = 300;
const T3_RATE_BLOCKING_ITEMS = new Set([
  "command_execution", "dynamic_tool", "file_change", "web_search", "file_search", "subagent",
  "approval_request", "user_input_request", "secret_request", "compaction",
]);
const T3_RATE_MODEL_ITEMS = new Set([
  "reasoning", "assistant_message", "proposed_plan", "todo_list",
  "command_execution", "dynamic_tool", "file_change", "web_search", "file_search", "subagent",
]);

/**
 * Time inside [startMs, endMs] that was not blocked by a tool or by the user. A tool stops counting as
 * blocking once the model visibly produces something else, so background commands do not swallow the turn.
 */
export function t3ModelActiveMs(items, startMs, endMs) {
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) return 0;
  const modelStarts = [];
  for (const item of items) {
    if (!T3_RATE_MODEL_ITEMS.has(item?.type)) continue;
    const at = t3ParseTimestamp(item.startedAt);
    if (Number.isFinite(at)) modelStarts.push(at);
  }
  modelStarts.sort((a, b) => a - b);
  const blocked = [];
  for (const item of items) {
    if (!T3_RATE_BLOCKING_ITEMS.has(item?.type)) continue;
    const from = t3ParseTimestamp(item.startedAt);
    if (!Number.isFinite(from)) continue;
    let to = t3ParseTimestamp(item.completedAt);
    if (!Number.isFinite(to)) to = endMs;
    // Calls issued in the same batch start within a few hundred ms of each other.
    const next = modelStarts.find((at) => at > from + 500);
    if (next !== undefined && next < to) to = next;
    const a = Math.max(from, startMs);
    const b = Math.min(to, endMs);
    if (b > a) blocked.push([a, b]);
  }
  blocked.sort((a, b) => a[0] - b[0]);
  let total = 0;
  let covered = startMs;
  for (const [a, b] of blocked) {
    if (b <= covered) continue;
    total += b - Math.max(a, covered);
    covered = b;
  }
  return endMs - startMs - total;
}

/** Speed of one finished provider turn, or null when the data cannot support a figure. */
export function t3TurnOutputRate(turn, turnItems) {
  const sample = t3OutputSample(turn, turnItems);
  return sample ? sample.tokens * 1000 / sample.ms : null;
}

export function t3IsSuspectTurnUsage(turn, usage, items) {
  if (!usage || typeof usage !== "object") return false;
  const inp = usage.inputTokens;
  const cached = usage.cachedInputTokens;
  const out = usage.outputTokens;
  const reas = usage.reasoningTokens;
  if (Number.isFinite(inp) && inp > 0 && Number.isFinite(cached) && cached === inp) return true;
  if (
    Number.isFinite(out) &&
    out > 0 &&
    Number.isFinite(reas) &&
    reas === out &&
    Array.isArray(items) &&
    items.some(
      (it) =>
        (!turn?.id || !it?.providerTurnId || it.providerTurnId === turn.id) &&
        it?.type === "assistant_message" &&
        typeof it.text === "string" &&
        it.text.trim().length > 0
    )
  ) {
    return true;
  }
  return false;
}

function t3OutputSample(turn, turnItems) {
  if (!turn?.id || !Array.isArray(turnItems)) return null;
  const items = turnItems.filter((item) => item?.providerTurnId === turn.id);
  if (items.length === 0) return null;
  const usage = turn.turnTokenUsage;
  // Subagent tokens are billed to the parent turn but generated on their own clock.
  if (usage?.usageStatus !== "complete" || usage.hasSubagents || !Number.isFinite(usage.outputTokens)) return null;
  if (t3IsSuspectTurnUsage(turn, usage, items)) return null;
  const tokens = usage.outputTokens - (Number.isFinite(usage.otherUsage?.outputTokens) ? usage.otherUsage.outputTokens : 0);
  const ms = t3ModelActiveMs(items, t3ParseTimestamp(turn.startedAt), t3ParseTimestamp(turn.completedAt));
  return tokens > 0 && ms >= T3_RATE_MIN_ACTIVE_MS ? { tokens, ms, at: t3ParseTimestamp(turn.completedAt) } : null;
}

const t3TtftCache = new Map();
const t3LiveStepSamples = new Map();

function t3CacheSetBounded(map, key, val, limit) {
  if (map.has(key)) map.delete(key);
  map.set(key, val);
  while (map.size > limit) map.delete(map.keys().next().value);
}

function t3RecordTtft(turnId, ms) {
  if (!turnId || !Number.isFinite(ms) || ms <= 0 || ms > 5 * 60 * 1000) return;
  t3CacheSetBounded(t3TtftCache, turnId, ms, 128);
}

function t3RecordLiveSample(providerThreadId, sample) {
  if (!providerThreadId || !sample || !Number.isFinite(sample.tokens) || !Number.isFinite(sample.ms)) return;
  let arr = t3LiveStepSamples.get(providerThreadId);
  if (!arr) {
    arr = [];
    t3CacheSetBounded(t3LiveStepSamples, providerThreadId, arr, 64);
  }
  arr.push(sample);
  if (arr.length > 200) arr.splice(0, arr.length - 200);
}

export function t3CreateSpeedTracker() {
  return { turnKey: null, lastAt: null, lastUsage: null, tokens: 0, ms: 0, samples: [] };
}

/**
 * Speed of the running turn. `turn.tokenUsage` describes the latest model call, so calls are summed as they
 * arrive; a call whose starting point was not observed only sets the baseline for the next one.
 */
export function t3UpdateSpeedTracker(tracker, snapshot) {
  if (!snapshot) {
    Object.assign(tracker, t3CreateSpeedTracker());
    return null;
  }
  const { turn, turnKey, items } = snapshot;
  if (tracker.turnKey !== turnKey) Object.assign(tracker, t3CreateSpeedTracker(), { turnKey });
  const usage = turn.tokenUsage;
  const at = t3ParseTimestamp(usage?.updatedAt);
  const startMs = t3ParseTimestamp(turn.startedAt);
  if (Number.isFinite(usage?.outputTokens) && at >= startMs) {
    const signature = [usage.inputTokens, usage.cachedInputTokens, usage.outputTokens, usage.reasoningOutputTokens].join("|");
    if (signature !== tracker.lastUsage) {
      const toolFinished = items.some(
        (item) => T3_RATE_BLOCKING_ITEMS.has(item?.type) && t3ParseTimestamp(item.completedAt) < at
      );
      const from = tracker.lastAt ?? (toolFinished ? null : startMs);
      if (from !== null && usage.outputTokens > 0) {
        const ms = t3ModelActiveMs(items, from, at);
        if (ms >= T3_RATE_MIN_CALL_MS) {
          tracker.tokens += usage.outputTokens;
          tracker.ms += ms;
          const sample = { turnId: turn.id ?? turnKey, tokens: usage.outputTokens, ms, at };
          if (!Array.isArray(tracker.samples)) tracker.samples = [];
          tracker.samples.push(sample);
          if (tracker.samples.length > 200) tracker.samples.splice(0, tracker.samples.length - 200);
          if (turn.providerThreadId) t3RecordLiveSample(turn.providerThreadId, sample);
        }
      }
      tracker.lastAt = at;
      tracker.lastUsage = signature;
    }
  }
  if (tracker.ms < T3_RATE_MIN_ACTIVE_MS) return null;
  const streaming = items.some(
    (item) => (item?.type === "assistant_message" || item?.type === "reasoning") && item.streaming === true
  );
  return { value: (tracker.tokens * 1000) / tracker.ms, active: streaming, idle: !streaming };
}

/**
 * Classify a speed-tier option (or id/label string) into "standard", "fast", or "ultrafast".
 * Checks "ultrafast" before "fast" so substring /fast/ never shadows "ultrafast".
 */
export function t3ClassifySpeedTier(choice) {
  const id = typeof choice === "string" ? choice : String(choice?.id ?? "");
  const label = typeof choice === "string" ? choice : String(choice?.label ?? "");
  const normId = id.trim().toLowerCase();
  const normLabel = label.trim().toLowerCase();
  if (
    normId === "ultrafast" ||
    /\bultra[-_\s]?fast\b/i.test(normId) ||
    /\bultra[-_\s]?fast\b/i.test(normLabel) ||
    /极速/.test(normLabel)
  ) {
    return "ultrafast";
  }
  if (
    normId === "fast" ||
    normId === "priority" ||
    /\bfast\b/i.test(normId) ||
    /\bfast\b/i.test(normLabel) ||
    /快速/.test(normLabel)
  ) {
    return "fast";
  }
  return "standard";
}

/**
 * Normalize speed-tier options from either a `serviceTier` select descriptor
 * or a boolean `fastMode` toggle so 2-tier models stay 2-tier and 3-tier
 * models expose Standard / Fast / Ultrafast uniformly.
 */
export function t3ResolveSpeedOptions({ speedSelect, fastToggle, curSpeedVal, choices, isZh = false }) {
  const list = speedSelect && Array.isArray(choices) ? choices : [];
  if (speedSelect && list.length > 0) {
    return list.map((ch) => ({
      id: ch.id,
      label: ch.label || ch.id,
      tier: t3ClassifySpeedTier(ch),
      description: ch.description || null,
      boolValue: null,
      isSelected: ch.id === curSpeedVal,
    }));
  }
  if (fastToggle) {
    const isFast = fastToggle.currentValue === true;
    return [
      {
        id: "standard",
        label: isZh ? "标准" : "Standard",
        tier: "standard",
        description: null,
        boolValue: false,
        isSelected: !isFast,
      },
      {
        id: "fast",
        label: isZh ? "快速" : "Fast",
        tier: "fast",
        description: null,
        boolValue: true,
        isSelected: isFast,
      },
    ];
  }
  return [];
}

export function t3ApplyProviderOrder(entries, order) {
  const rank = new Map((order || []).map((id, i) => [id, i]));
  return entries
    .map((entry, i) => ({ entry, at: rank.get(entry.instanceId) ?? rank.size + i }))
    .sort((a, b) => a.at - b.at)
    .map((item) => item.entry);
}

export function t3MoveProvider(order, fromId, toId) {
  const from = order.indexOf(fromId);
  const to = order.indexOf(toId);
  if (from < 0 || to < 0 || from === to) return order;
  const next = order.slice();
  next.splice(from, 1);
  next.splice(to, 0, fromId);
  return next;
}

const T3_PROVIDER_ORDER_KEY = "t3e-provider-order";
const T3_RING_ACCENT = "var(--app-theme-accent, currentColor)";

function t3EnsureEnhancerStyles() {
  if (typeof document === "undefined" || !document.head) return;
  const styleId = "t3-enhancer-rings-style-v4";
  if (document.getElementById(styleId)) return;
  const elStyle = document.createElement("style");
  elStyle.id = styleId;
  elStyle.textContent = `
    /* 浮层统一规格：288px 宽、14px 圆角、8px 页边距；行与内嵌框 8px 圆角；字号 13 / 12，大数字 15 */
    [data-slot="popover-popup"]:has(.t3e-card),
    [data-slot="popover-popup"]:has(.t3e-plus-panel) {
      border-radius: 14px !important;
      padding: 0 !important;
    }
    [data-slot="popover-popup"]:has(.t3e-card)::before,
    [data-slot="popover-popup"]:has(.t3e-plus-panel)::before {
      border-radius: 14px !important;
    }
    [data-slot="popover-popup"]:has(.t3e-card) > [data-slot="popover-viewport"],
    [data-slot="popover-popup"]:has(.t3e-plus-panel) > [data-slot="popover-viewport"] {
      padding: 0 !important;
      --viewport-inline-padding: 0px !important;
    }
    .t3e-card {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 288px;
      max-width: calc(100vw - 32px);
      padding: 8px;
      color: var(--foreground);
      font-size: 13px;
      line-height: 18px;
    }
    .t3e-card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 24px;
      padding: 0 8px;
    }
    .t3e-card-title { margin: 0; font-size: 13px; line-height: 18px; font-weight: 600; color: var(--foreground); }
    .t3e-card-meta { font-size: 12px; line-height: 16px; color: var(--muted-foreground); }
    .t3e-card-section { padding-top: 8px; border-top: 1px solid var(--border); }
    .t3e-card-row { padding: 6px 8px; }

    /* 统一尺寸约定：底栏主圆钮 30px (+17px)、底栏胶囊 28px (圆角 8px)、模型触发器 32px、菜单与弹出图标 15px (1.35px 线宽) */
    .t3e-plus-btn {
      width: 30px;
      height: 30px;
      border: 0;
      border-radius: 9999px;
      background-color: transparent;
      box-shadow: none !important;
      color: var(--muted-foreground);
      transition: background-color 140ms ease, color 140ms ease, transform 110ms ease;
    }
    .t3e-plus-btn:hover {
      background-color: rgba(0, 0, 0, 0.06);
      color: var(--foreground);
      transform: scale(1.05);
    }
    .t3e-plus-btn[data-popup-open],
    .t3e-plus-btn:active {
      background-color: rgba(0, 0, 0, 0.095);
      color: var(--foreground);
    }
    .t3e-plus-btn:active {
      transform: scale(0.92);
    }
    .dark .t3e-plus-btn {
      background-color: transparent;
      color: var(--muted-foreground);
    }
    .dark .t3e-plus-btn:hover {
      background-color: rgba(255, 255, 255, 0.09);
      color: var(--foreground);
    }
    .dark .t3e-plus-btn[data-popup-open],
    .dark .t3e-plus-btn:active {
      background-color: rgba(255, 255, 255, 0.14);
      color: var(--foreground);
    }
    .t3e-plus-panel {
      display: flex;
      width: min(460px, calc(100vw - 32px));
      max-height: min(440px, 62dvh);
      flex-direction: column;
      color: var(--foreground);
    }
    .t3e-plus-search-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-bottom: 1px solid var(--border);
    }
    .t3e-plus-search-icon {
      width: 14px !important;
      height: 14px !important;
      flex-shrink: 0;
      color: var(--muted-foreground);
      opacity: 0.72;
    }
    .t3e-plus-search-wrap .t3e-model-search {
      height: 28px;
      padding: 0 4px;
      border: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
      font-size: 13px;
    }
    .t3e-plus-list {
      display: flex;
      flex: 1 1 auto;
      min-height: 0;
      flex-direction: column;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 8px;
      gap: 1px;
    }
    .t3e-plus-sec {
      padding: 8px 8px 4px;
      font-size: 12px;
      line-height: 16px;
      font-weight: 500;
      color: var(--muted-foreground);
    }
    .t3e-plus-sec:first-child {
      padding-top: 3px;
    }
    .t3e-plus-empty-hint {
      padding: 6px 8px;
      font-size: 13px;
      line-height: 18px;
      color: var(--muted-foreground);
      opacity: 0.78;
    }
    .t3e-plus-footer {
      display: flex;
      align-items: center;
      padding: 8px 16px;
      border-top: 1px solid var(--border);
      font-size: 12px;
      line-height: 16px;
      color: var(--muted-foreground);
      opacity: 0.85;
      user-select: none;
      flex-shrink: 0;
    }
    .t3e-row[data-active="true"] {
      background-color: rgba(0, 0, 0, 0.06);
    }
    .dark .t3e-row[data-active="true"] {
      background-color: rgba(255, 255, 255, 0.095);
    }
    .t3e-menu-row[data-active="true"] .t3e-menu-icon-slot {
      color: var(--foreground);
    }
    .t3e-plus-tag {
      flex-shrink: 0;
      font-size: 12px;
      line-height: 16px;
      color: var(--muted-foreground);
      opacity: 0.78;
    }
    .t3e-plus-btn svg,
    .t3e-plus-btn svg.lucide {
      width: 17px !important;
      height: 17px !important;
      stroke-width: 1.65px !important;
      flex-shrink: 0;
    }
    .t3e-plus-btn svg :is(path, line, circle, rect, polyline, polygon) {
      vector-effect: non-scaling-stroke !important;
    }

    /* 底栏胶囊控件：与 4 Neon High 按钮完全同款的 8px 圆角柔和灰底纹 */
    .t3e-pill {
      height: 28px;
      padding: 0 8px;
      border-radius: 8px;
      font-size: 13px;
      line-height: 1;
      color: var(--foreground);
      background-color: transparent;
      transition: background-color 140ms ease, color 140ms ease;
    }
    .t3e-pill:hover,
    .t3e-pill:focus-visible,
    .t3e-pill[data-popup-open] {
      background-color: rgba(0, 0, 0, 0.06);
      color: var(--foreground);
    }
    .t3e-pill:active {
      background-color: rgba(0, 0, 0, 0.095);
    }
    .dark .t3e-pill:hover,
    .dark .t3e-pill:focus-visible,
    .dark .t3e-pill[data-popup-open] {
      background-color: rgba(255, 255, 255, 0.095);
      color: var(--foreground);
    }
    .dark .t3e-pill:active {
      background-color: rgba(255, 255, 255, 0.14);
    }

    /* 菜单条目 & 右侧详情行：统一 8px 圆角柔和底纹 */
    .t3e-row {
      border-radius: 8px;
      background-color: transparent;
      text-decoration: none !important;
      transition: background-color 140ms ease, color 140ms ease, transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-row:active:not(:disabled) {
      transform: scale(0.985);
    }
    .t3e-row * {
      text-decoration: none !important;
    }
    .t3e-active-badge {
      padding: 1px 5px;
      border-radius: 9999px;
      font-size: 12px;
      line-height: 16px;
      font-weight: 500;
      background-color: var(--cx-accent-soft, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 14%, transparent));
      color: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7)));
    }
    .dark .t3e-active-badge {
      background-color: var(--cx-accent-soft, color-mix(in srgb, var(--primary, #60a5fa) 18%, transparent));
      color: var(--cx-accent, var(--primary, #60a5fa));
    }
    .t3e-row:hover,
    .t3e-row:focus-visible,
    .t3e-row[data-popup-open] {
      background-color: rgba(0, 0, 0, 0.06);
    }
    .t3e-row:active {
      background-color: rgba(0, 0, 0, 0.095);
    }
    .dark .t3e-row:hover,
    .dark .t3e-row:focus-visible,
    .dark .t3e-row[data-popup-open] {
      background-color: rgba(255, 255, 255, 0.095);
      color: var(--foreground);
    }
    .dark .t3e-row:active {
      background-color: rgba(255, 255, 255, 0.14);
    }

    /* 菜单内图标统一锁定：15px 尺寸 + 1.35px 等物理线宽 */
    .t3e-menu-row {
      min-height: 32px;
      padding: 6px 8px;
      gap: 8px;
    }
    .t3e-menu-icon-slot {
      width: 18px;
      height: 18px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--muted-foreground);
      transition: color 140ms ease;
    }
    .t3e-menu-row:hover .t3e-menu-icon-slot {
      color: var(--foreground);
    }
    .t3e-menu-icon,
    .t3e-menu-icon-slot svg,
    .t3e-menu-icon-slot svg.lucide {
      width: 15px !important;
      height: 15px !important;
      stroke-width: 1.35px !important;
      stroke-linecap: round !important;
      stroke-linejoin: round !important;
      flex-shrink: 0;
    }
    .t3e-menu-icon-slot svg :is(path, circle, rect, line, polyline, polygon, ellipse) {
      vector-effect: non-scaling-stroke !important;
    }

    .t3e-detail-row {
      min-height: 48px;
      padding: 6px 10px;
      gap: 12px;
    }

    .t3e-text-125 {
      font-size: 13px;
      line-height: 18px;
    }
    .t3e-text-115 {
      font-size: 12px;
      line-height: 16px;
    }

    .t3e-context-card {
      --t3e-context-secondary: color-mix(in srgb, var(--muted-foreground) 82%, var(--foreground));
      max-height: min(500px, var(--available-height, calc(100vh - 32px)));
      overflow-y: auto;
      overscroll-behavior: contain;
    }
    .t3e-context-title {
      margin: 0;
      padding: 3px 8px;
      font-size: 13px;
      font-weight: 600;
      line-height: 18px;
    }
    .t3e-context-meter {
      display: grid;
      gap: 8px;
      padding: 8px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: color-mix(in srgb, var(--muted) 68%, transparent);
    }
    .t3e-context-meter-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      column-gap: 10px;
    }
    .t3e-context-meter-value {
      font-size: 15px;
      font-weight: 600;
      line-height: 20px;
      letter-spacing: 0;
      font-variant-numeric: tabular-nums;
    }
    .t3e-context-track {
      position: relative;
      height: 5px;
      overflow: hidden;
      border-radius: 99px;
      background: color-mix(in srgb, var(--muted-foreground) 22%, transparent);
    }
    .t3e-context-fill {
      height: 100%;
      border-radius: inherit;
    }
    .t3e-context-threshold { position: absolute; inset-block: 0; width: 1px; background: var(--foreground); opacity: .6; }
    .t3e-context-metrics {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .t3e-context-metric {
      min-width: 0;
      display: grid;
      gap: 3px;
      padding: 8px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: color-mix(in srgb, var(--muted) 35%, transparent);
    }
    .t3e-context-label,
    .t3e-context-unit {
      color: var(--t3e-context-secondary);
      font-size: 12px;
      line-height: 16px;
    }
    .t3e-context-card > * { flex: none; }
    .t3e-context-metric-value {
      overflow-wrap: anywhere;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      font-size: 13px;
      line-height: 18px;
      letter-spacing: 0;
    }
    .t3e-context-unit { margin-inline-start: 3px; font-weight: 500; }
    .t3e-context-metric[data-missing="true"] .t3e-context-metric-value { color: var(--t3e-context-secondary); }
    .t3e-ctx-speed {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-variant-numeric: tabular-nums;
      color: var(--foreground);
    }
    .t3e-ctx-speed[data-idle="true"] {
      color: var(--muted-foreground);
    }
    .t3e-ctx-speed-dot {
      width: 5px;
      height: 5px;
      border-radius: 9999px;
      background-color: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7)));
      flex-shrink: 0;
    }
    .dark .t3e-ctx-speed-dot {
      background-color: var(--cx-accent, var(--primary, #60a5fa));
    }
    .t3e-context-section {
      display: grid;
      gap: 3px;
      padding: 8px 8px 0;
      border-top: 1px solid var(--border);
    }
    .t3e-context-section-label { font-size: 12px; font-weight: 600; color: var(--t3e-context-secondary); }
    .t3e-context-section .text-muted-foreground { color: var(--t3e-context-secondary); }

    /* ChatGPT 风格推理强度滑块 & Harness 快切样式 */
    .t3e-effort-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 4px;
    }
    .t3e-effort-title {
      color: var(--cx-accent, #0052a3);
    }
    .dark .t3e-effort-title {
      color: var(--cx-accent, #93c5fd);
    }
    .t3e-effort-heading {
      font-size: 15px;
      line-height: 20px;
    }
    .t3e-effort-switch-btn {
      display: flex;
      min-width: 116px;
      max-width: 168px;
      flex: 0 1 auto;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1px;
      padding: 2px 12px 4px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      cursor: pointer;
      outline: none !important;
      box-shadow: none !important;
      transition: background-color 140ms ease, transform 100ms ease;
    }
    .t3e-effort-switch-btn:hover {
      background-color: rgba(0, 0, 0, 0.055);
    }
    .t3e-effort-switch-btn:active {
      background-color: rgba(0, 0, 0, 0.09);
      transform: scale(0.965);
    }
    .dark .t3e-effort-switch-btn:hover {
      background-color: rgba(255, 255, 255, 0.09);
    }
    .dark .t3e-effort-switch-btn:active {
      background-color: rgba(255, 255, 255, 0.14);
      transform: scale(0.965);
    }
    .t3e-effort-switch-btn:focus:not(:focus-visible),
    .t3e-icon-btn:focus:not(:focus-visible),
    .t3e-speed-opt:focus:not(:focus-visible),
    .t3e-pill:focus:not(:focus-visible),
    .t3e-perm-btn:focus:not(:focus-visible),
    .t3e-perm-opt:focus:not(:focus-visible),
    .t3e-row:focus:not(:focus-visible),
    .t3e-harness-chip:focus:not(:focus-visible),
    .t3e-slider-track:focus:not(:focus-visible),
    .t3e-plus-btn:focus:not(:focus-visible) {
      outline: none !important;
      box-shadow: none !important;
    }
    .t3e-effort-switch-btn:focus-visible,
    .t3e-icon-btn:focus-visible,
    .t3e-pill:focus-visible,
    .t3e-perm-btn:focus-visible,
    .t3e-perm-opt:focus-visible,
    .t3e-row:focus-visible,
    .t3e-harness-chip:focus-visible,
    .t3e-slider-track:focus-visible,
    .t3e-plus-btn:focus-visible {
      outline: none !important;
      box-shadow: 0 0 0 2px var(--cx-accent-soft, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 28%, transparent)) !important;
    }
    .t3e-effort-model-sub {
      display: inline-flex;
      max-width: 100%;
      align-items: center;
      justify-content: center;
      gap: 2px;
      font-size: 12px;
      line-height: 16px;
      color: var(--muted-foreground);
      transition: color 140ms ease;
    }
    .t3e-effort-model-sub .t3e-chev {
      transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-effort-switch-btn:hover .t3e-effort-model-sub {
      color: var(--foreground);
    }
    .t3e-effort-switch-btn:hover .t3e-effort-model-sub .t3e-chev {
      transform: translateX(2px);
    }
    .t3e-effort-heading {
      color: #0052a3;
      transition: color 220ms ease;
    }
    .dark .t3e-effort-heading {
      color: #93c5fd;
    }
    .t3e-effort-card[data-tier="max"] .t3e-effort-heading {
      color: #7c3aed;
    }
    .dark .t3e-effort-card[data-tier="max"] .t3e-effort-heading {
      color: #c4b5fd;
    }
    .t3e-effort-card[data-tier="cosmic"] .t3e-effort-heading {
      color: #5b21b6;
    }
    .dark .t3e-effort-card[data-tier="cosmic"] .t3e-effort-heading {
      color: #d8b4fe;
    }
    .t3e-effort-warn-wrap {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      margin: -6px 0;
      transition: grid-template-rows 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease, margin 240ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-effort-warn-wrap[data-open="true"] {
      grid-template-rows: 1fr;
      opacity: 1;
      margin: -4px 0 0;
    }
    .t3e-effort-warn {
      overflow: hidden;
      text-align: center;
      font-size: 11.5px;
      line-height: 16px;
      color: var(--muted-foreground);
    }
    /* 24px 轨道配 28px 凸出纯白浮球与 28px 独立 ∞ 按钮 */
    .t3e-slider-row {
      position: relative;
      display: flex;
      align-items: center;
      gap: 8px;
      height: 28px;
      margin: 0 8px;
    }
    .t3e-slider-track {
      position: relative;
      flex: 1 1 auto;
      min-width: 0;
      height: 24px;
      border-radius: 12px;
      background-color: rgba(0, 0, 0, 0.09);
      box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.08);
      cursor: pointer;
      touch-action: none;
      user-select: none;
      overflow: visible;
      transition: background-color 140ms ease;
    }
    .t3e-slider-track:hover:not([aria-disabled="true"]) {
      background-color: rgba(0, 0, 0, 0.11);
    }
    .dark .t3e-slider-track {
      background-color: rgba(255, 255, 255, 0.13);
      box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.12);
    }
    .dark .t3e-slider-track:hover:not([aria-disabled="true"]) {
      background-color: rgba(255, 255, 255, 0.16);
    }
    .t3e-slider-fill {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      z-index: 1;
      overflow: hidden;
      border-radius: 12px 0 0 12px;
      background: #0285ff;
      pointer-events: none;
      transition: opacity 90ms ease;
    }
    .t3e-slider-fill[data-empty="true"] { opacity: 0; }
    /* 固定画布尺寸，填充长度交给外层裁切。缺少 WebGL 时保留同一层渐变。 */
    .t3e-slider-stars,
    .t3e-fast-motes {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
    }
    .t3e-slider-fill-ultra {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: var(--t3e-aurora-w, 100%);
      border-radius: inherit;
      pointer-events: none;
      --t3e-fill-tint: 0;
      background: linear-gradient(90deg, #3c6ffc, #924ff7 55%, #6a5ef9);
      isolation: isolate;
      opacity: 0;
      transition: opacity 150ms ease;
      overflow: hidden;
    }
    .t3e-slider-fill-ultra::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, #3f226a 0% 20%, #532d8d 43%, #3f226a 65% 84%, #532d8d 100%);
      opacity: var(--t3e-fill-tint);
    }
    .t3e-aurora-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      mix-blend-mode: luminosity;
      opacity: calc(1 - 0.28 * var(--t3e-fill-tint));
      pointer-events: none;
    }
    .t3e-slider-stars {
      opacity: 0;
      transition: opacity 260ms ease;
      z-index: 3;
    }
    .t3e-slider-row[data-orbit-live="true"] .t3e-slider-stars,
    .t3e-slider-row:not([data-orbit-live="true"]) .t3e-orbit-canvas {
      display: none;
    }
    .t3e-star {
      position: absolute;
      width: var(--r, 2.5px);
      height: var(--r, 2.5px);
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.84);
      box-shadow: 0 0 5px rgba(255, 255, 255, 0.48);
      pointer-events: none;
      animation: t3e-star-wander var(--wd, 3.4s) ease-in-out var(--dl, 0s) infinite alternate, t3e-star-twinkle var(--td, 2.4s) ease-in-out var(--dl, 0s) infinite;
    }
    .t3e-orbit-canvas {
      position: absolute;
      left: 0;
      top: 50%;
      width: 100%;
      height: 24px;
      transform: translateY(-50%);
      pointer-events: none;
      z-index: 3;
      color: rgba(110, 115, 125, 0.52);
    }
    .dark .t3e-orbit-canvas {
      color: rgba(212, 212, 218, 0.52);
    }
    .t3e-fast-motes {
      overflow: hidden;
      z-index: 4;
    }
    .t3e-fast-mote-path {
      position: absolute;
      inset-inline: 0;
      height: 0;
      opacity: 0;
      will-change: transform;
      animation: t3e-fast-stream var(--fd, 1.6s) linear var(--fdel, 0s) infinite;
    }
    .t3e-fast-mote {
      position: absolute;
      left: 0;
      top: 0;
      width: var(--r, 2.6px);
      height: var(--r, 2.6px);
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.82);
      box-shadow: 0 0 5px rgba(255, 255, 255, 0.45);
      transform: translate(-50%, -50%) scale(var(--sc, 0.85));
    }
    .t3e-slider-track[data-warm="true"] .t3e-slider-stars {
      opacity: 0.56;
    }
    .t3e-slider-track[data-max="true"] .t3e-slider-fill-ultra,
    .t3e-slider-track[data-cosmic="true"] .t3e-slider-fill-ultra {
      opacity: 1;
    }
    .t3e-slider-track[data-reveal="true"] .t3e-slider-fill-ultra {
      mask-image: linear-gradient(90deg, transparent calc(50% - 120px), #000 50%);
      mask-size: 200% 100%;
      mask-position: 100% 0;
      animation: t3e-ultra-sweep 2s ease both;
    }
    .t3e-slider-track[data-max="true"] .t3e-slider-stars {
      opacity: 0.9;
    }
    .t3e-slider-track[data-cosmic="true"] .t3e-slider-stars {
      opacity: 1;
    }
    /* 白球自带 3px 扩展热区与悬停/按压 32/28 = 1.1429× 缩放 */
    .t3e-slider-thumb {
      position: absolute;
      top: 50%;
      width: 28px;
      height: 28px;
      border-radius: 9999px;
      background-color: #ffffff;
      border: 0.5px solid rgba(0, 0, 0, 0.16);
      box-shadow: 0 0 2px #0000001a;
      transform: translate(-50%, -50%) scale(1);
      transition: transform 150ms ease;
      pointer-events: auto;
      cursor: grab;
      z-index: 4;
    }
    .t3e-slider-thumb::before {
      content: "";
      position: absolute;
      inset: -3px;
      border-radius: 9999px;
    }
    .dark .t3e-slider-thumb {
      border-color: rgba(255, 255, 255, 0.22);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.42);
    }
    .t3e-slider-track:not([aria-disabled="true"]) .t3e-slider-thumb:hover,
    .t3e-slider-track[data-pointer-down="true"] .t3e-slider-thumb,
    .t3e-slider-track[data-dragging="true"] .t3e-slider-thumb {
      transform: translate(-50%, -50%) scale(1.1429);
    }
    .t3e-slider-track[data-dragging="true"] .t3e-slider-thumb {
      cursor: grabbing;
    }
    /* 双圆实时 17 点液滴 Metaball SVG（与白球/∞圆钮共享同一轮廓与投影，零内部接缝） */
    .t3e-lenses-svg {
      position: absolute;
      right: 0;
      top: 50%;
      width: 28px;
      height: 28px;
      transform: translateY(-50%);
      overflow: visible;
      pointer-events: none;
      z-index: 4;
      fill: #ffffff;
      stroke: rgba(0, 0, 0, 0.16);
      stroke-width: 0.5px;
      --lift: 0;
      --shadow: rgba(0, 0, 0, 0.14);
      filter: drop-shadow(0 calc(1px * var(--lift)) calc(3px * var(--lift)) var(--shadow));
      opacity: 0;
    }
    .dark .t3e-lenses-svg {
      stroke: rgba(255, 255, 255, 0.24);
      --shadow: rgba(0, 0, 0, 0.44);
    }
    .t3e-slider-row[data-lenses="true"] .t3e-lenses-svg {
      opacity: 1;
    }
    .t3e-slider-row[data-lenses="true"] .t3e-slider-thumb {
      opacity: 0 !important;
      transition: none !important;
    }
    .t3e-slider-row[data-lenses="true"] .t3e-cosmic-btn {
      background-color: transparent !important;
      border-color: transparent !important;
      box-shadow: none !important;
      transition: color 120ms ease !important;
    }
    .t3e-cosmic-btn {
      position: relative;
      z-index: 5;
      flex: none;
      width: 28px;
      height: 28px;
      padding: 0;
      border-radius: 9999px;
      border: 0.5px solid rgba(0, 0, 0, 0.16);
      background-color: #ffffff;
      color: rgba(24, 24, 27, 0.6);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      touch-action: none;
      outline: none;
      transition: color 140ms linear;
    }
    .dark .t3e-cosmic-btn {
      border-color: rgba(255, 255, 255, 0.2);
      background-color: #ffffff;
      color: rgba(24, 24, 27, 0.68);
    }
    .t3e-cosmic-btn > svg { pointer-events: none; }
    .t3e-cosmic-btn[data-checked="true"],
    .dark .t3e-cosmic-btn[data-checked="true"] {
      border-color: transparent;
      background-color: transparent;
      color: #5b21b6;
    }
    .t3e-cosmic-btn:disabled { opacity: 0.42; cursor: not-allowed; }
    .t3e-infinity-ink {
      stroke: #5b21b6;
      stroke-dasharray: 100 100;
      stroke-dashoffset: 100;
      visibility: hidden;
    }
    /* Ultra 落点 16 粒双环柔光紫星点舒展爆散（z-index 位于白球下方，从纯白球边缘背后绽出） */
    .t3e-max-burst {
      display: none;
      position: absolute;
      left: calc(100% - 13px);
      top: 50%;
      width: 0;
      height: 0;
      pointer-events: none;
      z-index: 3;
    }
    .t3e-slider-track[data-burst="true"] .t3e-max-burst { display: block; }
    .t3e-max-spark {
      position: absolute;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #924ff7;
      animation: t3e-sparkle-out 620ms cubic-bezier(0.25, 1, 0.5, 1) var(--delay) both;
    }
    .t3e-max-spark:nth-child(4n+3) { background: #7859f8; }
    .t3e-max-spark:nth-child(4n+1):not(:first-child) { background: #6460fa; }
    @keyframes t3e-ultra-sweep {
      from { mask-position: 0 0; }
      to { mask-position: 100% 0; }
    }
    @keyframes t3e-sparkle-out {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.25); }
      22% { opacity: 1; transform: translate(-50%, -50%) scale(1.28); }
      100% { opacity: 0; transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(0.55); }
    }
    @keyframes t3e-star-twinkle {
      0%, 100% { opacity: var(--o, 0.78); }
      50% { opacity: calc(var(--o, 0.78) * 0.24); }
    }
    @keyframes t3e-star-wander {
      0% { transform: translate(-50%, -50%) translate(0px, 0px) scale(var(--sc, 0.85)); }
      50% { transform: translate(-50%, -50%) translate(var(--wx, 4px), var(--wy, -3px)) scale(calc(var(--sc, 0.85) * 1.16)); }
      100% { transform: translate(-50%, -50%) translate(calc(var(--wx, 4px) * -0.7), calc(var(--wy, -3px) * -0.8)) scale(calc(var(--sc, 0.85) * 0.78)); }
    }
    @keyframes t3e-fast-stream {
      0% { opacity: 0; transform: translateX(100%); }
      8% { opacity: var(--o, 0.8); transform: translateX(92%); }
      92% { opacity: var(--o, 0.8); transform: translateX(8%); }
      100% { opacity: 0; transform: translateX(0%); }
    }
    @keyframes t3e-eff-blur-in {
      0% { opacity: 0; filter: blur(4px); transform: scale(0.96); }
      100% { opacity: 1; filter: blur(0); transform: scale(1); }
    }
    @keyframes t3e-eff-blur-out {
      0% { opacity: 1; filter: blur(0); transform: scale(1); }
      100% { opacity: 0; filter: blur(4px); transform: scale(0.94); }
    }
    .t3e-eff-morph-wrap {
      position: relative;
      display: inline-grid;
      align-items: center;
      overflow: visible;
    }
    .t3e-eff-in {
      grid-area: 1 / 1;
      animation: t3e-eff-blur-in 190ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .t3e-eff-out {
      grid-area: 1 / 1;
      pointer-events: none;
      animation: t3e-eff-blur-out 160ms ease both;
    }
    @keyframes t3e-bolt-pop {
      0% { transform: scale(1) rotate(0deg); }
      38% { transform: scale(1.26) rotate(-10deg); }
      100% { transform: scale(1) rotate(0deg); }
    }
    @keyframes t3e-reset-spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(-360deg); }
    }
    .t3e-bolt-pop { animation: t3e-bolt-pop 280ms cubic-bezier(0.22, 1, 0.36, 1); }
    .t3e-reset-spin { animation: t3e-reset-spin 380ms cubic-bezier(0.22, 1, 0.36, 1); }
    .t3e-icon-btn:active:not(:disabled):not([aria-disabled="true"]) { transform: scale(0.88); }
    .t3e-icon-btn[data-dirty="false"] { opacity: 0.38; }
    .t3e-icon-btn[data-dirty="false"]:hover:not(:disabled):not([aria-disabled="true"]) { opacity: 0.78; }
    @media (prefers-reduced-motion: reduce) {
      .t3e-slider-fill-ultra,
      .t3e-star,
      .t3e-fast-mote-path,
      .t3e-max-spark,
      .t3e-eff-in,
      .t3e-eff-out,
      .t3e-bolt-pop,
      .t3e-reset-spin {
        animation: none !important;
      }
      .t3e-effort-warn-wrap,
      .t3e-slider-track,
      .t3e-slider-fill,
      .t3e-slider-fill-ultra,
      .t3e-slider-stars,
      .t3e-slider-thumb,
      .t3e-cosmic-btn {
        transition: none !important;
      }
    }
    .t3e-icon-btn {
      width: 30px;
      height: 30px;
      margin-top: 0;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: transparent;
      color: var(--muted-foreground);
      transition: background-color 140ms ease, color 140ms ease, opacity 140ms ease, transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-icon-btn:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: rgba(0, 0, 0, 0.055);
      color: var(--foreground);
      transform: scale(1.06);
    }
    .dark .t3e-icon-btn {
      background-color: transparent;
    }
    .dark .t3e-icon-btn:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: rgba(255, 255, 255, 0.10);
      color: var(--foreground);
      transform: scale(1.06);
    }
    .t3e-icon-btn[data-active="true"] {
      background-color: transparent;
      color: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7)));
    }
    .t3e-icon-btn[data-active="true"]:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: var(--cx-accent-soft, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 14%, transparent));
      color: var(--cx-accent-hover, var(--primary, #1d4ed8));
    }
    .dark .t3e-icon-btn[data-active="true"] {
      background-color: transparent;
      color: var(--cx-accent, var(--primary, #60a5fa));
    }
    .dark .t3e-icon-btn[data-active="true"]:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: var(--cx-accent-soft, color-mix(in srgb, var(--primary, #60a5fa) 18%, transparent));
      color: var(--cx-accent-hover, var(--primary, #93c5fd));
    }
    .t3e-icon-btn[data-speed-tier="ultrafast"] {
      background-color: transparent;
      color: #7c3aed;
    }
    .t3e-icon-btn[data-speed-tier="ultrafast"]:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: rgba(124, 58, 237, 0.14);
      color: #6d28d9;
    }
    .dark .t3e-icon-btn[data-speed-tier="ultrafast"] {
      background-color: transparent;
      color: #a78bfa;
    }
    .dark .t3e-icon-btn[data-speed-tier="ultrafast"]:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: rgba(167, 139, 250, 0.18);
      color: #c4b5fd;
    }
    .t3e-fast-inline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-inline-end: -1px;
      color: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7)));
      flex-shrink: 0;
    }
    .dark .t3e-fast-inline {
      color: var(--cx-accent, var(--primary, #60a5fa));
    }
    .t3e-fast-inline[data-speed-tier="ultrafast"] {
      color: #7c3aed;
    }
    .dark .t3e-fast-inline[data-speed-tier="ultrafast"] {
      color: #a78bfa;
    }
    .t3e-mode-row {
      display: flex;
      width: 100%;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border: 0;
      text-align: left;
      cursor: pointer;
    }
    .t3e-mode-row:disabled { opacity: 0.45; cursor: not-allowed; }
    .t3e-mode-text { display: flex; min-width: 0; flex-direction: column; }
    .t3e-mode-title { font-weight: 500; color: var(--foreground); }
    .t3e-switch {
      position: relative;
      flex: none;
      width: 30px;
      height: 18px;
      border-radius: 9999px;
      background: color-mix(in srgb, var(--muted-foreground) 30%, transparent);
      transition: background-color 140ms ease;
    }
    .t3e-switch::after {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 14px;
      height: 14px;
      border-radius: 9999px;
      background: #fff;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
      transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), width 120ms ease;
    }
    .t3e-mode-row:active:not(:disabled) .t3e-switch::after { width: 17px; }
    .t3e-mode-row[data-checked="true"]:active:not(:disabled) .t3e-switch::after { transform: translateX(9px); }
    .t3e-mode-row[data-checked="true"] .t3e-switch {
      background: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7)));
    }
    .t3e-mode-row[data-checked="true"] .t3e-switch::after { transform: translateX(12px); }
    .t3e-speed-group {
      display: flex;
      align-items: center;
      gap: 2px;
      margin: 0 8px;
      padding: 2px;
      border-radius: 8px;
      background-color: rgba(0, 0, 0, 0.055);
    }
    .dark .t3e-speed-group {
      background-color: rgba(255, 255, 255, 0.08);
    }
    .t3e-speed-opt {
      display: inline-flex;
      flex: 1 1 auto;
      min-width: 0;
      height: 25px;
      padding: 0 7px;
      border: 0;
      border-radius: 6px;
      align-items: center;
      justify-content: center;
      gap: 4px;
      background: transparent;
      color: var(--muted-foreground);
      font-size: 12px;
      font-weight: 500;
      line-height: 1;
      white-space: nowrap;
      cursor: pointer;
      outline: none !important;
      box-shadow: none !important;
      transition: background-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
    }
    /* Keep the compact speed group when the theme styles generic popover radios. */
    .t3e-speed-group [role="radio"].t3e-speed-opt {
      min-height: 0 !important;
      padding: 0 7px !important;
      gap: 4px !important;
      font-size: 12px !important;
      line-height: 1 !important;
    }
    .t3e-speed-opt:hover:not(:disabled) {
      color: var(--foreground);
    }
    .t3e-speed-opt[data-checked="true"] {
      background-color: var(--background);
      color: var(--foreground);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.05) !important;
    }
    .dark .t3e-speed-opt[data-checked="true"] {
      background-color: rgba(255, 255, 255, 0.14);
      color: var(--foreground);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28) !important;
    }
    .t3e-speed-opt[data-speed-tier="fast"][data-checked="true"] {
      color: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7)));
      background-color: var(--cx-accent-soft, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 14%, var(--background)));
    }
    .dark .t3e-speed-opt[data-speed-tier="fast"][data-checked="true"] {
      color: var(--cx-accent, var(--primary, #60a5fa));
      background-color: var(--cx-accent-soft, color-mix(in srgb, var(--primary, #60a5fa) 20%, transparent));
    }
    .t3e-speed-opt[data-speed-tier="ultrafast"][data-checked="true"] {
      color: #7c3aed;
      background-color: rgba(124, 58, 237, 0.13);
    }
    .dark .t3e-speed-opt[data-speed-tier="ultrafast"][data-checked="true"] {
      color: #c4b5fd;
      background-color: rgba(167, 139, 250, 0.22);
    }
    .t3e-speed-opt:focus-visible {
      box-shadow: 0 0 0 2px var(--cx-accent-soft, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 28%, transparent)) !important;
    }
    .t3e-speed-opt:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .t3e-icon-btn:disabled,
    .t3e-icon-btn[aria-disabled="true"] {
      opacity: 0.38;
      cursor: not-allowed;
    }
    .t3e-icon-btn svg {
      flex-shrink: 0;
    }
    .t3e-icon-btn svg :is(path, circle, rect, line, polyline, polygon) {
      vector-effect: non-scaling-stroke !important;
    }
    .t3e-harness-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .t3e-harness-chip {
      height: 32px;
      width: 100%;
      padding: 0 8px;
      gap: 8px;
      font-size: 13px;
      line-height: 18px;
      border-radius: 8px;
      border: 1px solid rgba(0, 0, 0, 0.06);
      background-color: rgba(0, 0, 0, 0.02);
      transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
    }
    .t3e-harness-chip:hover:not(:disabled) {
      background-color: rgba(0, 0, 0, 0.06);
      border-color: rgba(0, 0, 0, 0.10);
      color: var(--foreground);
    }
    .dark .t3e-harness-chip {
      border-color: rgba(255, 255, 255, 0.07);
      background-color: rgba(255, 255, 255, 0.03);
    }
    .dark .t3e-harness-chip:hover:not(:disabled) {
      background-color: rgba(255, 255, 255, 0.09);
      border-color: rgba(255, 255, 255, 0.14);
      color: var(--foreground);
    }
    .t3e-harness-chip[data-selected="true"] {
      background-color: var(--cx-accent-soft, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 14%, transparent));
      border-color: var(--cx-accent-border, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 36%, transparent));
      color: var(--foreground);
    }
    .dark .t3e-harness-chip[data-selected="true"] {
      background-color: var(--cx-accent-soft, color-mix(in srgb, var(--primary, #60a5fa) 18%, transparent));
      border-color: var(--cx-accent-border, color-mix(in srgb, var(--primary, #60a5fa) 42%, transparent));
      color: var(--foreground);
    }
    .t3e-harness-chip[draggable="true"]:active { cursor: grabbing; }
    .t3e-harness-chip[data-dragging="true"] { opacity: 0.45; }
    .t3e-harness-chip[data-drop="true"] {
      border-style: dashed;
      border-color: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7)));
    }
    .t3e-harness-chip:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }
    .t3e-model-trigger {
      height: 32px;
      padding: 0 11px;
      border-radius: 10px;
      max-width: 268px;
      gap: 6px;
      font-size: 13px;
      line-height: 18px;
    }
    .t3e-model-name {
      display: block;
      font-size: 13px;
      line-height: 18px;
    }
    .t3e-model-eff-sep {
      display: inline-flex;
      align-items: center;
      font-size: 13px;
      line-height: 18px;
      font-weight: 400;
      color: var(--muted-foreground);
      flex-shrink: 0;
      transition: color 200ms ease;
    }
    .t3e-model-eff-sep[data-max="true"] {
      color: #7c3aed;
      font-weight: 500;
    }
    .dark .t3e-model-eff-sep[data-max="true"] {
      color: #c4b5fd;
    }
    .t3e-model-eff-sep[data-cosmic="true"] {
      color: #5b21b6;
      font-weight: 500;
    }
    .dark .t3e-model-eff-sep[data-cosmic="true"] {
      color: #d8b4fe;
    }
    .t3e-perm-btn {
      display: inline-flex;
      height: 30px;
      flex-shrink: 0;
      align-items: center;
      gap: 5px;
      border: 0;
      border-radius: 999px;
      padding: 0 10px;
      background: transparent;
      color: var(--muted-foreground);
      font-size: 13px;
      line-height: 18px;
      font-weight: 400;
      cursor: pointer;
      outline: none;
      transition: background-color 140ms ease, color 140ms ease;
    }
    .t3e-perm-btn:hover,
    .t3e-perm-btn[data-popup-open] {
      background-color: rgba(0, 0, 0, 0.055);
      color: var(--foreground);
    }
    .dark .t3e-perm-btn:hover,
    .dark .t3e-perm-btn[data-popup-open] {
      background-color: rgba(255, 255, 255, 0.09);
      color: var(--foreground);
    }
    .t3e-perm-btn[data-full-access="true"] {
      color: #9a4e1c;
    }
    .dark .t3e-perm-btn[data-full-access="true"] {
      color: #f59e0b;
    }
    .t3e-perm-btn[data-full-access="true"]:hover,
    .t3e-perm-btn[data-full-access="true"][data-popup-open] {
      background-color: rgba(154, 78, 28, 0.09);
    }
    .dark .t3e-perm-btn[data-full-access="true"]:hover,
    .dark .t3e-perm-btn[data-full-access="true"][data-popup-open] {
      background-color: rgba(245, 158, 11, 0.14);
    }
    .t3e-perm-card {
      gap: 2px;
    }
    .t3e-perm-hdr {
      min-height: 24px;
      padding: 3px 8px;
      font-size: 13px;
      font-weight: 600;
      line-height: 18px;
      color: var(--foreground);
    }
    .t3e-perm-opt {
      display: flex;
      width: 100%;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      text-align: left;
      cursor: pointer;
      transition: background-color 130ms ease;
    }
    .t3e-perm-opt:hover:not(:disabled) {
      background-color: rgba(0, 0, 0, 0.05);
    }
    .dark .t3e-perm-opt:hover:not(:disabled) {
      background-color: rgba(255, 255, 255, 0.08);
    }
    .t3e-perm-opt:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }
    .t3e-perm-opt-icon {
      display: inline-flex;
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      color: var(--foreground);
      opacity: 0.85;
    }
    .t3e-perm-opt-body {
      display: flex;
      min-width: 0;
      flex: 1 1 auto;
      flex-direction: column;
      gap: 1px;
    }
    .t3e-perm-opt-title {
      font-size: 13px;
      line-height: 18px;
      font-weight: 500;
      color: var(--foreground);
    }
    .t3e-perm-opt-desc {
      font-size: 12px;
      line-height: 16px;
      color: var(--muted-foreground);
    }
    .t3e-perm-opt[data-danger="true"] .t3e-perm-opt-icon,
    .t3e-perm-opt[data-danger="true"] .t3e-perm-opt-title,
    .t3e-perm-opt[data-danger="true"] .t3e-perm-opt-desc,
    .t3e-perm-opt[data-danger="true"] .t3e-perm-check {
      color: #9a4e1c;
    }
    .dark .t3e-perm-opt[data-danger="true"] .t3e-perm-opt-icon,
    .dark .t3e-perm-opt[data-danger="true"] .t3e-perm-opt-title,
    .dark .t3e-perm-opt[data-danger="true"] .t3e-perm-opt-desc,
    .dark .t3e-perm-opt[data-danger="true"] .t3e-perm-check {
      color: #f59e0b;
    }
    .t3e-perm-check {
      width: 15px !important;
      height: 15px !important;
      flex-shrink: 0;
      color: var(--foreground);
    }
    [data-resting-block="mode"],
    [data-resting-block="permissions"],
    [data-composer-permissions-trigger]:not([data-t3e-own-perm="true"]) {
      display: none !important;
    }
    .t3e-model-search {
      height: 32px;
      width: 100%;
      padding: 0 8px;
      border-radius: 8px;
      border: 1px solid rgba(0, 0, 0, 0.10);
      background-color: rgba(0, 0, 0, 0.025);
      color: var(--foreground);
      font-size: 13px;
      outline: none;
      box-shadow: none;
      transition: border-color 140ms ease, background-color 140ms ease, box-shadow 140ms ease;
    }
    .t3e-model-search:hover {
      border-color: rgba(0, 0, 0, 0.16);
    }
    .t3e-model-search:focus {
      border-color: var(--cx-accent-border, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 36%, transparent));
      background-color: var(--background);
      box-shadow: 0 0 0 2px var(--cx-accent-soft, color-mix(in srgb, var(--app-theme-accent, var(--ring, #3a83f7)) 14%, transparent));
    }
    .dark .t3e-model-search {
      border-color: rgba(255, 255, 255, 0.11);
      background-color: rgba(255, 255, 255, 0.04);
    }
    .dark .t3e-model-search:hover {
      border-color: rgba(255, 255, 255, 0.18);
    }
    .dark .t3e-model-search:focus {
      border-color: var(--cx-accent-border, color-mix(in srgb, var(--app-theme-accent, var(--ring, #60a5fa)) 42%, transparent));
      background-color: rgba(255, 255, 255, 0.06);
      box-shadow: 0 0 0 2px var(--cx-accent-soft, color-mix(in srgb, var(--app-theme-accent, var(--ring, #60a5fa)) 18%, transparent));
    }
    .t3e-model-list {
      max-height: 240px;
      overflow-y: auto;
      overscroll-behavior: contain;
    }
    .t3e-model-row {
      min-height: 32px;
      padding: 6px 8px;
      gap: 8px;
      font-size: 13px;
      line-height: 18px;
      color: var(--foreground);
    }
    .t3e-model-row[data-selected="true"] {
      background-color: rgba(0, 0, 0, 0.055);
    }
    .dark .t3e-model-row[data-selected="true"] {
      background-color: rgba(255, 255, 255, 0.09);
    }
    .t3e-glyph { flex-shrink: 0; }
    html body svg.lucide.t3e-chev { width: 12px !important; height: 12px !important; opacity: 0.7; transition: opacity 140ms ease; }
    .t3e-row:hover svg.lucide.t3e-chev { opacity: 1; }
    html body svg.lucide.t3e-arrow { width: 13px !important; height: 13px !important; }
    html body svg.lucide.t3e-check { width: 15px !important; height: 15px !important; color: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7))); }
    .dark svg.lucide.t3e-check { color: var(--cx-accent, var(--primary, #60a5fa)); }
    /* 面板开合也会缩窄输入框，按输入框自身宽度决定底栏布局。 */
    [data-chat-composer-form] { container: t3e-composer / inline-size; }
    .t3e-model-trigger { min-inline-size: 32px; }
    .t3e-model-name { min-inline-size: 0; }
    .t3e-effort-tick {
      position: absolute;
      top: 50%;
      z-index: 2;
      width: 4px;
      height: 4px;
      border-radius: 9999px;
      transform: translate(-50%, -50%) scale(1);
      pointer-events: auto;
      cursor: pointer;
      background: rgba(110, 115, 125, 0.45);
      transition: transform 120ms ease, background-color 160ms ease, filter 120ms ease, opacity 320ms ease-in-out 70ms;
    }
    .t3e-effort-tick::before {
      content: "";
      position: absolute;
      inset: -6px;
    }
    .t3e-effort-tick[data-filled="true"] {
      background: rgba(255, 255, 255, 0.3);
    }
    .t3e-slider-track:not([data-dragging="true"]):not([aria-disabled="true"]) .t3e-effort-tick:hover,
    .t3e-slider-track:not([data-dragging="true"]):not([aria-disabled="true"]) .t3e-effort-tick[data-hover="true"] {
      transform: translate(-50%, -50%) scale(2) !important;
      filter: brightness(0.84);
      background: rgba(100, 104, 112, 0.68);
    }
    .dark .t3e-slider-track:not([data-dragging="true"]):not([aria-disabled="true"]) .t3e-effort-tick:hover,
    .dark .t3e-slider-track:not([data-dragging="true"]):not([aria-disabled="true"]) .t3e-effort-tick[data-hover="true"] {
      background: rgba(220, 222, 228, 0.78);
      filter: none;
    }
    .t3e-slider-track:not([data-dragging="true"]):not([aria-disabled="true"]) .t3e-effort-tick[data-filled="true"]:hover,
    .t3e-slider-track:not([data-dragging="true"]):not([aria-disabled="true"]) .t3e-effort-tick[data-filled="true"][data-hover="true"] {
      background: rgba(255, 255, 255, 0.88) !important;
      filter: none;
    }
    .t3e-slider-row[data-orbit-live="true"] .t3e-effort-tick {
      visibility: hidden !important;
      pointer-events: none;
    }
    .t3e-slider-track[data-fast-mode="true"] .t3e-effort-tick[data-filled="true"] {
      opacity: 0;
      pointer-events: none;
      translate: -85px;
      transform: translate(-50%, -50%) scale(0.75);
      transition: transform 800ms cubic-bezier(.23, 1, .32, 1), translate 1150ms ease-in-out 50ms, opacity 500ms ease-in-out 700ms;
    }
    .t3e-slider-track:not([data-fast-mode="true"]) .t3e-effort-tick {
      transition-property: transform, background-color, filter, opacity, translate;
      transition-duration: 120ms, 160ms, 120ms, 320ms, 350ms;
    }
    .t3e-effort-tick[data-active="true"],
    .t3e-slider-track[data-max="true"] .t3e-effort-tick,
    .t3e-slider-track[data-cosmic="true"] .t3e-effort-tick {
      transform: translate(-50%, -50%) scale(0.75) !important;
      opacity: 0 !important;
      pointer-events: none;
    }
    .t3e-harness-quota {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 8px;
      padding: 6px 8px;
      border-radius: 8px;
      font-size: 12px;
      line-height: 16px;
      background: rgba(0, 0, 0, 0.035);
      border: 1px solid rgba(0, 0, 0, 0.06);
      font-variant-numeric: tabular-nums;
    }
    .dark .t3e-harness-quota {
      background: rgba(255, 255, 255, 0.045);
      border-color: rgba(255, 255, 255, 0.08);
    }
    .t3e-harness-quota-item {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }
    .t3e-model-quota {
      font-size: 12px;
      line-height: 16px;
      font-variant-numeric: tabular-nums;
      color: var(--muted-foreground);
      font-variant-numeric: tabular-nums;
    }
    [data-chat-composer-footer-controls]:has(> .t3e-model-trigger) {
      justify-content: safe flex-end;
    }
    /* 输入框不够宽时先收起速度（悬停面板里仍有），否则模型名会被挤成 0 宽。 */
    @container t3e-composer (width < 640px) {
      .t3e-ctx-speed,
      .t3e-ctx-meta,
      .t3e-ctx-speed-sep { display: none; }
    }
    @container t3e-composer (width < 496px) {
      .t3e-footer-left { margin-inline-end: 4px; gap: 4px; }
      [data-chat-composer-actions="right"] { gap: 4px; }
      .t3e-ctx-text { display: none; }
    }
    @container t3e-composer (width < 426px) {
      .t3e-q-text,
      .t3e-eff-text,
      .t3e-permissions-label { display: none; }
      .t3e-footer-left > .t3e-pill,
      :is([data-chat-composer-footer-controls], [data-chat-composer-resting-controls]) > .t3e-pill {
        padding-inline: 4px;
        gap: 3px;
      }
      .t3e-model-trigger { min-inline-size: 28px; }
      :is([data-chat-composer-footer-controls], [data-chat-composer-resting-controls]) [data-composer-permissions-trigger] {
        padding-inline: 4px;
        gap: 3px;
      }
    }
    @container t3e-composer (width < 240px) {
      [data-chat-composer-footer]:has(> .t3e-footer-left) {
        flex-wrap: wrap;
        row-gap: 4px;
      }
      .t3e-footer-left + [data-chat-composer-actions="right"] {
        min-inline-size: min(100%, 146px);
      }
    }

    .t3e-model-row:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    /* 卡片视觉层：整卡圆角、大号数字、细圆角条、按供应商淡底；动效只用 transform / opacity */
    .t3e-card, .t3e-tile, .t3e-context-meter {
      --t3e-accent: var(--cx-accent, var(--app-theme-accent, var(--ring, #3a83f7)));
      --t3e-low: var(--destructive, #dc2626);
    }
    .dark .t3e-card, .dark .t3e-tile, .dark .t3e-context-meter { --t3e-accent: var(--cx-accent, var(--primary, #60a5fa)); }
    .t3e-card {
      gap: 10px;
      padding: 10px;
      transform-origin: bottom center;
      animation: t3e-card-pop 190ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-card.t3e-picker {
      animation: t3e-view-models 180ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-card.t3e-effort-card {
      animation: t3e-view-effort 180ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-pill:active,
    .t3e-perm-btn:active {
      transform: scale(0.965);
    }
    .t3e-pill,
    .t3e-perm-btn {
      transition: background-color 140ms ease, color 140ms ease, transform 120ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-quota-row .t3e-quota-ring {
      transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-quota-row:hover .t3e-quota-ring {
      transform: scale(1.06);
    }
    .t3e-quota-row:active .t3e-quota-ring {
      transform: scale(0.96);
    }
    .t3e-check,
    .t3e-perm-check {
      animation: t3e-check-pop 200ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .t3e-tile {
      --c: var(--t3e-accent);
      display: grid;
      gap: 8px;
      min-width: 0;
      padding: 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--c) 10%, transparent);
      color: var(--foreground);
      text-decoration: none !important;
    }
    .t3e-tile[data-low="true"] { --c: var(--t3e-low); }
    a.t3e-quota-row:focus-visible, [data-t3e-tile]:focus-visible { outline: 2px solid color-mix(in srgb, var(--t3e-accent) 45%, transparent); outline-offset: 1px; }
    .t3e-num { font-size: 20px; line-height: 24px; font-weight: 650; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
    .t3e-tile[data-low="true"] .t3e-num { color: var(--t3e-low); }
    .t3e-quota-row { display: flex; align-items: center; gap: 12px; }
    .t3e-quota-ring { display: inline-flex; flex: none; width: 36px; justify-content: center; animation: t3e-quota-in 220ms ease-out; }
    .t3e-quota-title { min-width: 0; font-size: 13px; line-height: 18px; font-weight: 600; color: var(--foreground); }
    .t3e-quota-legend {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-width: 0;
      font-size: 12px;
      line-height: 18px;
      font-variant-numeric: tabular-nums;
    }
    .t3e-quota-left {
      display: inline-flex;
      flex: none;
      align-items: center;
      gap: 4px;
      color: var(--muted-foreground);
      white-space: nowrap;
    }
    .t3e-quota-dot { width: 6px; height: 6px; flex: none; border-radius: 9999px; }
    .t3e-quota-label { min-width: 24px; font-size: 12px; line-height: 18px; color: var(--muted-foreground); white-space: nowrap; }
    .t3e-quota-pct {
      font-size: 12px;
      line-height: 18px;
      font-weight: 600;
      color: var(--foreground);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .t3e-quota-reset {
      min-width: 0;
      font-size: 11.5px;
      line-height: 16px;
      color: var(--muted-foreground);
      text-align: right;
      font-variant-numeric: tabular-nums;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .t3e-detail-quota-line {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      font-size: 12px;
      line-height: 16px;
      color: var(--muted-foreground);
      font-variant-numeric: tabular-nums;
    }
    .t3e-detail-quota-item {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
      white-space: nowrap;
    }
    .t3e-detail-quota-pct {
      font-size: 12px;
      line-height: 16px;
      font-weight: 600;
      color: var(--foreground);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .t3e-detail-ctx-pct {
      font-size: 13px;
      line-height: 18px;
      font-weight: 600;
      color: var(--foreground);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    @keyframes t3e-quota-in { from { opacity: 0; transform: scale(0.86) rotate(-24deg); } to { opacity: 1; transform: none; } }
    .t3e-detail-tile.t3e-row { --c: var(--t3e-accent); display: flex; min-height: 56px; padding: 10px 12px; border-radius: 12px; background: color-mix(in srgb, var(--c) 10%, transparent); }
    .t3e-detail-tile .t3e-num { font-size: 17px; line-height: 20px; }

    .t3e-context-card .t3e-context-meter { border: 0; border-radius: 12px; padding: 12px; background: color-mix(in srgb, var(--t3e-accent) 10%, transparent); }
    .t3e-context-card .t3e-context-meter[data-low="true"] { background: color-mix(in srgb, var(--t3e-low) 12%, transparent); }
    .t3e-context-meter[data-low="true"] .t3e-context-meter-value { color: var(--t3e-low); }
    .t3e-context-card .t3e-context-meter-value { font-size: 26px; line-height: 30px; font-weight: 650; letter-spacing: -0.02em; }
    .t3e-context-card .t3e-context-metric { border: 0; border-radius: 10px; padding: 10px; }
    .t3e-context-card .t3e-context-metric-value { font-size: 17px; line-height: 22px; }

    /* 权限 / 思考深度 / 模型面板 */
    .t3e-perm-card { gap: 4px; }
    .t3e-perm-hdr { padding: 2px 8px 4px; }
    .t3e-card :is(.t3e-perm-opt, .t3e-model-row, .t3e-harness-chip) {
      position: relative;
      isolation: isolate;
      border-radius: 10px;
      transition: transform 140ms ease, opacity 140ms ease;
    }
    .t3e-card :is(.t3e-perm-opt, .t3e-model-row, .t3e-harness-chip)::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: inherit;
      background: color-mix(in srgb, var(--c, var(--t3e-accent)) 14%, transparent);
      opacity: 0;
      pointer-events: none;
      transition: opacity 140ms ease;
    }
    .t3e-card :is(.t3e-perm-opt, .t3e-model-row, .t3e-harness-chip)[data-selected="true"]::before { opacity: 1; }
    .t3e-card :is(.t3e-perm-opt, .t3e-model-row, .t3e-harness-chip):active:not(:disabled) { transform: scale(0.97); }
    .t3e-card .t3e-model-row[data-selected="true"] { background-color: transparent; }
    .t3e-card .t3e-perm-opt { padding: 8px; gap: 10px; }
    .t3e-card .t3e-perm-opt[data-danger="true"] { --c: #d97706; }
    .t3e-card .t3e-perm-opt-icon {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: color-mix(in srgb, var(--muted-foreground) 12%, transparent);
      opacity: 1;
    }
    .t3e-card .t3e-perm-opt[data-selected="true"] .t3e-perm-opt-icon { background: color-mix(in srgb, var(--c, var(--t3e-accent)) 20%, transparent); }
    .t3e-card .t3e-perm-check { color: var(--c, var(--t3e-accent)); }
    .t3e-effort-card { gap: 14px; padding-bottom: 12px; }
    .t3e-card .t3e-effort-heading { font-size: 18px; line-height: 24px; }
    .t3e-card .t3e-speed-group { border-radius: 10px; padding: 3px; }
    .t3e-card .t3e-speed-opt { height: 28px; border-radius: 8px; transition: transform 140ms ease, opacity 140ms ease; }
    .t3e-card .t3e-speed-opt:active:not(:disabled) { transform: scale(0.94); }
    .t3e-card .t3e-harness-chip { --c: var(--t3e-accent); height: 46px; padding: 0 6px 0 8px; border-radius: 10px; animation: t3e-enter 140ms ease-out; }
    .t3e-card .t3e-harness-chip[data-selected="true"] { background-color: transparent; border-color: color-mix(in srgb, var(--c) 60%, transparent); }
    .t3e-chip-text { display: flex; min-width: 0; flex: 1; flex-direction: column; text-align: left; }
    .t3e-chip-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; line-height: 17px; color: var(--foreground); }
    .t3e-chip-sub { font-size: 11px; line-height: 14px; font-weight: 400; color: var(--muted-foreground); font-variant-numeric: tabular-nums; }
    .t3e-chip-sub[data-current="true"] { display: inline-flex; align-items: center; gap: 4px; font-weight: 600; color: var(--foreground); }
    .t3e-chip-sub[data-current="true"]::before { content: ""; width: 6px; height: 6px; border-radius: 9999px; background: var(--c); }
    @keyframes t3e-enter { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
    @keyframes t3e-card-pop {
      from { opacity: 0; transform: translateY(6px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes t3e-view-models {
      from { opacity: 0; transform: translateY(5px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes t3e-view-effort {
      from { opacity: 0; transform: translateY(-4px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes t3e-check-pop {
      0% { opacity: 0; transform: scale(0.5); }
      65% { opacity: 1; transform: scale(1.14); }
      100% { opacity: 1; transform: scale(1); }
    }
    @media (prefers-reduced-motion: reduce) {
      .t3e-card, .t3e-card *, .t3e-card *::before, .t3e-tile, .t3e-quota-ring { animation: none !important; transition: none !important; }
    }

    .t3e-card.t3e-ctxwin-card {
      --t3e-ctxwin-secondary: color-mix(in srgb,var(--muted-foreground) 86%,var(--foreground));
      --t3e-hairline: color-mix(in srgb,var(--border) 78%,transparent);
      display: flex; flex-direction: column; gap: 8px; padding: 13px 15px 14px;
      width: min(328px, calc(100vw - 32px)); min-width: 0; max-width: 100%;
      max-height: min(692px, calc(100dvh - 32px), calc(var(--available-height, 100dvh) - 16px));
      overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin;
      font-size: 12px; line-height: 1.4; color: var(--popover-foreground,var(--foreground));
      font-variant-numeric: tabular-nums; letter-spacing: normal; container-type: inline-size;
    }
    .t3e-ctxwin-card > * { flex: none; min-width: 0; }
    .t3e-ctxwin-head { display: grid; gap: 5px; }
    .t3e-ctxwin-title { font-size: 13px; font-weight: 625; }
    .t3e-ctxwin-clock { font-size: 11px; color: var(--t3e-ctxwin-secondary); }
    .t3e-ctxwin-line, .t3e-ctxwin-entry { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 3px 8px; }
    .t3e-ctxwin-line strong { font-weight: 575; }
    .t3e-ctxwin-line:first-child { margin-bottom: 2px; }
    .t3e-ctxwin-muted, .t3e-ctxwin-tok, .t3e-ctxwin-entry { color: var(--t3e-ctxwin-secondary); }
    .t3e-ctxwin-bar { display: flex; height: 5px; overflow: hidden; border-radius: 6px; background: color-mix(in srgb,var(--foreground) 9%,transparent); }
    .t3e-ctxwin-bar span { flex: none; }
    .t3e-ctxwin-bar span + span { box-shadow:inset 1px 0 color-mix(in srgb,var(--background) 60%,transparent) }
    .t3e-ctxwin-row { display: grid; grid-template-columns: 8px minmax(0,1fr) minmax(0,max-content) 3.8em; gap: 9px; align-items: center; min-height: 22px; }
    .t3e-ctxwin-row[data-key="free"] { margin-top: 13px; }
    .t3e-ctxwin-row > :nth-child(2) { overflow-wrap: anywhere; }
    .t3e-ctxwin-row > .t3e-ctxwin-event { grid-column: 3 / -1; color: var(--t3e-ctxwin-secondary); font-size: 11.5px; font-weight: 400; }
    .t3e-ctxwin-row:is([data-key="mcpDeferred"],[data-key="systemDeferred"]) .t3e-ctxwin-dot { opacity: .55; }
    .t3e-ctxwin-row > :last-child { text-align: end; font-weight: 500; }
    .t3e-ctxwin-dot { display: inline-block; width: 8px; height: 8px; border-radius: 2px; }
    .t3e-ctxwin-card button, .t3e-ctxwin-card summary { color: inherit; font: inherit; cursor: pointer; }
    .t3e-ctxwin-card button { text-align: start; overflow-wrap: anywhere; }
    .t3e-ctxwin-link { justify-self: start; text-decoration: underline dotted; text-underline-offset: 3px; text-decoration-color: var(--muted-foreground); }
    .t3e-ctxwin-card :is(button,summary):focus-visible { outline: 2px solid var(--ring); outline-offset: 1px; }
    .t3e-ctxwin-card :is(button:enabled,summary):hover { background: var(--muted); border-radius: 5px; }
    .t3e-ctxwin-card summary { padding: 3px 0; list-style: none; display: flex; align-items: center; gap: 9px; }
    .t3e-ctxwin-card summary::-webkit-details-marker { display: none; }
    .t3e-ctxwin-card summary::before { content: ""; width: 5px; height: 5px; margin: 0 2px 0 1px; border-right: 1.3px solid currentColor; border-bottom: 1.3px solid currentColor; transform: rotate(-45deg); }
    .t3e-ctxwin-card details[open] > summary::before { transform: rotate(45deg); }
    .t3e-ctxwin-card summary > :last-child { margin-inline-start: auto; color: var(--t3e-ctxwin-secondary); }
    .t3e-ctxwin-entry { padding: 2px 0 2px 11px; margin-inline-start: 5px; border-inline-start: 1px solid var(--border); overflow-wrap: anywhere; font-size: 11.5px; }
    .t3e-ctxwin-entry > :first-child { min-width: 0; flex: 1; }
    .t3e-ctxwin-entry:last-child { margin-bottom: 4px; }
    .t3e-ctxwin-card :disabled { opacity: .58; cursor: default; }
    .t3e-ctxwin-stats, .t3e-compact { border-top: 1px solid var(--t3e-hairline); padding-top: 7px; }
    .t3e-ctxwin-stats { display: grid; gap: 3px; }
    .t3e-ctxwin-stat { display: flex; gap: 4px 10px; justify-content: space-between; flex-wrap: wrap; align-items: baseline; }
    .t3e-ctxwin-stat-label { color: var(--t3e-ctxwin-secondary); }
    .t3e-ctxwin-stat-value { font-weight: 500; overflow-wrap: anywhere; }
    .t3e-compact { display: grid; gap: 6px; }
    .t3e-compact-row { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); padding: 3px; gap: 2px; border-radius: 9px; background: color-mix(in srgb,var(--foreground) 6%,transparent); }
    .t3e-compact button { text-align: center; border-radius: 6px; min-height: 25px; font-size: 11.5px; font-weight: 525; }
    .t3e-compact button[aria-pressed=true], .t3e-compact button[aria-pressed=true]:hover {
      background: var(--app-theme-accent,var(--primary)); color: var(--app-theme-accent-foreground,var(--primary-foreground));
    }
    .t3e-compact > button { border-radius: 8px; min-height: 29px; border: 1px solid var(--border); font-size: 12px; }
    @container (width < 235px) {
      .t3e-compact-row { grid-template-columns: repeat(3,minmax(0,1fr)); }
      .t3e-ctxwin-row { gap: 5px; grid-template-columns: 8px minmax(0,1fr) auto 3.8em; }
      .t3e-ctxwin-row > .t3e-ctxwin-event { max-width: 76px; justify-self: end; }
    }
    .t3e-ctxwin-cacheblock { display: grid; gap: 1px; margin-top: 2px; padding: 6px 4px 0; border-top: 1px solid var(--border); }

    .t3e-ctxwin-cache-row { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto; align-items: center; column-gap: 8px; min-height: 23px; font-size: 12px; line-height: 16px; }
    .t3e-ctxwin-cache-name { color: var(--t3e-ctxwin-secondary); }
    .t3e-throughput > div { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .t3e-throughput-trigger { display: inline-flex; flex: none; align-items: center; gap: 6px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .t3e-rate-icon { display: none; }
    .t3e-rate-ttft { padding-inline-start: 8px; border-inline-start: 1px solid var(--border); }
    .t3e-card.t3e-throughput { width: min(290px,calc(100vw - 28px)); min-width: 0; padding: 12px 14px; gap: 5px; font-size: 12px; line-height: 18px; font-variant-numeric: tabular-nums; }
    .t3e-throughput > strong { margin-bottom: 4px; font-size: 13px; }
    .t3e-throughput > div span { color: color-mix(in srgb, var(--muted-foreground) 76%, var(--foreground)); }
    .t3e-throughput-trigger:focus-visible, .t3e-context-trigger:focus-visible { outline: 2px solid var(--ring); }
    .t3e-throughput-trigger:hover, .t3e-context-trigger:hover { background: var(--muted); }
    .t3e-throughput strong { font-weight: 600; white-space: nowrap; }
    .t3e-throughput-empty { color: var(--muted-foreground); font-size: 12px; }
    @container t3e-composer (width < 755px) {
      .t3e-rate-ttft { display: none; }
    }
    [data-chat-composer-footer-controls] > .t3e-model-controls-anchor {
      flex: 0 1 auto; min-width: 32px; max-width: 100%;
    }
    .t3e-model-controls-anchor .t3e-model-trigger { min-width: 0; max-width: 100%; overflow: hidden; }
    [data-chat-composer-footer-controls] > .t3e-throughput-trigger,
    [data-chat-composer-footer-controls] > .t3e-context-trigger { flex: 0 0 auto; }
    @container t3e-composer (width < 700px) {
      .t3e-rate-text, .t3e-throughput-trigger .t3e-ctx-speed-dot { display: none; }
      .t3e-rate-icon { display: block; }
      .t3e-throughput-trigger { padding-inline: 4px; }
    }
    @container t3e-composer (width < 600px) {
      .t3e-permissions-label, .t3e-eff-text { display: none; }
      .t3e-footer-left { gap: 3px; margin-inline-end: 4px; }
      .t3e-footer-left .t3e-perm-btn, .t3e-footer-left .t3e-pill { padding-inline: 5px; }
    }
    @container t3e-composer (width < 430px) {
      [data-chat-composer-actions="right"] { column-gap: 3px; }
      [data-chat-composer-footer-controls] > .t3e-context-trigger { margin-inline-end: 0; }
    }
    @container t3e-composer (width < 370px) {
      [data-chat-composer-footer]:has(> .t3e-footer-left) { flex-wrap: wrap; row-gap: 4px; }
      .t3e-footer-left + [data-chat-composer-actions="right"] { flex: 1 0 100%; }
      .t3e-footer-left .t3e-permissions-label, .t3e-footer-left .t3e-q-text { display: inline; }
      .t3e-footer-left { max-width: 100%; flex-wrap: wrap; }
    }
    @container t3e-composer (width < 235px) {
      [data-chat-composer-footer] [data-chat-composer-actions="right"] { flex-wrap: wrap; }
      [data-chat-composer-actions="right"] [data-chat-composer-footer-controls] { flex: 1 0 100%; }
    }
    .t3e-quota-row .t3e-quota-legend { flex-wrap: wrap; gap: 2px 8px; }
    .t3e-quota-row .t3e-quota-reset { white-space: normal; }
    .t3e-quota-row .t3e-quota-budget { overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
  `;
  if (typeof document.head.prepend === "function") document.head.prepend(elStyle);
  else if (typeof document.head.insertBefore === "function") document.head.insertBefore(elStyle, document.head.firstChild || null);
  else document.head.appendChild(elStyle);
}

// --- Context window breakdown (Obsidian Prism style) -------------------------
// Providers often expose only `usedTokens` (or nothing at all). Keep total
// context usage anchored to reported counts while apportioning used tokens
// across detailed categories for the segmented bar and legend.
function t3SliceColor(base) {
  if (base === "#3B82F6") return "var(--app-theme-accent, var(--primary))";
  return "color-mix(in oklab, " + base + " 69%, var(--foreground))";
}
// Hue steps from the theme accent keep categories distinct inside any theme.
const T3_CTX_HUES = { messages:0, rules:140, systemTools:-80, skills:90, mcp:50,
  input:0, new:0, cached:-80, output:140, reasoning:50, used:0, systemPrompt:32, mcpInstructions:-120, subagents:175, other:210 };
export function t3ThemeColor(key,fallback,relative = Boolean(globalThis.CSS?.supports?.("color","oklch(from red l c calc(h + 1))"))) {
  if (relative && key in T3_CTX_HUES)
    return "oklch(from var(--app-theme-accent, var(--primary)) clamp(0.55, l, 0.75) max(c, 0.11) calc(h + " + T3_CTX_HUES[key] + "))";
  return "color-mix(in srgb, " + fallback + " 85%, var(--foreground))";
}
// Ordered like the desktop Context inspector. Keep measured tokens and observed
// activity separate: a tool invocation does not reveal its definition's token cost.
const T3_CTX_CATEGORIES = [
  ["messages","Messages","消息","#3686dc"], ["rules","Memory files","记忆文件","#e47c31"],
  ["systemTools","System tools","系统工具","#14a78b"], ["skills","Skills","技能","#dca220"],
  ["mcp","MCP tools","MCP 工具","#da6999"], ["systemPrompt","System prompt","系统提示"],
  ["mcpInstructions","MCP server instructions","MCP 服务器说明"], ["subagents","Custom agents","自定义智能体"],
  ["mcpDeferred","MCP tools (deferred)","MCP 工具（延迟加载）"],
  ["systemDeferred","System tools (deferred)","系统工具（延迟加载）"],
  ["input","Input","输入","#3686dc"], ["new","New input","新增输入","#3686dc"],
  ["cached","Cached input","缓存输入","#14a78b"], ["output","Output","输出","#e47c31"],
  ["reasoning","Reasoning","推理","#cc6c99"],
  ["used","Context in use","上下文占用","#3686dc"], ["other","Other context","其他上下文","#8592a8"],
  ["reserve","Above threshold","阈值以上空间","#dd9235"], ["free","Free space","剩余空间","var(--border)"],
].map(([key,label,labelZh,color = "var(--muted-foreground)"]) => ({
  key,label,labelZh,color: t3ThemeColor(key,color),
  deferred: key.endsWith("Deferred"),
}));

function t3FormatCtxK(n) {
  return n < 1000 ? String(n) : Number((n / 1000).toFixed(1)) + "K";
}

export function t3MeasuredSlices(reading, used, max, reserve, free) {
  const slices = [], deferred = [];
  const add = (key,tokens) => {
    const cat = T3_CTX_CATEGORIES.find(c => c.key === key);
    if (!cat || !Number.isSafeInteger(tokens) || tokens < 0) return;
    (cat.deferred ? deferred : slices).push({ ...cat, tokens,
      pct: !cat.deferred && max ? 100 * tokens / max : null });
  };
  if (used == null) return { slices, deferred };
  // Only accept an explicit, non-overlapping breakdown on the selected report.
  const categories = reading?.contextBreakdown;
  if (categories) {
    for (const cat of T3_CTX_CATEGORIES.slice(0,10)) {
      const n = categories[cat.key];
      if (Number.isSafeInteger(n) && n >= 0) add(cat.key,n);
    }
    const sum = slices.reduce((n,s) => n + s.tokens,0);
    if (sum > used) slices.length = 0;
    else if (slices.length && sum < used) add("other",used - sum);
  }
  if (!slices.length && used > 0) {
    for (const [input,cached,output,reasoning] of [
      [reading?.lastInputTokens,reading?.lastCachedInputTokens,reading?.lastOutputTokens,reading?.lastReasoningOutputTokens],
      [reading?.inputTokens,reading?.cachedInputTokens,reading?.outputTokens,reading?.reasoningOutputTokens],
    ]) {
      if (!Number.isSafeInteger(input) || input <= 0 || input > used) continue;
      if (input !== used && (!Number.isSafeInteger(output) || input + output !== used)) continue;
      if (Number.isSafeInteger(cached) && cached > 0 && cached <= input) {
        if (input > cached) add("new",input - cached);
        add("cached",cached);
      } else add("input",input);
      if (input < used) {
        const split = Number.isSafeInteger(reasoning) && reasoning > 0 && reasoning < output;
        add("output",split ? output - reasoning : output);
        if (split) add("reasoning",reasoning);
      }
      break;
    }
    if (!slices.length) add("used",used);
  }
  if (reserve > 0) add("reserve",reserve);
  if (free !== null) add("free",free);
  return { slices,deferred };
}

// Store only short identifiers and aggregate counts. Never render command bodies,
// paths, prompts, tool arguments, or outputs in the inspector.
export function t3ContextActivity(items) {
  const byGroup = new Map(), seen = new Set();
  const safeName = n => typeof n === "string" && /^[\w.:-]{1,70}$/.test(n) &&
    !/sk[-_]|token[=:]|bearer|^[\w-]{32,}$/i.test(n) ? n : null;
  const count = (key,name) => {
    const group = byGroup.get(key) ?? new Map();
    group.set(name,(group.get(name) ?? 0) + 1);
    byGroup.set(key,group);
  };
  for (const it of items) {
    if (seen.has(it.id ?? it)) continue;
    seen.add(it.id ?? it);
    if (it.type === "user_message" || it.type === "assistant_message") {
      count("messages",it.type);
      continue;
    }
    if (!T3_CTX_TOOL_TYPES.has(it.type)) continue;
    const name = safeName(it.toolName) || it.type;
    if (it.type === "subagent" || it.type === "collab_agent_tool_call") count("subagents",name);
    else if (it.type === "mcp_tool_call" || /^(mcp__|t3-code\.)/.test(name)) count("mcp",name);
    else {
      const path = typeof it.input === "string" ? it.input.slice(0,512) : it.input?.path ?? it.input?.file_path;
      const read = typeof path === "string" && (/^\s*(cat|head|tail|less|read)\s/i.test(path) || /^(read|read_file|read_skill)$/i.test(name));
      const skill = read && path.match(/(?:^|[\s/\\])([\w.-]+)[/\\]SKILL\.md(?:\s|$|["'])/i);
      const rule = read && path.match(/(?:^|[\s/\\])(AGENTS?\.md|CLAUDE\.md|instructions\.md)(?:\s|$|["'])/i);
      if (skill) count("skills",safeName(skill[1]) || "SKILL.md");
      else if (rule) count("rules",rule[1]);
      else count("systemTools",name);
    }
  }
  return T3_CTX_CATEGORIES.filter(c => byGroup.has(c.key)).map(c => {
    const entries = Array.from(byGroup.get(c.key));
    return { ...c, entries, count: entries.reduce((n,[,v]) => n + v,0) };
  });
}

const T3_CTX_TOOL_TYPES = new Set([
  "command_execution",
  "file_change",
  "file_search",
  "web_search",
  "mcp_tool_call",
  "dynamic_tool",
  "dynamic_tool_call",
  "collab_agent_tool_call",
  "image_view",
  "subagent",
]);

export function t3ResolveModelContextInfo(ringsCtx) {
  const activeModel = typeof ringsCtx?.activeModel === "string" ? ringsCtx.activeModel : "";
  const providers = Array.isArray(ringsCtx?.providers) ? ringsCtx.providers : [];
  const inst = providers.find((p) => p && p.instanceId === ringsCtx?.providerInstanceId) ?? null;
  const models = Array.isArray(inst?.models) ? inst.models : [];
  const matched = activeModel ? models.find(m => m && [m.slug, m.id, m.name].includes(activeModel)) : null;
  const size = [matched?.contextWindowTokens, matched?.contextWindow, matched?.maxContextTokens]
    .find(n => Number.isSafeInteger(n) && n > 0) ?? null;
  return {
    modelId: activeModel || (matched ? matched.slug || matched.id || null : null),
    modelName: matched?.name || matched?.shortName || activeModel || null,
    maxTokens: size,
  };
}

function t3EstimateTtftMs(providerTurns, activeProviderThreadId, items) {
  if (!Array.isArray(providerTurns) || providerTurns.length === 0) return null;
  const modelOutputTypes = new Set(["assistant_message", "reasoning"]);
  for (let i = providerTurns.length - 1; i >= 0; i--) {
    const turn = providerTurns[i];
    if (!turn || !turn.id || !turn.startedAt) continue;
    if (turn.promptDropped || (activeProviderThreadId && turn.providerThreadId && turn.providerThreadId !== activeProviderThreadId)) continue;
    const t0 = t3ParseTimestamp(turn.startedAt);
    if (!Number.isFinite(t0)) continue;
    let firstModel = Infinity;
    if (Array.isArray(items)) {
      for (const it of items) {
        if (!it || it.providerTurnId !== turn.id) continue;
        const t = t3ParseTimestamp(it.startedAt);
        if (!Number.isFinite(t) || t <= t0) continue;
        if (modelOutputTypes.has(it.type)) {
          if (t < firstModel) firstModel = t;

        }
      }
    }
    const first = firstModel;
    if (Number.isFinite(first)) {
      const delta = first - t0;
      if (delta > 0 && delta <= 5 * 60 * 1000) {
        t3RecordTtft(turn.id, delta);
        return delta;
      }
    }
    return t3TtftCache.get(turn.id) ?? null;
  }
  return null;
}

function t3AggregateTurnUsage(providerTurns, activeProviderThreadId, items) {
  const out = {
    completedTurns: 0,
    suspectTurns: 0,
    stepCount: null,
    ioInput: 0,
    ioOutput: 0,
    ioTurns: 0,
    cacheInput: 0,
    cacheRead: 0,
    cacheTurns: 0,
    sumUsed: 0,
    usedTurns: 0,
    hasSubagents: false,
  };
  if (!Array.isArray(providerTurns)) return out;
  for (const turn of providerTurns) {
    if (!turn) continue;
    if (activeProviderThreadId && turn.providerThreadId && turn.providerThreadId !== activeProviderThreadId) continue;
    if (turn.promptDropped === true) continue;
    const st = typeof turn.status === "string" ? turn.status.toLowerCase() : "";
    if (st === "completed") out.completedTurns++;
    const tu = turn.turnTokenUsage;
    const tuUsable = tu && tu.usageStatus !== "unavailable";
    const tuHasIn = tuUsable && Number.isFinite(tu.inputTokens) && tu.inputTokens >= 0;
    const tuHasOut = tuUsable && Number.isFinite(tu.outputTokens) && tu.outputTokens >= 0;
    const tuHasCached = tuUsable && Number.isFinite(tu.cachedInputTokens) && tu.cachedInputTokens >= 0;
    const tuHasUsed = tuUsable && Number.isFinite(tu.usedTokens) && tu.usedTokens > 0;
    const hasTuCounts = tuHasIn || tuHasOut || tuHasUsed;
    if (hasTuCounts && t3IsSuspectTurnUsage(turn, tu, items)) {
      out.suspectTurns++;
      continue;
    }
    const src = hasTuCounts ? tu : (turn.tokenUsage || null);
    if (!src) continue;
    if (tu?.hasSubagents === true) out.hasSubagents = true;
    const hasIn = Number.isFinite(src.inputTokens) && src.inputTokens >= 0;
    const hasOut = Number.isFinite(src.outputTokens) && src.outputTokens >= 0;
    const hasCached = Number.isFinite(src.cachedInputTokens) && src.cachedInputTokens >= 0;
    const hasUsed = Number.isFinite(src.usedTokens) && src.usedTokens > 0;
    if (hasIn && hasOut) {
      out.ioInput += src.inputTokens;
      out.ioOutput += src.outputTokens;
      out.ioTurns++;
    }
    if (hasIn && hasCached && src.cachedInputTokens <= src.inputTokens) {
      out.cacheInput += src.inputTokens;
      out.cacheRead += src.cachedInputTokens;
      out.cacheTurns++;
    }
    if (hasUsed) {
      out.sumUsed += src.usedTokens;
      out.usedTurns++;
    }
  }
  return out;
}

export function t3ContextBreakdownFrom(input = {}) {
  try {
    let usage = input?.usage ?? null;
    const stats = input?.stats ?? null;
    const ringsCtx = input?.ringsCtx ?? null;
    let proj = null;
    try {
      proj = typeof stats?.getLiveProjection === "function" ? stats.getLiveProjection() : null;
    } catch { proj = null; }

    const rawItems = Array.isArray(proj?.turnItems)
      ? proj.turnItems
      : Array.isArray(stats?.turnItems)
        ? stats.turnItems
        : [];
    const rawProviderTurns = Array.isArray(proj?.providerTurns)
      ? proj.providerTurns
      : Array.isArray(stats?.providerTurns)
        ? stats.providerTurns
        : [];
    const activeProviderThreadId = proj?.thread?.activeProviderThreadId ?? stats?.activeProviderThreadId ?? null;
    const rawRuns = proj?.runs ?? stats?.runs ?? [];
    const rawMessages = proj?.messages ?? stats?.messages ?? [];
    const excluded = new Set(rawRuns.filter(r => r.status === "rolled_back" || r.status === "queued" ||
      (r.status === "cancelled" && !r.startedAt)).map(r => r.id).filter(Boolean));
    const dropped = new Set((proj?.attempts ?? stats?.attempts ?? []).filter(a => excluded.has(a.runId)).map(a => a.id));
    const retired = new Set(rawProviderTurns.filter(t => t?.promptDropped || dropped.has(t?.runAttemptId)).map(t => t.id));
    const items = rawItems.filter((it) => it && !excluded.has(it.runId) && !retired.has(it.providerTurnId) && (!activeProviderThreadId || !it.providerThreadId || it.providerThreadId === activeProviderThreadId));
    const providerTurns = Array.from(new Map(rawProviderTurns.filter((t) => t && !retired.has(t.id) && (!activeProviderThreadId || !t.providerThreadId || t.providerThreadId === activeProviderThreadId)).map(t => [t.id ?? t, t])).values());

    // Content before the latest compaction is no longer part of the live context.
    const cutoff = items.findLastIndex(it => it.type === "compaction" && it.status === "completed");
    const liveItems = cutoff < 0 ? items : items.slice(cutoff);

    const toolSteps = new Set(rawItems.filter(it => it && T3_CTX_TOOL_TYPES.has(it.type) &&
      !excluded.has(it.runId) && !retired.has(it.providerTurnId)).map(it => it.id ?? it)).size;
    const agg = t3AggregateTurnUsage(providerTurns, activeProviderThreadId, items);
    // A zero ACP snapshot can mean "not measured". Never reuse another provider's
    // usage, a cumulative turn total, or a snapshot from before compaction.
    const barrier = liveItems.findLast(it => it.type === "compaction" && it.status === "completed");
    const barrierMs = t3ParseTimestamp(barrier?.completedAt ?? barrier?.updatedAt);
    const fresh = u => !barrier || (Number.isFinite(barrierMs) && t3ParseTimestamp(u?.updatedAt) >= barrierMs);
    const active = proj?.providerThreads?.find(p => p.id === activeProviderThreadId);
    const matches = u => (!u?.providerThreadId || !activeProviderThreadId || u.providerThreadId === activeProviderThreadId) &&
      (!u?.modelId || !ringsCtx?.activeModel || u.modelId === ringsCtx.activeModel) &&
      (!u?.providerInstanceId || !ringsCtx?.providerInstanceId || u.providerInstanceId === ringsCtx.providerInstanceId);
    if (!matches(usage)) usage = null;
    const turnReports = providerTurns.slice().reverse().map(t => t.tokenUsage);
    const reported = [usage, ...turnReports,
      active?.contextUsage]
      .filter(u => matches(u) && Number.isSafeInteger(u?.usedTokens) && u.usedTokens > 0 && fresh(u))
      .sort((a,b) => (t3ParseTimestamp(b.updatedAt) || 0) - (t3ParseTimestamp(a.updatedAt) || 0))[0];
    const isUser = m => m?.role === "user" && !m.delegatedCompletion && !m.notification &&
      !excluded.has(m.runId) && !/^\/compact(?:\s|$)/i.test(String(m.text ?? "").trim());
    const users = rawMessages.filter(isUser);
    const hasHistory = Boolean(rawRuns.length || providerTurns.length || users.length || liveItems.length);
    const after = barrier?.afterTokenCount;
    const compactCount = Number.isSafeInteger(after) && after > 0 && liveItems.at(-1) === barrier ? after : null;
    const realUsed = reported?.usedTokens ?? compactCount ?? (!hasHistory && usage?.usedTokens === 0 ? 0 : null);
    if (realUsed === null && !hasHistory && !usage) return null;
    const modelInfo = t3ResolveModelContextInfo(ringsCtx);
    const maxTokens = [usage?.nativeMaxTokens, reported?.maxTokens, usage?.maxTokens, modelInfo.maxTokens]
      .find(n => Number.isSafeInteger(n) && n > 0 && n >= (realUsed ?? 0)) ?? null;
    const unknown = realUsed === null;
    const usedTokens = realUsed;
    const usedPercentage = !unknown && maxTokens ? Math.min(100, 100 * usedTokens / maxTokens) : null;
    const reading = reported ?? (fresh(usage) ? usage : null);
    const hostThreshold = reading?.autoCompactThreshold ?? (fresh(usage) ? usage?.autoCompactThreshold : null);
    const localPct = Number.isFinite(input?.autoCompactPct) && input.autoCompactPct > 0 && input.autoCompactPct < 100
      ? input.autoCompactPct : null;
    const hostPoint = Number.isSafeInteger(hostThreshold) && hostThreshold > 0 && maxTokens && hostThreshold <= maxTokens
      ? hostThreshold : null;
    const localPoint = maxTokens && localPct ? Math.round(maxTokens * localPct / 100) : null;
    const threshold = localPoint && hostPoint ? Math.min(localPoint,hostPoint) : localPoint ?? hostPoint;
    const spare = !unknown && maxTokens ? maxTokens - usedTokens : null;
    const reserveTokens = spare !== null && threshold ? Math.min(spare,maxTokens - threshold) : 0;
    const remainingTokens = spare === null ? null : spare - reserveTokens;
    let composition = reading;
    if (reading && !composition?.contextBreakdown && !reading.lastInputTokens && !reading.inputTokens) {
      const split = [usage,...turnReports].find(r => r && matches(r) && fresh(r) &&
        r.usedTokens === realUsed && (!r.maxTokens || r.maxTokens === maxTokens) &&
        (r.lastInputTokens || r.inputTokens) && Math.abs((t3ParseTimestamp(r.updatedAt) || 0) - (t3ParseTimestamp(reading.updatedAt) || 0)) <= 600_000);
      if (split) composition = split;
    }
    const { slices,deferred } = t3MeasuredSlices(composition,usedTokens,maxTokens,reserveTokens,remainingTokens);
    const groups = input.includeActivity ? t3ContextActivity(liveItems) : [];

    // Never pair a last-call numerator with a cumulative denominator, and reject clamped ACP reports.
    const [cacheIn, cacheHit, cacheScope] = [
      [reading?.lastInputTokens, reading?.lastCachedInputTokens, "step"],
      [reading?.inputTokens, reading?.cachedInputTokens, "step"],
      [agg.cacheInput, agg.cacheRead, "cumulative"],
    ].find(
      ([n, c, scope]) =>
        Number.isFinite(n) &&
        n > 0 &&
        Number.isFinite(c) &&
        c >= 0 &&
        c <= n &&
        !(scope === "cumulative" && c === n) &&
        !(scope === "step" && realUsed !== null && realUsed > 0 && n < realUsed * 0.2 && c === n)
    ) ?? [null, null, null];
    let cache = null;
    if (cacheIn !== null && cacheHit !== null) {
      const cached = Math.max(0, Math.min(cacheIn, cacheHit));
      const fresh = Math.max(0, cacheIn - cached);
      cache = {
        available: true,
        scope: cacheScope,
        cachedTokens: cached,
        newTokens: fresh,
        cachedPct: (cached / cacheIn) * 100,
        newPct: (fresh / cacheIn) * 100,
      };
    }

    const ignored = new Set(rawMessages.filter(m => m.role === "user" && !isUser(m)).map(m => m.id).filter(Boolean));
    const validRuns = rawRuns.filter(r => !excluded.has(r.id) && !ignored.has(r.userMessageId));
    const turns = rawMessages.some(m => m.role === "user") ? new Set(users.map(m => m.id ?? m)).size
      : new Set(validRuns.map(r => r.userMessageId).filter(Boolean)).size || null;

    const rawIoTotal = agg.ioTurns > 0 ? agg.ioInput + agg.ioOutput : null;
    const ioTotal = rawIoTotal !== null && (realUsed === null || rawIoTotal >= realUsed) ? rawIoTotal : null;
    const total = reading?.totalProcessedTokens;
    const topTotal = Number.isSafeInteger(total) && total > 0 && total >= (realUsed ?? 0) &&
      total !== barrier?.beforeTokenCount ? total : null;
    const totalTokens = topTotal ?? ioTotal;
    const partialTotal = !topTotal;
    const ttftMs = t3EstimateTtftMs(providerTurns, activeProviderThreadId, items);

    const latestProviderTurn = providerTurns.at(-1) ?? null;
    const latestRun = validRuns.findLast(r => !activeProviderThreadId || !r.providerThreadId || r.providerThreadId === activeProviderThreadId) ?? null;
    const timingSource = latestRun?.startedAt && (!latestProviderTurn?.startedAt ||
      t3ParseTimestamp(latestRun.startedAt) > t3ParseTimestamp(latestProviderTurn.startedAt))
      ? latestRun : latestProviderTurn ?? latestRun;
    const rawStart = timingSource ? t3ParseTimestamp(timingSource.startedAt) : NaN;
    const rawEnd = timingSource ? t3ParseTimestamp(timingSource.completedAt) : NaN;
    const timingStatus = typeof timingSource?.status === "string" ? timingSource.status.trim().toLowerCase() : "";
    const turnStartedAt = Number.isFinite(rawStart) ? rawStart : null;
    const turnCompletedAt = Number.isFinite(rawEnd) ? rawEnd : null;
    const turnRunning = Boolean(
      turnStartedAt !== null &&
      turnCompletedAt === null &&
      ["running", "pending", "in_progress", "streaming", "queued"].includes(timingStatus)
    );

    return {
      usedTokens,
      maxTokens,
      usedPercentage,
      modelName: modelInfo.modelName,
      source: unknown ? "pending" : compactCount && !reported ? "compaction" : "reported",
      hasRealTotal: !unknown && realUsed !== null,
      unknown: !!unknown,
      slices, deferred, groups, hostThreshold:hostPoint,
      recent: input.includeActivity ? turnReports.filter(u => u && matches(u) && fresh(u) &&
        Number.isSafeInteger(u.usedTokens) && u.usedTokens > 0 && Number.isFinite(t3ParseTimestamp(u.updatedAt)))
        .sort((a,b) => t3ParseTimestamp(b.updatedAt)-t3ParseTimestamp(a.updatedAt)).slice(0,5) : [],
      measuredAt: t3ParseTimestamp(reported?.updatedAt ?? (compactCount ? barrierMs : null)) || null,
      reserveTokens,
      remainingTokens,
      compactThreshold: threshold,
      compactThresholdPct: threshold && maxTokens ? Math.round((threshold / maxTokens) * 1000) / 10 : null,
      cache,
      agg,
      ttftMs,
      toolSteps,
      totalTokens, partialTotal,
      cost: reading?.cost ?? (fresh(usage) ? usage?.cost : null),
      turns,
      messagesCount: rawMessages.length > 0 ? rawMessages.length : null,
      turnStartedAt,
      turnCompletedAt,
      turnRunning,
    };
  } catch {
    return null;
  }
}

function t3FinishedTurnSample(turn, turnItems) {
  if (!turn?.id || !Array.isArray(turnItems) || turnItems.length === 0) return null;
  const usage = turn.turnTokenUsage;
  const okStatus = usage?.usageStatus === "complete" || usage?.usageStatus === "partial";
  if (!okStatus || usage.hasSubagents || !Number.isFinite(usage.outputTokens)) return null;
  if (t3IsSuspectTurnUsage(turn, usage, turnItems)) return null;
  const tokens = usage.outputTokens - (Number.isFinite(usage.otherUsage?.outputTokens) ? usage.otherUsage.outputTokens : 0);
  const startMs = t3ParseTimestamp(turn.startedAt);
  const endMs = t3ParseTimestamp(turn.completedAt);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) return null;
  if (turnItems.length >= 60) {
    let earliest = Infinity;
    for (const it of turnItems) {
      const ts = t3ParseTimestamp(it?.startedAt);
      if (Number.isFinite(ts) && ts < earliest) earliest = ts;
    }
    if (Number.isFinite(earliest) && earliest - startMs > 5 * 60 * 1000) return null;
  }
  const ms = t3ModelActiveMs(turnItems, startMs, endMs);
  return tokens > 0 && ms >= T3_RATE_MIN_ACTIVE_MS ? { turnId: turn.id, tokens, ms, at: endMs } : null;
}

// Report comparable finished provider turns plus live step samples. Weight rates by generation time.
export function t3Throughput(turns, items, activeId, extraSamples = null) {
  const groups = new Map();
  for (const item of items ?? []) {
    if (!item?.providerTurnId) continue;
    if (!groups.has(item.providerTurnId)) groups.set(item.providerTurnId, []);
    groups.get(item.providerTurnId).push(item);
  }
  const samples = [];
  const coveredTurnIds = new Set();
  for (const turn of turns ?? []) {
    if (!turn?.id || coveredTurnIds.has(turn.id) || turn.promptDropped || (activeId && turn.providerThreadId !== activeId)) continue;
    const st = turn?.status;
    if (st === "completed") {
      const sample = t3OutputSample(turn, groups.get(turn.id)) ?? t3FinishedTurnSample(turn, groups.get(turn.id));
      if (sample) {
        samples.push({ ...sample, turnId: turn.id });
        coveredTurnIds.add(turn.id);
      }
    } else if (st === "failed" || st === "interrupted") {
      const sample = t3FinishedTurnSample(turn, groups.get(turn.id));
      if (sample) {
        samples.push(sample);
        coveredTurnIds.add(turn.id);
      }
    }
  }
  const live = Array.isArray(extraSamples) ? extraSamples : (activeId ? t3LiveStepSamples.get(activeId) : null);
  if (Array.isArray(live)) {
    for (const s of live) {
      if (!s || coveredTurnIds.has(s.turnId)) continue;
      if (Number.isFinite(s.tokens) && s.tokens > 0 && Number.isFinite(s.ms) && s.ms >= T3_RATE_MIN_CALL_MS) {
        samples.push(s);
      }
    }
  }
  samples.sort((a, b) => a.at - b.at);
  const rate = (rows) => rows.length
    ? 1000 * rows.reduce((sum, s) => sum + s.tokens, 0) / rows.reduce((sum, s) => sum + s.ms, 0)
    : null;
  return { recent: rate(samples.slice(-1)), window: rate(samples.slice(-5)), all: rate(samples), count: samples.length };
}

export function t3PickUsageLimitResetAt(windows, now = Date.now()) {
  const valid = (Array.isArray(windows) ? windows : []).filter((w) => {
    const ms = t3ParseTimestamp(w?.resetsAt);
    return Number.isFinite(ms) && ms > now;
  }).map((w) => ({ ms: t3ParseTimestamp(w.resetsAt), used: Number(w.usedPercent) }));
  if (!valid.length) return null;
  const exhausted = valid.filter((w) => Number.isFinite(w.used) && w.used >= 99);
  if (exhausted.length) return Math.max(...exhausted.map((w) => w.ms));
  const near = valid.filter((w) => Number.isFinite(w.used) && w.used >= 80).sort((a, b) => b.used - a.used);
  if (near.length) return near[0].ms;
  if (valid.length === 1) return valid[0].ms;
  return null;
}

export function t3CompactQueued(stats) {
  return !!stats?.runs?.some(run => run.status === "queued" && run.userMessageId &&
    stats.messages?.some(m => m.id === run.userMessageId && /^\/compact(?:\s|$)/i.test(m.text?.trim() ?? "")));
}

const T3_THRESHOLDS = [0, 75, 80, 85, 90];
export function t3CompactPct(usage) {
  return Number.isFinite(usage?.usedTokens) && usage.usedTokens >= 0 &&
    Number.isFinite(usage.maxTokens) && usage.maxTokens > 0
    ? Math.min(100, 100 * usage.usedTokens / usage.maxTokens) : null;
}

export function t3CanRequestCompact(bridge, selection) {
  return Boolean(bridge?.key && bridge.supported && !bridge.disabled &&
    selection?.providerAvailable && !selection.multipleModelSelections &&
    selection.selectedModelSelection?.instanceId === bridge.instanceId &&
    (!bridge.model || selection.selectedModelSelection?.model === bridge.model));
}

// One attempt per high-water crossing. Only a later low reading re-arms it.
export function t3CompactDecision({ threshold, pct, latched, blocked, manual }) {
  if (blocked) return "wait";
  if (manual) return "request";
  if (!threshold || pct == null || !Number.isFinite(pct)) return "wait";
  if (pct < threshold) return latched ? "reset" : "wait";
  return latched ? "wait" : "request";
}

// Ensure styles are injected if loaded in browser
if (typeof document !== "undefined") {
  t3EnsureEnhancerStyles();
}

// --- Factory function to create the usage rings runtime with host dependencies ---

export function createUsageRingsRuntime(host) {
  const {
    React,
    jsx,
    jsxs,
    Fragment,
    useI18n,
    useFormatMessage,
    useLocale,
    useMinuteNow,
    useSettingsSelector,
    timestampFormatSelector,
    formatCompactTokens,
    formatDuration,
    formatTimestamp,
    paceLabels,
    resolveAccountLimits,
    getLimitsUnavailable,
    getWindowLeftPct,
    getWindowPace,
    getWindowTimeLeft,
    DetailsSection,
    DetailsRow,
    Link,
    Tooltip,
    TooltipTrigger,
    TooltipPopup,
    Popover,
    PopoverTrigger,
    PopoverPopup,
    PlusIcon,
    ProviderIcon,
    composerDraftStore,
    rightPanelStore,
    getPanelState,
    usePreviewState,
    makeThreadContext,
    makeEnvironmentContext,
    makePrReviewComment,
    filterLinkedPrs,
    basename,
    useThreadShells,
    useSearchThreads,
    useFileSearch,
    usePullRequestsQuery,
    useAllEnvironments,
    useEnvironmentMachines,
    canAttachEnvSelector,
    useStore,
    threadAtoms,
    atomRegistry,
    useModelTraits,
    findEffortTrait,
    findSpeedTrait,
    getSelectChoices,
    isProviderReady,
    shouldShowInstanceBadge = null,
    getInstanceBadgeText = null,
    useAtomValue = null,
    liveHostResources = null,
    hostPressureAtom = null,
    connectionPresentationsAtom = null,
    worstHostPressure = null,
    formatHostBytes = null,
    detailsFilterProviders = null,
    detailsUseAtomValue = null,
    detailsProvidersAtom = null,
    detailsEmptyProviders = null,
    preventDefault = (e) => { if (e && e.pointerType !== "touch") e.preventDefault?.(); },
  } = host;
  // The details* bindings above (all optional) mirror the 0.1.17 host usage-details lookup: that component
  // no longer receives `providers` as a prop and reads filter(useAtomValue(providersValueAtom(env)), cwd)
  // itself. Older hosts still pass `props.providers`, so T3DetailsUsageRings prefers the prop when present.
  // Keep comments out of the destructuring: tests/verify.cjs parses it to check the generated bridge.

  t3EnsureEnhancerStyles();

  const { createContext, memo, useMemo, useCallback, useState, useRef, useContext, useEffect } = React;
  const useIsoLayoutEffect = typeof React.useLayoutEffect === "function" ? React.useLayoutEffect : useEffect;
  const t3Memo = (fn) => (typeof memo === "function" ? memo(fn) : fn);
  let t3NextResetSeq = 0;

  const T3RingsCtx = createContext(null);
  const T3ContextWindowCtx = createContext(null);
  const T3ThreadStatsCtx = createContext(null);
  const T3LiveSpeedCtx = createContext(null);
  const T3ComposerCtx = createContext(null);

  const T3_RUNNING_STATUSES = new Set(["running", "pending", "in_progress", "streaming", "queued"]);
  const T3_SPEED_STAT_INTERVAL_MS = 1000;

  function t3IsRunningStatus(status) {
    return typeof status === "string" && T3_RUNNING_STATUSES.has(status.trim().toLowerCase());
  }

  function t3SameSpeedOutput(a, b) {
    if (a === b) return true;
    if (!a || !b) return false;
    return a.idle === b.idle && a.active === b.active && Math.round(a.value * 10) === Math.round(b.value * 10);
  }

  function t3CollectLiveTurnOutput(providerTurns, activeProviderThreadId, turnItems) {
    if (!Array.isArray(providerTurns) || providerTurns.length === 0) return null;
    const isRunning = (turn) => turn && !turn.promptDropped && t3IsRunningStatus(turn.status);
    const turn =
      providerTurns.findLast(
        (item) => isRunning(item) && (activeProviderThreadId == null || item.providerThreadId === activeProviderThreadId)
      );
    if (!turn?.id) return null;
    const items = Array.isArray(turnItems) ? turnItems.filter((item) => item?.providerTurnId === turn.id) : [];
    return { turn, turnKey: turn.id, items };
  }

  const T3RingsCtxProvider = t3Memo(function T3RingsCtxProvider({
    threadRef,
    compactRef, compactQueue, compactDisabled, compactSupported, compacting,
    providerInstanceId,
    providers,
    sources,
    contextWindow,
    activeModel,
    runs,
    messages,
    turnItems,
    providerTurns,
    activeProviderThreadId,
    children,
  }) {
    const threadEnvId = threadRef?.environmentId ?? null;
    const threadId = threadRef?.threadId ?? null;
    const hasLiveAtom = Boolean(
      threadEnvId &&
      threadId &&
      threadAtoms &&
      typeof threadAtoms.threadAtom === "function" &&
      atomRegistry &&
      typeof atomRegistry.subscribe === "function"
    );
    const threadKey = hasLiveAtom ? `${threadEnvId}\0${threadId}` : null;
    const [speedCtrl] = useState(() => ({
      tracker: t3CreateSpeedTracker(),
      lastSnapshot: null,
      lastEmitted: null,
      lastEmitAt: 0,
      throttleTimer: null,
    }));
    const [atomSpeedState, setAtomSpeedState] = useState(null);
    const [atomTtftState, setAtomTtftState] = useState(null);
    const getLiveProjection = useCallback(() => {
      if (!hasLiveAtom || typeof atomRegistry.get !== "function") return null;
      try {
        return atomRegistry.get(threadAtoms.threadAtom({ environmentId: threadEnvId, threadId }))?.projection ?? null;
      } catch {
        return null;
      }
    }, [hasLiveAtom, threadEnvId, threadId]);
    const liveTtftMs = hasLiveAtom && atomTtftState && atomTtftState.key === threadKey ? atomTtftState.ttftMs : null;
    const threadStats = useMemo(
      () => ({ runs, messages, turnItems, providerTurns, activeProviderThreadId, hasLiveAtom, getLiveProjection, liveTtftMs }),
      [runs, messages, turnItems, providerTurns, activeProviderThreadId, hasLiveAtom, getLiveProjection, liveTtftMs]
    );
    const fallbackSnapshot = useMemo(
      () => (hasLiveAtom ? null : t3CollectLiveTurnOutput(providerTurns, activeProviderThreadId, turnItems)),
      [hasLiveAtom, providerTurns, activeProviderThreadId, turnItems]
    );
    const fallbackLiveSpeed = useMemo(
      () => (hasLiveAtom ? null : t3UpdateSpeedTracker(speedCtrl.tracker, fallbackSnapshot)),
      [hasLiveAtom, speedCtrl, fallbackSnapshot]
    );
    useEffect(() => {
      if (!hasLiveAtom) return undefined;
      let active = true;
      let unsubscribe = null;
      const clearTimers = () => {
        if (speedCtrl.throttleTimer !== null) {
          if (typeof clearTimeout === "function") clearTimeout(speedCtrl.throttleTimer);
          speedCtrl.throttleTimer = null;
        }
      };
      const resetTracker = () => {
        Object.assign(speedCtrl.tracker, t3CreateSpeedTracker());
        speedCtrl.lastSnapshot = null;
      };
      const commitSpeed = (nextSpeed, nowMs) => {
        if (!active) return;
        if (!nextSpeed) {
          clearTimers();
          speedCtrl.lastEmitted = null;
          speedCtrl.lastEmitAt = nowMs;
          setAtomSpeedState((prev) => (prev === null ? prev : null));
          return;
        }
        if (!t3SameSpeedOutput(speedCtrl.lastEmitted, nextSpeed)) {
          speedCtrl.lastEmitted = nextSpeed;
          speedCtrl.lastEmitAt = nowMs;
          setAtomSpeedState({ key: threadKey, speed: nextSpeed });
        }
      };
      const emitSpeed = (nextSpeed, nowMs) => {
        if (!active) return;
        if (!nextSpeed) {
          commitSpeed(null, nowMs);
          return;
        }
        const prev = speedCtrl.lastEmitted;
        const transition = prev === null || prev.idle !== nextSpeed.idle;
        const elapsed = nowMs - speedCtrl.lastEmitAt;
        if (transition || elapsed >= T3_SPEED_STAT_INTERVAL_MS || typeof setTimeout !== "function") {
          if (speedCtrl.throttleTimer !== null) {
            if (typeof clearTimeout === "function") clearTimeout(speedCtrl.throttleTimer);
            speedCtrl.throttleTimer = null;
          }
          commitSpeed(nextSpeed, nowMs);
        } else if (speedCtrl.throttleTimer === null) {
          const waitMs = Math.max(50, T3_SPEED_STAT_INTERVAL_MS - elapsed);
          const timer = setTimeout(() => {
            speedCtrl.throttleTimer = null;
            if (!active) return;
            const flushNow = Date.now();
            const latest = t3UpdateSpeedTracker(speedCtrl.tracker, speedCtrl.lastSnapshot);
            commitSpeed(latest, flushNow);
          }, waitMs);
          if (timer && typeof timer.unref === "function") timer.unref();
          speedCtrl.throttleTimer = timer;
        }
      };
      const handleLiveThread = (atomValue) => {
        if (!active) return;
        const proj = atomValue?.projection ?? null;
        const snapshot = proj
          ? t3CollectLiveTurnOutput(
              proj.providerTurns,
              proj.thread?.activeProviderThreadId ?? null,
              proj.turnItems
            )
          : null;
        if (snapshot?.turn?.id && snapshot.turn.startedAt && Array.isArray(snapshot.items)) {
          const ttft = t3EstimateTtftMs([snapshot.turn], snapshot.turn.providerThreadId ?? null, snapshot.items);
          if (Number.isFinite(ttft) && ttft > 0) {
            const turnId = snapshot.turn.id;
            setAtomTtftState((prev) => (prev && prev.key === threadKey && prev.turnId === turnId && prev.ttftMs === ttft ? prev : { key: threadKey, turnId, ttftMs: ttft }));
          }
        }
        speedCtrl.lastSnapshot = snapshot;
        const nowMs = Date.now();
        const nextSpeed = t3UpdateSpeedTracker(speedCtrl.tracker, snapshot);
        emitSpeed(nextSpeed, nowMs);
      };
      resetTracker();
      speedCtrl.lastEmitted = null;
      speedCtrl.lastEmitAt = 0;
      try {
        const atom = threadAtoms.threadAtom({ environmentId: threadEnvId, threadId });
        unsubscribe = atomRegistry.subscribe(atom, handleLiveThread, { immediate: true });
      } catch {}
      return () => {
        active = false;
        clearTimers();
        try {
          if (typeof unsubscribe === "function") unsubscribe();
        } catch {}
        resetTracker();
        speedCtrl.lastEmitted = null;
      };
    }, [hasLiveAtom, threadEnvId, threadId, threadKey, speedCtrl]);
    const liveSpeed = hasLiveAtom
      ? (atomSpeedState && atomSpeedState.key === threadKey ? atomSpeedState.speed : null)
      : fallbackLiveSpeed;
    const compactBridge = useMemo(() => ({
      key: threadEnvId && threadId && activeProviderThreadId && providerInstanceId
        ? ["t3e:compact:v1", threadEnvId, threadId, providerInstanceId, activeProviderThreadId].join("/") : null,
      ref: compactRef, queue: compactQueue, supported: compactSupported, disabled: compactDisabled, compacting,
      instanceId: providerInstanceId, model: activeModel,
    }), [threadEnvId, threadId, activeProviderThreadId, providerInstanceId, activeModel, compactRef,
      compactQueue, compactSupported, compactDisabled, compacting]);
    const value = useMemo(
      () => ({ providerInstanceId, providers, sources, activeModel, compactBridge }),
      [providerInstanceId, providers, sources, activeModel, compactBridge]
    );
    return jsx(T3RingsCtx.Provider, {
      value,
      children: jsx(T3ContextWindowCtx.Provider, {
        value: contextWindow,
        children: jsx(T3ThreadStatsCtx.Provider, {
          value: threadStats,
          children: jsx(T3LiveSpeedCtx.Provider, { value: liveSpeed, children }),
        }),
      }),
    });
  });

  const T3ComposerCtxProvider = t3Memo(function T3ComposerCtxProvider({
    canAttach,
    addComposerAttachments,
    focusComposer,
    composerRef,
    insertText,
    runtimeMode,
    runtimeModeOptions,
    onRuntimeModeChange,
    composerDraftTarget,
    environmentId,
    routeThreadRef,
    gitCwd,
    pullRequestProjectId,
    activeThreadId,
    linkedEnvironments,
    skills,
    pullRequests,
    children,
  }) {
    const focusAtEnd = useCallback(() => composerRef?.current?.focusAtEnd(), [composerRef]);
    const value = useMemo(
      () => ({
        canAttach,
        addComposerAttachments,
        focusComposer,
        focusAtEnd,
        insertText,
        runtimeMode,
        runtimeModeOptions,
        onRuntimeModeChange,
        composerDraftTarget,
        environmentId,
        routeThreadRef,
        gitCwd,
        pullRequestProjectId,
        activeThreadId,
        linkedEnvironments,
        skills,
        pullRequests,
      }),
      [
        canAttach,
        addComposerAttachments,
        focusComposer,
        focusAtEnd,
        insertText,
        runtimeMode,
        runtimeModeOptions,
        onRuntimeModeChange,
        composerDraftTarget,
        environmentId,
        routeThreadRef,
        gitCwd,
        pullRequestProjectId,
        activeThreadId,
        linkedEnvironments,
        skills,
        pullRequests,
      ]
    );
    return jsx(T3ComposerCtx.Provider, { value, children });
  });

  function t3QuotaColor(pct, isOuter) {
    if (pct <= 10) return "color-mix(in srgb, var(--destructive) 72%, var(--foreground))";
    if (pct <= 20) return "color-mix(in srgb, var(--warning, orange) 55%, var(--foreground))";
    return isOuter ? "var(--app-theme-accent, var(--primary))" : "color-mix(in srgb, var(--app-theme-accent, var(--primary)) 42%, var(--foreground))";
  }

  function t3ContextColor(pct) {
    return pct >= 75 ? t3QuotaColor(pct > 85 ? 10 : 20, false) : "var(--app-theme-accent, var(--primary))";
  }

  const T3_LOW_LEFT_PCT = 15;
  // One tint per provider so accounts of the same driver read as a group; a user-set account colour wins.
  function t3ProviderTint(entry) {
    if (entry?.accentColor) return entry.accentColor;
    const kind = String(entry?.driverKind ?? entry?.driver ?? "");
    return /codex/i.test(kind) ? "#10a37f" : /antigravity/i.test(kind) ? "#7c6fd6" : /claude/i.test(kind) ? "#d97757" : null;
  }

  // One quota pool for the composer popover: compact concentric rings (outer 7d, inner 5h) beside the title
  // and balanced flex legend rows (left: dot + label + %; right: reset countdown).
  function t3QuotaRow({ item, badge = null, now, fmtFn, tsFmt, isZh }) {
    const dual = item.kind === "dual";
    const shortWindow = dual ? item.shortWindow : item.window;
    const pct = getWindowLeftPct(shortWindow);
    const color = t3QuotaColor(pct, false);
    const renderReset = (window, value) => {
      const resetMs = t3ParseTimestamp(window.resetsAt);
      if (Number.isFinite(resetMs) && resetMs > now) {
        const duration = typeof formatDuration === "function" ? formatDuration(resetMs - now, fmtFn) : null;
        if (!duration) return null;
        const exactTime = tsFmt && typeof formatTimestamp === "function"
          ? formatTimestamp(new Date(resetMs).toISOString(), tsFmt, now, undefined, fmtFn)
          : null;
        return jsx("span", {
          className: "t3e-card-meta t3e-quota-reset",
          title: exactTime ? (isZh ? `预计 ${exactTime} 重置` : `Resets ${exactTime}`) : undefined,
          children: isZh ? `${duration}后重置` : `Resets in ${duration}`,
        });
      }
      if (!Number.isFinite(resetMs) && value >= 100) {
        return jsx("span", {
          className: "t3e-card-meta t3e-quota-reset",
          children: isZh ? "满额" : "Full",
        });
      }
      return null;
    };
    const renderPct = (value, tone) => jsx("span", {
      className: "t3e-quota-pct",
      style: value <= 20 ? { color: tone } : undefined,
      children: `${value}%`,
    });
    const renderWindow = (window, value, tone, key) => {
      const tag = t3WindowShortTag(window, isZh);
      return jsxs("div", {
        className: "t3e-quota-legend",
        children: [
          jsxs("span", {
            className: "t3e-quota-left",
            children: [
              jsx("span", { className: "t3e-quota-dot", "aria-hidden": true, style: { backgroundColor: tone } }),
              tag ? jsx("span", { className: "t3e-quota-label", children: tag }) : null,
              renderPct(value, tone),
            ],
          }),
          renderReset(window, value),
        ],
      }, key);
    };
    const title = jsx("span", { className: "t3e-quota-title truncate", children: item.title });
    let ring, details;
    if (dual) {
      const weekPct = getWindowLeftPct(item.longWindow);
      const weekColor = t3QuotaColor(weekPct, true);
      ring = jsx(T3RingSvg, {
        size: 36, outerPct: weekPct, innerPct: pct, outerColor: weekColor, innerColor: color, stroke: 3.2, gap: 2.0,
      });
      details = [
        jsxs("div", { className: "flex min-w-0 items-center gap-1.5", children: [title, badge] }, "title"),
        renderWindow(shortWindow, pct, color, "short"),
        renderWindow(item.longWindow, weekPct, weekColor, "long"),
      ];
    } else {
      ring = jsx(T3RingSvg, { size: 36, outerPct: pct, innerPct: null, outerColor: color, stroke: 3.2 });
      details = [
        jsxs("div", { className: "flex min-w-0 items-center gap-1.5", children: [title, badge] }, "title"),
        renderWindow(shortWindow, pct, color, "short"),
        shortWindow.budget ? jsx("span", { className: "t3e-card-meta t3e-quota-budget",
          children: shortWindow.budget + " credits" }, "budget") : null,
      ];
    }
    return [
      jsx("span", { className: "t3e-quota-ring", children: ring }, "ring"),
      jsx("div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: details }, "details"),
    ];
  }

  function t3FormatPct(pct) {
    if (!Number.isFinite(pct)) return null;
    const clamped = Math.max(0, Math.min(100, pct));
    return (clamped > 0 && clamped < 10 ? clamped.toFixed(1) : Math.round(clamped)) + "%";
  }

  const T3RingSvg = t3Memo(function T3RingSvg({
    size = 36,
    outerPct = null,
    innerPct = null,
    outerColor = "#D4714E",
    innerColor = "#2F855A",
    stroke = 3.3,
    gap = null,
    trackOpacity = 0.16,
  }) {
    const c = size / 2;
    const dual = outerPct !== null && innerPct !== null;
    const pad = size <= 20 ? 0.3 : 0.5;
    const ringGap = gap !== null ? gap : (size <= 20 ? 1.4 : 2.2);
    const rOut = c - stroke / 2 - pad;
    const rIn = dual ? Math.max(2.6, rOut - stroke - ringGap) : rOut;
    const ring = (r, pct, color, key) => {
      const p = Math.max(0, Math.min(100, Number(pct) || 0));
      const circ = 2 * Math.PI * r;
      const dash = (p / 100) * circ;
      return jsxs(
        Fragment,
        {
          children: [
            jsx("circle", {
              cx: c,
              cy: c,
              r,
              fill: "none",
              stroke: color === "currentColor" ? "currentColor" : color,
              style: String(color).startsWith("var(") ? { stroke: color } : undefined,
              strokeOpacity: trackOpacity,
              strokeWidth: stroke,
            }),
            p > 0
              ? jsx("circle", {
                  cx: c,
                  cy: c,
                  r,
                  fill: "none",
                  stroke: color,
                  style: String(color).startsWith("var(") ? { stroke: color } : undefined,
                  strokeWidth: stroke,
                  strokeLinecap: "round",
                  strokeDasharray: `${dash.toFixed(2)} ${circ.toFixed(2)}`,
                  transform: `rotate(-90 ${c} ${c})`,
                })
              : null,
          ],
        },
        key
      );
    };
    return jsxs("svg", {
      "data-t3-ring": "true",
      width: size,
      height: size,
      viewBox: `0 0 ${size} ${size}`,
      className: "block shrink-0 overflow-visible",
      "aria-hidden": true,
      children: [
        outerPct !== null ? ring(rOut, outerPct, outerColor, "outer") : null,
        innerPct !== null ? ring(dual ? rIn : rOut, innerPct, innerColor, "inner") : null,
      ],
    });
  });

  function t3WindowTooltipLines(w, now, tFn, fmtFn, tsFmt) {
    const left = getWindowLeftPct(w);
    const pace = getWindowPace(w, now);
    const timeLeft = getWindowTimeLeft(w, now);
    const resetMs = w.resetsAt ? t3ParseTimestamp(w.resetsAt) : NaN;
    const resetStr =
      w.resetsAt && resetMs > now
        ? tFn("Resets in {duration} · {time}", {
            duration: formatDuration(resetMs - now, fmtFn),
            time: formatTimestamp(w.resetsAt, tsFmt, now, void 0, fmtFn),
          })
        : null;
    return jsxs(
      "div",
      {
        className: "flex flex-col gap-0.5",
        children: [
          jsx("span", {
            className: "font-medium text-foreground",
            children: tFn("{label}: {left}% left", { label: w.label, left }),
          }),
          pace && timeLeft !== null
            ? jsxs("span", {
                className: "text-muted-foreground",
                children: [fmtFn(paceLabels[pace]), " · ", tFn("{timeLeft}% of the window left", { timeLeft })],
              })
            : null,
          resetStr ? jsx("span", { className: "text-muted-foreground", children: resetStr }) : null,
        ],
      },
      w.id
    );
  }

  function t3ResolveLimits(ctx, now, instanceId = ctx?.providerInstanceId) {
    if (!ctx || instanceId == null) return null;
    const { providers } = ctx;
    // The host can change what it passes down between releases (0.1.17 dropped `providers` from the
    // details props). A decorative quota readout must never take the whole thread view down, so
    // bail out on non-arrays and swallow resolver failures instead of throwing during render.
    if (!Array.isArray(providers)) return null;
    const sources = Array.isArray(ctx.sources) ? ctx.sources : T3_EMPTY_ARR;
    let resolved = null;
    try {
      // 0.1.14: resolveAccountLimits takes the active model as its 5th argument so quota
      // accounts and `{kind:"pool"}` windows are filtered the same way the host does.
      resolved = resolveAccountLimits(instanceId, providers, sources, now, ctx?.activeModel ?? null);
    } catch {
      resolved = null;
    }
    const account = resolved?.accounts?.find((a) => a.instanceId === instanceId);
    return (
      account?.limits ??
      resolved?.accounts?.find((a) => a?.limits?.kind === "pool" && a?.providerInstanceId === instanceId)?.limits ??
      providers?.find((p) => p.instanceId === instanceId)?.usageLimits ??
      null
    );
  }

  function t3ReadQuota(ctx, instanceId, now, formatMessage) {
    const limits = t3ResolveLimits(ctx, now, instanceId);
    const unavailable = limits ? getLimitsUnavailable(limits, formatMessage) : null;
    const windows = !unavailable && Array.isArray(limits?.windows) ? limits.windows.filter(w =>
      Number.isFinite(w?.usedPercent) && w.usedPercent >= 0 && w.usedPercent <= 100 &&
      (w.resetsAt == null || t3ParseTimestamp(w.resetsAt) > now)) : T3_EMPTY_ARR;
    return { unavailable, windows, paired: t3PairUsageWindows(windows) };
  }

  function t3UrIsZh() {
    return (
      typeof document !== "undefined" &&
      /^zh/i.test(document.documentElement?.lang || (typeof navigator !== "undefined" ? navigator.language : "") || "")
    );
  }

  function t3FormatDurationMs(ms) {
    if (ms === null || ms === undefined || !Number.isFinite(ms) || ms <= 0) return null;
    if (ms < 1000) return Math.round(ms) + " ms";
    const sec = ms / 1000;
    const isZh = t3UrIsZh();
    if (Math.round(sec) < 60) return (sec < 10 ? sec.toFixed(1) : Math.round(sec)) + (isZh ? " 秒" : "s");
    const m = Math.floor(Math.round(sec) / 60);
    const s = Math.round(sec) % 60;
    if (isZh) return s > 0 ? `${m} 分 ${s} 秒` : `${m} 分`;
    return s > 0 ? `${m}m ${s}s` : `${m}m`;
  }

  function t3FormatCost(cost) {
    if (!cost || typeof cost.amount !== "number" || !Number.isFinite(cost.amount) || cost.amount <= 0) return null;
    if (typeof cost.currency !== "string" || !cost.currency.trim()) return null;
    const sym = cost.currency === "USD" ? "$" : `${cost.currency} `;
    if (cost.amount < 0.001) return "<" + sym + "0.001";
    const val = cost.amount < 1 ? cost.amount.toFixed(3) : cost.amount.toFixed(2);
    return `${sym}${val}`;
  }

  function t3FormatSpeedValue(rate, loc, isLive = false) {
    if (rate === null || rate === undefined || !Number.isFinite(rate)) return null;
    if (rate <= 0) return null;
    if (isLive) {
      return (rate >= 10 ? Math.round(rate) : Number(rate.toFixed(1))).toLocaleString(loc);
    }
    return rate.toLocaleString(loc, { maximumSignificantDigits: 3 });
  }

  // Only the latest finished turn counts: an older turn's figure would look like the current one.
  function t3LastTurnOutputRate(providerTurns, activeProviderThreadId, turnItems) {
    if (!Array.isArray(providerTurns)) return null;
    let latest = null;
    let latestAt = -Infinity;
    for (const turn of providerTurns) {
      if (
        !turn ||
        turn.promptDropped ||
        t3IsRunningStatus(turn.status) ||
        (activeProviderThreadId && turn.providerThreadId && turn.providerThreadId !== activeProviderThreadId)
      )
        continue;
      const end = t3ParseTimestamp(turn.completedAt);
      if (end > latestAt) {
        latest = turn;
        latestAt = end;
      }
    }
    return latest ? t3TurnOutputRate(latest, turnItems) : null;
  }

  function T3QuotaPopoverCard({ paired, now, tFn, fmtFn, activeQuota, onClose }) {
    const isZh = t3UrIsZh();
    const tsFmt = typeof useSettingsSelector === "function" && timestampFormatSelector
      ? useSettingsSelector(timestampFormatSelector)
      : null;
    const activeWindows = activeQuota ? quotaWindows(activeQuota) : T3_EMPTY_ARR;
    const renderPool = (item) => {
      const badge = quotaWindows(item).some((window) => activeWindows.includes(window)) ? jsx("span", {
        className: "t3e-active-badge shrink-0",
        children: isZh ? "当前" : "Active",
      }) : null;
      return jsx(Link, {
        to: "/usage",
        onClick: onClose,
        className: "t3e-row t3e-card-row t3e-quota-row cursor-pointer text-left",
        children: t3QuotaRow({ item, badge, now, fmtFn, tsFmt, isZh }),
      }, item.key);
    };
    return jsxs("div", {
      className: "t3e-card",
      children: [
        jsxs("div", {
          className: "t3e-card-head",
          children: [
            jsx("span", {
              className: "t3e-card-title",
              children: isZh ? "剩余额度" : "Remaining quota",
            }),
          ],
        }),
        paired.length > 0
          ? jsxs("div", {
              className: "flex flex-col gap-1",
              children: paired.map(renderPool),
            })
          : jsx("div", { className: "px-1 text-muted-foreground", children: tFn("Unavailable") }),
      ],
    });
  }

  function t3FormatCtxPct(pct) {
    if (!Number.isFinite(pct)) return "—";
    const c = Math.max(0, Math.min(100, pct));
    if (c === 0) return "0%";
    if (c < 0.1) return "<0.1%";
    if (c === 100) return "100%";
    if (c > 99.9) return ">99.9%";
    return Math.abs(c - Math.round(c)) < 0.05 ? `${Math.round(c)}%` : `${c.toFixed(1)}%`;
  }

  function useT3Compaction(bridge, usage, stats) {
    const queued = t3CompactQueued(stats);
    const [failedKey, setFailed] = useState(null);
    const key = bridge?.key;
    const pct = t3CompactPct(usage);
    const [revision, redraw] = useState(0);
    const [pendingKey, setPending] = useState(null);
    const pending = !!key && pendingKey === key;
    const blocked = pending || queued || !!bridge?.compacting || !!bridge?.disabled;
    const busy = useRef(false);
    // The last choice for a provider applies to its threads that have none of their own.
    const providerKey = key && bridge.instanceId ? "t3e:compact:v1:default/" + bridge.instanceId : null;
    const read = () => {
      try {
        const n = key ? Number(localStorage.getItem(key) ?? (providerKey && localStorage.getItem(providerKey))) : 0;
        return T3_THRESHOLDS.includes(n) ? n : 0;
      } catch { return 0; }
    };
    const threshold = useMemo(read, [key, revision]);
    const live = useRef(null);
    const latch = key + ":latched";
    const request = (manual) => {
      if (!key) return;
      const dispatch = async () => {
        if (blocked || busy.current || live.current !== bridge || document.visibilityState !== "visible" || (!manual && read() !== threshold)) return;
        const composer = bridge.ref?.current;
        if (!bridge.queue || !t3CanRequestCompact(bridge, composer?.getSendContext?.())) {
          if (manual) setFailed(key);
          return;
        }
        const setting = read();
        let latched = false;
        try { latched = localStorage.getItem(latch) === "1"; } catch {}
        const action = t3CompactDecision({ threshold: setting, pct, latched, blocked: !!pending, manual });
        if (action === "wait") return;
        if (action === "reset") {
          try { localStorage.removeItem(latch); } catch {}
          return;
        }
        try { localStorage.setItem(latch, "1"); } catch { if (!manual) return; }
        busy.current = true;
        setFailed(null);
        setPending(key);
        try {
          await bridge.queue("/compact");
        } catch {
          // Failed deliveries require a manual retry. Never flood a disconnected session.
          setFailed(key);
        } finally {
          busy.current = false;
          setPending(null);
        }
      };
      // Serialize same-origin windows and recheck both the thread and threshold inside the lock.
      if (navigator.locks?.request) {
        navigator.locks.request(key, { ifAvailable: true }, lock => lock && dispatch()).catch(() => setFailed(key));
      } else dispatch();
    };
    useIsoLayoutEffect(() => {
      live.current = bridge;
      return () => { live.current = null; };
    }, [bridge, key, pct, threshold, blocked]);
    useEffect(() => {
      if (!key) return;
      const refresh = e => { if (!e.key || e.key === key) redraw(n => n + 1); };
      window.addEventListener("storage", refresh);
      document.addEventListener("visibilitychange", refresh);
      return () => {
        window.removeEventListener("storage", refresh);
        document.removeEventListener("visibilitychange", refresh);
      };
    }, [key]);
    useEffect(() => {
      if (!threshold || !bridge?.supported || blocked || pct === null) return;
      const timer = setTimeout(() => request(false), 1200);
      return () => clearTimeout(timer);
    }, [bridge, threshold, blocked, pct, revision]);
    const select = n => {
      if (!key || live.current !== bridge) return;
      try {
        setFailed(null);
        localStorage.setItem(key, String(n));
        if (providerKey) n ? localStorage.setItem(providerKey, String(n)) : localStorage.removeItem(providerKey);
        if (!n) localStorage.removeItem(latch);
        redraw(i => i + 1);
      } catch {}
    };
    return { threshold, select, now: () => request(true), supported: !!bridge?.supported && !!key,
      disabled: blocked, busy: !!bridge?.compacting, queued, pending, failed: !!key && failedKey === key, pct };
  }

  function T3CompactPanel({ control, zh, max, host }) {
    if (!control) return null;
    const { threshold, select, now, supported, disabled, busy } = control;
    const txt = (a,b) => zh ? a : b;
    const point = n => n && max ? Math.min(host ?? max, Math.round(max*n/100)) : host;
    const state = !supported ? txt("暂不支持","Unavailable") : busy ? txt("压缩中","Compacting")
      : control.queued ? txt("已排队","Queued") : control.pending ? txt("提交中","Submitting")
      : control.failed ? txt("提交失败，可重试","Retry")
      : point(threshold) ? t3FormatCtxK(point(threshold)) + " tok"
      : !threshold ? txt("跟随模型","Provider default") : threshold + "%";
    const title = txt("自动压缩","Auto-compact");
    return jsxs("section", { className:"t3e-compact", "aria-label":title, children:[
      jsxs("div", { className:"t3e-ctxwin-line", children:[
        jsx("strong", { children:title }),
        jsx("span", { role:"status", className:"t3e-ctxwin-muted", children:state })
      ] }),
      jsx("div", { className:"t3e-compact-row", role:"group", "aria-label":txt("压缩阈值","Threshold"),
        children:T3_THRESHOLDS.map(n => jsx("button", {
          type:"button", disabled:!supported && n !== 0, "aria-pressed":n === (threshold ?? 0),
          title:point(n) ? point(n).toLocaleString() + " tok" : n ? n + "%" : txt("跟随模型默认设置","Use the provider default"),
          onClick:() => select(n), children:n ? n + "%" : txt("默认","Auto")
        }, n)) }),
      jsx("button", { type:"button", disabled:!supported || disabled || busy, onClick:now,
        children:txt("立即压缩","Compact now") })
    ] });
  }

  function revealContextGroup(event, key) {
    const card = event.currentTarget.closest(".t3e-ctxwin-card");
    const detail = card?.querySelector('details[data-group="' + key + '"]');
    if (!detail) return;
    detail.open = true;
    detail.querySelector("summary")?.focus({ preventScroll:true });
    const sc = detail.closest?.('.t3e-ctxwin-body, [data-slot="popover-popup"]');
    if (sc && sc.scrollHeight > sc.clientHeight && typeof detail.getBoundingClientRect === "function" && typeof sc.getBoundingClientRect === "function") {
      const dr = detail.getBoundingClientRect(), sr = sc.getBoundingClientRect();
      if (dr.top < sr.top) sc.scrollTop = Math.max(0, sc.scrollTop + dr.top - sr.top - 4);
      else if (dr.bottom > sr.bottom) sc.scrollTop = Math.min(sc.scrollHeight - sc.clientHeight, sc.scrollTop + dr.bottom - sr.bottom + 4);
    } else {
      detail.scrollIntoView?.({ block:"nearest" });
    }
  }

  function T3ThroughputPopover({ rate, isLive, liveDot, breakdown, liveTtftMs, turns, items, activeId, zh, loc }) {
    const [open, setOpen] = useState(false);
    const rates = useMemo(() => open ? t3Throughput(turns, items, activeId) : null, [open, turns, items, activeId, rate, isLive]);
    const ms = breakdown?.ttftMs > 0 ? breakdown.ttftMs : liveTtftMs;
    const ttft = Number.isFinite(ms) && ms > 0 ? (ms / 1000).toFixed(2) + "s" : null;
    const cache = breakdown?.cache;
    const title = zh ? "吞吐速率" : "Throughput";
    const fmt = (n) => Number.isFinite(n) && n > 0 ? n.toLocaleString(loc, { maximumFractionDigits: 1 }) + " tok/s" : null;
    const rows = open ? [
      [zh ? "首字延迟" : "First token", ttft],
      [zh ? "最近速率" : "Recent", fmt(isLive ? rate : rates?.recent)],
      [zh ? "最近 5 次均速" : "Last 5 samples", fmt(rates?.window)],
      [zh ? "样本均速" : "Sample average", fmt(rates?.all)],
      [zh ? "缓存命中" : "Cache hit", cache?.available ? cache.cachedPct.toFixed(1) + "%" : null],
    ].filter(([, value]) => value !== null && value !== undefined) : [];
    const row = (label, value) => jsxs("div", { children: [
      jsx("span", { children: label }), jsx("strong", { children: value })
    ] }, label);
    return jsxs(Popover, { open, onOpenChange: setOpen, children: [
      jsxs(PopoverTrigger, { openOnHover: true, delay: 80, closeDelay: 140,
        render: jsx("button", { type: "button", className: "t3e-pill t3e-throughput-trigger",
          "aria-label": title, onPointerDown: preventDefault }),
        children: [
          liveDot ? jsx("span", { className: "t3e-ctx-speed-dot", "aria-hidden": true }) : null,
          jsx("span", { className: "t3e-rate-text", children: rate > 0 ? fmt(rate) : ttft ? "TTFT " + ttft : "tok/s" }),
          rate > 0 && ttft ? jsx("span", { className: "t3e-rate-ttft", children: "TTFT " + ttft }) : null,
          jsx("svg", { className: "t3e-rate-icon", viewBox: "0 0 16 16", width: 16, height: 16, "aria-hidden": true,
            children: jsx("path", { d: "M1 9h3l2-6 4 10 2-6h3", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinejoin: "round" }) })
        ] }),
      jsx(PopoverPopup, { side: "top", align: "end", sideOffset: 10, padding: "compact", initialFocus: false, "aria-label": title,
        children: open ? jsxs("div", { className: "t3e-card t3e-throughput", children: [
          jsx("strong", { children: title }),
          ...(rows.length > 0
            ? rows.map(([label, value]) => row(label, value))
            : [jsx("span", { className: "t3e-throughput-empty", children: zh ? "等待模型响应" : "Waiting for model output" }, "empty")]),
        ] }) : null })
    ] });
  }

  function T3ContextPopoverCard({ usage, loc, control }) {
    const stats = useContext(T3ThreadStatsCtx);
    const ringsCtx = useContext(T3RingsCtx);
    const isZh = t3UrIsZh();
    const compactPct = control?.threshold ?? null;
    const projection = stats?.getLiveProjection?.();
    const breakdown = useMemo(
      () => t3ContextBreakdownFrom({ usage, stats, ringsCtx, autoCompactPct: compactPct, includeActivity:true }),
      [usage, stats, ringsCtx, compactPct, projection?.runs, projection?.turnItems, projection?.providerTurns, projection?.thread?.activeProviderThreadId]
    );
    const [nowTick, setNowTick] = useState(() => Date.now());
    const turnRunning = Boolean(breakdown?.turnRunning && breakdown?.turnStartedAt);
    useEffect(() => {
      if (!turnRunning || typeof setInterval !== "function") return undefined;
      setNowTick(Date.now());
      const id = setInterval(() => setNowTick(Date.now()), 1000);
      return () => clearInterval(id);
    }, [turnRunning]);
    const maxT = breakdown?.maxTokens ?? null;
    const usedTokens = breakdown?.usedTokens ?? 0;
    const costStr = t3FormatCost(breakdown?.cost);
    const durationMs =
      turnRunning && breakdown?.turnStartedAt
        ? Math.max(0, nowTick - breakdown.turnStartedAt)
        : (usage?.durationMs ?? (
            breakdown?.turnCompletedAt && breakdown?.turnStartedAt
              ? breakdown.turnCompletedAt - breakdown.turnStartedAt
              : null
          ));
    const duration = t3FormatDurationMs(durationMs);
    const missingHint = isZh ? "等待模型上报" : "Awaiting a report";
    if (breakdown) {
      const b = breakdown;
      const pctNow = b.usedPercentage;
      const pctText = b.unknown ? (isZh ? "待上报" : "Pending") : pctNow === null ? formatCompactTokens(usedTokens) + " tok" : t3FormatCtxPct(pctNow);
      const usedLabel = usedTokens.toLocaleString(loc);
      const maxLabel = maxT ? maxT.toLocaleString(loc) : null;
      const cacheInfo = b.cache;
      const totalText = b.totalTokens != null ? b.totalTokens.toLocaleString(loc) + " tok" : null;
      const tokensTitle = b.totalTokens?.toLocaleString(loc);
      const turnCount = b.turns;
      const stepCount = b.toolSteps;
      const activityText = [
        turnCount !== null && turnCount !== undefined && turnCount > 0
          ? (isZh ? `${Number(turnCount).toLocaleString(loc)} 轮` : `${Number(turnCount).toLocaleString(loc)} ${Number(turnCount) === 1 ? "turn" : "turns"}`)
          : null,
        stepCount !== null && stepCount !== undefined && stepCount > 0
          ? (isZh ? `${Number(stepCount).toLocaleString(loc)} 步` : `${Number(stepCount).toLocaleString(loc)} ${Number(stepCount) === 1 ? "step" : "steps"}`)
          : null,
      ].filter(Boolean).join(" · ") || null;
      const slices = Array.isArray(b.slices) ? b.slices : [];
      const groups = b.groups;
      const complete = false;
      const exactRows = [...slices,...b.deferred];
      // Keep the desktop legend stable even when a provider reports only a total.
      // The lower disclosure lists distinct items. The upper fallback counts events.
      const byKey = new Map(exactRows.map(row => [row.key,row]));
      const groupFor = new Map(groups.map(group => [group.key,group]));
      const measuredParts = ["used","input","new","cached","output","reasoning"].filter(key => byKey.has(key));
      const overview = [...measuredParts,"messages","rules","systemTools","skills","mcp","systemPrompt",
        "mcpInstructions","subagents","other","reserve","free","mcpDeferred","systemDeferred"]
        .map(key => byKey.get(key) ?? T3_CTX_CATEGORIES.find(c => c.key === key))
        .filter(row => !["other","reserve"].includes(row.key) || byKey.has(row.key));
      const details = ["mcp","rules","subagents","skills","mcpDeferred","systemTools","systemDeferred","messages"]
        .map(key => groupFor.get(key)).filter(Boolean);
      const activityLabel = group => {
        const n = group.count.toLocaleString(loc);
        const msg = group.key === "messages", file = group.key === "rules" || group.key === "skills";
        if (isZh) return n + (msg ? " 条" : file ? " 次读取" : " 次调用");
        const unit = msg ? "message" : file ? "read" : "call";
        return n + " " + unit + (group.count === 1 ? "" : "s");
      };
      const clock = ms => {
        const time = new Date(ms);
        return time.toLocaleString(loc, { ...(time.toDateString() !== new Date().toDateString()
          ? {month:"short",day:"numeric"} : {}), hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false });
      };
      const stamp = b.measuredAt && Number.isFinite(new Date(b.measuredAt).getTime()) ? b.measuredAt : null;
      const recent = b.recent;
      const label = s => isZh ? s.labelZh : s.label;
      const exact = b.unknown ? undefined : usedLabel + (maxLabel ? " / " + maxLabel : "");
      const caption = s => label(s) + " · " + s.tokens.toLocaleString(loc) + " tok";
      const missing = isZh ? "提供商未单独上报此项令牌数" : "The provider did not report tokens for this category";
      const entryLabel = name => ({
        user_message:["用户消息","User messages"], assistant_message:["助手消息","Assistant messages"],
        command_execution:["命令执行","Commands"], file_change:["文件修改","File edits"],
        file_search:["文件搜索","File searches"], web_search:["网络搜索","Web searches"],
        subagent:["子智能体","Subagents"], image_view:["查看图片","Images"]
      })[name]?.[isZh ? 0 : 1] ?? name;
      const statCell = (key, label, value, title) => jsxs("div", {
        className: "t3e-ctxwin-stat",
        "data-key": key,
        title,
        children: [
          jsx("span", { className: "t3e-ctxwin-stat-label", children: label }),
          jsx("span", { className: "t3e-ctxwin-stat-value", children: value }),
        ],
      }, key);
      const statCells = [
        ["activity", isZh ? "已加载轮次与步骤" : "Loaded turns & steps", activityText, undefined],
        ["duration", isZh ? "本轮耗时" : "Turn duration", duration, undefined],
        ["tokens", b.partialTotal ? (isZh ? "已记录令牌" : "Recorded tokens") : isZh ? "累计令牌" : "Total tokens", totalText, tokensTitle],
        ["cost", isZh ? "费用" : "Cost", costStr, undefined],
      ].filter(([, , value]) => value !== null && value !== undefined);

      return jsxs("div", {
        className: "t3e-card t3e-ctxwin-card",
        "data-source": b.source || "pending",
        children: [
          jsxs("div", { className:"t3e-ctxwin-head", children:[
            jsxs("div", { className:"t3e-ctxwin-line", children:[
              jsx("strong", { className:"t3e-ctxwin-title", children:isZh ? "上下文" : "Context" }),
              stamp ? jsx("time", { className:"t3e-ctxwin-clock", dateTime:new Date(stamp).toISOString(),
                title:(isZh ? "最近上报 " : "Last report ") + new Date(stamp).toLocaleString(loc),
                children:clock(stamp) }) : null
            ] }),
            jsxs("div", { className:"t3e-ctxwin-line", children:[
              jsx("strong", { children:b.unknown || pctNow === null ? pctText : isZh ? "已用 " + pctText : pctText + " used" }),
              jsx("span", { className:"t3e-ctxwin-muted", title:exact,
                children: maxT ? (b.unknown ? "" : t3FormatCtxK(usedTokens) + " / ") + t3FormatCtxK(maxT) : null })
            ] }),
            maxT && !b.unknown ? jsx("div", { className:"t3e-ctxwin-bar", role:"meter",
              "aria-label":exact, "aria-valuemin":0, "aria-valuemax":maxT, "aria-valuenow":usedTokens,
              children:slices.filter(s => s.key !== "free" && s.tokens > 0)
                .map(s => jsx("span", { "data-segment":s.key, title:caption(s), style:{
                  width:s.pct+"%", backgroundColor:s.color
                } },s.key)) }) : null,
          ] }),
          jsx("div", { className:"t3e-ctxwin-list",
            children:overview.map(s => {
              const group = groupFor.get(s.key);
              const counted = group ?? (complete && ["messages","rules","skills","systemTools","mcp","subagents"].includes(s.key)
                ? { key:s.key,count:0 } : null);
              const measured = Number.isSafeInteger(s.tokens);
              const target = group ? s.key : measured ? "tokens" : null;
              const hint = measured ? caption(s) : counted ? activityLabel(counted) + " · " + missing : missing;
              const unit = !complete && group ? (isZh ? "已加载 " : "Loaded ") : "";
              return jsxs("div", { className:"t3e-ctxwin-row", "data-key":s.key, title:hint, children:[
                jsx("span", { className:"t3e-ctxwin-dot", style:{ backgroundColor:s.color } }),
                target ? jsx("button", { type:"button",className:"t3e-ctxwin-link",
                  onClick:e => revealContextGroup(e,target),children:label(s) }) : jsx("span",{ children:label(s) }),
                measured ? jsx("span", { className:"t3e-ctxwin-tok", children:t3FormatCtxK(s.tokens) })
                  : jsx("span", { className:"t3e-ctxwin-event", children:counted ? unit + activityLabel(counted) : "—" }),
                measured ? jsx("span", { children:s.deferred ? "—" : s.pct === null ? "" : t3FormatCtxPct(s.pct) }) : null
              ] },s.key);
            }) }),
          slices.length || groups.length ? jsxs("div", { className:"t3e-ctxwin-groups", children:[
            ...details.map(g => jsxs("details", { "data-group":g.key, children:[
              jsxs("summary", { title:isZh ? "已加载记录 · 次数" : "Loaded activity · counts", children:[
                jsx("span", { children:label(g) }),
                jsx("span", { children:g.entries.length.toLocaleString(loc) })
              ] }),
              ...g.entries.map(([name,count]) => jsxs("div", { className:"t3e-ctxwin-entry", children:[
                jsx("span", { children:entryLabel(name) }),
                jsx("span", { children:count.toLocaleString(loc) })
              ] },name))
            ] },g.key)),
            slices.length ? jsxs("details", { "data-group":"tokens", children:[
              jsxs("summary", { children:[
                jsx("span", { children:isZh ? "令牌明细" : "Token details" }),
                jsx("span", { children:usedLabel + " tok" })
              ] }),
              ...exactRows.map(s => jsxs("div", { className:"t3e-ctxwin-entry", children:[
                jsx("span", { children:label(s) }),
                jsx("span", { children:s.tokens.toLocaleString(loc) })
              ] },s.key))
            ] }) : null,
            recent.length > 1 ? jsxs("details", { "data-group":"reports", children:[
              jsxs("summary", { children:[
                jsx("span", { children:isZh ? "最近上报" : "Recent reports" }),
                jsx("span", { children:recent.length })
              ] }),
              ...recent.map((r,i) => jsxs("div", { className:"t3e-ctxwin-entry", children:[
                jsx("span", { children:clock(t3ParseTimestamp(r.updatedAt)) }),
                jsx("span", { children:r.usedTokens.toLocaleString(loc) + " tok" })
              ] },i))
            ] }) : null
          ] }) : null,
          cacheInfo?.available && !slices.some(s => s.key === "cached")
            ? jsxs("div", {
                className: "t3e-ctxwin-cacheblock",
                children: [
                  jsxs("div", {
                    className: "t3e-ctxwin-cache-row",
                    children: [
                      jsx("span", { className: "t3e-ctxwin-dot", style: { backgroundColor: "var(--app-theme-accent, var(--primary))" } }),
                      jsx("span", { className: "t3e-ctxwin-cache-name", children: cacheInfo.scope === "cumulative" ? (isZh ? "累计缓存读取" : "Total cached input") : (isZh ? "缓存复用上下文" : "Cached context") }),
                      jsx("span", { className: "t3e-ctxwin-tok", children: cacheInfo.cachedTokens.toLocaleString(loc) }),
                    ],
                  }),
                  jsxs("div", {
                    className: "t3e-ctxwin-cache-row",
                    children: [
                      jsx("span", { className: "t3e-ctxwin-dot", style: { backgroundColor: "var(--muted-foreground)" } }),
                      jsx("span", { className: "t3e-ctxwin-cache-name", children: cacheInfo.scope === "cumulative" ? (isZh ? "累计新增输入" : "Total new input") : (isZh ? "本步新增输入" : "New input") }),
                      jsx("span", { className: "t3e-ctxwin-tok", children: cacheInfo.newTokens.toLocaleString(loc) }),
                    ],
                  }),
                ],
              })
            : null,
          statCells.length > 0
            ? jsx("div", {
                className: "t3e-ctxwin-stats",
                children: statCells.map(([key, label, value, title]) => statCell(key, label, value, title)),
              })
            : null,
          jsx(T3CompactPanel, { control, zh:isZh, max:maxT, host:b.hostThreshold }),
        ],
      });
    }

    return jsxs("div", { className: "t3e-card t3e-ctxwin-card", children: [
      jsx("strong", { children: isZh ? "上下文窗口" : "Context window" }),
      jsx("span", { children: missingHint }),
      jsx(T3CompactPanel, { control, zh: isZh }),
    ] });
  }

  function T3DetailsUsageRings(e) {
    const { providerInstanceId: n, providers: propProviders, sources: i, environmentId, cwd, model } = e;
    const tFn = useFormatMessage();
    const fmtFn = useI18n();
    useMinuteNow();
    const tsFmt = useSettingsSelector(timestampFormatSelector);
    const now = Date.now();
    // 0.1.17 passes `environmentId`/`cwd` instead of `providers`; older hosts still pass `providers`.
    const providersAtom = useMemo(
      () => (typeof detailsProvidersAtom === "function" ? detailsProvidersAtom(environmentId) : null),
      [environmentId]
    );
    const atomProviders =
      typeof detailsUseAtomValue === "function" && providersAtom ? detailsUseAtomValue(providersAtom) : null;
    let r = propProviders;
    if (!Array.isArray(r)) {
      const base = Array.isArray(atomProviders)
        ? atomProviders
        : Array.isArray(detailsEmptyProviders)
          ? detailsEmptyProviders
          : T3_EMPTY_ARR;
      r = typeof detailsFilterProviders === "function" ? detailsFilterProviders(base, cwd ?? null) : base;
    }
    const limits = t3ResolveLimits({ providerInstanceId: n, providers: r, sources: i, activeModel: model ?? null }, now);
    const providerEntry = Array.isArray(r) ? r.find((p) => p?.instanceId === n) : null;
    const { unavailable: unavail, windows: nativeWindows } = t3ReadQuota(
      { providerInstanceId: n, providers: r, sources: i, activeModel: model ?? null },
      n,
      now,
      fmtFn
    );
    const extraWindows = useComposerQuota(providerEntry, n, nativeWindows);
    const activeWindows = nativeWindows.length ? nativeWindows : extraWindows;
    if (!limits && !activeWindows.length) return null;
    if (unavail && !activeWindows.length) {
      return jsx(DetailsSection, {
        headingId: "thread-details-usage-heading",
        title: tFn("Usage limits"),
        showHeading: false,
        children: jsx("div", {
          className: "grid grid-cols-[auto_minmax(3rem,1fr)_auto] gap-x-3 text-xs",
          children: jsx(DetailsRow, {
            label: tFn("Limits", { $context: "usage limits row label" }),
            fill: null,
            tone: null,
            value: tFn("Unavailable"),
            tooltip: jsx("span", { className: "text-foreground", children: unavail }),
            opensUsage: true,
          }),
        }),
      });
    }
    if (!activeWindows.length) return null;
    const paired = t3PairUsageWindows(activeWindows);
    const isZh = t3UrIsZh();
    const renderInlineWindow = (window, pct, col, key) => {
      const tag = t3WindowShortTag(window, isZh);
      return jsxs("span", {
        className: "t3e-detail-quota-item",
        children: [
          jsx("span", { className: "t3e-quota-dot", "aria-hidden": true, style: { backgroundColor: col } }),
          tag ? jsx("span", { children: tag }) : null,
          jsx("span", {
            className: "t3e-detail-quota-pct",
            style: pct <= 20 ? { color: col } : undefined,
            children: `${pct}%`,
          }),
        ],
      }, key);
    };
    return jsx(DetailsSection, {
      headingId: "thread-details-usage-heading",
      title: tFn("Usage limits"),
      showHeading: false,
      children: jsx("div", {
        className: "flex flex-col gap-1.5 py-0.5",
        children: paired.map((item) => {
          const dual = item.kind === "dual";
          const windows = dual ? [item.shortWindow, item.longWindow] : [item.window];
          let rowChildren;
          if (dual) {
            const sPct = getWindowLeftPct(item.shortWindow);
            const lPct = getWindowLeftPct(item.longWindow);
            const sCol = t3QuotaColor(sPct, false);
            const lCol = t3QuotaColor(lPct, true);
            rowChildren = [
              jsx("span", {
                className: "t3e-quota-ring inline-flex w-9 shrink-0 items-center justify-center",
                children: jsx(T3RingSvg, {
                  size: 32,
                  outerPct: lPct,
                  innerPct: sPct,
                  outerColor: lCol,
                  innerColor: sCol,
                  stroke: 3.2,
                  gap: 1.8,
                }),
              }, "ring"),
              jsxs("div", {
                className: "flex min-w-0 flex-1 flex-col gap-0.5",
                children: [
                  jsx("span", {
                    className: "t3e-text-125 truncate font-medium text-foreground",
                    children: item.title,
                  }),
                  jsxs("div", {
                    className: "t3e-detail-quota-line",
                    children: [
                      renderInlineWindow(item.shortWindow, sPct, sCol, "short"),
                      renderInlineWindow(item.longWindow, lPct, lCol, "long"),
                    ],
                  }),
                ],
              }, "details"),
            ];
          } else {
            const pct = getWindowLeftPct(item.window);
            const col = t3QuotaColor(pct, false);
            rowChildren = [
              jsx("span", {
                className: "t3e-quota-ring inline-flex w-9 shrink-0 items-center justify-center",
                children: jsx(T3RingSvg, {
                  size: 32,
                  outerPct: pct,
                  innerPct: null,
                  outerColor: col,
                  stroke: 3.2,
                }),
              }, "ring"),
              jsxs("div", {
                className: "flex min-w-0 flex-1 items-center justify-between gap-2",
                children: [
                  jsx("span", {
                    className: "t3e-text-125 truncate font-medium text-foreground",
                    children: item.title,
                  }),
                  jsx("span", {
                    className: "t3e-detail-quota-pct shrink-0",
                    style: pct <= 20 ? { color: col } : undefined,
                    children: `${pct}%`,
                  }),
                ],
              }, "details"),
            ];
          }
          return jsxs(
            Tooltip,
            {
              children: [
                jsx(TooltipTrigger, {
                  render: jsx(Link, {
                    to: "/usage",
                    className: "t3e-row t3e-detail-row group flex cursor-pointer items-center text-left",
                  }),
                  children: rowChildren,
                }),
                jsx(TooltipPopup, {
                  side: "left",
                  sideOffset: 14,
                  children: jsxs("div", {
                    className: "flex flex-col gap-2 py-0.5",
                    children: [
                      windows.map((window) => t3WindowTooltipLines(window, now, tFn, fmtFn, tsFmt)),
                      jsx("span", { className: "text-[11px] text-muted-foreground", children: tFn("Open usage") }),
                    ],
                  }),
                }),
              ],
            },
            item.key
          );
        }),
      }),
    });
  }

  function T3DetailsContextRing(e) {
    const [open, setOpen] = useState(false);
    const tFn = useFormatMessage();
    const loc = useLocale();
    const n = e?.usage && typeof e.usage === "object" ? e.usage : null;
    const stats = useContext(T3ThreadStatsCtx);
    const ringsCtx = useContext(T3RingsCtx);
    const detail = useMemo(() => t3ContextBreakdownFrom({usage:n,stats,ringsCtx}), [n,stats,ringsCtx]);
    if (!detail || detail.unknown) return null;
    const pct = detail.usedPercentage;
    const usedLabel = detail.usedTokens.toLocaleString(loc);
    const valStr = detail.maxTokens ? `${usedLabel} / ${detail.maxTokens.toLocaleString(loc)}` : usedLabel;
    const col = pct === null ? "currentColor" : t3ContextColor(pct);
    const ringCol = pct !== null && col === "currentColor" ? T3_RING_ACCENT : col;
    return jsx(DetailsSection, {
      headingId: "thread-details-context-heading",
      title: tFn("Context window"),
      showHeading: false,
      children: jsxs(Popover, {
        open,
        onOpenChange: setOpen,
        children: [
          jsx(PopoverTrigger, {
            openOnHover: true,
            delay: 80,
            closeDelay: 160,
            render: jsx("button", {
              type: "button",
              className: "t3e-row t3e-detail-row flex w-full cursor-pointer items-center text-left",
            }),
            children: [
              jsx("span", {
                className: "inline-flex w-9 shrink-0 items-center justify-center",
                children: jsx(T3RingSvg, {
                  size: 32,
                  outerPct: pct ?? 0,
                  innerPct: null,
                  outerColor: ringCol,
                  stroke: 3.2,
                  trackOpacity: 0.18,
                }),
              }),
              jsxs("div", {
                className: "flex min-w-0 flex-1 flex-col gap-0.5",
                children: [
                  jsx("span", {
                    className: "t3e-text-125 truncate font-medium text-foreground",
                    children: tFn("Context", { $context: "context window row label" }),
                  }),
                  jsx("span", { className: "t3e-text-115 tabular-nums text-muted-foreground", children: valStr }),
                ],
              }),
              pct !== null
                ? jsx("span", {
                    className: "t3e-detail-ctx-pct shrink-0",
                    style: pct >= 75 ? { color: col } : undefined,
                    children: t3FormatCtxPct(pct),
                  })
                : null,
            ],
          }),
          jsx(PopoverPopup, {
            side: "left",
            align: "center",
            sideOffset: 12,
            padding: "compact",
            initialFocus: false,
            "aria-label": t3UrIsZh() ? "上下文与统计" : "Context & stats",
            children: open ? jsx(T3ContextPopoverCard, { usage: n, loc }) : null,
          }),
        ],
      }),
    });
  }

  function t3MachineLoadTone(level) {
    return level === "severe" ? "error" : level === "elevated" ? "warning" : null;
  }

  function t3MachineLoadColor(pct, tone) {
    if (tone === "error") return "#DC2626";
    if (tone === "warning") return "#D97706";
    if (pct === null) return "currentColor";
    if (pct >= 90) return "#DC2626";
    return pct >= 80 ? "#D97706" : "currentColor";
  }

  function t3FormatBytesSafe(bytes) {
    if (typeof formatHostBytes === "function") return formatHostBytes(bytes);
    const n = Number(bytes);
    if (!Number.isFinite(n) || n < 0) return "0 B";
    const units = ["B", "KB", "MB", "GB", "TB"];
    let val = n;
    let idx = 0;
    while (val >= 1024 && idx < units.length - 1) {
      val /= 1024;
      idx++;
    }
    return `${val >= 100 || idx === 0 ? Math.round(val) : val.toFixed(1)} ${units[idx]}`;
  }

  function T3DetailsMachineLoadRings(e) {
    const { environmentId } = e || {};
    const tFn = useFormatMessage();
    const resAtom = useMemo(
      () => (typeof liveHostResources === "function" ? liveHostResources({ environmentId, input: {} }) : null),
      [environmentId]
    );
    const pressureSelector = useCallback((m) => m?.get?.(environmentId), [environmentId]);
    const connectedSelector = useCallback(
      (m) => m?.get?.(environmentId)?.connection?.phase === "connected",
      [environmentId]
    );
    const res = typeof useAtomValue === "function" && resAtom ? useAtomValue(resAtom) : null;
    const pressure = typeof useAtomValue === "function" && hostPressureAtom ? useAtomValue(hostPressureAtom, pressureSelector) : undefined;
    const connected = typeof useAtomValue === "function" && connectionPresentationsAtom
      ? useAtomValue(connectionPresentationsAtom, connectedSelector)
      : false;
    const data = res?._tag === "Success" ? res.value : null;
    const [stale, setStale] = useState(null);
    if (!connected && data !== null && data !== stale) setStale(data);
    if (!connected || data === null || data === stale) return null;

    const clampPct = (ratio) => Math.round(Math.max(0, Math.min(1, ratio)) * 100);
    const isZh = t3UrIsZh();
    const cpuPct = data.cpuUtilization === null || data.cpuUtilization === undefined ? null : clampPct(data.cpuUtilization);
    const cpuTone = pressure === undefined
      ? null
      : t3MachineLoadTone(
          typeof worstHostPressure === "function"
            ? worstHostPressure({ ...pressure, memory: "none", disk: "none" })
            : pressure.cpu
        );
    const cpuCountText = Number.isFinite(data.cpuCount)
      ? (isZh ? `${data.cpuCount} 个 CPU` : `${data.cpuCount} ${data.cpuCount === 1 ? "CPU" : "CPUs"}`)
      : null;

    const usedMem = Math.max(0, (data.totalMemoryBytes || 0) - (data.availableMemoryBytes || 0));
    const memPct = data.totalMemoryBytes > 0 ? clampPct(usedMem / data.totalMemoryBytes) : null;
    const memTone = t3MachineLoadTone(pressure?.memory);
    const memSub = `${t3FormatBytesSafe(usedMem)} / ${t3FormatBytesSafe(data.totalMemoryBytes)}`;
    const memTip = !pressure?.memory || pressure.memory === "none"
      ? tFn("{available} available", { available: t3FormatBytesSafe(data.availableMemoryBytes) })
      : tFn("Agents keep waiting while the system frees up memory.");

    const diskFree = data.diskFreeBytes ?? null;
    const diskTotal = data.diskTotalBytes ?? null;
    const hasDisk = diskFree !== null && diskTotal !== null && diskTotal > 0;
    const diskPct = hasDisk ? clampPct((diskTotal - diskFree) / diskTotal) : null;
    const diskTone = t3MachineLoadTone(pressure?.disk);

    const rows = [
      {
        key: "cpu",
        label: tFn("CPU", { $context: "machine load row label" }),
        pct: cpuPct,
        rightText: cpuPct === null ? tFn("Unavailable") : `${cpuPct}%`,
        sub: cpuCountText,
        tone: cpuTone,
        tooltip: cpuTone === null
          ? (cpuCountText || tFn("CPU", { $context: "machine load row label" }))
          : tFn("Work waits for a free CPU or for the disk, so agents run slowly."),
      },
      {
        key: "memory",
        label: tFn("Memory", { $context: "machine load row label" }),
        pct: memPct,
        rightText: memPct === null ? tFn("Unavailable") : `${memPct}%`,
        sub: memSub,
        tone: memTone,
        tooltip: memTip,
      },
    ];

    if (hasDisk) {
      rows.push({
        key: "disk",
        label: tFn("Disk", { $context: "machine load row label" }),
        pct: diskPct,
        rightText: `${diskPct}%`,
        sub: tFn("{free} free", { free: t3FormatBytesSafe(diskFree) }),
        tone: diskTone,
        tooltip: tFn("Where T3 Code keeps its data and worktrees"),
      });
    }

    return jsx(DetailsSection, {
      headingId: "thread-details-machine-load-heading",
      title: tFn("Machine load"),
      showHeading: false,
      children: jsx("div", {
        className: "flex flex-col gap-2",
        children: rows.map((row) => {
          const col = t3MachineLoadColor(row.pct, row.tone);
          const emphasizeRight = row.tone === "error" || row.tone === "warning" || (row.pct !== null && row.pct >= 80);
          return jsxs(
            Tooltip,
            {
              children: [
                jsx(TooltipTrigger, {
                  render: jsx("div", {
                    tabIndex: 0,
                    className: "t3e-row t3e-detail-row t3e-tile t3e-detail-tile flex w-full cursor-default items-center text-left",
                    "data-t3e-tile": "true",
                    style: emphasizeRight ? { "--c": col } : undefined,
                  }),
                  children: [
                    jsx("span", {
                      className: "inline-flex w-9 shrink-0 items-center justify-center",
                      children: jsx(T3RingSvg, {
                        size: 32,
                        outerPct: row.pct ?? 0,
                        innerPct: null,
                        outerColor: row.pct !== null && col === "currentColor" ? T3_RING_ACCENT : col,
                        stroke: 3.2,
                        trackOpacity: 0.18,
                      }),
                    }),
                    jsxs("div", {
                      className: "flex min-w-0 flex-1 flex-col gap-0.5",
                      children: [
                        jsxs("div", {
                          className: "t3e-text-125 flex items-center justify-between gap-2",
                          children: [
                            jsx("span", {
                              className: "truncate font-medium text-foreground",
                              children: row.label,
                            }),
                            jsx("span", {
                              className: "t3e-num shrink-0 text-foreground",
                              style: { color: emphasizeRight ? col : undefined },
                              children: row.rightText,
                            }),
                          ],
                        }),
                        row.sub
                          ? jsx("span", {
                              className: "t3e-text-115 truncate tabular-nums text-muted-foreground",
                              children: row.sub,
                            })
                          : null,
                      ],
                    }),
                  ],
                }),
                jsx(TooltipPopup, {
                  side: "left",
                  sideOffset: 14,
                  children: jsx("span", { className: "text-foreground", children: row.tooltip }),
                }),
              ],
            },
            row.key
          );
        }),
      }),
    });
  }

  const T3_GLYPHS = {
    check: ["M20 6 9 17l-5-5"],
    "chevron-left": ["m15 18-6-6 6-6"],
    "chevron-right": ["m9 18 6-6-6-6"],
    "chevron-down": ["m6 9 6 6 6-6"],
    "chevron-up": ["m18 15-6-6-6 6"],
    "arrow-right": ["M5 12h14", "m12 5 7 7-7 7"],
    search: ["M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z", "m21 21-4.35-4.35"],
    pr: ["M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z", "M18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z", "M6 9v12", "M13 6h3a2 2 0 0 1 2 2v7"],
    globe: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z", "M2 12h20", "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"],
    folder: ["M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"],
    chat: ["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"],
    file: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", "M14 2v4a2 2 0 0 0 2 2h4"],
    server: ["M4 4h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z", "M4 14h16a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Z", "M6 8h.01", "M6 18h.01"],
    paperclip: ["m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"],
    skill: ["M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z", "m3.3 7 8.7 5 8.7-5", "M12 22V12"],
  };

  function T3Glyph({ name, className }) {
    return jsxs("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: 15,
      height: 15,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      className: "lucide lucide-" + name + " t3e-glyph" + (className ? " " + className : ""),
      children: (T3_GLYPHS[name] || []).map((d, i) => jsx("path", { d }, i)),
    });
  }

  function T3FastBoltIcon({ tier, active = false, size = 18, className = "" }) {
    const resolvedTier =
      tier === "ultrafast" || tier === "fast" || tier === "standard"
        ? tier
        : active
        ? "fast"
        : "standard";
    const d =
      "M11.1 1.9a.72.72 0 0 1 1.32.49l-.7 5.51h3.68a.72.72 0 0 1 .56 1.18l-7.06 9.02a.72.72 0 0 1-1.32-.49l.7-5.51H4.6a.72.72 0 0 1-.56-1.18L11.1 1.9Z";
    const cls = className ? "shrink-0 " + className : "shrink-0";
    if (resolvedTier === "ultrafast") {
      const width = Math.round(size * 1.15);
      return jsxs("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 23 20",
        width,
        height: size,
        fill: "currentColor",
        stroke: "none",
        "data-bolt-tier": "ultrafast",
        "aria-hidden": true,
        className: cls,
        style: { width: width + "px", height: size + "px" },
        children: [
          jsx("path", { d, transform: "translate(6.6 0.2) scale(0.86)", opacity: 0.52 }, "back"),
          jsx("path", { d, transform: "translate(-1.6 1.8) scale(0.86)" }, "front"),
        ],
      });
    }
    const isFast = resolvedTier === "fast";
    return jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      width: size,
      height: size,
      fill: isFast ? "currentColor" : "none",
      stroke: isFast ? "none" : "currentColor",
      strokeWidth: isFast ? 0 : 1.5,
      strokeLinejoin: "round",
      strokeLinecap: "round",
      "data-bolt-tier": resolvedTier,
      "aria-hidden": true,
      className: cls,
      style: { width: size + "px", height: size + "px" },
      children: jsx("path", { d }),
    });
  }

  function T3ResetArcIcon({ size = 18, className = "" }) {
    return jsxs("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.45,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      className: className ? "shrink-0 " + className : "shrink-0",
      style: { width: size + "px", height: size + "px" },
      children: [
        jsx("path", { d: "M3.4 10a6.6 6.6 0 1 0 1.5-4.3" }),
        jsx("path", { d: "M4.9 2.5v3.2h3.2" }),
      ],
    });
  }

  const T3PlusMenuItem = t3Memo(function T3PlusMenuItem({
    icon,
    label,
    hint,
    tag,
    attached = false,
    active = false,
    attachedLabel,
    idx,
    onHover,
    onSelect,
  }) {
    return jsxs("button", {
      type: "button",
      role: "option",
      id: `t3e-plus-opt-${idx}`,
      "aria-selected": active,
      tabIndex: -1,
      "data-t3e-plus-idx": idx,
      "data-active": active ? "true" : undefined,
      "data-attached": attached ? "true" : undefined,
      onMouseEnter: onHover,
      onClick: (ev) => onSelect?.({ keepOpen: ev.shiftKey }),
      className: "t3e-row t3e-menu-row flex w-full cursor-pointer items-center text-left focus-visible:outline-none",
      children: [
        jsx("span", { className: "t3e-menu-icon-slot", children: icon }),
        jsxs("span", {
          className: "flex min-w-0 flex-1 items-baseline gap-2",
          children: [
            jsx("span", {
              className: hint
                ? "max-w-[54%] shrink-0 truncate text-[13px] font-medium leading-5 text-foreground"
                : "min-w-0 flex-1 truncate text-[13px] font-medium leading-5 text-foreground",
              children: label,
            }),
            hint ? jsx("span", { className: "min-w-0 flex-1 truncate text-xs leading-5 text-muted-foreground", children: hint }) : null,
          ],
        }),
        attached
          ? jsxs("span", {
              className: "flex shrink-0 items-center gap-1",
              children: [
                jsx("span", { className: "t3e-active-badge", children: attachedLabel }),
                jsx(T3Glyph, { name: "check", className: "t3e-menu-icon" }),
              ],
            })
          : tag
          ? jsx("span", { className: "t3e-plus-tag", children: tag })
          : null,
      ],
    });
  });

  const T3_EMPTY_ARR = [];
  const T3_TITLES_ONLY = { titlesOnly: true };
  const T3_EMPTY_DRAFT = {
    prompt: "",
    threadContexts: T3_EMPTY_ARR,
    reviewComments: T3_EMPTY_ARR,
    environmentContexts: T3_EMPTY_ARR,
  };

  const T3ComposerPlusMenu = t3Memo(function T3ComposerPlusMenu() {
    const isZh = t3UrIsZh();
    const act = useContext(T3ComposerCtx);
    const [open, setOpen] = useState(false);
    const fileRef = useRef(null);
    const dirRef = useRef(null);

    const handleFileChange = (ev) => {
      const files = Array.from(ev.currentTarget.files ?? []);
      ev.currentTarget.value = "";
      if (!files.length) return;
      Promise.resolve(act?.addComposerAttachments?.(files))
        .then((handled) => {
          if (!handled) act?.focusComposer?.();
        })
        .catch(() => {});
    };

    return jsxs(Fragment, {
      children: [
        jsx("input", {
          ref: fileRef,
          type: "file",
          multiple: true,
          className: "hidden",
          onChange: handleFileChange,
        }),
        jsx("input", {
          ref: dirRef,
          type: "file",
          multiple: true,
          webkitdirectory: "",
          directory: "",
          className: "hidden",
          onChange: handleFileChange,
        }),
        jsxs(Popover, {
          open,
          onOpenChange: setOpen,
          children: [
            jsx(PopoverTrigger, {
              render: jsx("button", {
                type: "button",
                onPointerDown: preventDefault,
                "aria-label": isZh ? "附加文件、对话或上下文" : "Attach files, threads, or context",
                className: "t3e-plus-btn inline-flex shrink-0 cursor-pointer items-center justify-center",
              }),
              children: jsx(PlusIcon, {}),
            }),
            jsx(PopoverPopup, {
              side: "top",
              align: "start",
              sideOffset: 10,
              padding: "none",
              "aria-label": isZh ? "附加内容菜单" : "Attachments menu",
              children: open ? jsx(T3ComposerPlusMenuBody, { open, setOpen, fileRef, dirRef, act }) : null,
            }),
          ],
        }),
      ],
    });
  });

  function T3ComposerPlusMenuBody({ open, setOpen, fileRef, dirRef, act }) {
    const isZh = t3UrIsZh();
    const fmtFn = useI18n();
    const [query, setQuery] = useState("");
    const [activeIdx, setActiveIdx] = useState(0);
    const searchRef = useRef(null);
    const listRef = useRef(null);

    const draftTarget = act?.composerDraftTarget;
    const draftSelector = useCallback(
      (state) => {
        if (!open || !draftTarget) return T3_EMPTY_DRAFT;
        return state.getComposerDraft(draftTarget) || T3_EMPTY_DRAFT;
      },
      [open, draftTarget]
    );
    const draft = composerDraftStore(draftSelector);

    const draftPrompt = typeof draft?.prompt === "string" ? draft.prompt : "";
    const draftThreadContexts = Array.isArray(draft?.threadContexts) ? draft.threadContexts : T3_EMPTY_ARR;
    const draftReviewComments = Array.isArray(draft?.reviewComments) ? draft.reviewComments : T3_EMPTY_ARR;
    const draftEnvContexts = Array.isArray(draft?.environmentContexts) ? draft.environmentContexts : T3_EMPTY_ARR;

    const attachedThreadKeys = useMemo(() => {
      const keys = new Set();
      for (const tc of draftThreadContexts) {
        const k = t3ThreadCtxKey(tc);
        if (k) keys.add(k);
        if (tc?.contextId) keys.add(tc.contextId);
      }
      return keys;
    }, [draftThreadContexts]);

    const attachedPrNums = useMemo(() => {
      const nums = new Set();
      for (const rc of draftReviewComments) {
        const n = t3ReviewCommentPrNum(rc);
        if (n !== null) nums.add(n);
      }
      return nums;
    }, [draftReviewComments]);

    const attachedEnvIds = useMemo(() => {
      const ids = new Set();
      for (const ec of draftEnvContexts) {
        const id = t3EnvCtxId(ec);
        if (id) ids.add(id);
        if (ec?.contextId) ids.add(ec.contextId);
      }
      return ids;
    }, [draftEnvContexts]);

    const defaultThreadTitle = isZh ? "历史对话" : "Thread";

    const isThreadAttached = (th) => {
      if (!th || draftThreadContexts.length === 0) return false;
      if (attachedThreadKeys.has(th.environmentId + ":" + th.id)) return true;
      try {
        const cid = makeThreadContext({ environmentId: th.environmentId, threadId: th.id }, th.title || defaultThreadTitle)?.contextId;
        if (cid && attachedThreadKeys.has(cid)) return true;
      } catch {}
      return false;
    };

    const isEnvAttached = (env) => {
      if (!env || draftEnvContexts.length === 0) return false;
      if (attachedEnvIds.has(env.environmentId)) return true;
      try {
        const cid = makeEnvironmentContext(env.environmentId, env.label)?.contextId;
        if (cid && attachedEnvIds.has(cid)) return true;
      } catch {}
      return false;
    };

    const q = query.trim();
    const qLower = q.toLowerCase();
    const linkedMap = act?.linkedEnvironments;
    const threadEnvIds = useMemo(() => {
      if (!open || !act?.environmentId) return T3_EMPTY_ARR;
      const ids = [act.environmentId];
      if (linkedMap && typeof linkedMap.keys === "function") {
        for (const id of linkedMap.keys()) if (id && id !== act.environmentId) ids.push(id);
      }
      return ids;
    }, [open, act?.environmentId, linkedMap]);
    const threadShells = useThreadShells(open);
    useSearchThreads(threadEnvIds, q, T3_TITLES_ONLY);

    const fileQueryArgs = useMemo(
      () => ({
        environmentId: act?.environmentId || "",
        cwd: open && act?.environmentId ? (act?.gitCwd ?? null) : null,
        query: open && act?.environmentId ? q : null,
      }),
      [open, q, act?.environmentId, act?.gitCwd]
    );
    const fileSearch = useFileSearch(fileQueryArgs, fmtFn);

    const prRequests = useMemo(() => {
      if (!open || !act?.environmentId || !act?.pullRequestProjectId) return T3_EMPTY_ARR;
      return [
        {
          environmentId: act.environmentId,
          input: { state: "open", projectId: act.pullRequestProjectId, limit: 20, ...(q ? { query: q } : {}) },
        },
      ];
    }, [open, act?.environmentId, act?.pullRequestProjectId, q]);
    const prQuery = usePullRequestsQuery(prRequests);

    const allEnvs = useAllEnvironments();
    const envMachines = useEnvironmentMachines();
    const envSelector = useMemo(
      () => canAttachEnvSelector(act?.environmentId ?? ""),
      [act?.environmentId]
    );
    const rawCanAttachEnv = useStore(envSelector);
    const canAttachEnv = Boolean(act?.environmentId && rawCanAttachEnv);

    const threadRef = act?.routeThreadRef ?? null;
    const openSurfaces = rightPanelStore((state) => {
      if (!open || !threadRef) return T3_EMPTY_ARR;
      return getPanelState(state.byThreadKey, threadRef)?.surfaces ?? T3_EMPTY_ARR;
    });
    const previewState = usePreviewState(open ? threadRef : null);

    useEffect(() => {
      if (!open) return;
      setQuery("");
      setActiveIdx(0);
      const rafId = window.requestAnimationFrame?.(() => searchRef.current?.focus({ preventScroll: true }));
      return () => {
        if (rafId != null) window.cancelAnimationFrame?.(rafId);
      };
    }, [open]);

    useEffect(() => {
      setActiveIdx(0);
    }, [query]);

    const finishSelect = (opts) => {
      if (opts?.keepOpen) {
        window.requestAnimationFrame?.(() => searchRef.current?.focus({ preventScroll: true }));
      } else {
        setOpen(false);
        window.requestAnimationFrame?.(() => act?.focusComposer?.());
      }
    };

    const runInsert = (token, opts) => {
      const keepOpen = Boolean(opts?.keepOpen);
      if (!keepOpen) setOpen(false);
      window.requestAnimationFrame?.(() => {
        act?.insertText?.(token, { ensureLeadingBoundary: true, focus: !keepOpen });
        if (keepOpen) {
          searchRef.current?.focus({ preventScroll: true });
        } else {
          act?.focusAtEnd?.();
        }
      });
    };

    const noteAlreadyAttached = (opts) => {
      if (opts?.keepOpen) return;
      setOpen(false);
      window.requestAnimationFrame?.(() => act?.focusAtEnd?.());
    };

    const toggleThread = (th, opts) => {
      if (!th) return;
      if (act?.composerDraftTarget) {
        try {
          if (isThreadAttached(th)) {
            let targetCid = null;
            try {
              targetCid = makeThreadContext({ environmentId: th.environmentId, threadId: th.id }, th.title || defaultThreadTitle)?.contextId;
            } catch {}
            const targetKey = th.environmentId + ":" + th.id;
            const next = draftThreadContexts.filter(
              (tc) => t3ThreadCtxKey(tc) !== targetKey && (!targetCid || tc?.contextId !== targetCid)
            );
            composerDraftStore.getState().setThreadContexts(act.composerDraftTarget, next);
          } else {
            const ref = { environmentId: th.environmentId, threadId: th.id };
            composerDraftStore.getState().addThreadContexts(
              act.composerDraftTarget,
              [makeThreadContext(ref, th.title || defaultThreadTitle)],
              { insertAtCaret: false }
            );
          }
          finishSelect(opts);
          return;
        } catch {}
      }
      runInsert("@", opts);
    };

    const togglePr = (pr, opts) => {
      if (!pr) return;
      if (act?.composerDraftTarget && attachedPrNums.has(pr.number)) {
        try {
          const next = draftReviewComments.filter((rc) => t3ReviewCommentPrNum(rc) !== pr.number);
          composerDraftStore.getState().setReviewComments(act.composerDraftTarget, next);
          finishSelect(opts);
          return;
        } catch {}
      }
      if (act?.composerDraftTarget && pr.url && pr.title) {
        try {
          const ctx = makePrReviewComment({
            number: pr.number,
            title: pr.title,
            url: pr.url,
            headBranch: pr.headBranch ?? "",
            baseBranch: pr.baseBranch ?? "",
            state: pr.state ?? "open",
            isDraft: pr.isDraft === true,
          });
          composerDraftStore.getState().addReviewComment(act.composerDraftTarget, ctx, { insertAtCaret: false });
          finishSelect(opts);
          return;
        } catch {}
      }
      runInsert("#" + pr.number + " ", opts);
    };

    const toggleEnvironment = (env, opts) => {
      if (!env) return;
      if (act?.composerDraftTarget) {
        try {
          if (isEnvAttached(env)) {
            let targetCid = null;
            try {
              targetCid = makeEnvironmentContext(env.environmentId, env.label)?.contextId;
            } catch {}
            const next = draftEnvContexts.filter(
              (ec) => t3EnvCtxId(ec) !== env.environmentId && (!targetCid || ec?.contextId !== targetCid)
            );
            composerDraftStore.getState().setEnvironmentContexts(act.composerDraftTarget, next);
          } else {
            const ctx = makeEnvironmentContext(env.environmentId, env.label);
            composerDraftStore.getState().addEnvironmentContexts(act.composerDraftTarget, [ctx], { insertAtCaret: false });
          }
          finishSelect(opts);
          return;
        } catch {}
      }
      runInsert("@" + env.label + " ", opts);
    };

    const matchQ = (title, desc = "") => !qLower || (String(title) + " " + String(desc)).toLowerCase().includes(qLower);

    const localAttachItems = act?.canAttach
      ? [
          {
            key: "attach-files",
            icon: jsx(T3Glyph, { name: "paperclip", className: "t3e-menu-icon" }),
            label: isZh ? "本地文件与图片" : "Local files & images",
            hint: isZh ? "从电脑选择代码、文档或截图附加到消息" : "Attach code, docs, or screenshots from computer",
            attached: false,
            onSelect: () => {
              setOpen(false);
              fileRef.current?.click();
            },
          },
          {
            key: "attach-folder",
            icon: jsx(T3Glyph, { name: "folder", className: "t3e-menu-icon" }),
            label: isZh ? "本地文件夹" : "Local folder",
            hint: isZh ? "批量附加整个目录中的文件" : "Attach all files from a directory",
            attached: false,
            onSelect: () => {
              setOpen(false);
              dirRef.current?.click();
            },
          },
        ].filter((it) => matchQ(it.label, it.hint))
      : [];

    const linkedPrs = act?.pullRequestProjectId
      ? filterLinkedPrs(act?.pullRequests ?? T3_EMPTY_ARR, act.pullRequestProjectId)
      : T3_EMPTY_ARR;
    const prByNum = new Map();
    for (const pr of linkedPrs) if (pr && pr.number) prByNum.set(pr.number, pr);
    for (const pr of prQuery?.data?.entries ?? T3_EMPTY_ARR) {
      if (pr && pr.number && !prByNum.has(pr.number)) prByNum.set(pr.number, pr);
    }
    const prItems = Array.from(prByNum.values()).filter((pr) =>
      matchQ("#" + pr.number + " " + (pr.title || ""), pr.repository || "")
    );

    const sessions = previewState?.sessions || {};
    const surfaceItems = (Array.isArray(openSurfaces) ? openSurfaces : [])
      .map((sf) => {
        if (!sf || !sf.id) return null;
        if (sf.kind === "file" && sf.relativePath) {
          const name = basename(sf.relativePath) || sf.relativePath;
          const attached = t3PromptHasToken(draftPrompt, "@", sf.relativePath);
          return {
            key: "sf:" + sf.id,
            icon: jsx(T3Glyph, { name: "file", className: "t3e-menu-icon" }),
            label: name,
            hint: sf.relativePath !== name ? sf.relativePath : "",
            tag: isZh ? "已打开文件" : "Open file",
            attached,
            onSelect: (opts) => (attached ? noteAlreadyAttached(opts) : runInsert("@" + sf.relativePath + " ", opts)),
          };
        }
        if (sf.kind === "preview" && sf.resourceId) {
          const snap = sessions[sf.resourceId];
          const url = snap?.navStatus?._tag === "Success" ? snap.navStatus.url : snap?.url || "";
          const title = snap?.title || snap?.navStatus?.title || sf.title || "";
          if (!url) return null;
          let hostName = url;
          try {
            hostName = new URL(url).host || url;
          } catch {}
          return {
            key: "sf:" + sf.id,
            icon: jsx(T3Glyph, { name: "globe", className: "t3e-menu-icon" }),
            label: title || hostName,
            hint: hostName,
            tag: isZh ? "浏览器标签" : "Browser tab",
            attached: draftPrompt.includes(url),
            onSelect: (opts) =>
              draftPrompt.includes(url)
                ? noteAlreadyAttached(opts)
                : runInsert(title ? "[" + title + "](" + url + ") " : url + " ", opts),
          };
        }
        if (sf.kind === "pull-request" && sf.number) {
          const fullPr = prByNum.get(sf.number) || { number: sf.number, title: sf.title };
          return {
            key: "sf:" + sf.id,
            icon: jsx(T3Glyph, { name: "pr", className: "t3e-menu-icon" }),
            label: "#" + sf.number,
            hint: fullPr.title || "Pull Request",
            tag: isZh ? "已打开 PR" : "Open PR",
            attached: attachedPrNums.has(sf.number),
            onSelect: (opts) => togglePr(fullPr, opts),
          };
        }
        return null;
      })
      .filter((it) => it && matchQ(it.label, it.hint || ""));

    const fileMatches = Array.isArray(fileSearch?.entries)
      ? fileSearch.entries.slice(0, q.length > 0 ? 20 : 12)
      : T3_EMPTY_ARR;

    const envItems =
      canAttachEnv && Array.isArray(allEnvs)
        ? allEnvs.filter(
            (env) =>
              env &&
              env.environmentId &&
              env.environmentId !== act?.environmentId &&
              matchQ(env.label || "", envMachines?.get?.(env.environmentId) || "")
          )
        : T3_EMPTY_ARR;

    const rawSkills = Array.isArray(act?.skills) ? act.skills : T3_EMPTY_ARR;
    const skillItems = rawSkills.filter(
      (sk) => sk && sk.name && matchQ(sk.name, sk.shortDescription || sk.description || "")
    );

    const recentThreads = (Array.isArray(threadShells) ? threadShells : T3_EMPTY_ARR)
      .filter(
        (th) =>
          th &&
          th.id &&
          th.id !== act?.activeThreadId &&
          th.archivedAt === null &&
          th.title &&
          (th.environmentId === act?.environmentId || linkedMap?.has?.(th.environmentId))
      )
      .filter((th) => matchQ(th.title, linkedMap?.get?.(th.environmentId) || ""))
      .sort((a, b) => (t3ParseTimestamp(b.updatedAt ?? b.createdAt) || 0) - (t3ParseTimestamp(a.updatedAt ?? a.createdAt) || 0))
      .slice(0, 40);

    const showFilesSection = Boolean(act?.gitCwd) && (fileMatches.length > 0 || fileSearch?.isPending);

    const sections = [];
    if (localAttachItems.length > 0)
      sections.push({ key: "local", title: isZh ? "添加附件" : "Attachments", items: localAttachItems });
    if (surfaceItems.length > 0)
      sections.push({ key: "surfaces", title: isZh ? "当前标签页" : "Open tabs", items: surfaceItems });
    if (showFilesSection) {
      sections.push({
        key: "files",
        title: isZh ? "工作区文件" : "Workspace files",
        emptyHint:
          fileSearch?.isPending && fileMatches.length === 0
            ? isZh
              ? "正在读取工作区文件..."
              : "Loading workspace files..."
            : null,
        items: fileMatches.map((entry) => {
          const base = basename(entry.path) || entry.path;
          const dir = entry.path.slice(0, Math.max(0, entry.path.lastIndexOf("/")));
          const attached = t3PromptHasToken(draftPrompt, "@", entry.path);
          return {
            key: "file:" + entry.kind + ":" + entry.path,
            icon: jsx(T3Glyph, { name: entry.kind === "directory" ? "folder" : "file", className: "t3e-menu-icon" }),
            label: base,
            hint: dir,
            tag: "@",
            attached,
            onSelect: (opts) => (attached ? noteAlreadyAttached(opts) : runInsert("@" + entry.path + " ", opts)),
          };
        }),
      });
    }
    if (prItems.length > 0) {
      sections.push({
        key: "prs",
        title: "Pull Requests",
        items: prItems.map((pr) => ({
          key: "pr:" + pr.number,
          icon: jsx(T3Glyph, { name: "pr", className: "t3e-menu-icon" }),
          label: "#" + pr.number,
          hint: pr.title || pr.repository || "Pull Request",
          tag: "PR",
          attached: attachedPrNums.has(pr.number),
          onSelect: (opts) => togglePr(pr, opts),
        })),
      });
    }
    if (envItems.length > 0) {
      sections.push({
        key: "envs",
        title: isZh ? "联机环境" : "Environments",
        items: envItems.map((env) => ({
          key: "env:" + env.environmentId,
          icon: jsx(T3Glyph, { name: "server", className: "t3e-menu-icon" }),
          label: env.label,
          tag: isZh ? "远程机器" : "Remote",
          attached: isEnvAttached(env),
          onSelect: (opts) => toggleEnvironment(env, opts),
        })),
      });
    }
    if (skillItems.length > 0) {
      sections.push({
        key: "skills",
        title: isZh ? "技能与插件" : "Skills & plugins",
        items: skillItems.map((sk) => {
          const attached = t3PromptHasToken(draftPrompt, "$", sk.name);
          return {
            key: "skill:" + sk.name,
            icon: jsx(T3Glyph, { name: "skill", className: "t3e-menu-icon" }),
            label: sk.name,
            hint: sk.shortDescription || sk.description || (isZh ? "为本次消息附加技能" : "Attach skill to this message"),
            tag: "$",
            attached,
            onSelect: (opts) => (attached ? noteAlreadyAttached(opts) : runInsert("$" + sk.name + " ", opts)),
          };
        }),
      });
    }
    if (recentThreads.length > 0) {
      sections.push({
        key: "threads",
        title: isZh ? "历史对话" : "Recent threads",
        items: recentThreads.map((th) => {
          const machine = th.environmentId !== act?.environmentId ? linkedMap?.get?.(th.environmentId) : null;
          const tagLabel =
            machine || (th.lineage?.sideChat ? (isZh ? "侧边对话" : "Side chat") : isZh ? "历史对话" : "Thread");
          return {
            key: "th:" + th.environmentId + ":" + th.id,
            icon: jsx(T3Glyph, { name: "chat", className: "t3e-menu-icon" }),
            label: th.title,
            tag: tagLabel,
            attached: isThreadAttached(th),
            onSelect: (opts) => toggleThread(th, opts),
          };
        }),
      });
    }

    const flatItems = [];
    const renderedSections = sections.map((sec) => ({
      ...sec,
      items: sec.items.map((it) => ({ ...it, idx: flatItems.push(it) - 1 })),
    }));
    const hasAny = flatItems.length > 0 || showFilesSection;
    const safeActiveIdx = flatItems.length > 0 ? Math.max(0, Math.min(activeIdx, flatItems.length - 1)) : -1;

    const moveActive = (next) => {
      setActiveIdx(next);
      window.requestAnimationFrame?.(() => {
        const listEl = listRef.current;
        const itemEl = listEl?.querySelector('[data-t3e-plus-idx="' + next + '"]');
        if (!listEl || !itemEl) return;
        if (listEl.scrollHeight > listEl.clientHeight && typeof itemEl.offsetTop === "number") {
          const top = itemEl.offsetTop, bottom = top + (itemEl.offsetHeight || 0);
          if (top < listEl.scrollTop) listEl.scrollTop = Math.max(0, top);
          else if (bottom > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = Math.min(listEl.scrollHeight - listEl.clientHeight, bottom - listEl.clientHeight);
        }
      });
    };

    const handlePanelKeyDown = (ev) => {
      if (ev.nativeEvent?.isComposing || ev.keyCode === 229) return;
      if (ev.key === "ArrowDown") {
        if (flatItems.length === 0) return;
        ev.preventDefault();
        ev.stopPropagation();
        moveActive((safeActiveIdx + 1) % flatItems.length);
      } else if (ev.key === "ArrowUp") {
        if (flatItems.length === 0) return;
        ev.preventDefault();
        ev.stopPropagation();
        moveActive((safeActiveIdx - 1 + flatItems.length) % flatItems.length);
      } else if (ev.key === "Enter") {
        if (safeActiveIdx < 0 || !flatItems[safeActiveIdx]) return;
        ev.preventDefault();
        ev.stopPropagation();
        flatItems[safeActiveIdx].onSelect?.({ keepOpen: ev.shiftKey });
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        if (query) {
          setQuery("");
          setActiveIdx(0);
        } else {
          setOpen(false);
        }
      }
    };

    const searchPlaceholder = isZh
      ? "搜索要附加的文件、标签页、PR、对话或技能..."
      : "Search files, tabs, PRs, threads, or skills...";
    const attachedLabel = isZh ? "已附加" : "Attached";

    return jsxs("div", {
      className: "t3e-plus-panel",
      onKeyDown: handlePanelKeyDown,
      children: [
        jsxs("div", {
          className: "t3e-plus-search-wrap",
          children: [
            jsx(T3Glyph, { name: "search", className: "t3e-plus-search-icon" }),
            jsx("input", {
              ref: searchRef,
              type: "text",
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-expanded": open && flatItems.length > 0,
              "aria-controls": "t3e-plus-listbox",
              "aria-activedescendant": safeActiveIdx >= 0 ? `t3e-plus-opt-${safeActiveIdx}` : undefined,
              "aria-label": searchPlaceholder,
              value: query,
              onChange: (ev) => setQuery(ev.target.value),
              placeholder: searchPlaceholder,
              className: "t3e-model-search",
            }),
          ],
        }),
        jsxs("div", {
          ref: listRef,
          id: "t3e-plus-listbox",
          role: "listbox",
          className: "t3e-plus-list",
          children: [
            renderedSections.map((sec) =>
              jsxs(
                Fragment,
                {
                  children: [
                    jsx("div", { className: "t3e-plus-sec", children: sec.title }),
                    sec.emptyHint
                      ? jsx("div", { className: "t3e-plus-empty-hint", children: sec.emptyHint })
                      : sec.items.map((item) =>
                          jsx(
                            T3PlusMenuItem,
                            {
                              icon: item.icon,
                              label: item.label,
                              hint: item.hint,
                              tag: item.tag,
                              attached: item.attached,
                              attachedLabel,
                              active: item.idx === safeActiveIdx,
                              idx: item.idx,
                              onHover: () => {
                                if (activeIdx !== item.idx) setActiveIdx(item.idx);
                              },
                              onSelect: item.onSelect,
                            },
                            item.key
                          )
                        ),
                  ],
                },
                sec.key
              )
            ),
            !hasAny
              ? jsx("div", {
                  className: "px-3 py-5 text-center text-xs text-muted-foreground",
                  children: isZh ? "未找到可附加的文件、对话、PR 或技能" : "No matching files, threads, PRs, or skills",
                })
              : null,
          ],
        }),
        jsx("div", {
          className: "t3e-plus-footer",
          children: jsx("span", {
            className: "truncate",
            children: isZh
              ? "↑↓ 选择 · Enter 附加 · Shift+Enter 连续附加 · Esc 关闭"
              : "↑↓ Select · Enter Attach · Shift+Enter Keep open · Esc Close",
          }),
        }),
      ],
    });
  }

  function T3Tip({ label, side = "top", children }) {
    if (!label) return children;
    return jsxs(Tooltip, {
      children: [
        jsx(TooltipTrigger, { render: children }),
        jsx(TooltipPopup, { side, sideOffset: 6, children: label }),
      ],
    });
  }

  const T3_PERM_COPY_ZH = {
    "approval-required": {
      title: "请求批准",
      desc: "编辑外部文件和使用互联网时始终询问",
      short: "请求批准",
    },
    "auto-accept-edits": {
      title: "自动批准编辑",
      desc: "自动批准工作区文件编辑，其他操作请求批准",
      short: "自动编辑",
    },
    auto: {
      title: "帮我批准",
      desc: "仅对检测到的风险操作请求批准",
      short: "帮我批准",
    },
    "full-access": {
      title: "完全访问权限",
      desc: "可不受限制地访问互联网和你电脑上的任何文件",
      short: "完全访问",
    },
  };

  function T3ComposerPermissionsBtn() {
    const isZh = t3UrIsZh();
    const ctx = useContext(T3ComposerCtx);
    const [open, setOpen] = useState(false);
    const options = ctx?.runtimeModeOptions;
    const runtimeMode = ctx?.runtimeMode;
    const onChange = ctx?.onRuntimeModeChange;
    if (!Array.isArray(options) || options.length === 0) return null;
    const current = options.find((o) => o.mode === runtimeMode) || options[0];
    if (!current) return null;
    const Icon = current.icon;
    const isFullAccess = current.mode === "full-access";
    const curCopy = isZh ? T3_PERM_COPY_ZH[current.mode] : null;
    const triggerLabel = curCopy?.short || current.label;

    return jsxs(Popover, {
      open,
      onOpenChange: setOpen,
      children: [
        jsx(PopoverTrigger, {
          render: jsx("button", {
            type: "button",
            onPointerDown: preventDefault,
            "data-composer-permissions-trigger": true,
            "data-t3e-own-perm": "true",
            "data-full-access": isFullAccess ? "true" : "false",
            "aria-label": triggerLabel,
            className: "t3e-perm-btn",
          }),
          children: [
            Icon ? jsx(Icon, { "aria-hidden": "true", className: "size-3.5 shrink-0" }) : null,
            jsx("span", { className: "t3e-permissions-label truncate leading-none", children: triggerLabel }),
          ],
        }),
        jsx(PopoverPopup, {
          side: "top",
          align: "start",
          sideOffset: 10,
          padding: "compact",
          initialFocus: false,
          "aria-label": isZh ? "权限控制" : "Permissions",
          children: open
            ? jsxs("div", {
                className: "t3e-card t3e-perm-card",
                children: [
                  jsx("div", {
                    className: "t3e-perm-hdr",
                    children: isZh ? "应如何批准操作？" : "How should actions be approved?",
                  }),
                  options.map((opt) => {
                    const OptIcon = opt.icon;
                    const copy = isZh ? T3_PERM_COPY_ZH[opt.mode] : null;
                    const isSelected = opt.mode === current.mode;
                    const isDanger = opt.mode === "full-access";
                    const isDisabled = opt.disabledReason !== void 0;
                    return jsxs(
                      "button",
                      {
                        type: "button",
                        disabled: isDisabled,
                        "aria-pressed": isSelected,
                        "data-danger": isDanger ? "true" : "false",
                        "data-selected": isSelected ? "true" : "false",
                        className: "t3e-perm-opt",
                        onClick: () => {
                          if (isDisabled) return;
                          if (opt.mode !== runtimeMode) onChange?.(opt.mode);
                          setOpen(false);
                        },
                        children: [
                          jsx("span", {
                            className: "t3e-perm-opt-icon",
                            children: OptIcon ? jsx(OptIcon, { "aria-hidden": "true", className: "size-4" }) : null,
                          }),
                          jsxs("span", {
                            className: "t3e-perm-opt-body",
                            children: [
                              jsx("span", { className: "t3e-perm-opt-title", children: copy?.title || opt.label }),
                              jsx("span", {
                                className: "t3e-perm-opt-desc",
                                children: opt.disabledReason || copy?.desc || opt.description || "",
                              }),
                            ],
                          }),
                          isSelected ? jsx(T3Glyph, { name: "check", className: "t3e-perm-check" }) : null,
                        ],
                      },
                      opt.mode
                    );
                  }),
                ],
              })
            : null,
        }),
      ],
    });
  }

  function useComposerQuota(_provider, instance, native) {
    if (!instance) return T3_EMPTY_ARR;
    return Array.isArray(native) ? native : T3_EMPTY_ARR;
  }

  function useT3UsageLimitRecoveryBanner(nativeHook, ctxInfo, props, resolve) {
    const base = nativeHook(props, resolve);
    const fmtFn = useI18n();
    useMinuteNow();
    const now = Date.now();
    const needFallback = Boolean(props && props.resetAt === null);
    const runMatch = needFallback && Array.isArray(ctxInfo?.runs)
      ? ctxInfo.runs.find((r) => r?.id === props.runId)
      : null;
    const instanceId = needFallback
      ? (runMatch?.providerInstanceId ?? ctxInfo?.fallbackInstanceId ?? null)
      : null;
    const provider = needFallback && instanceId && Array.isArray(ctxInfo?.providers)
      ? ctxInfo.providers.find((p) => p?.instanceId === instanceId)
      : null;
    const native = needFallback && instanceId
      ? t3ReadQuota({ providers: ctxInfo?.providers, sources: ctxInfo?.sources, activeModel: null }, instanceId, now, fmtFn).windows
      : T3_EMPTY_ARR;
    const windows = useComposerQuota(provider, instanceId, native, needFallback);
    if (!base || !needFallback) return base;
    const fallbackResetMs = t3PickUsageLimitResetAt(windows, now);
    if (fallbackResetMs === null) return base;
    const isZh = t3UrIsZh();
    const iso = new Date(fallbackResetMs).toISOString();
    const clock = typeof formatTimestamp === "function"
      ? formatTimestamp(iso, props.timestampFormat, now, undefined, fmtFn)
      : null;
    const dur = typeof formatDuration === "function"
      ? formatDuration(fallbackResetMs - now, fmtFn)
      : null;
    if (!clock && !dur) return base;
    const description = isZh
      ? clock && dur
        ? `预计 ${clock} 重置（${dur}后），重置后请手动重试`
        : clock
          ? `预计 ${clock} 重置，重置后请手动重试`
          : `预计 ${dur}后重置，重置后请手动重试`
      : clock && dur
        ? `Resets ${clock} (in ${dur}); retry manually after reset`
        : clock
          ? `Resets ${clock}; retry manually after reset`
          : `Resets in ${dur}; retry manually after reset`;
    return { ...base, description };
  }

  function T3ComposerQuotaRing({ providerInstanceId, activeModel } = {}) {
    const ctx = useContext(T3RingsCtx);
    const [open, setOpen] = useState(false);
    const tFn = useFormatMessage();
    const fmtFn = useI18n();
    useMinuteNow();
    const now = Date.now();
    const activeInstanceId = providerInstanceId ?? ctx?.providerInstanceId ?? null;
    const model = activeModel || (ctx?.providerInstanceId === activeInstanceId ? ctx?.activeModel : "");
    const provider = Array.isArray(ctx?.providers) ? ctx.providers.find(p => p?.instanceId === activeInstanceId) : null;
    const native = t3ReadQuota({ ...ctx, activeModel: model }, activeInstanceId, now, fmtFn).windows;
    const windows = useComposerQuota(provider, activeInstanceId, native);
    if (!activeInstanceId) return null;
    const primary = model ? t3SelectPrimaryQuotaForModel(windows, model)
      : windows.length && windows.every(w => !quotaModelIds(w).length) && t3PairUsageWindows(windows).length === 1
        ? t3PairUsageWindows(windows)[0] : null;
    const paired = t3PairUsageWindows(windows);
    const isDual = primary?.kind === "dual";
    const sPct = primary ? getWindowLeftPct(quotaWindows(primary)[0]) : null;
    const lPct = isDual ? getWindowLeftPct(primary.longWindow) : null;
    const sCol = sPct === null ? "currentColor" : t3QuotaColor(sPct, false);
    const lCol = lPct !== null ? t3QuotaColor(lPct, true) : sCol;
    const displayPct = isDual ? Math.min(sPct, lPct) : sPct;
    const textCol = displayPct !== null && displayPct <= 20 ? t3QuotaColor(displayPct, false) : undefined;
    const isZh = t3UrIsZh();
    const quotaAria = !primary ? (isZh ? "查看额度" : "View quota")
      : primary.title + (isZh ? " 额度剩余 " : " remaining ") + sPct + "%";
    return jsxs(Popover, {
      open,
      onOpenChange: setOpen,
      children: [
        jsx(PopoverTrigger, {
          openOnHover: true,
          delay: 80,
          closeDelay: 160,
          render: jsx("button", {
            type: "button",
            onPointerDown: preventDefault,
            "aria-label": quotaAria,
            className: "t3e-pill t3e-quota-trigger inline-flex shrink-0 cursor-pointer items-center gap-1.5 font-medium tabular-nums text-foreground",
          }),
          children: [
            !primary ? jsx("svg", { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor",
              strokeWidth: 1.6, "aria-hidden": true, children: jsx("path", {d:"M2 12a6.7 6.7 0 1 1 12 0M8 9l3-3M5 13h6"}) })
            : isDual
              ? jsx(T3RingSvg, { size: 16, outerPct: lPct, innerPct: sPct, outerColor: lCol, innerColor: sCol, stroke: 1.8, gap: 1.4 })
              : jsx(T3RingSvg, { size: 16, outerPct: sPct, innerPct: null, outerColor: sCol, stroke: 2.0 }),
            jsx("span", { className: "t3e-q-text leading-none", style: textCol ? { color: textCol } : undefined, children: sPct === null ? (isZh ? "额度" : "Usage") : `${sPct}%` }),
          ],
        }),
        jsx(PopoverPopup, {
          side: "top",
          align: "start",
          sideOffset: 10,
          padding: "compact",
          initialFocus: false,
          "aria-label": isZh ? "用量" : "Usage",
          children: open
            ? jsx(T3QuotaPopoverCard, {
                paired,
                now,
                tFn,
                fmtFn,
                activeQuota: primary,
                onClose: () => setOpen(false),
              })
            : null,
        }),
      ],
    });
  }

  function T3ComposerContextRing() {
    const isZh = t3UrIsZh();
    const usage = useContext(T3ContextWindowCtx);
    const stats = useContext(T3ThreadStatsCtx);
    const ringsCtx = useContext(T3RingsCtx);
    const liveFromCtx = useContext(T3LiveSpeedCtx);
    const [open, setOpen] = useState(false);
    const loc = useLocale();
    const liveProj = typeof stats?.getLiveProjection === "function" ? stats.getLiveProjection() : null;
    const effectiveTurnItems = Array.isArray(liveProj?.turnItems) ? liveProj.turnItems : stats?.turnItems;
    const effectiveProviderTurns = Array.isArray(liveProj?.providerTurns) ? liveProj.providerTurns : stats?.providerTurns;
    const effectiveActiveThreadId = liveProj?.thread?.activeProviderThreadId ?? stats?.activeProviderThreadId;
    const liveFromProvider = liveFromCtx && Number.isFinite(liveFromCtx.value) ? liveFromCtx : null;
    const liveFallback = useMemo(
      () =>
        liveFromProvider || stats?.hasLiveAtom
          ? null
          : t3CollectLiveTurnOutput(effectiveProviderTurns, effectiveActiveThreadId, effectiveTurnItems),
      [liveFromProvider, stats?.hasLiveAtom, effectiveProviderTurns, effectiveActiveThreadId, effectiveTurnItems]
    );
    const liveRate = liveFromProvider
      ? liveFromProvider.value
      : (liveFallback ? t3UpdateSpeedTracker(t3CreateSpeedTracker(), liveFallback)?.value ?? null : null);
    const isLive = liveRate !== null && Number.isFinite(liveRate);
    const liveIdle = liveFromProvider ? Boolean(liveFromProvider.idle) : false;
    const lastTurnRate = useMemo(
      () => (isLive ? null : t3LastTurnOutputRate(effectiveProviderTurns, effectiveActiveThreadId, effectiveTurnItems)),
      [isLive, effectiveProviderTurns, effectiveActiveThreadId, effectiveTurnItems]
    );
    const earlierRate = useMemo(
      () => (isLive || lastTurnRate !== null ? null : t3Throughput(effectiveProviderTurns, effectiveTurnItems, effectiveActiveThreadId).recent),
      [isLive, lastTurnRate, effectiveProviderTurns, effectiveTurnItems, effectiveActiveThreadId]
    );
    const displayRate = isLive ? liveRate : (lastTurnRate ?? earlierRate);
    const speedText = displayRate !== null && Number.isFinite(displayRate) ? t3FormatSpeedValue(displayRate, loc, isLive) : null;
    // pct/hasRealTotal do not depend on the autocompact buffer, so the base breakdown can feed
    // useT3Compaction and the popover breakdown can then add the buffer for the chosen threshold.
    const baseBreakdown = useMemo(
      () => t3ContextBreakdownFrom({ usage, stats, ringsCtx }),
      [usage, stats, ringsCtx, liveProj?.runs, effectiveTurnItems, effectiveProviderTurns, effectiveActiveThreadId]
    );
    const control = useT3Compaction(ringsCtx?.compactBridge,
      baseBreakdown?.hasRealTotal ? baseBreakdown : null, stats);
    const breakdown = useMemo(
      () => t3ContextBreakdownFrom({ usage, stats, ringsCtx, autoCompactPct: control?.threshold ?? null }),
      [usage, stats, ringsCtx, control?.threshold, liveProj?.runs, effectiveTurnItems, effectiveProviderTurns, effectiveActiveThreadId]
    );
    if (!usage && !breakdown && speedText === null && !control.supported) return null;
    const rawPct = breakdown?.usedPercentage ?? null;
    const pct = rawPct !== null ? rawPct : 0;
    const pctText = rawPct !== null ? t3FormatCtxPct(rawPct) : null;
    const usedText = Number.isSafeInteger(breakdown?.usedTokens) ? formatCompactTokens(breakdown.usedTokens) : null;
    const ctxSummary = !breakdown || breakdown.unknown ? (isZh ? "上下文" : "Context") : (pctText ?? usedText ?? "");
    const showLiveDot = isLive && !liveIdle;
    const ariaParts = [ctxSummary && (isZh ? `上下文 ${ctxSummary}` : `Context ${ctxSummary}`)].filter(Boolean);
    const col = rawPct !== null ? t3ContextColor(pct) : "currentColor";
    const contextPopover = jsxs(Popover, {
      open,
      onOpenChange: setOpen,
      children: [
        jsx(PopoverTrigger, {
          openOnHover: true,
          delay: 80,
          closeDelay: 160,
          render: jsx("button", {
            type: "button",
            onPointerDown: preventDefault,
            "aria-label": ariaParts.length
              ? isZh
                ? `${ariaParts.join("，")}，悬停查看统计详情`
                : `${ariaParts.join(", ")}, hover for details`
              : isZh
              ? "上下文窗口"
              : "Context window",
            className:
              "t3e-pill t3e-context-trigger me-1 inline-flex shrink-0 cursor-pointer items-center gap-1.5 font-medium tabular-nums text-muted-foreground",
          }),
          children: [
            ctxSummary
              ? jsx("span", {
                  className: "t3e-ctx-text leading-none",
                  style: rawPct !== null && pct >= 80 ? { color: col } : undefined,
                  children: ctxSummary,
                })
              : null,
            breakdown
              ? jsx(T3RingSvg, { size: 16, outerPct: rawPct ?? 0, innerPct: null, outerColor: col, stroke: 2.0, trackOpacity: 0.22 })
              : null,
          ],
        }),
        jsx(PopoverPopup, {
          side: "top",
          align: "end",
          sideOffset: 10,
          padding: "compact",
          initialFocus: false,
          "aria-label": isZh ? "上下文窗口" : "Context window",
          children: open ? jsx(T3ContextPopoverCard, { usage, loc, control }) : null,
        }),
      ],
    });
    return jsxs(Fragment, { children: [
      jsx(T3ThroughputPopover, { rate: displayRate, isLive, liveDot: showLiveDot, breakdown, liveTtftMs: stats?.liveTtftMs,
        turns: effectiveProviderTurns, items: effectiveTurnItems, activeId: effectiveActiveThreadId, zh: isZh, loc }),
      contextPopover,
    ] });
  }

  // Ultra 粒子终点相对球心的偏移（px）与起飞延时（ms）。
  const T3_BURST_SPARKS = [
    [-3,-34,0], [15,-29,8], [30,-19,0], [34,-2,12], [26,20,0], [12,31,10],
    [-6,34,0], [-22,26,14], [-32,9,0], [-32,-10,8], [-21,-26,0], [7,-24,6],
    [24,-9,0], [20,10,10], [-9,21,0], [-25,-5,12],
  ];

  // 18 independently wandering micro-stars: [x%, y%, sizePx, opacity, scale, wxPx, wyPx, wanderSec, twinkleSec, phaseSec]
  const T3_STARFIELD = [
    [6, 30, 2.6, 0.88, 0.92, 4, -3, 2.8, 2.2, -0.4],
    [12, 68, 2.2, 0.62, 0.72, -3, 4, 3.6, 2.9, -1.5],
    [18, 42, 3.0, 0.96, 1.04, 5, 2, 2.4, 1.9, -0.9],
    [24, 78, 2.2, 0.56, 0.68, -4, -3, 4.1, 3.3, -2.2],
    [30, 24, 2.5, 0.82, 0.86, 3, 4, 3.2, 2.6, -0.6],
    [36, 58, 2.9, 0.90, 0.96, -5, -2, 2.7, 2.1, -1.8],
    [42, 34, 2.1, 0.58, 0.65, 4, 3, 4.4, 3.4, -2.7],
    [48, 72, 2.8, 0.86, 0.92, -3, -4, 2.9, 2.3, -1.1],
    [54, 44, 2.4, 0.72, 0.78, 5, -2, 3.7, 2.8, -0.3],
    [60, 22, 3.1, 0.98, 1.06, -4, 3, 2.3, 1.8, -1.6],
    [66, 66, 2.2, 0.60, 0.70, 3, -4, 4.0, 3.1, -2.4],
    [72, 38, 2.6, 0.84, 0.88, -5, 2, 3.1, 2.4, -0.8],
    [78, 76, 2.7, 0.80, 0.90, 4, -3, 3.4, 2.7, -1.9],
    [83, 48, 2.1, 0.64, 0.68, -3, 4, 4.5, 3.5, -2.9],
    [88, 26, 2.9, 0.92, 0.98, 4, 3, 2.6, 2.1, -0.5],
    [93, 64, 2.4, 0.74, 0.80, -4, -3, 3.5, 2.6, -1.3],
    [21, 56, 2.0, 0.50, 0.60, 3, -2, 4.7, 3.6, -3.1],
    [63, 80, 2.3, 0.66, 0.74, -3, -3, 3.8, 2.9, -1.7],
  ];

  const T3_FAST_MOTES = Array.from({ length: 14 }, (_, i) => {
    const duration = 1.9 / (0.8 + 0.4 * t3Hash01(i, 21));
    return [12 + 76 * t3Hash01(i, 23), 3, 0.4 + 0.6 * t3Hash01(i, 11),
      0.5 + 0.45 * t3Hash01(i, 12), duration, i * 1.9 / 14 - duration];
  });

  function t3Hash01(idx, salt) {
    const v = Math.sin((idx + 1) * 12.9898 + salt * 78.233) * 43758.5453;
    return v - Math.floor(v);
  }

  function t3Clamp01(v) {
    return v <= 0 ? 0 : v >= 1 ? 1 : v;
  }

  function t3CirclePath(cx, r) {
    return `M${cx.toFixed(2)} ${(-r).toFixed(2)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 1 0 ${(2 * r).toFixed(2)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 1 0 ${(-2 * r).toFixed(2)}Z`;
  }

  // Exact 17-sample 2-circle liquid metaball bridge: left thumb at (-gap, 0) radius r1, ∞ button at (0, 0) radius r2.
  function t3BuildLensPath(gap, r1, r2) {
    const neckMax = Math.min(8, gap - Math.abs(r1 - r2));
    if (neckMax <= 0.01) return t3CirclePath(r1 > r2 ? -gap : 0, Math.max(r1, r2));
    const clearGap = gap - r1 - r2;
    if (clearGap >= neckMax) return t3CirclePath(-gap, r1) + t3CirclePath(0, r2);
    const sample = (t) => {
      const ra = r1 + neckMax * t * t;
      const rb = r2 + neckMax * (1 - t) * (1 - t);
      const a = (gap * gap + ra * ra - rb * rb) / (2 * gap);
      return { x: a - gap, y: Math.sqrt(Math.max(0, ra * ra - a * a)) };
    };
    const split = Math.sqrt(Math.max(0, (clearGap / neckMax - 0.5) / 2));
    const poly = (t0, t1, sign) => {
      let pts = "";
      for (let i = 0; i <= 16; i++) {
        const pt = sample(t0 + ((t1 - t0) * i) / 16);
        pts += (i ? " " : "") + pt.x.toFixed(2) + " " + (sign * pt.y).toFixed(2);
      }
      return pts;
    };
    const p0 = sample(0);
    const p1 = sample(1);
    const leftArc = `A${r1.toFixed(2)} ${r1.toFixed(2)} 0 ${p0.x > -gap ? 1 : 0} 1 ${p0.x.toFixed(2)} ${(-p0.y).toFixed(2)}Z`;
    const rightArc = `A${r2.toFixed(2)} ${r2.toFixed(2)} 0 ${p1.x < 0 ? 1 : 0} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
    if (split > 0) {
      return `M${poly(0, 0.5 - split, -1)} L${poly(0.5 - split, 0, 1)} ${leftArc} M${poly(0.5 + split, 1, -1)} ${rightArc} L${poly(1, 0.5 + split, 1)}Z`;
    }
    return `M${poly(0, 1, -1)} ${rightArc} L${poly(1, 0, 1)} ${leftArc}`;
  }

  function t3MountAuroraWebGL(canvas) {
    if (!canvas || typeof window === "undefined") return null;
    let gl = null;
    try {
      gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true });
    } catch {
      gl = null;
    }
    if (!gl) return null;
    const vsrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
    `;
    // 每个光斑由中心、振幅、两轴频率、亮度频率和 RGB 定义。
    // 在 CPU 每帧只计算 12 个中心，像素着色器仅做距离加权与亮度混合。
    const fields = [
      [.18,.36,.18,.42,.42,.50,.91, .592,.388,.945],
      [.34,.62,.24,.38,.62,.47,1.07, .831,.710,.953],
      [.52,.30,.28,.36,.38,.58,.76, .286,.000,.404],
      [.70,.68,.24,.36,.54,.41,1.18, .145,.055,.478],
      [.88,.36,.16,.40,.74,.64,1.03, .592,.000,.996],
      [.12,.72,.20,.30,.48,.70,.83, .780,.459,.914],
      [.30,.44,.22,.42,.58,.52,1.24, .725,.576,1.00],
      [.46,.72,.26,.32,.68,.56,.96, .400,.212,.820],
      [.60,.26,.28,.38,.44,.60,1.11, .882,.690,1.00],
      [.76,.54,.22,.40,.50,.66,.72, .498,.345,.957],
      [.92,.66,.15,.30,.70,.46,1.29, .659,.275,.910],
      [.06,.32,.14,.40,.40,.60,.88, .212,.063,.400],
    ];
    const centers = new Float32Array(fields.length * 3);
    const fsrc = `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime, uTint;
      uniform vec2 uRes;
      uniform vec3 centers[12], colors[12];
      void main() {
        vec2 p = vec2(vUv.x, 0.4 + vUv.y * 0.18);
        vec4 sum = vec4(0.0);
        for (int i = 0; i < 12; ++i) {
          vec2 delta = (p - centers[i].xy) * vec2(1.55, 1.0);
          sum += vec4(colors[i], 1.0) * centers[i].z * exp(-12.0 * dot(delta, delta));
        }
        vec3 rgb = mix(colors[3], sum.rgb / max(0.00001, sum.w), 0.96);
        float noise = fract(43758.5453 * sin(dot(vUv * uRes * 0.5 + uTime, vec2(12.9898, 78.233))));
        vec3 shift = vec3(sin(uTime * 0.5), cos(uTime * 0.7), sin(uTime * 0.6));
        rgb = pow(rgb, vec3(0.9)) + (noise - 0.5) * 0.024 + shift * 0.02;
        gl_FragColor = vec4(pow(max(rgb, vec3(0.0)), vec3(0.92)) - 0.16 * uTint, 1.0);
      }
    `;
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, vsrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uTint = gl.getUniformLocation(prog, "uTint");
    const uCenters = gl.getUniformLocation(prog, "centers[0]");
    const uRes = gl.getUniformLocation(prog, "uRes");
    gl.useProgram(prog);
    gl.uniform3fv(gl.getUniformLocation(prog, "colors[0]"), new Float32Array(fields.flatMap(f => f.slice(7))));
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const t0 = performance.now();
    return {
      resize(w, h) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const pw = Math.max(1, Math.round(w * dpr));
        const ph = Math.max(1, Math.round(h * dpr));
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
        }
        gl.viewport(0, 0, pw, ph);
        gl.uniform2f(uRes, w, h);
      },
      render(now, tint) {
        const t = (now - t0) / 1000;
        for (let i = 0; i < fields.length; i++) {
          const [x, y, ax, ay, fx, fy, rate] = fields[i];
          const horizontal = i % 2 ? Math.cos : Math.sin;
          const vertical = i % 2 ? Math.sin : Math.cos;
          centers[3 * i] = x + ax * horizontal(t * 1.25 * fx);
          centers[3 * i + 1] = y + ay * vertical(t * 1.25 * fy);
          centers[3 * i + 2] = 0.7 + 0.3 * horizontal(t * rate);
        }
        gl.uniform3fv(uCenters, centers);
        gl.uniform1f(uTime, t);
        gl.uniform1f(uTint, tint);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      },
      destroy() {
        try {
          gl.deleteBuffer(buf);
          gl.deleteProgram(prog);
        } catch {}
      },
    };
  }

  // Zero-reflow 2D Canvas 3D-projected orbital starfield + real tick-dot liftoff + 72px collision-synced shimmer sweep.
  function t3CreateOrbitParticles(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const DEG = Math.PI / 180;
    const makeDot = (i, isTick) => {
      const r1 = t3Hash01(i, 1);
      const r2 = t3Hash01(i, 2);
      return {
        x: r1,
        y: (r2 - 0.5) * 16,
        home: r1,
        seed: r1,
        orbitRx: 0.3 + 0.18 * r1,
        phase: 2 * Math.PI * t3Hash01(i, 3),
        radius: isTick ? 1.02 + 0.31 * r2 : 0.47 + 0.78 * t3Hash01(i, 4),
        holdSpeed: (26 + 7 * Math.sin((137.50776 * i + 41) * DEG)) * DEG,
        orbitSpeed: (isTick ? 49 + 3 * i : 53 + 18 * Math.sin(75 * i * DEG)) * DEG,
        angle: 2 * Math.PI * t3Hash01(i, 3),
        height: 5 + 5 * r2,
      };
    };
    const baseStars = Array.from({ length: 29 }, (_, i) => makeDot(i, false));
    const tickMap = new Map();
    let allDots = baseStars;
    let width = 0;
    let dpr = 1;
    let phaseTime = 0;
    let speedMul = 1;
    let orbitBlend = 0;
    let moveBlend = 0;
    let sweepMs = Infinity;
    const easeFactor = (cur, tgt, dt) =>
      tgt === 0 ? Math.pow(Math.max(0, Math.pow(cur, 0.25) - dt / 280), 4) : cur + (tgt - cur) * (1 - Math.exp(-dt / 90));

    return {
      layout(tickCenters, totalWidth) {
        if (!totalWidth) return;
        width = totalWidth;
        dpr = Math.min(2, window.devicePixelRatio || 1);
        const pw = Math.ceil(width * dpr);
        const ph = Math.ceil(24 * dpr);
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
        }
        allDots = baseStars.slice();
        for (let i = 0; i < tickCenters.length - 1; i++) {
          const home = tickCenters[i] / width;
          let dot = tickMap.get(i);
          if (!dot) {
            dot = { ...makeDot(i, true), x: home, y: 0 };
            tickMap.set(i, dot);
          }
          dot.home = home;
          allDots.push(dot);
        }
      },
      resetBlend(locked) {
        orbitBlend = locked ? 1 : 0;
        moveBlend = locked ? 1 : 0;
      },
      triggerSweep() {
        sweepMs = 0;
      },
      isIdle() {
        return orbitBlend < 0.004 && moveBlend < 0.004 && sweepMs > 460;
      },
      draw({ dt, thumbX, targetOrbit, locked, moving, fastActive, isDark }) {
        if (!width) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, 24);
        const tickCol = isDark ? "rgba(212,212,218,0.52)" : "rgba(110,115,125,0.52)";
        speedMul += ((fastActive ? 1.8 : 1) - speedMul) * Math.min(1, dt / 100);
        const stepS = (dt * speedMul) / 1000;
        phaseTime += stepS;
        sweepMs = locked ? (sweepMs < 6000 ? sweepMs + 0.82 * dt : sweepMs) : Infinity;
        const slowDown = t3Clamp01((sweepMs - 620) / 440);
        const orbitDelta = 0.82 * stepS * (1 - 0.35 * slowDown);
        const enteringOrbit = targetOrbit > 0 && orbitBlend === 0;
        orbitBlend = easeFactor(orbitBlend, targetOrbit, dt);
        moveBlend = easeFactor(moveBlend, moving ? 1 : 0, dt);

        if (sweepMs < 430 && thumbX > 24) {
          const sx = thumbX * (1 - (sweepMs - 50) / 300);
          const grad = ctx.createLinearGradient(sx - 36, 0, sx + 36, 0);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(0.5, "#ffffff");
          grad.addColorStop(1, "transparent");
          ctx.save();
          ctx.globalAlpha = 0.15;
          ctx.fillStyle = grad;
          ctx.beginPath();
          if (typeof ctx.roundRect === "function") ctx.roundRect(0, 0, thumbX, 24, [12, 0, 0, 12]);
          else ctx.rect(0, 0, thumbX, 24);
          ctx.fill();
          ctx.restore();
        }

        const filledTickAlpha = fastActive ? 0 : 0.3;
        for (let i = 0; i < allDots.length; i++) {
          const pt = allDots[i];
          if (enteringOrbit) {
            pt.angle = Math.acos(Math.max(-1, Math.min(1, (pt.x - 0.5) / pt.orbitRx))) * (pt.y < 0 ? -1 : 1);
          }
          pt.angle += locked ? orbitDelta * pt.orbitSpeed : stepS * pt.holdSpeed;
          const ph2 = pt.phase + phaseTime * (1 + pt.seed);
          const hx = pt.home + (7 * Math.sin(ph2) * moveBlend) / width;
          const hy = Math.cos(ph2) * pt.height * moveBlend;
          const ob = Math.pow(orbitBlend, 0.7 + 0.6 * pt.seed);
          pt.x = hx + (0.5 + Math.cos(pt.angle) * pt.orbitRx - hx) * ob;
          pt.y = hy + (Math.sin(pt.angle) * pt.height - hy) * ob;
          const isTick = i >= 29;
          const px = pt.x * width;
          const flash = Math.max(0, 1 - Math.abs(sweepMs - (1 - pt.home) * 300 - 50) / 80);
          const clipFade = t3Clamp01((thumbX - 14 - px) / 8);
          const starAlpha = 0.6 + 0.15 * Math.sin(ph2) + 0.25 * flash;
          const rad = (isTick ? 2 + (pt.radius - 2) * moveBlend : pt.radius) * (1 + 0.35 * flash);
          if (isTick) {
            const insideFill = px <= thumbX;
            ctx.fillStyle = insideFill ? "#ffffff" : tickCol;
            ctx.globalAlpha = (insideFill ? filledTickAlpha : 0.5) * (1 - moveBlend) + starAlpha * clipFade * moveBlend;
          } else {
            ctx.fillStyle = "#ffffff";
            ctx.globalAlpha = starAlpha * clipFade * (i < 14 ? moveBlend : orbitBlend);
          }
          if (ctx.globalAlpha <= 0.005) continue;
          ctx.beginPath();
          ctx.arc(px, 12 + pt.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      },
    };
  }

  // 弹簧在档位坐标中运动，最后一段到 ∞ 的间距与普通档距不同。
  // 欠阻尼解析解保留中途变向的速度，低帧率时也无须补积分步。
  function t3EffortSpring(value) {
    let velocity = 0;
    return {
      get value() { return value; },
      jump(next) { value = next; velocity = 0; },
      advance(target, seconds, frequency, decay) {
        const offset = value - target;
        if (!offset && !velocity) return false;
        const w = Math.sqrt(frequency ** 2 - decay ** 2);
        const envelope = Math.exp(-decay * seconds);
        const cos = Math.cos(w * seconds);
        const sin = Math.sin(w * seconds) / w;
        value = target + envelope * (offset * cos + (velocity + decay * offset) * sin);
        velocity = envelope * (velocity * cos - (decay * velocity + frequency ** 2 * offset) * sin);
        if (Math.abs(value - target) > 0.0001 || Math.abs(velocity) > 0.001) return true;
        this.jump(target);
        return false;
      },
    };
  }

  function t3MountEffortSlider(row, props) {
    const find = (selector) => row.querySelector(selector);
    const track = find(".t3e-slider-track");
    const thumb = find(".t3e-slider-thumb");
    const fill = find(".t3e-slider-fill");
    const ultra = find(".t3e-slider-fill-ultra");
    const button = find(".t3e-cosmic-btn");
    const lens = find(".t3e-lenses-svg path");
    const ink = find(".t3e-infinity-ink");
    const last = props.count - 1;
    const limit = last + Number(Boolean(button));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const orbit = reduced ? null : t3CreateOrbitParticles(find(".t3e-orbit-canvas"));
    const aurora = reduced ? null : t3MountAuroraWebGL(find(".t3e-aurora-canvas"));
    const position = t3EffortSpring(props.cosmic ? limit : props.index);
    const impact = t3EffortSpring(0);
    const distance = 80, retreat = 7, duration = 1000, unlock = 15;
    let width, end, stride, gapToButton, lastX;
    let drag = null, suppressClick = false;
    let selected = props.index, locked = props.cosmic;
    let tint = Number(locked), impactStart = null;
    let lensUntil = 0, fadeUntil = 0, burstPending = false;
    let raf = 0, previous = null;
    orbit?.resetBlend(locked);

    function measure() {
      width = track.offsetWidth;
      end = width - 13;
      stride = Math.max(1, width - 26) / Math.max(1, last);
      const full = row.offsetWidth;
      gapToButton = button ? full - button.offsetWidth / 2 - end : 0;
      ultra.style.setProperty("--t3e-aurora-w", full + "px");
      aurora?.resize(full, 24);
      orbit?.layout(Array.from({ length: limit + 1 }, (_, i) => pixel(i)), full);
      request();
    }

    function pixel(index) {
      const i = Math.max(0, Math.min(limit, index));
      return i >= last ? end + (i - last) * gapToButton : 13 + i * stride;
    }

    function request() {
      if (raf) return;
      previous ??= performance.now();
      raf = window.requestAnimationFrame(frame);
    }

    function setSelection(index, cosmic) {
      if (locked === cosmic && selected === index) return;
      const wasLit = locked || selected === last;
      if (locked && !cosmic) lensUntil = performance.now() + 280;
      selected = index;
      locked = cosmic;
      const entering = !cosmic && last > 0 && index === last && !wasLit;
      burstPending = entering && !reduced;
      track.dataset.burst = "";
      track.dataset.reveal = entering ? "true" : "";
      if (wasLit && !cosmic && index !== last) fadeUntil = performance.now() + 280;
      request();
    }

    function choose(index, cosmic = false) {
      if (locked === cosmic && selected === index) return;
      setSelection(index, cosmic);
      props.onSelectIndex(index, cosmic);
    }

    function ready(now) {
      return drag?.since != null && now - drag.since >= duration;
    }

    function frame(now) {
      raf = 0;
      const elapsed = Math.max(0, now - previous);
      previous = now;
      if (!width) return;
      const held = ready(now);
      const joined = held || locked;
      const pulling = Boolean(drag?.pulling);
      const progress = reduced || drag?.since == null ? 0 : t3Clamp01((now - drag.since) / duration);
      const target = joined ? limit : selected;
      const dt = elapsed / 1000;
      let moving = false;
      if (drag?.index != null && !held) position.jump(drag.index);
      else if (reduced) position.jump(target);
      else if (held) {
        const frequency = 2 * Math.PI / 0.177;
        moving = position.advance(target, dt, frequency, frequency * 0.7);
      } else moving = position.advance(target, dt, Math.sqrt(300), 27 / 2);

      if (held && impactStart == null && !reduced) impactStart = now;
      if (!held) impactStart = null;
      if (impactStart != null) {
        const frequency = 2 * Math.PI / 0.218;
        const pressed = now - impactStart < 81;
        impact.advance(pressed ? 0.245 : 0, dt, frequency, frequency * 0.52);
      } else impact.jump(0);

      const x = pixel(position.value);
      const gap = Math.max(0, pixel(limit) - x);
      const lit = joined || (last > 0 && selected === last);
      const step = reduced ? 1 : elapsed / 140;
      if (joined && !tint && step > 0) orbit?.triggerSweep();
      tint = t3Clamp01(tint + (joined ? step : -step));
      if (lastX !== x) {
        lastX = x;
        track.style.setProperty("--t3e-x", x.toFixed(3) + "px");
        fill.dataset.empty = last > 0 && x <= 13.01 ? "true" : "";
      }
      if (burstPending && x >= end - Math.max(8, (width - 26) * 0.06)) {
        burstPending = false;
        track.dataset.burst = pulling ? "" : "true";
      }

      const showLens = Boolean(lens && !reduced && (joined || pulling || now < lensUntil));
      if (row.dataset.lenses !== String(showLens)) row.dataset.lenses = String(showLens);
      if (showLens) {
        const lift = t3Clamp01((32 - gap) / 8);
        const stretch = joined || pulling ? Math.min(1, gap / 19.44) * (1 - tint) : 0;
        const pinch = lift * Math.max(0, 1 - progress / 0.18) ** 3;
        const r = 1 + impact.value;
        const path = t3BuildLensPath(gap, 14 * (r + 0.12 * stretch), 14 * (r - 0.095 * pinch * stretch));
        if (lens.getAttribute("d") !== path) lens.setAttribute("d", path);
        lens.parentElement.style.setProperty("--lift", String(lift));
      }
      if (ink && (drag || ink.style.visibility === "visible")) {
        ink.previousElementSibling.style.opacity = String(1 - 0.7 * t3Clamp01(progress / 0.18));
        ink.style.visibility = progress > 0 ? "visible" : "hidden";
        ink.style.strokeDashoffset = String(100 * (1 - progress));
      }

      const glow = lit || now < fadeUntil;
      if (glow) {
        if (pulling && track.dataset.reveal) track.dataset.reveal = "";
        if (ultra.style.getPropertyValue("--t3e-fill-tint") !== String(tint)) {
          ultra.style.setProperty("--t3e-fill-tint", String(tint));
        }
        aurora?.render(now, tint);
      }

      const stars = joined || pulling || (lit && !props.fastActive);
      const draw = Boolean(orbit && (stars || !orbit.isIdle()));
      if (row.dataset.orbitLive !== String(draw)) row.dataset.orbitLive = String(draw);
      if (draw) {
        const charge = (1 - Math.cos(Math.PI * progress)) / 2;
        const approach = 0.42 * t3Clamp01((32 - gap) / 12.56);
        orbit.draw({
          dt: Math.min(50, elapsed), thumbX: x, moving: stars,
          targetOrbit: joined || pulling ? Math.max(tint, charge + (1 - charge) * approach) : 0,
          locked: joined && tint > 0, fastActive: props.fastActive,
          isDark: document.documentElement.classList.contains("dark"),
        });
      }
      if (moving || draw || (aurora && glow) || now < lensUntil || tint !== Number(joined) ||
          (drag?.since != null && !held)) request();
      else previous = null;
    }

    function down(ev) {
      if (props.disabled || drag || ev.button !== 0 || ev.isPrimary === false) return;
      const isButton = ev.currentTarget === button;
      suppressClick = false;
      if (isButton && !locked) return; // 未选中的 ∞ 只响应点击。
      const rect = track.getBoundingClientRect();
      if (!width || !rect.width) return;
      ev.preventDefault();
      const zoom = rect.width / width;
      const onThumb = isButton || ev.target === thumb;
      const local = (ev.clientX - rect.left) / zoom;
      const index = Math.round(Math.max(0, Math.min(last, (local - 13) / stride)));
      // 抓白球时从当前动画位置起算，已选中的独立按钮则以自身圆心为准。
      drag = {
        id: ev.pointerId, start: ev.clientX, zoom, fromLock: locked && onThumb,
        grab: isButton ? pixel(limit) : onThumb ? pixel(position.value) : button ? null : local,
        since: null, pulling: false,
        index: onThumb ? position.value : null,
      };
      track.dataset.pointerDown = "true";
      ev.currentTarget.setPointerCapture(ev.pointerId);
      if (!onThumb) choose(index);
      request();
    }

    function move(ev) {
      if (!drag || ev.pointerId !== drag.id || drag.grab == null) return;
      if (ev.pointerType === "mouse" && !(ev.buttons & 1)) return cancel();
      const dx = ev.clientX - drag.start;
      if (Math.abs(dx) > 4) suppressClick = true;
      track.dataset.dragging = "true";
      if (drag.fromLock && locked && dx > -unlock) {
        drag.index = limit - 5.78 * t3Clamp01(-dx / unlock) / gapToButton;
      } else {
        const raw = drag.grab + dx / drag.zoom;
        // 触发距离用指针的屏幕坐标，拉伸位移用轨道的布局坐标。
        const extra = dx + (drag.grab - end) * drag.zoom;
        const pull = button && !locked ? t3Clamp01(extra / distance) : 0;
        if (drag.pulling && !pull) lensUntil = performance.now() + 280;
        drag.pulling = pull > 0;
        if (!pull || extra <= distance - retreat) drag.since = null;
        else if (extra >= distance) drag.since ??= performance.now();
        drag.index = pull ? last + 26 * pull * (1 - 0.44 * pull) / gapToButton
          : Math.min(last, Math.max(0, (raw - 13) / stride));
        choose(Math.min(last, Math.round(drag.index)));
      }
      request();
    }

    function finish(ev, commit) {
      if (!drag || (ev && ev.pointerId !== drag.id)) return;
      const lock = commit && ready(performance.now());
      if (drag.pulling && !lock) lensUntil = performance.now() + 280;
      drag = null;
      track.dataset.pointerDown = track.dataset.dragging = "";
      if (lock) choose(last, true);
      request();
    }
    const cancel = () => { if (drag) { suppressClick = true; finish(null, false); } };
    const toggle = (ev) => {
      if (!props.disabled && (!ev.detail || !suppressClick)) choose(selected, !locked);
    };

    let delta = 0, lastWheel = 0;
    function wheel(ev) {
      if (ev.ctrlKey || props.disabled || drag || last < 1) return;
      ev.preventDefault();
      ev.stopPropagation();
      const raw = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : -ev.deltaY;
      const amount = (ev.deltaMode ? 30 * Math.sign(raw) : raw) * (ev.webkitDirectionInvertedFromDevice ? -1 : 1);
      if (ev.timeStamp - lastWheel > 160 || Math.sign(delta) !== Math.sign(amount)) delta = 0;
      lastWheel = ev.timeStamp;
      delta += amount;
      if (Math.abs(delta) < 30) return;
      const dir = Math.sign(delta);
      const next = (locked ? limit : selected) + dir;
      delta = next < 0 || next > last ? 0 : delta - dir * 30;
      if (next >= 0 && next <= last) choose(next);
    }
    function key(ev) {
      if (ev.key === "Escape") return cancel();
      if (props.disabled || drag || ev.target !== track) return;
      const index = locked ? limit : selected;
      const next = { ArrowLeft: index - 1, ArrowDown: index - 1, ArrowRight: index + 1,
        ArrowUp: index + 1, Home: 0, End: last }[ev.key];
      if (typeof next !== "number") return;
      ev.preventDefault();
      if (next >= 0 && next <= last) choose(next);
    }

    const events = new AbortController();
    const options = { signal: events.signal };
    for (const element of [track, button].filter(Boolean)) {
      element.addEventListener("pointerdown", down, options);
      element.addEventListener("pointermove", move, options);
      element.addEventListener("pointerup", (ev) => finish(ev, true), options);
      element.addEventListener("pointercancel", (ev) => finish(ev, false), options);
      element.addEventListener("lostpointercapture", (ev) => finish(ev, false), options);
    }
    button?.addEventListener("click", toggle, options);
    row.addEventListener("wheel", wheel, { ...options, passive: false });
    window.addEventListener("keydown", key, { ...options, capture: true });
    window.addEventListener("blur", cancel, options);
    document.addEventListener("visibilitychange", cancel, options);
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    measure();
    return {
      update(next) {
        props = next;
        if (props.disabled && drag) cancel();
        if (!drag) setSelection(props.index, props.cosmic);
        request();
      },
      destroy() {
        events.abort();
        observer.disconnect();
        window.cancelAnimationFrame(raf);
        aurora?.destroy();
      },
    };
  }

  function T3InfinityIcon({ size = 16 }) {
    const d = "M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z";
    return jsxs("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.9,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      className: "shrink-0",
      style: { width: size + "px", height: size + "px" },
      children: [
        jsx("path", { d }),
        jsx("path", { d, pathLength: 100, className: "t3e-infinity-ink" }),
      ],
    });
  }

  function T3EffortSlider({ steps, activeIndex, disabled, onSelectIndex, cosmic = false,
    persistentLabel = null, speedTier = "standard" }) {
    const rowRef = useRef(null);
    const motion = useRef(null);
    const count = steps.length;
    const clamped = Math.max(0, Math.min(count - 1, activeIndex));
    const isMax = count > 1 && clamped === count - 1;
    const isEmpty = !cosmic && count > 1 && clamped === 0;
    const hasCosmic = Boolean(persistentLabel);
    const fastMul = speedTier === "ultrafast" ? 1.8 : speedTier === "fast" ? 1 : 0;
    const fastActive = fastMul > 0;
    const props = { count, index: clamped, cosmic, disabled, fastActive, onSelectIndex };
    useIsoLayoutEffect(() => {
      if (!rowRef.current) return;
      const controller = t3MountEffortSlider(rowRef.current, props);
      motion.current = controller;
      return () => {
        motion.current = null;
        controller.destroy();
      };
    }, [count, hasCosmic]);
    useIsoLayoutEffect(() => { motion.current?.update(props); });

    // React 只提供初始位置，拖动、点击与回弹始终共用同一个坐标。
    const rest = cosmic && hasCosmic ? "calc(100% + 22px)" : count <= 1 ? "calc(100% - 13px)"
      : "calc(13px + (100% - 26px) * " + clamped / (count - 1) + ")";
    const left = "var(--t3e-x, " + rest + ")";
    return jsxs("div", {
      ref: rowRef,
      className: "t3e-slider-row",
      "data-has-cosmic": hasCosmic ? "true" : undefined,
      "data-cosmic": String(cosmic),
      children: [
        jsxs("div", {
          role: "slider",
          tabIndex: disabled ? -1 : 0,
          "aria-disabled": disabled ? "true" : undefined,
          "aria-label": t3UrIsZh() ? "思考深度" : "Reasoning effort",
          "aria-valuemin": 0,
          "aria-valuemax": Math.max(0, count - 1),
          "aria-valuenow": clamped,
          "aria-valuetext": cosmic ? persistentLabel : (steps[clamped]?.label ?? ""),
          "data-warm": count >= 5 && clamped === count - 2 && !cosmic ? "true" : undefined,
          "data-max": isMax ? "true" : undefined,
          "data-cosmic": cosmic ? "true" : undefined,
          "data-fast-mode": fastActive ? "true" : undefined,
          className: "t3e-slider-track",
          children: [
            count > 1 &&
              steps.map((step, index) =>
                jsx(
                  "span",
                  {
                    className: "t3e-effort-tick",
                    "data-filled": index <= clamped ? "true" : undefined,
                    "data-active": index === clamped ? "true" : undefined,
                    "data-max-tick": index === count - 1 ? "true" : undefined,
                    "aria-hidden": true,
                    style: { left: "calc(13px + (100% - 26px) * " + index / (count - 1) + ")" },
                  },
                  step.id
                )
              ),
            jsxs("div", {
              className: "t3e-slider-fill",
              "data-empty": isEmpty ? "true" : undefined,
              style: { width: left },
              children: [
                jsx("span", {
                  className: "t3e-slider-fill-ultra",
                  "aria-hidden": true,
                  children: jsx("canvas", { className: "t3e-aurora-canvas", "aria-hidden": true }),
                }),
                jsx("span", {
                  className: "t3e-slider-stars",
                  "aria-hidden": true,
                  children: T3_STARFIELD.map(([x, y, r, o, sc, wx, wy, wd, td, dl], idx) =>
                    jsx(
                      "i",
                      {
                        className: "t3e-star",
                        style: {
                          left: `${x}%`,
                          top: `${y}%`,
                          "--r": `${r}px`,
                          "--o": o,
                          "--sc": sc,
                          "--wx": `${wx}px`,
                          "--wy": `${wy}px`,
                          "--wd": `${wd}s`,
                          "--td": `${td}s`,
                          "--dl": `${dl}s`,
                        },
                      },
                      idx
                    )
                  ),
                }),
                fastActive
                  ? jsx("span", {
                      className: "t3e-fast-motes",
                      "aria-hidden": true,
                      children: T3_FAST_MOTES.map(([y, r, o, sc, d, del], idx) =>
                        jsx(
                          "span",
                          {
                            className: "t3e-fast-mote-path",
                            style: {
                              top: `${y}%`,
                              "--o": o,
                              "--fd": `${(d / fastMul).toFixed(2)}s`,
                              "--fdel": `${(del / fastMul).toFixed(2)}s`,
                            },
                            children: jsx("i", {
                              className: "t3e-fast-mote",
                              style: { "--r": `${r}px`, "--sc": sc },
                            }),
                          },
                          idx
                        )
                      ),
                    })
                  : null,
              ],
            }),
            jsx("div", { className: "t3e-slider-thumb", style: { left } }),
            isMax && !cosmic && jsx("span", {
              className: "t3e-max-burst",
              "aria-hidden": true,
              children: T3_BURST_SPARKS.map(([x, y, delay], i) => jsx("i", {
                className: "t3e-max-spark",
                style: { "--x": x + "px", "--y": y + "px", "--delay": delay + "ms" },
              }, i)),
            }),
          ],
        }),
        jsx("canvas", { className: "t3e-orbit-canvas", "aria-hidden": true }),
        hasCosmic && jsx("svg", {
          className: "t3e-lenses-svg", width: 28, height: 28, viewBox: "-14 -14 28 28",
          "aria-hidden": true, children: jsx("path", { d: "" }),
        }),
        hasCosmic && jsx(T3Tip, {
          label: persistentLabel,
          children: jsx("button", {
            type: "button", role: "switch", disabled,
            "aria-checked": cosmic, "aria-label": persistentLabel,
            "data-checked": String(cosmic),
            className: "t3e-cosmic-btn",
            children: jsx(T3InfinityIcon, {}),
          }),
        }),
      ],
    });
  }

  function T3EffMorphLabel({ text, isMax, isCosmic }) {
    const [pair, setPair] = useState(() => ({ cur: text, prev: null, seq: 0 }));
    if (pair.cur !== text) {
      setPair({ cur: text, prev: pair.cur, seq: pair.seq + 1 });
    }
    useEffect(() => {
      if (!pair.prev) return;
      const tid = window.setTimeout(() => setPair((p) => (p.prev ? { ...p, prev: null } : p)), 180);
      return () => window.clearTimeout(tid);
    }, [pair.seq]);
    return jsxs("span", {
      className: "t3e-eff-text t3e-model-eff-sep t3e-eff-morph-wrap",
      "data-max": isMax && !isCosmic ? "true" : undefined,
      "data-cosmic": isCosmic ? "true" : undefined,
      children: [
        pair.prev ? jsx("span", { className: "t3e-eff-out", "aria-hidden": true, children: pair.prev }, `o-${pair.seq}`) : null,
        jsx("span", { className: pair.seq > 0 ? "t3e-eff-in" : undefined, children: pair.cur }, `i-${pair.seq}`),
      ],
    });
  }

  function t3ResolveDefaultEffortIndex(effort, ctrl, steps, getSelectChoices) {
    if (!effort || !Array.isArray(steps) || steps.length === 0) return 0;
    const capDescriptors = Array.isArray(ctrl?.caps?.optionDescriptors) ? ctrl.caps.optionDescriptors : [];
    const capDesc = capDescriptors.find((d) => d && d.id === effort.descriptor?.id) ?? null;

    if (effort.kind === "select") {
      const promptInjected = new Set(
        Array.isArray(effort.descriptor?.promptInjectedValues) ? effort.descriptor.promptInjectedValues : []
      );
      const findStepIdx = (id) =>
        id == null ? -1 : steps.findIndex((s) => s.id === id && !promptInjected.has(s.id));

      const choices = (typeof getSelectChoices === "function" ? getSelectChoices(effort.descriptor) : null) || [];
      const capOptions = Array.isArray(capDesc?.options) ? capDesc.options : [];
      const candidateIds = [
        effort.descriptor?.defaultValue,
        choices.find((c) => c?.isDefault === true && !promptInjected.has(c.id))?.id,
        capOptions.find((c) => c?.isDefault === true && !promptInjected.has(c.id))?.id,
        capDesc?.defaultValue,
        capDesc?.currentValue,
        "t3:default",
        "default",
        "medium",
      ];
      for (const id of candidateIds) {
        const idx = findStepIdx(id);
        if (idx >= 0) return idx;
      }
      const fallbackIdx = Math.min(1, Math.max(0, steps.length - 1));
      if (!promptInjected.has(steps[fallbackIdx]?.id)) return fallbackIdx;
      const firstRegular = steps.findIndex((s) => !promptInjected.has(s.id));
      return firstRegular >= 0 ? firstRegular : -1;
    }

    if (effort.kind === "boolean") {
      let defBool = null;
      if (typeof effort.descriptor?.defaultValue === "boolean") defBool = effort.descriptor.defaultValue;
      else if (typeof capDesc?.defaultValue === "boolean") defBool = capDesc.defaultValue;
      else if (typeof capDesc?.currentValue === "boolean") defBool = capDesc.currentValue;
      else defBool = effort.descriptor?.id === "thinking";
      return defBool ? 1 : 0;
    }

    return 0;
  }

  function t3ResolveSpeedDefaultOption(speedSelect, ctrl, getSelectChoices) {
    if (!speedSelect) return null;
    const choices = (typeof getSelectChoices === "function" ? getSelectChoices(speedSelect) : null) || [];
    if (choices.length === 0) return null;
    const capDescriptors = Array.isArray(ctrl?.caps?.optionDescriptors) ? ctrl.caps.optionDescriptors : [];
    const capDesc = capDescriptors.find((d) => d && d.id === speedSelect.id) ?? null;
    const capOptions = Array.isArray(capDesc?.options) ? capDesc.options : [];
    const matchChoice = (id) => (id == null ? null : choices.find((c) => c?.id === id) ?? null);
    return (
      matchChoice(speedSelect.defaultValue) ||
      choices.find((c) => c?.isDefault === true) ||
      matchChoice(capOptions.find((c) => c?.isDefault === true)?.id) ||
      matchChoice(capDesc?.defaultValue) ||
      matchChoice(capDesc?.currentValue) ||
      choices.find((c) => c?.id === "t3:default" || c?.id === "default" || c?.id === "standard") ||
      choices.find((c) => t3ClassifySpeedTier(c) === "standard") ||
      choices[0]
    );
  }

  function T3UnifiedModelControls({
    traits,
    instanceEntries,
    modelOptionsByInstance,
    activeInstanceId,
    activeModel,
    lockedProvider,
    disabled,
    open: controlledOpen,
    onOpenChange: controlledOnOpenChange,
    onSelectProviderModel,
    getModelDisabledReason,
  }) {
    const isZh = t3UrIsZh();
    const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
    const panelOpen = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
    const setPanelOpen = (next) => {
      if (controlledOpen === undefined) setUncontrolledOpen(next);
      controlledOnOpenChange?.(next);
    };
    const [view, setView] = useState("effort");
    const [viewedInstanceId, setViewedInstanceId] = useState(activeInstanceId);
    const [searchQuery, setSearchQuery] = useState("");
    const [harnessesExpanded, setHarnessesExpanded] = useState(false);
    const [providerOrder, setProviderOrder] = useState(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(T3_PROVIDER_ORDER_KEY) || "[]");
        return Array.isArray(saved) ? saved : [];
      } catch {
        return [];
      }
    });
    const [providerDrag, setProviderDrag] = useState({ from: null, over: null });
    const [pendingSpeedReset, setPendingSpeedReset] = useState(null);
    const [boltPopSeq, setBoltPopSeq] = useState(0);
    const [resetSpinSeq, setResetSpinSeq] = useState(0);
    const [returnEffort, setReturnEffort] = useState(null);
    const ringsCtx = useContext(T3RingsCtx);
    const fmtFn = useI18n();
    useMinuteNow();
    const now = Date.now();
    const wasOpenRef = useRef(false);

    const ctrl = traits ? useModelTraits(traits) : null;
    const effortState =
      ctrl && !ctrl.modelIsUnavailable ? findEffortTrait(ctrl.selectDescriptors, ctrl.booleanDescriptors) : null;
    const speedState =
      ctrl && !ctrl.modelIsUnavailable ? findSpeedTrait(ctrl.selectDescriptors, ctrl.booleanDescriptors) : null;

    const effort = effortState?.effort ?? null;
    let steps = [];
    let curFoundIdx = -1;
    let activeIdx = 0;
    let activeLabel = "";
    let resolvedDefaultIdx = 0;

    if (effort) {
      if (effort.kind === "select") {
        const choices = getSelectChoices(effort.descriptor) || [];
        steps = choices.map((ch) => ({ id: ch.id, label: ch.label || ch.id }));
        const curId = ctrl.selectValue(effort.descriptor);
        curFoundIdx = steps.findIndex((s) => s.id === curId);
        activeIdx = curFoundIdx >= 0 ? curFoundIdx : 0;
        activeLabel = steps[activeIdx]?.label ?? "";
        resolvedDefaultIdx = t3ResolveDefaultEffortIndex(effort, ctrl, steps, getSelectChoices);
      } else if (effort.kind === "boolean") {
        steps = [{ id: "off", label: isZh ? "关" : "Off" }, { id: "on", label: isZh ? "开" : "On" }];
        curFoundIdx = effort.descriptor.currentValue === true ? 1 : 0;
        activeIdx = curFoundIdx;
        activeLabel = isZh ? (activeIdx === 1 ? "开启" : "关闭") : activeIdx === 1 ? "On" : "Off";
        resolvedDefaultIdx = t3ResolveDefaultEffortIndex(effort, ctrl, steps, getSelectChoices);
      }
    }

    const speedSelect = speedState?.speedSelect ?? null;
    const fastToggle = speedState?.fastToggle ?? null;
    const ultracodeToggle = speedState?.ultracodeToggle ?? null;
    // 保留完整的宿主选项用于默认值和重置。只有滑轨把 persistent 独立为 ∞。
    const persistent = effort?.kind === "select" && effort.descriptor.id === "reasoningEffort" && steps.length > 1
      ? steps.find((step) => step.id === "persistent") : null;
    const sliderSteps = persistent ? steps.filter((step) => step !== persistent) : steps;
    const cosmic = Boolean(persistent && steps[activeIdx] === persistent);
    let sliderIndex = activeIdx;
    if (persistent) {
      const saved = returnEffort?.instanceId === activeInstanceId && returnEffort?.model === activeModel
        ? returnEffort?.id : null;
      const index = sliderSteps.findIndex((step) => step.id === (cosmic ? saved : steps[activeIdx].id));
      sliderIndex = index < 0 ? sliderSteps.length - 1 : index;
    }
    const speedChoices = speedSelect ? getSelectChoices(speedSelect) || T3_EMPTY_ARR : T3_EMPTY_ARR;
    const useSpeedSelect = Boolean(speedSelect && speedChoices.length > 1);
    const useFastToggle = Boolean(!useSpeedSelect && fastToggle);
    const hasFast = useSpeedSelect || useFastToggle;
    const capDescriptors = Array.isArray(ctrl?.caps?.optionDescriptors) ? ctrl.caps.optionDescriptors : [];
    const fastCapDesc = useFastToggle ? capDescriptors.find((d) => d && d.id === fastToggle.id) ?? null : null;
    const fastDefaultVal = useFastToggle
      ? typeof fastToggle.defaultValue === "boolean"
        ? fastToggle.defaultValue
        : typeof fastCapDesc?.defaultValue === "boolean"
        ? fastCapDesc.defaultValue
        : typeof fastCapDesc?.currentValue === "boolean"
        ? fastCapDesc.currentValue
        : false
      : false;
    const speedDefaultOpt = useSpeedSelect ? t3ResolveSpeedDefaultOption(speedSelect, ctrl, getSelectChoices) : null;
    const curSpeedVal = useSpeedSelect ? ctrl.selectValue(speedSelect) : "";
    const speedOptions = hasFast
      ? t3ResolveSpeedOptions({
          speedSelect: useSpeedSelect ? speedSelect : null,
          fastToggle: useFastToggle ? fastToggle : null,
          curSpeedVal,
          choices: speedChoices,
          isZh,
        })
      : T3_EMPTY_ARR;
    const activeSpeedOpt = speedOptions.find((o) => o.isSelected) ?? speedOptions[0] ?? null;
    const speedTier = hasFast && activeSpeedOpt ? activeSpeedOpt.tier : "standard";
    const fastActive = speedTier !== "standard";
    const curSpeedLabel =
      activeSpeedOpt?.label ||
      (speedTier === "ultrafast" ? "Ultrafast" : speedTier === "fast" ? (isZh ? "快速" : "Fast") : isZh ? "标准" : "Standard");

    const effortBlockedByBodyUltrathink = Boolean(
      ctrl?.ultrathinkInBodyText && effort?.descriptor?.id === ctrl?.primarySelectDescriptor?.id
    );
    const hasWritableEffort = Boolean(
      effort && steps.length > 0 && !effortBlockedByBodyUltrathink && (effort.kind !== "select" || resolvedDefaultIdx >= 0)
    );
    const effortNeedsReset = Boolean(hasWritableEffort && curFoundIdx !== resolvedDefaultIdx);
    const speedNeedsReset = Boolean(
      (useFastToggle && fastToggle.currentValue !== fastDefaultVal) ||
        (useSpeedSelect && speedDefaultOpt && curSpeedVal !== speedDefaultOpt.id)
    );
    const canResetEffort = Boolean(hasWritableEffort || hasFast);

    const showEffortView = steps.length > 0 || hasFast || Boolean(ultracodeToggle);

    useEffect(() => {
      if (panelOpen && !wasOpenRef.current) {
        setViewedInstanceId(activeInstanceId);
        setSearchQuery("");
        setView(showEffortView ? "effort" : "models");
      }
      wasOpenRef.current = panelOpen;
    }, [panelOpen, activeInstanceId, showEffortView]);

    const applySpeedReset = () => {
      if (!ctrl || disabled) return;
      if (useFastToggle && fastToggle.currentValue !== fastDefaultVal) {
        ctrl.changeBoolean(fastToggle.id, fastDefaultVal);
      } else if (useSpeedSelect && speedDefaultOpt && curSpeedVal !== speedDefaultOpt.id) {
        ctrl.changeSelect(speedSelect, speedDefaultOpt.id);
      }
    };

    useEffect(() => {
      if (!pendingSpeedReset) return;
      const curKeyInst = activeInstanceId || "";
      const curKeyModel = activeModel || "";
      if (
        !panelOpen ||
        disabled ||
        pendingSpeedReset.instanceId !== curKeyInst ||
        pendingSpeedReset.model !== curKeyModel ||
        !speedNeedsReset
      ) {
        setPendingSpeedReset(null);
        return;
      }
      if (effortNeedsReset) {
        // Wait passively without mutating React state so unrelated re-renders cannot burn retry budgets.
        if (typeof setTimeout !== "function") return undefined;
        const seq = pendingSpeedReset.seq;
        const timer = setTimeout(() => {
          setPendingSpeedReset((prev) => (prev?.seq === seq ? null : prev));
        }, 2000);
        if (timer && typeof timer.unref === "function") timer.unref();
        return () => {
          if (typeof clearTimeout === "function") clearTimeout(timer);
        };
      }
      setPendingSpeedReset(null);
      applySpeedReset();
    }, [pendingSpeedReset, panelOpen, disabled, activeInstanceId, activeModel, effortNeedsReset, speedNeedsReset]);

    const handleSelectStep = (idx) => {
      if (!effort || !ctrl || disabled || idx < 0) return;
      if (effort.kind === "select") {
        const target = steps[idx];
        if (target) ctrl.changeSelect(effort.descriptor, target.id);
      } else if (effort.kind === "boolean") {
        ctrl.changeBoolean(effort.descriptor.id, idx === 1);
      }
    };

    const handleToggleFast = () => {
      if (!ctrl || disabled) return;
      if (useFastToggle) {
        ctrl.changeBoolean(fastToggle.id, !fastToggle.currentValue);
      } else if (useSpeedSelect) {
        const curI = speedChoices.findIndex((c) => c.id === curSpeedVal);
        const next = speedChoices[(curI + 1) % speedChoices.length];
        if (next) ctrl.changeSelect(speedSelect, next.id);
      }
    };

    const handleSelectSpeedOption = (opt) => {
      if (!ctrl || disabled || !opt || opt.isSelected) return;
      if (useFastToggle) {
        ctrl.changeBoolean(fastToggle.id, Boolean(opt.boolValue));
      } else if (useSpeedSelect) {
        ctrl.changeSelect(speedSelect, opt.id);
      }
    };

    const handleResetEffort = () => {
      if (!ctrl || disabled || !canResetEffort) return;
      if (effortNeedsReset) {
        // useModelTraits closes over render-time descriptors per call, so wait until
        // effortNeedsReset clears in a subsequent commit before resetting speed.
        if (speedNeedsReset) {
          t3NextResetSeq += 1;
          setPendingSpeedReset({ instanceId: activeInstanceId || "", model: activeModel || "", seq: t3NextResetSeq });
        }
        handleSelectStep(resolvedDefaultIdx);
        return;
      }
      if (speedNeedsReset) {
        setPendingSpeedReset(null);
        applySpeedReset();
      }
    };

    const rawEntries = Array.isArray(instanceEntries) ? instanceEntries : T3_EMPTY_ARR;
    const activeEntry = rawEntries.find((it) => it?.instanceId === activeInstanceId) ?? null;
    // Provider icon props follow the host picker: the host decides whether an instance gets the initials
    // badge (several accounts of one driver, or an accent colour) and what it says, so we only forward them.
    const providerIconProps = (entry, indicatorBackground) => {
      let showBadge = false;
      let badgeText;
      try {
        if (typeof shouldShowInstanceBadge === "function" && shouldShowInstanceBadge(entry, rawEntries)) {
          showBadge = true;
          if (typeof getInstanceBadgeText === "function") badgeText = getInstanceBadgeText(entry, rawEntries);
        }
      } catch {
        showBadge = false;
        badgeText = undefined;
      }
      return {
        driverKind: entry.driverKind,
        displayName: entry.displayName,
        accentColor: entry.accentColor,
        acpRegistryAgentId: entry.acpRegistryAgentId,
        acpRegistryIconUrl: entry.acpRegistryIconUrl,
        showBadge,
        badgeText,
        className: "h-4",
        size: "compact",
        iconClassName: "size-4",
        indicatorBackground,
      };
    };
    const activeModels = modelOptionsByInstance?.get?.(activeInstanceId) ?? [];
    const activeModelObj = activeModels.find((m) => m?.slug === activeModel);
    const modelTitle =
      activeModelObj?.name || activeModel || activeEntry?.displayName || (isZh ? "选择模型" : "Select model");

    const isEffortView = view === "effort" && showEffortView;
    const isMaxEffort = sliderSteps.length >= 3 && sliderIndex === sliderSteps.length - 1;
    const effortTier = cosmic ? "cosmic" : isMaxEffort ? "max" : "normal";
    const effortDirty = Boolean(effortNeedsReset || speedNeedsReset);

    const speedTipBase = !hasFast
      ? isZh
        ? "当前模型不支持速度档位"
        : "Speed tiers unavailable for this model"
      : isZh
      ? `速度：${curSpeedLabel}（点击循环切换）`
      : `Speed: ${curSpeedLabel} (click to cycle)`;
    const speedTooltip =
      hasFast && activeSpeedOpt?.description ? `${speedTipBase} · ${activeSpeedOpt.description}` : speedTipBase;

    const renderPopoverBody = () => {
      if (isEffortView) {
        return jsxs(
          "div",
          {
            className: "t3e-card t3e-effort-card",
            "data-view": "effort",
            "data-tier": effortTier,
            children: [
              jsxs("div", {
                className: "t3e-effort-top",
                children: [
                  !hasFast
                    ? jsx("span", { className: "t3e-icon-btn invisible", "aria-hidden": true })
                    : jsx(T3Tip, {
                    label: speedTooltip,
                    children: jsx("button", {
                      type: "button",
                      "aria-disabled": disabled ? "true" : undefined,
                      "data-active": fastActive ? "true" : "false",
                      "data-speed-tier": speedTier,
                      "aria-label": speedTooltip,
                      onClick: () => {
                        if (!disabled) {
                          setBoltPopSeq((n) => n + 1);
                          handleToggleFast();
                        }
                      },
                      className: "t3e-icon-btn cursor-pointer",
                      children: jsx(
                        T3FastBoltIcon,
                        { tier: speedTier, size: 18, className: boltPopSeq > 0 ? "t3e-bolt-pop" : "" },
                        `bolt-${boltPopSeq}`
                      ),
                    }),
                  }),
                  jsx(T3Tip, {
                    label: isZh ? "切换渠道与模型" : "Switch provider & model",
                    children: jsxs("button", {
                      type: "button",
                      className: "t3e-effort-switch-btn",
                      onClick: () => setView("models"),
                      children: [
                        jsx("span", {
                          className: "t3e-effort-title t3e-effort-heading truncate font-semibold",
                          children:
                            activeLabel ||
                                (steps.length === 0 && hasFast
                                  ? isZh
                                    ? "速度档位"
                                    : "Speed tier"
                                  : isZh
                                  ? "思考深度"
                                  : "Reasoning effort"),
                        }),
                        jsxs("span", {
                          className: "t3e-effort-model-sub",
                          children: [
                            jsx("span", { className: "truncate", children: modelTitle }),
                            jsx(T3Glyph, { name: "chevron-right", className: "t3e-chev" }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  jsx(T3Tip, {
                    label: isZh ? "恢复默认思考深度" : "Reset default effort",
                    children: jsx("button", {
                      type: "button",
                      "aria-disabled": !canResetEffort || disabled ? "true" : undefined,
                      "data-dirty": effortDirty ? "true" : "false",
                      "aria-label": isZh ? "恢复默认思考深度" : "Reset default effort",
                      onClick: () => {
                        if (canResetEffort && !disabled) {
                          setResetSpinSeq((n) => n + 1);
                          handleResetEffort();
                        }
                      },
                      className: "t3e-icon-btn cursor-pointer",
                      children: jsx(
                        T3ResetArcIcon,
                        { size: 18, className: resetSpinSeq > 0 ? "t3e-reset-spin" : "" },
                        `rst-${resetSpinSeq}`
                      ),
                    }),
                  }),
                ],
              }),
              sliderSteps.length >= 3 || persistent
                ? jsx("div", {
                    className: "t3e-effort-warn-wrap",
                    "data-open": isMaxEffort || cosmic ? "true" : "false",
                    children: jsx("span", {
                      className: "t3e-effort-warn",
                      children: isZh ? "使用额度消耗更快" : "Uses quota faster",
                    }),
                  })
                : null,
              steps.length > 0
                ? jsx(T3EffortSlider, {
                    steps: sliderSteps,
                    activeIndex: sliderIndex,
                    disabled,
                    cosmic,
                    speedTier,
                    persistentLabel: persistent?.label,
                    onSelectIndex: persistent ? (index, lock) => {
                      const step = sliderSteps[index];
                      if (disabled || !step) return;
                      if (lock) setReturnEffort({ instanceId: activeInstanceId, model: activeModel, id: step.id });
                      ctrl.changeSelect(effort.descriptor, lock ? persistent.id : step.id);
                    } : handleSelectStep,
                  })
                : null,
            speedOptions.length > 1
              ? jsx("div", {
                  role: "radiogroup",
                  "aria-label": speedSelect?.label || fastToggle?.label || (isZh ? "速度档位" : "Speed"),
                  className: "t3e-speed-group",
                  children: speedOptions.map((opt) => {
                    const btnNode = jsxs(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        disabled,
                        "aria-checked": opt.isSelected,
                        "data-checked": opt.isSelected ? "true" : "false",
                        "data-speed-tier": opt.tier,
                        onClick: () => handleSelectSpeedOption(opt),
                        className: "t3e-speed-opt",
                        children: [
                          jsx(T3FastBoltIcon, { tier: opt.tier, size: 12 }),
                          jsx("span", { className: "truncate", children: opt.label }),
                        ],
                      },
                      opt.description ? undefined : opt.id
                    );
                    return opt.description
                      ? jsx(T3Tip, { label: opt.description, children: btnNode }, opt.id)
                      : btnNode;
                  }),
                })
              : null,
            ultracodeToggle
              ? jsx("div", {
                  className: "t3e-card-section",
                  children: jsxs("button", {
                    type: "button",
                    role: "switch",
                    disabled,
                    "aria-checked": ultracodeToggle.currentValue === true,
                    "data-checked": ultracodeToggle.currentValue === true ? "true" : "false",
                    className: "t3e-row t3e-card-row t3e-mode-row t3e-ultracode-toggle",
                    onClick: () => {
                      if (!disabled) ctrl.changeBoolean(ultracodeToggle.id, !ultracodeToggle.currentValue);
                    },
                    children: [
                      jsxs("span", {
                        className: "t3e-mode-text",
                        children: [
                          jsx("span", { className: "t3e-mode-title", children: ultracodeToggle.label || "Ultracode" }),
                          jsx("span", { className: "t3e-card-meta", children: isZh ? "多代理工作流编排" : "Multi-agent workflows" }),
                        ],
                      }),
                      jsx("span", { className: "t3e-switch", "aria-hidden": true }),
                    ],
                  }),
                })
              : null,
          ],
        }, "effort");
      }

      const sortedEntries = t3ApplyProviderOrder(rawEntries.filter(Boolean), providerOrder);
      const enabledEntries = sortedEntries.filter((entry) => {
        if (entry.instanceId === activeInstanceId) return true;
        if (entry.enabled !== true) return false;
        try {
          return isProviderReady(entry);
        } catch {
          // A partial snapshot (e.g. missing auth) must not break the other accounts' picker.
          return false;
        }
      });
      const moveProvider = (fromId, toId) => {
        const current = sortedEntries.map((it) => it.instanceId);
        const next = t3MoveProvider(current, fromId, toId);
        if (next === current) return;
        setProviderOrder(next);
        try {
          localStorage.setItem(T3_PROVIDER_ORDER_KEY, JSON.stringify(next));
        } catch {}
      };
      const endProviderDrag = () => setProviderDrag({ from: null, over: null });
      const viewedEntry = enabledEntries.find((it) => it.instanceId === viewedInstanceId) ?? activeEntry;
      const effectiveViewedId = viewedEntry?.instanceId ?? activeInstanceId;
      const normQ = searchQuery.trim().toLowerCase();
      let availableModelCount = 0;
      const viewedModels = (modelOptionsByInstance?.get?.(effectiveViewedId) ?? T3_EMPTY_ARR).filter((model) => {
        if (!model || model.isUnavailable || model.slug === "antigravity-default") return false;
        availableModelCount++;
        return !normQ || ((model.name || "") + " " + (model.slug || "")).toLowerCase().includes(normQ);
      });
      const { unavailable: viewedUnavail, paired: viewedPaired, windows: viewedWindows } =
        t3ReadQuota(ringsCtx, effectiveViewedId, now, fmtFn);

      // The account in use is named as such; the others show their tightest remaining quota.
      const chipNote = (entry) => {
        if (entry.instanceId === activeInstanceId) {
          return jsx("span", { className: "t3e-chip-sub", "data-current": "true", children: isZh ? "当前账号" : "In use" });
        }
        const left = t3ReadQuota(ringsCtx, entry.instanceId, now, fmtFn)
          .windows.map((window) => getWindowLeftPct(window))
          .filter(Number.isFinite);
        if (!left.length) return null;
        const lowest = Math.min(...left);
        return jsx("span", {
          className: "t3e-chip-sub",
          style: lowest < T3_LOW_LEFT_PCT ? { color: "var(--destructive, #dc2626)" } : undefined,
          children: isZh ? `最低余 ${lowest}%` : `${lowest}% left`,
        });
      };
      const collapsedLimit = 4;
      const hasMoreHarnesses = enabledEntries.length > collapsedLimit;
      let orderedEntries = enabledEntries;
      if (hasMoreHarnesses) {
        const pinnedIdx = enabledEntries.indexOf(viewedEntry);
        if (pinnedIdx >= collapsedLimit) {
          orderedEntries = enabledEntries.slice();
          orderedEntries.splice(pinnedIdx, 1);
          orderedEntries.splice(collapsedLimit - 1, 0, viewedEntry);
        }
      }
      const visibleEntries =
        harnessesExpanded || !hasMoreHarnesses ? orderedEntries : orderedEntries.slice(0, collapsedLimit);
      const hiddenCount = orderedEntries.length - visibleEntries.length;

      return jsxs("div", {
        className: "t3e-card t3e-picker",
        children: [
          jsxs("div", {
            className: "t3e-card-head",
            children: [
              jsxs("div", {
                className: "flex items-center gap-1",
                children: [
                  showEffortView
                    ? jsx(T3Tip, {
                        label: isZh ? "返回思考深度" : "Back to effort",
                        children: jsx("button", {
                          type: "button",
                          "aria-label": isZh ? "返回思考深度" : "Back to effort",
                          onClick: () => setView("effort"),
                          className:
                            "t3e-row inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground",
                          children: jsx(T3Glyph, { name: "chevron-left", className: "size-4" }),
                        }),
                      })
                    : null,
                  jsx("span", {
                    className: "t3e-card-title",
                    children: isZh ? "选择模型" : "Select model",
                  }),
                ],
              }),
              lockedProvider
                ? jsx("span", {
                    className: "t3e-card-meta",
                    children: isZh ? "已锁定引擎" : "Provider locked",
                  })
                : hasMoreHarnesses
                ? jsx("button", {
                    type: "button",
                    onClick: () => setHarnessesExpanded((v) => !v),
                    className:
                      "t3e-row t3e-card-meta inline-flex cursor-pointer items-center gap-0.5 px-1.5 py-0.5 font-medium hover:text-foreground",
                    children: harnessesExpanded
                      ? [
                          jsx("span", { children: isZh ? "收起" : "Show less" }, "t"),
                          jsx(T3Glyph, { name: "chevron-up", className: "t3e-chev" }, "g"),
                        ]
                      : [
                          jsx("span", { children: (isZh ? "展开 +" : "More +") + hiddenCount }, "t"),
                          jsx(T3Glyph, { name: "chevron-down", className: "t3e-chev" }, "g"),
                        ],
                  })
                : null,
            ],
          }),
          enabledEntries.length > 1
            ? jsx("div", {
                className: "t3e-harness-grid",
                children: visibleEntries.map((entry) => {
                  const isViewed = entry.instanceId === effectiveViewedId;
                  const isLockedOut = Boolean(
                    lockedProvider && entry.driverKind !== lockedProvider && entry.instanceId !== activeInstanceId
                  );
                  return jsxs(
                    "button",
                    {
                      type: "button",
                      disabled: disabled || isLockedOut,
                      "aria-pressed": isViewed,
                      "data-selected": isViewed ? "true" : "false",
                      draggable: !disabled,
                      "data-dragging": providerDrag.from === entry.instanceId ? "true" : undefined,
                      "data-drop": providerDrag.over === entry.instanceId ? "true" : undefined,
                      "aria-keyshortcuts": "Alt+ArrowLeft Alt+ArrowRight",
                      // The popover is a React portal: stop drag events before the composer's drop target sees them.
                      onDragStart: (ev) => {
                        ev.stopPropagation();
                        ev.dataTransfer.effectAllowed = "move";
                        ev.dataTransfer.setData("application/x-t3e-provider", entry.instanceId);
                        setProviderDrag({ from: entry.instanceId, over: null });
                      },
                      onDragOver: (ev) => {
                        ev.stopPropagation();
                        if (!providerDrag.from || providerDrag.from === entry.instanceId) return;
                        ev.preventDefault();
                        if (providerDrag.over !== entry.instanceId) setProviderDrag({ from: providerDrag.from, over: entry.instanceId });
                      },
                      onDrop: (ev) => {
                        ev.preventDefault();
                        ev.stopPropagation();
                        if (providerDrag.from) moveProvider(providerDrag.from, entry.instanceId);
                        endProviderDrag();
                      },
                      onDragEnd: endProviderDrag,
                      onKeyDown: (ev) => {
                        const step = ev.key === "ArrowLeft" ? -1 : ev.key === "ArrowRight" ? 1 : 0;
                        if (!ev.altKey || !step) return;
                        ev.preventDefault();
                        ev.stopPropagation();
                        const neighbor = visibleEntries[visibleEntries.indexOf(entry) + step];
                        if (neighbor) moveProvider(entry.instanceId, neighbor.instanceId);
                      },
                      onClick: () => {
                        if (isLockedOut) return;
                        setViewedInstanceId(entry.instanceId);
                        setSearchQuery("");
                      },
                      className:
                        "t3e-harness-chip inline-flex cursor-pointer items-center gap-2 font-medium text-muted-foreground",
                      style: t3ProviderTint(entry) ? { "--c": t3ProviderTint(entry) } : undefined,
                      children: [
                        jsx(ProviderIcon, providerIconProps(entry, "var(--popover)")),
                        jsxs("span", {
                          className: "t3e-chip-text",
                          children: [
                            jsx("span", { className: "t3e-chip-name", title: entry.displayName, children: entry.displayName }),
                            chipNote(entry),
                          ],
                        }),
                      ],
                    },
                    entry.instanceId
                  );
                }),
              })
            : null,
          ringsCtx
            ? jsxs("div", {
                className: "t3e-harness-quota",
                "data-harness-id": effectiveViewedId || "",
                children:
                  viewedPaired.length > 0
                    ? viewedPaired.map((item) => {
                        if (item.kind === "dual") {
                          const sPct = getWindowLeftPct(item.shortWindow);
                          const lPct = getWindowLeftPct(item.longWindow);
                          const sCol = t3QuotaColor(sPct, false);
                          const lCol = t3QuotaColor(lPct, true);
                          return jsxs(
                            "span",
                            {
                              className: "t3e-harness-quota-item",
                              children: [
                                viewedPaired.length > 1
                                  ? jsx("span", {
                                      className: "truncate text-muted-foreground",
                                      children: item.title,
                                    })
                                  : viewedEntry?.displayName
                                  ? jsx("span", {
                                      className: "truncate text-muted-foreground",
                                      children: viewedEntry.displayName,
                                    })
                                  : null,
                                jsx("span", {
                                  className: "inline-block size-1.5 shrink-0 rounded-full",
                                  style: { backgroundColor: sCol },
                                }),
                                jsx("span", {
                                  className: "font-medium text-foreground",
                                  style: sPct <= 20 ? { color: sCol } : undefined,
                                  children: (() => {
                                    const sTag = t3WindowShortTag(item.shortWindow, isZh);
                                    return sTag ? `${sTag} ${sPct}%` : `${sPct}%`;
                                  })(),
                                }),
                                jsx("span", { className: "text-muted-foreground", children: "/" }),
                                jsx("span", {
                                  className: "inline-block size-1.5 shrink-0 rounded-full",
                                  style: { backgroundColor: lCol },
                                }),
                                jsx("span", {
                                  className: "text-muted-foreground",
                                  style: lPct <= 20 ? { color: lCol } : undefined,
                                  children: (() => {
                                    const lTag = t3WindowShortTag(item.longWindow, isZh);
                                    return lTag ? `${lTag} ${lPct}%` : `${lPct}%`;
                                  })(),
                                }),
                              ],
                            },
                            item.key
                          );
                        }
                        const pct = getWindowLeftPct(item.window);
                        const col = t3QuotaColor(pct, false);
                        return jsxs(
                          "span",
                          {
                            className: "t3e-harness-quota-item",
                            children: [
                              jsx("span", {
                                className: "inline-block size-1.5 shrink-0 rounded-full",
                                style: { backgroundColor: col },
                              }),
                              jsx("span", {
                                className: "truncate text-muted-foreground",
                                children:
                                  viewedPaired.length > 1 ? item.title : viewedEntry?.displayName || item.title,
                              }),
                              jsx("span", {
                                className: "font-medium text-foreground",
                                style: pct <= 20 ? { color: col } : undefined,
                                children: `${pct}%`,
                              }),
                            ],
                          },
                          item.key
                        );
                      })
                    : jsx("span", {
                        className: "truncate text-muted-foreground",
                        children:
                          viewedUnavail ||
                          (isZh
                            ? viewedEntry?.displayName
                              ? `${viewedEntry.displayName} 暂无配额统计`
                              : "当前渠道暂无配额统计"
                            : viewedEntry?.displayName
                            ? `No quota stats for ${viewedEntry.displayName}`
                            : "No quota stats for this provider"),
                      }),
              })
            : null,
          availableModelCount > 6
            ? jsx("input", {
                type: "text",
                value: searchQuery,
                onChange: (ev) => setSearchQuery(ev.currentTarget.value),
                "aria-label": isZh ? "搜索模型" : "Search models",
                placeholder: isZh ? "搜索模型..." : "Search models...",
                className: "t3e-model-search",
              })
            : null,
          jsx("div", {
            className: "t3e-model-list flex flex-col gap-0.5",
            children:
              viewedModels.length > 0
                ? viewedModels.map((m) => {
                    const isSelected = effectiveViewedId === activeInstanceId && m.slug === activeModel;
                    const disabledReason = getModelDisabledReason?.(effectiveViewedId, m.slug) ?? null;
                    const rowQuota = t3SelectPrimaryQuotaForModel(viewedWindows, m.slug);
                    const rowPct = rowQuota
                      ? rowQuota.kind === "dual"
                        ? getWindowLeftPct(rowQuota.shortWindow)
                        : getWindowLeftPct(rowQuota.window)
                      : null;
                    const rowCol = rowPct !== null ? t3QuotaColor(rowPct, false) : null;
                    return jsxs(
                      "button",
                      {
                        type: "button",
                        disabled: disabled || Boolean(disabledReason),
                        "aria-pressed": isSelected,
                        "data-selected": isSelected ? "true" : "false",
                        onClick: () => {
                          if (disabled || disabledReason) return;
                          setViewedInstanceId(effectiveViewedId);
                          setSearchQuery("");
                          onSelectProviderModel?.(effectiveViewedId, m.slug, { focusComposer: false });
                          setView("effort");
                        },
                        className:
                          "t3e-row t3e-model-row flex w-full cursor-pointer items-center justify-between text-left",
                        children: [
                          jsx("span", {
                            className: isSelected
                              ? "min-w-0 flex-1 truncate text-[13px] font-medium text-foreground"
                              : "min-w-0 flex-1 truncate text-[13px] text-foreground",
                            children: m.name || m.slug,
                          }),
                          rowPct !== null
                            ? jsx("span", {
                                className: "t3e-model-quota shrink-0",
                                style: rowPct <= 20 ? { color: rowCol, fontWeight: 500 } : undefined,
                                children: `${rowPct}%`,
                              })
                            : null,
                          isSelected ? jsx(T3Glyph, { name: "check", className: "t3e-check" }) : null,
                        ],
                      },
                      `${effectiveViewedId}:${m.slug}`
                    );
                  })
                : jsx("div", {
                    className: "px-2 py-2.5 text-center text-[11px] text-muted-foreground",
                    children: isZh ? "未找到匹配模型" : "No matching models",
                  }),
          }),
        ],
      }, "models");
    };

    const triggerAriaLabel = activeLabel
      ? fastActive
        ? `${modelTitle} · ${activeLabel} · ${curSpeedLabel}`
        : `${modelTitle} · ${activeLabel}`
      : fastActive
      ? `${modelTitle} · ${curSpeedLabel}`
      : isZh
      ? `切换模型：${modelTitle}`
      : `Switch model: ${modelTitle}`;

    return jsxs(Popover, {
      open: panelOpen,
      onOpenChange: setPanelOpen,
      children: [
        jsx(PopoverTrigger, {
          render: jsx("button", {
            type: "button",
            disabled,
            onPointerDown: preventDefault,
            "aria-label": triggerAriaLabel,
            className: "t3e-pill t3e-model-trigger inline-flex cursor-pointer items-center font-medium text-foreground",
          }),
          children: [
            fastActive
              ? jsx("span", {
                  className: "t3e-fast-inline",
                  "data-speed-tier": speedTier,
                  title: curSpeedLabel,
                  "aria-hidden": true,
                  children: jsx(T3FastBoltIcon, { tier: speedTier, size: 16 }),
                })
              : null,
            activeEntry
              ? jsx(ProviderIcon, providerIconProps(activeEntry, "var(--contrast-input)"))
              : null,
            jsx("span", { className: "t3e-model-name truncate", children: modelTitle }),
            activeLabel
              ? jsx(T3EffMorphLabel, {
                  text: activeLabel,
                  isMax: isMaxEffort,
                  isCosmic: cosmic,
                })
              : null,
          ],
        }),
        jsx(PopoverPopup, {
          side: "top",
          align: "end",
          sideOffset: 10,
          padding: "compact",
          initialFocus: false,
          "aria-label": isEffortView
            ? isZh
              ? "选择思考深度与模型"
              : "Select reasoning effort & model"
            : isZh
            ? "选择模型与渠道"
            : "Select model & provider",
          children: panelOpen ? renderPopoverBody() : null,
        }),
      ],
    });
  }

  const T3DetailsUsageRingsMemo = t3Memo(T3DetailsUsageRings);
  const T3DetailsContextRingMemo = t3Memo(T3DetailsContextRing);
  const T3DetailsMachineLoadRingsMemo = t3Memo(T3DetailsMachineLoadRings);
  const T3ComposerPermissionsBtnMemo = t3Memo(T3ComposerPermissionsBtn);
  const T3ComposerQuotaRingMemo = t3Memo(T3ComposerQuotaRing);
  const T3ComposerContextRingMemo = t3Memo(T3ComposerContextRing);
  const T3UnifiedModelControlsMemo = t3Memo(T3UnifiedModelControls);

  return {
    T3RingsCtx,
    T3ContextWindowCtx,
    T3ThreadStatsCtx,
    T3LiveSpeedCtx,
    T3ComposerCtx,
    T3RingsCtxProvider,
    T3ComposerCtxProvider,
    T3DetailsUsageRings,
    T3DetailsContextRing,
    T3DetailsMachineLoadRings,
    T3DetailsUsageRingsMemo,
    T3DetailsContextRingMemo,
    T3DetailsMachineLoadRingsMemo,
    T3ComposerPlusMenu,
    T3ComposerPermissionsBtn,
    T3ComposerPermissionsBtnMemo,
    T3ComposerQuotaRing,
    T3ComposerQuotaRingMemo,
    T3QuotaPopoverCard,
    T3ComposerContextRing,
    T3ComposerContextRingMemo,
    T3ContextPopoverCard,
    useT3UsageLimitRecoveryBanner,
    T3EffortSlider,
    T3UnifiedModelControls,
    T3UnifiedModelControlsMemo,
  };
}

// ---- Landing stats card, desk pet, and their Appearance settings ----
// Plain DOM on <body> so a T3 upgrade can only hide these, never break T3:
// every anchor is looked up on each tick and a missing one means "show nothing".
export function t3RoutePath(win = globalThis.window) {
  const h = String(win?.location?.hash || "");
  if (h.startsWith("#/")) return h.slice(1).split("?")[0];
  return String(win?.location?.pathname || "/");
}

export const T3_LANDING_DEFAULTS = Object.freeze({
  card:true, range:"all", heat:"theme", pet:true, petKind:"crab", petColor:"theme",
  petSize:"m", petMotion:true, petWhere:"all", petHabitat:"auto", petWinter:"auto", petDock:true,
  greeting:"default", name:"", petName:"", petTalk:true, petTalkRate:"normal", petHex:"#e0785a", petPos:-1,
  heatmap:true, footer:true, lang:"auto", companions:"crab",
});
const T3_LANDING_CHOICES = {
  range:["all","30d","7d"], heat:["theme","blue","green","orange","purple"],
  petKind:["crab","cat","dog","bunny","penguin","ghost","robot"],
  petColor:["coral","theme","blue","green","gray","custom"], greeting:["default","time","off"],
  lang:["auto","zh","zh-CN","zh-TW","en","ja","ko","es","fr","de","tr","vi","pt-BR"],
  companions:["crab","quad","quad-minis","r:c1","r:k1","r:d1","r:w1","pixel"],
  petHabitat:["auto","lamp","lantern","candle","campfire","crystal","starjar","cactus","hourglass","coffee","books","vinyl"],
  petWinter:["auto","on","off"],
  petSize:["s","m","l"], petWhere:["all","new"], petTalkRate:["often","normal","quiet"],
};
const T3_LANDING_KEY = "t3e-prism-landing";
// How often the desk pet talks: bubble time, pause between lines, and the first line's delay.
export const T3_PET_SPEECH = Object.freeze({
  often:{ visibleMs:6000, everyMs:8000, jitterMs:4000, firstMs:800 },
  normal:{ visibleMs:5500, everyMs:12000, jitterMs:6000, firstMs:1200 },
  quiet:{ visibleMs:4500, everyMs:30000, jitterMs:15000, firstMs:2500 },
});

// What the pet says when something just happened (a poke, focus, a finished
// turn or a changed speech rate) and the small talk in between the numbers.
// By default pet lines omit trailing periods ("。" / "."); expressive "!", "?", "~", "…" are fine.
export function t3CleanPetLine(line) {
  const s = String(line ?? "").trim();
  if (!s) return "";
  return s.replace(/。+$/, "").replace(/(?<!\.)\.$/, "").trimEnd();
}

export function t3ResolvePetCamp(modelLabel) {
  const s = String(modelLabel ?? "").toLowerCase();
  if (!s) return "";
  if (/gemini|neon|carbon|helium|hydrogen|antigravity|orchestrator/.test(s)) return "gemini";
  if (/gpt|codex|\bo[134](?:\b|-)|openai/.test(s)) return "gpt";
  if (/deepseek|qwen|glm|kimi|minimax|doubao/.test(s)) return "deepseek";
  if (/claude|opus|sonnet|haiku|anthropic/.test(s)) return "claude";
  return "";
}

const T3_SLASH_THEATERS = new Set(["plan","goal","boost","teamwork","browser","compact","schedule","grill-me","learn"]);
export function t3ExtractSlashCmd(text) {
  const m = String(text ?? "").trim().match(/^\/([a-z][a-z0-9-]*)(?:\s|$)/i);
  if (!m) return "";
  const raw = m[1].toLowerCase();
  const norm = raw === "swarm" ? "teamwork" : raw;
  return T3_SLASH_THEATERS.has(norm) ? norm : "";
}

export function t3StreamSpeedTier(tokPerSec) {
  const n = Number(tokPerSec);
  if (!Number.isFinite(n) || n <= 0) return 2;
  if (n < 35) return 1;
  if (n < 95) return 2;
  return 3;
}

const T3_PET_SPECIES_LABEL = Object.freeze({
  clawd: ["Clawd", "螃蟹"],
  cat: ["Cat", "小猫"],
  dragon: ["Dragon", "小龙"],
  whale: ["Whale", "小鲸"],
  mini: ["Mini Crab", "小螃蟹"],
});
export function t3FormatPetBondEvent(detail, zh = false) {
  if (!detail || detail.hydrated) return null;
  if (Array.isArray(detail.leveledUpSpecies) && detail.leveledUpSpecies.length) {
    const sp = detail.leveledUpSpecies[0];
    const [nameEn, nameZh] = T3_PET_SPECIES_LABEL[sp] || [sp, sp];
    const xp = Number(detail.snapshot?.pets?.[sp]?.xp ?? 0);
    const lv = typeof t3PrismBondCore !== "undefined" && typeof t3PrismBondCore?.resolveBondLevel === "function"
      ? t3PrismBondCore.resolveBondLevel(xp).lv
      : Math.min(5, Math.floor(Math.max(0, xp) / 100) + 1);
    return {
      kind: "levelUp",
      species: sp,
      level: lv,
      text: t3CleanPetLine(zh ? `${nameZh} 羁绊升到 Lv.${lv} 啦！越来越默契！` : `${nameEn} reached Bond Lv.${lv}! Closer than ever!`),
    };
  }
  if (detail.discoveredNew) {
    const unlocked = Object.values(detail.snapshot?.codex || {}).filter(v => (v?.n || 0) > 0 || (v?.p?.length || 0) > 0).length;
    const primarySp = Object.keys(detail.grantedBySpecies || {})[0] || "";
    return {
      kind: "codexUnlock",
      species: primarySp,
      unlocked,
      text: t3CleanPetLine(zh ? `新互动图鉴点亮啦！（已解锁 ${unlocked}/18）` : `New Codex entry lit up! (${unlocked}/18 unlocked)`),
    };
  }
  return null;
}

export const T3_PET_CHAT = Object.freeze({
  poke: Object.freeze({
    zh: Object.freeze([
      "嗯？我在听呢",
      "哎呀，好痒！",
      "需要我陪你说说话吗？",
      "别戳啦，我在这儿呢",
      "休息一下眼睛吧",
      "你已经很努力了",
      "有什么想聊的，随时说",
      "我只是一只桌宠，但我很会听",
      "来，深呼吸——吸……呼",
      "喝口水吧，我等你",
      "进度条会走完的，别急",
      "想吐槽就点我，我嘴严",
      "肩膀放松一点",
      "今天也辛苦啦",
      "要不要起身走两步？",
      "我在这儿，哪儿也不去",
      "嘿咻，差一点被你戳翻",
      "再点一下我就要撒娇啦",
      "今天的灵感还顺吗？",
      "有 bug 别怕，我们慢慢抓",
      "嗯哼，心情怎么样？",
      "偷摸我一下被我发现咯",
      "要不要换个音乐提提神？",
      "卡住了就先放一放，等会就通啦",
      "给你递个无声的小击掌！",
      "嘿，一直都在为你加油呢～",
    ]),
    en: Object.freeze([
      "Hmm? I'm listening",
      "Hey — that tickles!",
      "Want to chat for a bit?",
      "Careful, I'm right here",
      "Give your eyes a little break",
      "You're doing better than you think",
      "Anything on your mind? Tell me",
      "I'm only a desk pet, but I'm a good listener",
      "Deep breath in... and out",
      "Sip some water — I'll wait",
      "The progress bar will get there, no rush",
      "Need to vent? My lips are sealed",
      "Drop your shoulders a little",
      "You did well today",
      "How about a short walk?",
      "I'm right here, not going anywhere",
      "Whoa, almost knocked me over!",
      "Poke me once more and I'll ask for snacks",
      "How are the ideas flowing today?",
      "Bugs happen — we'll squash 'em together",
      "Mmm-hmm, how's your mood?",
      "Caught you sneaking a poke!",
      "Maybe put on a favorite track?",
      "Stuck? Step back a second, it'll click",
      "Sending you a tiny silent high-five!",
      "Hey, quietly rooting for you~",
    ]),
  }),
  busy: Object.freeze({
    zh: Object.freeze([
      "开始忙啦？我在这儿盯着呢",
      "专注模式，启动！",
      "安心做事，我陪着你",
      "看起来是个大工程",
      "我安静看着，不打扰你",
      "一步一步来，不着急",
      "代码在飞奔，我在加油！",
      "先喝一口水再看这一轮",
      "我把小板凳搬好了，坐等出锅",
      "稳住呼吸，好结果在路上了",
      "正在全力运算中，别慌",
      "让我看看这次能写得多漂亮",
      "需要我帮你在旁边念咒吗？",
      "先盯紧这一个细节就好",
    ]),
    en: Object.freeze([
      "Heads down? I'm on watch",
      "Focus mode: on!",
      "Go do your thing — I'm right here",
      "Looks like a big one",
      "I'll stay quiet and cheer from here",
      "One step at a time",
      "Code is flying — cheering you on!",
      "Take a quick sip while this runs",
      "Got my tiny stool ready for the result",
      "Breathe easy, good stuff is coming",
      "Crunching away at full speed",
      "Let's see how clean this turns out",
      "Want me to cast a tiny luck spell?",
      "One crisp detail at a time",
    ]),
  }),
  done: Object.freeze({
    zh: Object.freeze([
      "搞定啦，辛苦啦！",
      "完成！歇一会儿吧",
      "漂亮，这一段结束了",
      "做完啦，喝口水庆祝一下",
      "又是稳稳收工的一次",
      "好耶！接下来呢？",
      "叮——新鲜出炉！",
      "干净利落，满分！",
      "这一回合打得真漂亮",
      "小手拍拍，收工大吉！",
      "顺顺利利跑完咯",
      "快看看是不是你想要的效果",
      "可以伸个大大的懒腰啦",
      "哇哦，比预想的还快呢！",
    ]),
    en: Object.freeze([
      "All done — nice work!",
      "Done! Take a moment",
      "Nice — that's one finished",
      "All wrapped up, time for a sip of water",
      "Another one delivered",
      "Yes! What's next?",
      "Ding — fresh out of the oven!",
      "Clean and crisp, ten out of ten!",
      "That round went smoothly",
      "Tiny applause — nailed it!",
      "Finished without a hitch",
      "Take a peek and see how it feels",
      "Time for a big stretch!",
      "Whoa, faster than expected!",
    ]),
  }),
  rate: Object.freeze({
    often: Object.freeze({
      zh: Object.freeze([
        "好呀，我多陪你聊几句",
        "成交，我活跃起来啦！",
        "话多模式，启动！",
        "那我可要打开话匣子咯",
        "收到，准备听我碎碎念吧～",
        "耶！陪聊营业时间加长",
      ]),
      en: Object.freeze([
        "Sure — I'll chat more often",
        "You got it, I'm in a talkative mood!",
        "Chatty mode: on!",
        "Okay, opening the chatter floodgates",
        "Roger that, more tiny updates coming~",
        "Yay! Extra hangout hours unlocked",
      ]),
    }),
    normal: Object.freeze({
      zh: Object.freeze([
        "好，就按平时的节奏来",
        "适中档，刚刚好",
        "收到，正常陪你聊天",
        "不吵不闹，刚刚合适～",
        "稳稳的节奏最舒服",
        "嗯，就这样时不时搭句话",
      ]),
      en: Object.freeze([
        "Back to the usual rhythm",
        "Normal it is — just right",
        "Got it, steady company",
        "Not too loud, not too quiet~",
        "A steady tempo feels best",
        "Cool, I'll chime in now and then",
      ]),
    }),
    quiet: Object.freeze({
      zh: Object.freeze([
        "好的，我安静一点，需要我就点我",
        "那我小声点",
        "安静模式，我继续陪着你",
        "嘘，我垫着脚尖守在旁边",
        "放心专注，有事戳我就醒",
        "收到，切换成静音小卫士～",
      ]),
      en: Object.freeze([
        "Okay, I'll keep it down — poke me anytime",
        "I'll whisper from now on",
        "Quiet mode — still here if you need me",
        "Shh, tiptoeing quietly right beside you",
        "Focus away — tap me when you need me",
        "Switched to silent guardian mode~",
      ]),
    }),
  }),
  ambient: Object.freeze({
    zh: Object.freeze([
      "伸伸肩膀吧～",
      "喝口水再继续吧",
      "我就在这儿陪着你～",
      "深呼吸一下～",
      "你做得很棒！",
      "想聊天就点我一下～",
      "眼睛看看远处吧",
      "坐久了就起来走两步",
      "慢慢来，比较快",
      "窗外的光不错，抬头看看？",
      "记得按时吃饭",
      "今天的你也在进步",
      "有我在，别怕冷场",
      "一步一步，都能到",
      "摸摸鱼也没关系",
      "累了就歇一会儿，我守着",
      "眨眨眼，别盯屏幕太久呀",
      "右键可以请我吃甜甜圈哦～",
      "按住 Alt 点我能递杯咖啡！",
      "试着把我拖到别的小伙伴头上？",
      "连点我两下给你看个绝活",
      "鼠标轻轻蹭蹭我，我会很开心～",
      "今天写的代码一定很听话",
      "下巴抬起来一点，别驼背咯",
      "偶尔放空三秒也很重要",
      "桌面有我在，气氛不会闷",
      "有好点子就赶紧记下来吧",
      "小小一只，但情绪价值拉满！",
      "今天也值得给自己一颗糖",
      "别忘了把刚才的改动存好哦",
    ]),
    en: Object.freeze([
      "Stretch your shoulders?",
      "Water break!",
      "I'm right here with you",
      "Take a deep breath",
      "You're doing great!",
      "Click me if you want to chat~",
      "Look at something far away for a moment",
      "Been sitting long? Walk it off",
      "Slow is smooth, smooth is fast",
      "Nice light outside — take a peek?",
      "Remember to eat on time",
      "You're making progress today",
      "With me here, there's no awkward silence",
      "Step by step, you'll get there",
      "A little break never hurt",
      "Tired? Rest a bit — I'll keep watch",
      "Blink a few times — give the screen a rest",
      "Right-click me to share a donut~",
      "Alt-click me for a tiny coffee break!",
      "Try stacking me on a friend's head?",
      "Double-click me for a little trick",
      "Rub your cursor over me for happy vibes~",
      "Today's code is going to behave",
      "Sit tall — save that neck!",
      "Zoning out for three seconds helps too",
      "Desk feels cozier with the crew here",
      "Jot down that spark before it flies off",
      "Tiny pixels, huge morale boost!",
      "You earned a small treat today",
      "Good time to checkpoint your progress",
    ]),
  }),
});

export const T3_PET_INTERACT = Object.freeze({
  pokeCombo: Object.freeze({
    zh: Object.freeze([
      "哇哇哇连环戳击！要转晕啦",
      "停手停手！再戳我要弹起来咯",
      "哈哈哈哈好痒好痒别点啦～",
      "呜呜你是不是把我当解压按钮了？",
      "叮叮叮！触发连击彩蛋！",
      "救命，有人在疯狂揉像素团子",
      "你手速真快，连点都这么准！",
      "好啦好啦投降，陪你玩一会儿",
    ]),
    en: Object.freeze([
      "Whoa whoa combo poke! Getting dizzy!",
      "Mercy! One more poke and I'll launch!",
      "Hahaha stop, that tickles so much~",
      "Am I officially your stress button now?",
      "Ding ding ding! Combo bonus triggered!",
      "Send help, someone's squishing the pixels!",
      "Whoa, your click speed is impressive!",
      "Okay okay I surrender — playtime!",
    ]),
  }),
  doubleClick: Object.freeze({
    zh: Object.freeze([
      "看我原地起跳！呼——",
      "嘿！给你表演一个开心转圈圈",
      "双击接收！心情瞬间满格",
      "蹦跶一下，把烦心事都甩掉～",
      "芜湖！起飞失败但很帅",
      "叮！今日份活力已续费",
      "铛铛！像素小跳完美落地",
      "双倍点击，双倍快乐！",
    ]),
    en: Object.freeze([
      "Watch this hop! Whoosh~",
      "Ta-da! One happy little spin for you",
      "Double-click caught! Vibes maxed out",
      "Bouncing all the stress right off~",
      "Woohoo! Tiny lift-off, stylish landing",
      "Ding! Daily energy refilled",
      "Nailed the pixel jump landing!",
      "Double tap, double cheer!",
    ]),
  }),
  rub: Object.freeze({
    zh: Object.freeze([
      "咕噜咕噜……好舒服呀～",
      "嘿嘿，再顺两下毛嘛",
      "摸头充电成功，电量 100%！",
      "被蹭得眯起眼睛咯",
      "嘻嘻，这是今天最棒的奖励",
      "唔，心都要融化啦～",
      "轻轻蹭一下，烦恼清零",
      "被夸夸的感觉真不错！",
      "耳朵都在偷偷开心晃动",
      "再揉我就要赖在你桌上不走了",
    ]),
    en: Object.freeze([
      "Purrr... that feels so cozy~",
      "Hehe, a couple more pats please",
      "Headpat recharge complete — 100%!",
      "Squinting happily from those pets",
      "Best reward of the whole day",
      "Aww, melting right into the taskbar~",
      "One gentle rub, worries wiped clean",
      "Feels nice to be appreciated!",
      "Tiny ears twitching with joy",
      "Keep that up and I'll never leave",
    ]),
  }),
  feedDonut: Object.freeze({
    zh: Object.freeze([
      "哇！是甜甜圈！！",
      "咔滋咔滋，甜到心坎里～",
      "谢谢投喂！糖分能量满血",
      "居然藏着这么香的点心！",
      "嘴角沾到糖霜了吗？不管先吃",
      "好吃到像素都要发光啦",
      "下次能不能也分小伙伴半口？",
      "幸福感瞬间爆表！",
    ]),
    en: Object.freeze([
      "Ooh! A donut!!",
      "Nom nom — sweet right to the pixels~",
      "Thanks for the snack! Sugar boost active",
      "You had snacks hiding this whole time!",
      "Got frosting on my face? Worth it",
      "So good my outline is glowing",
      "Maybe I'll share a nibble next time",
      "Happiness meter just broke!",
    ]),
  }),
  feedCoffee: Object.freeze({
    zh: Object.freeze([
      "吨吨吨……灵魂回来了！",
      "好香的咖啡！干劲 +999",
      "续命神水到手，继续冲～",
      "哇，加了好多温柔的浓缩吗",
      "双眼瞬间亮成小灯泡！",
      "记得你也来一口热的，别光顾我",
      "咖啡因就位，bug 退散！",
      "这杯拉花必须打满分",
    ]),
    en: Object.freeze([
      "Sip sip... soul officially restored!",
      "Smells amazing! Focus +999",
      "Fuel acquired — let's roll~",
      "Extra shot of kindness in this cup?",
      "Eyes lit right up like tiny bulbs!",
      "Pour yourself a warm cup too!",
      "Caffeine online — bugs beware!",
      "Ten out of ten latte art",
    ]),
  }),
  toss: Object.freeze({
    zh: Object.freeze([
      "哇呀——飞起来啦！",
      "呼——安全着陆！",
      "再甩高一点点嘛，刺激！",
      "刚刚那道抛物线真漂亮",
      "落地翻滚！稳稳站住",
      "诶？换个新位置看风景也不错",
      "心跳加速了一下下",
      "桌沿滑行成功！",
    ]),
    en: Object.freeze([
      "Wheee — airborne!",
      "Phew — safe landing!",
      "Higher next time! Fun!",
      "Nice arc on that toss!",
      "Landed it with style",
      "Ooh, fresh view from over here",
      "Tiny heart skip right there",
      "Smooth dock-edge slide!",
    ]),
  }),
  stack: Object.freeze({
    zh: Object.freeze([
      "叠叠乐成功！上面风景真好",
      "耶！站上C位俯瞰全桌",
      "下面那位稳住别抖呀～",
      "叠高高！我们现在是一座塔",
      "平衡大师上线！",
      "好高好高，摸到你的光标啦",
      "嘿嘿，借你的头顶歇会儿脚",
      "稳如泰山，合体成功！",
    ]),
    en: Object.freeze([
      "Totem achieved! Great view up here",
      "Yes! Claimed the penthouse spot",
      "Steady down there, no wobbling~",
      "Stacked high — we're a tower now!",
      "Balance master reporting in!",
      "So tall I can almost tap your cursor",
      "Borrowing your head as a comfy perch",
      "Rock solid merge complete!",
    ]),
  }),
  mini: Object.freeze({
    zh: Object.freeze([
      "哒哒！小螃蟹报到！",
      "别看我小，我钳子可精神啦",
      "小步快跑，赶上大部队～",
      "嘿咻嘿咻，巡逻桌面中",
      "你注意到我这只小可爱啦！",
      "哔啵！给你比个迷你剪刀手",
      "虽然迷你，加油声音超大声！",
      "今天也是元气满满的小豆丁",
    ]),
    en: Object.freeze([
      "Tap tap! Mini-crab reporting in!",
      "Small shell, mighty energy!",
      "Scuttling fast to keep up~",
      "Heave-ho, patrolling the rim",
      "You noticed the tiniest member!",
      "Snip snip! Tiny peace sign",
      "Mini size, maximum cheering volume!",
      "Feeling extra bouncy today",
    ]),
  }),
  typingQ: Object.freeze({
    zh: Object.freeze([
      "好问题！我也好奇答案呢",
      "问号捕捉！一起想想看～",
      "这个问题很有水平哦",
      "嗯？让我竖起耳朵听回答",
      "问到点子上了！",
      "叮，思考小灯泡亮起来咯",
    ]),
    en: Object.freeze([
      "Ooh good question! Curious too",
      "Question mark spotted! Let's see~",
      "That's a sharp one to ask",
      "Ears perked up for this answer",
      "Right on the money!",
      "Tiny lightbulb just flickered on",
    ]),
  }),
  typingBang: Object.freeze({
    zh: Object.freeze([
      "感叹号！气势拉满！",
      "哇，感受到了满满的决心",
      "冲鸭！就喜欢这股劲儿",
      "收到高能指令！",
      "嘿，燃起来了！",
      "叮咚，兴奋值上升",
    ]),
    en: Object.freeze([
      "Exclamation mark! Love the energy!",
      "Whoa, feeling that determination",
      "Let's go! Great momentum",
      "High-energy prompt detected!",
      "Okay now I'm hyped too!",
      "Ding, excitement level rising",
    ]),
  }),
  slashCmd: Object.freeze({
    zh: Object.freeze([
      "斜杠指令！专业选手操作",
      "哇，要放大招了吗？",
      "快捷键魔法启动中～",
      "精准施法，一击命中",
      "收到命令符号，坐看起飞",
      "高级技巧被我围观咯",
    ]),
    en: Object.freeze([
      "Slash command! Pro move",
      "Ooh, casting a power spell?",
      "Shortcut magic spinning up~",
      "Clean command syntax!",
      "Command mode spotted — watching!",
      "Love watching slick shortcuts",
    ]),
  }),
  send: Object.freeze({
    zh: Object.freeze([
      "出发咯！等好消息",
      "咻——消息飞出去啦！",
      "已护送指令起飞",
      "期待这次的火花～",
      "我搬好小凳子等回复啦",
      "发车发车，一路绿灯！",
    ]),
    en: Object.freeze([
      "Off it goes! Fingers crossed",
      "Whoosh — prompt launched!",
      "Message escorted cleanly",
      "Excited to see this unfold~",
      "Pulling up my stool to wait",
      "Green lights all the way!",
    ]),
  }),
  copied: Object.freeze({
    zh: Object.freeze([
      "复制好啦，安全塞进剪贴板",
      "漂亮的一段，值得带走！",
      "叮，已帮你稳稳抄好",
      "粘贴的时候记得瞅一眼缩进哦",
      "这段代码看起来就很顺眼",
      "咔嚓！打包成功",
    ]),
    en: Object.freeze([
      "Copied! Tucked safely in clipboard",
      "Clean snippet — worth keeping!",
      "Ding, grabbed it for you",
      "Quick peek at indentation on paste!",
      "That chunk looks super tidy",
      "Snip! Packed and ready",
    ]),
  }),
  modelShift: Object.freeze({
    zh: Object.freeze([
      "换新搭档啦？欢迎欢迎～",
      "哇，切换大脑频道成功",
      "新模型登场，气场不一样呢",
      "换个视角，说不定更丝滑",
      "试试新引擎的火力吧！",
      "搭档交接完成，继续冲",
    ]),
    en: Object.freeze([
      "New co-pilot on deck? Welcome~",
      "Whoa, fresh brain channel tuned",
      "New model stepped in with style",
      "Fresh angle might nail it fast",
      "Let's see how this engine purrs!",
      "Smooth handoff — carry on",
    ]),
  }),
  time: Object.freeze({
    morning: Object.freeze({
      zh: Object.freeze(["早安！今天的第一杯水喝了吗？","清晨阳光正好，慢慢进入状态～","早起的你闪闪发光！","上午效率黄金期，冲呀","新的一天，桌面已为你打扫干净"]),
      en: Object.freeze(["Morning! Had your first glass of water?","Crisp morning light — ease right in~","Early bird glow looks good on you!","Prime morning focus window","Fresh day, desk dusted and ready"]),
    }),
    afternoon: Object.freeze({
      zh: Object.freeze(["下午有点困？伸个懒腰再战","午后时光适合啃一个硬骨头","来点轻音乐配下午茶思路更活～","下午好呀，进度条挺漂亮的","抬头活动一下脖子再继续哦"]),
      en: Object.freeze(["Afternoon slump? Big stretch first","Great afternoon to tackle one tricky bit","Soft music pairs great with afternoon work~","Good afternoon — nice steady pace","Give your neck a quick roll"]),
    }),
    evening: Object.freeze({
      zh: Object.freeze(["傍晚啦，今天已经完成不少咯","晚风温柔，收个尾就可以放松啦","晚饭吃好了吗？别饿着肚子写代码","华灯初上，记得把屏幕亮度调柔和","这一天的努力都算数呢"]),
      en: Object.freeze(["Evening already — you've covered good ground","Cozy dusk vibe, nice time to wrap up","Had dinner yet? No coding hungry!","Lights are low — gentle brightness helps","Every bit of effort today counts"]),
    }),
    lateNight: Object.freeze({
      zh: Object.freeze(["夜深啦，别熬太晚，早点睡哦","深夜安静，但健康更重要～","熬夜选手被小卫士抓到啦！","最后收个尾就去盖被子吧","星星都困啦，记得保存好休息"]),
      en: Object.freeze(["Getting late — don't push too hard tonight","Quiet night, but rest matters more~","Late-night crew caught on patrol!","Wrap one tiny piece and hit the pillow","Even the stars are yawning — save and rest"]),
    }),
  }),
  persona: Object.freeze({
    clawd: Object.freeze({
      zh: Object.freeze(["大钳子随时待命！","红彤彤的我自带好运 buff","稳重可靠说的就是本蟹～","代码卡住？我帮你夹松它","今天也想戴着帽子陪你干活","咔哒咔哒，节拍稳得很","别慌，最难的 bug 我陪你扛","小爪子给你比个大拇指！"]),
      en: Object.freeze(["Big claws always on standby!","Red shell brings a built-in luck buff","Steady and reliable — that's me~","Code stuck? I'll pry it loose","Cozy hat on, ready to hang out","Click-clack, steady rhythm","No stress, we'll tackle the tough bugs","Tiny claw thumbs-up for you!"]),
    }),
    cat: Object.freeze({
      zh: Object.freeze(["喵～有什么需要本喵帮忙的？","我只是路过晒太阳，才不是在陪你","耳朵雷达已锁定你的光标","呼噜呼噜，这行代码写得挺顺耳","如果卡壳了，允许你摸摸我的头","喵呜，今晚想不想早点收工？","尾巴摇一摇，思路就来啦","本喵宣布：你今天做得很好"]),
      en: Object.freeze(["Meow~ need a paw with anything?","Just sunbathing here, totally not watching you","Ear radar locked onto your cursor","Purrr, that line reads nicely","Stuck? You're allowed one headpat break","Mrrp, aiming to wrap up early tonight?","Tail swish — fresh idea incoming","Official cat verdict: you did great"]),
    }),
    dragon: Object.freeze({
      zh: Object.freeze(["小小火苗，专烧乱七八糟的 bug！","本龙守护的窗口不会轻易崩","鳞片亮晶晶，心情也要亮晶晶～","深吸一口气，吐出满满灵感","遇到大难题？正好拿来练练爪子","翅膀扑扇一下，烦恼吹走啦","咳咳，今天的你有点酷哦","随时可以给你加点勇气火焰！"]),
      en: Object.freeze(["Tiny flame ready to toast messy bugs!","No glitch gets past this dragon","Shiny scales, shiny mood~","Deep breath in, fresh ideas out","Big challenge? Great claw practice","One wing flap and worries scatter","Ahem, looking pretty sharp today","Want a spark of courage?"]),
    }),
    whale: Object.freeze({
      zh: Object.freeze(["噗——喷一个小水花给你打气！","放轻松，像漂在海面上一样～","深潜思考，浮出水面就是好答案","波澜不惊，稳稳向前游","听点白噪音，思路会更宽哦","我背很宽，焦虑都丢上来吧","咕噜咕噜，海底信号满格","慢慢游，不急着一秒到岸"]),
      en: Object.freeze(["Pffft — tiny spout cheer for you!","Float easy, like a calm ocean day~","Dive deep, surface with a clean answer","Smooth waves, steady swimming","A little ambient sound clears the mind","Wide back here — toss the stress on","Blub blub, deep-sea focus locked","No rush, steady strokes win"]),
    }),
    mini: Object.freeze({
      zh: Object.freeze(["迷你小队随时为你呐喊！","蹦跶蹦跶，桌面巡逻完毕","别看个子小，眼力超尖！","嘿咻，跟紧大家的步伐～","凑个热闹，给你加倍开心","哒哒哒，像打字机一样轻快","悄悄给你留一颗小星星","今天也要元气满满哦！"]),
      en: Object.freeze(["Mini squad cheering at full volume!","Hop hop, rim patrol all clear","Tiny shell, eagle eyes!","Heave-ho, keeping pace with the gang~","Jumping in for extra cheer","Tip-tap, crisp like a keyboard","Sneaking a tiny star onto your desk","Keep those sunny vibes rolling!"]),
    }),
  }),
  banter: Object.freeze({
    zh: Object.freeze([
      ["你觉得这轮能一把过吗？", "必须的，我都准备好鼓掌了！"],
      ["好想吃甜甜圈呀……", "我也想！快暗示用户右键喂我们～"],
      ["嘘，你看主人好认真", "那我们小声点加油，别抢戏"],
      ["刚刚那段代码挺干净嘛", "嗯哼，我偷偷打了个 10 分！"],
      ["要不要叠个罗汉看看？", "好呀，你先蹲稳别乱晃！"],
      ["你猜下一句会是什么？", "不管是啥，我们接住就对了～"],
      ["桌面边缘的风好舒服", "慢点走，别掉下去咯"],
      ["今天的水喝够了吗？", "咱俩一起提醒一下吧！"],
      ["你的帽子看起来好暖和", "嘿嘿，冬天专属装备！"],
      ["累了就歇五分钟嘛", "同意，摸鱼也是生产力～"],
    ]),
    en: Object.freeze([
      ["Think this round passes first try?", "For sure — paws ready to clap!"],
      ["Kinda craving a donut...", "Same! Maybe hint at a right-click~"],
      ["Shh, they're super focused right now", "Quiet cheering mode engaged"],
      ["That snippet looked pretty crisp", "Yep, gave it a secret ten!"],
      ["Wanna stack into a tower?", "Sure, hold still down there!"],
      ["Guess what the next prompt is?", "Whatever it is, we've got their back~"],
      ["Nice breeze along the composer rim", "Careful near the edge, buddy"],
      ["Did they drink enough water today?", "Let's nudge 'em together!"],
      ["That hat looks super cozy", "Hehe, prime winter gear!"],
      ["Five-minute break sounds wise", "Agreed — rest fuels great code~"],
    ]),
  }),
  campSwitch: Object.freeze({
    zh: Object.freeze([
      "队长交接完毕，交给我来带队！",
      "收到信号，新阵营闪亮登场！",
      "换防成功，气势拉满～",
      "旗帜已接过，全员就位！",
      "哈，轮到我上C位发光咯",
      "阵营切换完成，继续一起冲！",
    ]),
    en: Object.freeze([
      "Captain handoff complete — I've got the helm!",
      "Signal received — new camp stepping up!",
      "Clean rotation, vibes locked in~",
      "Banner passed, squad in formation!",
      "Haha, my turn in the spotlight!",
      "Camp switched cleanly — onward together!",
    ]),
  }),
  vialHigh: Object.freeze({
    zh: Object.freeze([
      "上下文快满啦，要不要用 /compact 压缩一下？",
      "记忆瓶快到顶咯，整理一下更丝滑！",
      "有点挤啦，给对话瘦个身再继续吧",
      "进度条变暖橙色了，提醒你及时压缩哦～",
      "容量报警！点一下压缩我就能轻松呼吸",
      "行囊塞得满满的，整理好再出发呗？",
    ]),
    en: Object.freeze([
      "Context is getting full — try /compact soon?",
      "Memory vial is near the top — tidy up for smooth sails!",
      "Getting cozy in here, a quick trim will help",
      "Running warm on context — great moment to compact~",
      "Capacity alert! A quick squeeze helps me breathe",
      "Backpack is stuffed — repack before the next sprint?",
    ]),
  }),
  errorComfort: Object.freeze({
    zh: Object.freeze([
      "别慌，报错线索就在眼前，我们一起搞定它",
      "小插曲而已，修好立马满血复活！",
      "摸摸头，翻车一次离正解更近一步～",
      "先深呼吸，把错误行号揪出来看一眼",
      "没关系呀，我拿小本子帮你盯着日志呢",
      "跌倒了拍拍灰，再试一回合就稳咯！",
    ]),
    en: Object.freeze([
      "No panic — the clue is right there, we've got this",
      "Tiny hiccup — back to full health in no time!",
      "Deep breath, one snag puts us closer to the fix~",
      "Let's peek at the line number together",
      "All good, I'm keeping an eye on the logs for you",
      "Dust off and run it back — smooth next try!",
    ]),
  }),
  trickShow: Object.freeze({
    zh: Object.freeze([
      "看我独家小才艺，掌声在哪里！",
      "限时加演一场，开心吗？",
      "咚咚锵！今日份桌面小剧场开演～",
      "来啦来啦，全套连招奉上！",
      "表演模式启动，记得给我打满分",
      "看仔细咯，这一招可不容易学！",
    ]),
    en: Object.freeze([
      "Signature trick incoming — applause please!",
      "Surprise encore show — loving it?",
      "Drumroll! Desk mini-theater is live~",
      "Here comes the full combo!",
      "Showtime engaged — secret ten out of ten?",
      "Watch closely, took ages to nail this move!",
    ]),
  }),
  doze: Object.freeze({
    zh: Object.freeze([
      "先眯一小会儿，有事戳我就醒～",
      "挂个小月亮，充电五分钟",
      "打个小哈欠，进入省电模式",
      "安静蜷在边缘打个盹儿",
      "晚安一小下，随时叫我起来干活",
    ]),
    en: Object.freeze([
      "Quick catnap — poke me anytime to wake up~",
      "Hanging a tiny moon, recharging for a bit",
      "Little yawn — power-save mode on",
      "Curling up quietly right on the rim",
      "Mini snooze — call whenever you're ready",
    ]),
  }),
  wakeUp: Object.freeze({
    zh: Object.freeze([
      "哈欠——伸个懒腰，满血复活啦！",
      "醒啦醒啦，刚刚梦到甜甜圈了",
      "电量 100%，继续陪你打怪！",
      "眨眨眼，立刻回到岗位报到",
      "精神抖擞，今天还想一起做点啥？",
    ]),
    en: Object.freeze([
      "Yawn — big stretch, back to full battery!",
      "Wide awake! Just dreamed about donuts",
      "Charge 100%, ready for the next quest!",
      "Blink blink — right back on watch",
      "Bright-eyed and ready — what are we building?",
    ]),
  }),
  habitat: Object.freeze({
    zh: Object.freeze([
      "换上新摆件，桌面氛围感拉满啦！",
      "这个小摆件好配今天的主题～",
      "布置完毕，小角落变得更温馨咯",
      "哇，光影一照感觉像换了个新房间",
      "新道具就位，干活心情都变甜了！",
    ]),
    en: Object.freeze([
      "Fresh desk prop — cozy vibes maxed out!",
      "This little piece matches the theme so nicely~",
      "All set — our corner feels extra comfy",
      "Ooh, that glow makes it feel like a brand-new room",
      "New prop placed — instant mood boost!",
    ]),
  }),
  slashMap: Object.freeze({
    plan: Object.freeze({
      zh: Object.freeze(["蓝图铺开！先想清楚再动手最稳", "军师模式启动，一起画好路线图～"]),
      en: Object.freeze(["Blueprint out! Thinking twice cuts clean", "Strategist mode on — sketching our roadmap~"]),
    }),
    goal: Object.freeze({
      zh: Object.freeze(["系上小头带，锁定目标全速冲！", "决心值爆表，这次一定拿下！"]),
      en: Object.freeze(["Headband tied — eyes locked on the finish!", "Full grit engaged — we're landing this!"]),
    }),
    boost: Object.freeze({
      zh: Object.freeze(["护目镜戴好，高能模式全开！", "能量水晶蓄满，思路飙升～"]),
      en: Object.freeze(["Goggles on — overdrive engaged!", "Crystal charged — thinking at warp speed~"]),
    }),
    teamwork: Object.freeze({
      zh: Object.freeze(["小旗子挥起来，全队一起上！", "集合啦！协作效率翻倍！"]),
      en: Object.freeze(["Flag raised — whole squad rolling out!", "Assemble! Teamwork multiplier active!"]),
    }),
    browser: Object.freeze({
      zh: Object.freeze(["墨镜冲浪板就绪，上网巡逻去！", "哗啦——踩着浪花找答案去咯"]),
      en: Object.freeze(["Shades and board ready — web surf time!", "Splash — riding the waves for fresh answers"]),
    }),
    compact: Object.freeze({
      zh: Object.freeze(["呼——揉成小云团，瞬间轻盈啦！", "整理完毕，记忆空间又宽敞咯"]),
      en: Object.freeze(["Poof — folded into a tidy little cloud!", "Freshly packed — tons of breathing room now"]),
    }),
    schedule: Object.freeze({
      zh: Object.freeze(["沙漏翻过来，定时守卫已上线～", "怀表就位，到点我会准时敲你"]),
      en: Object.freeze(["Hourglass flipped — timer watch active~", "Pocket watch set — right on the dot"]),
    }),
    "grill-me": Object.freeze({
      zh: Object.freeze(["聚光灯打亮，灵魂拷问环节开始！", "小话筒递给你，咱们把细节盘透"]),
      en: Object.freeze(["Spotlight on — deep-dive interview time!", "Mic handed over — let's sharpen every edge"]),
    }),
    learn: Object.freeze({
      zh: Object.freeze(["翻开小笔记本，把经验好好记下来～", "叮！又攒到一个值得收藏的小技巧"]),
      en: Object.freeze(["Notebook open — saving this gem for later~", "Ding! Another crisp lesson tucked away"]),
    }),
  }),
});

// Pick a line that has not been said recently; reuse the pool once it runs dry.
export const T3_TALK_FEEDBACK_KEY = "t3e-prism-talk-feedback";

export function t3PetPick(pool, recent = [], rand = Math.random) {
  const list = Array.isArray(pool) ? pool.filter(x => typeof x === "string" && x) : [];
  if (!list.length) return "";
  const said = new Set(Array.isArray(recent) ? recent : []);
  const fresh = list.filter(x => !said.has(x));
  const from = fresh.length ? fresh : list;
  const roll = Number(rand());
  const i = Math.min(from.length - 1, Math.max(0, Math.floor((Number.isFinite(roll) ? roll : 0) * from.length)));
  return from[i];
}

// Measure the visible sprite head Y and horizontal center X inside a mascot box
// so speech bubbles hug the speaking pet's head instead of floating in empty canvas padding.
const T3_PET_HEAD_OFFSET = Object.freeze({ clawd: 39, cat: 48, dragon: 48, whale: 54, mini: 13 });
export function t3MeasureSpriteAnchor(target, kind = "") {
  const r = target?.getBoundingClientRect?.();
  if (!r || (!r.width && !r.height)) return null;
  const k = String(kind || "").toLowerCase();
  const isMini = k === "mini" || Boolean(target?.classList?.contains?.("ag-v2-mini-crab-canvas"));
  const isPixel = Boolean(target?.classList?.contains?.("t3e-pet"));
  if (isPixel) {
    return { headY: r.top, centerX: r.left + r.width / 2, rect: r };
  }
  const fallbackHead = isMini
    ? Math.round((r.height || 32) * 0.42)
    : (T3_PET_HEAD_OFFSET[k] ?? Math.round((r.height || 84) * 0.55));
  let headOffset = fallbackHead;
  let centerOffset = r.width / 2;
  const cv = target?.tagName === "CANVAS" ? target : target?.querySelector?.("canvas");
  if (cv && cv.width > 0 && cv.height > 0 && typeof cv.getContext === "function") {
    const now = Date.now();
    const cached = cv._t3eAnchorCache;
    if (cached && cached.w === cv.width && cached.h === cv.height && now - cached.at < 120) {
      headOffset = cached.headOffset;
      centerOffset = cached.centerOffset;
    } else {
      try {
        const ctx = cv.getContext("2d");
        const cw = cv.width, ch = cv.height;
        const data = ctx?.getImageData?.(0, 0, cw, ch)?.data;
        if (data && data.length >= cw * ch * 4) {
          let firstY = -1, minX = cw, maxX = -1;
          const stepX = cw > 120 ? 2 : 1;
          for (let y = 0; y < ch; y++) {
            const rowOff = y * cw * 4;
            let rowHas = false;
            for (let x = 0; x < cw; x += stepX) {
              if (data[rowOff + x * 4 + 3] > 24) {
                if (firstY === -1) firstY = y;
                rowHas = true;
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
              }
            }
            if (firstY !== -1 && y - firstY > Math.round(ch * 0.35) && !rowHas) break;
          }
          if (firstY >= 0) {
            const scaleY = r.height / ch;
            const scaleX = r.width / cw;
            headOffset = Math.max(0, Math.min(Math.max(0, r.height - 8), Math.round(firstY * scaleY)));
            if (maxX >= minX) centerOffset = Math.round(((minX + maxX) / 2) * scaleX);
          }
          cv._t3eAnchorCache = { w: cw, h: ch, at: now, headOffset, centerOffset };
        }
      } catch {}
    }
  }
  return { headY: r.top + headOffset, centerX: r.left + centerOffset, rect: r };
}

export function t3AvoidPetBarOverlap(bubbleBox, barBox, gap = 10) {
  if (!bubbleBox || !barBox || !(barBox.width > 0) || !(barBox.height > 0)) return bubbleBox?.top ?? 8;
  const bRight = bubbleBox.left + bubbleBox.width;
  const bBottom = bubbleBox.top + bubbleBox.height;
  const barRight = barBox.left + barBox.width;
  const barBottom = barBox.top + barBox.height;
  const overlapX = bubbleBox.left < barRight + 6 && bRight > barBox.left - 6;
  const overlapY = bubbleBox.top < barBottom + 6 && bBottom > barBox.top - 6;
  if (overlapX && overlapY) return Math.max(8, Math.round(barBox.top - bubbleBox.height - gap));
  return bubbleBox.top;
}

export const T3_LANG_LIST = Object.freeze([
  ["auto","Auto","跟随应用"], ["zh-CN","简体中文","简体中文"], ["zh-TW","繁體中文","繁體中文"],
  ["en","English","English"], ["ja","日本語","日本語"], ["ko","한국어","한국어"],
  ["es","Español","Español"], ["fr","Français","Français"], ["de","Deutsch","Deutsch"],
  ["tr","Türkçe","Türkçe"], ["vi","Tiếng Việt","Tiếng Việt"], ["pt-BR","Português (BR)","Português (BR)"],
]);
export function t3ResolveLang(lang, docLang = "", navLang = "") {
  const raw = String(lang || "auto").trim();
  if (raw === "zh") return "zh-CN";
  if (raw && raw !== "auto" && T3_LANG_LIST.some(([id]) => id === raw)) return raw;
  const sys = String(docLang || navLang || "").toLowerCase();
  if (sys.startsWith("zh-tw") || sys.startsWith("zh-hk") || sys.startsWith("zh-hant")) return "zh-TW";
  if (sys.startsWith("zh")) return "zh-CN";
  if (sys.startsWith("ja")) return "ja";
  if (sys.startsWith("ko")) return "ko";
  if (sys.startsWith("es")) return "es";
  if (sys.startsWith("fr")) return "fr";
  if (sys.startsWith("de")) return "de";
  if (sys.startsWith("tr")) return "tr";
  if (sys.startsWith("vi")) return "vi";
  if (sys.startsWith("pt")) return "pt-BR";
  return "en";
}
const T3_I18N = {
  "zh-CN": { greet:["夜深了","早上好","下午好","晚上好"], overview:"概览", models:"模型", restore:"恢复默认", search:"搜索设置…", all:"全部", prism:"Prism", extras:"Prism 扩展", themeStore:"主题商店", catOverview:"概览与伙伴", catTheme:"主题商店", catVisual:"外观与动效", catWall:"壁纸与舞台", catWork:"工作台与侧栏", catCode:"代码与差异", catAi:"AI 辅助", catBackup:"语言与备份", translate:"翻译", original:"原文", annotate:"截图批注", largeViewer:"大文件查看器", resetOrder:"重置排序", updLabel:"版本与更新", updAuto:"自动检查更新", updCheck:"检查更新", updChecking:"检查中…", updLatest:"已是最新", updNew:"发现新版本", updReady:"已就绪 · 重启安装", updPreparing:"准备中…", updRestart:"重启并安装", updCopyCmd:"复制更新命令", updCopied:"已复制", updRelease:"查看发布" },
  "zh-TW": { greet:["夜深了","早安","午安","晚安"], overview:"概覽", models:"模型", restore:"恢復預設", search:"搜尋設定…", all:"全部", prism:"Prism", extras:"Prism 擴充", themeStore:"主題商店", catOverview:"概覽與夥伴", catTheme:"主題商店", catVisual:"外觀與動效", catWall:"桌布與舞台", catWork:"工作區與側欄", catCode:"程式碼與差異", catAi:"AI 輔助", catBackup:"語言與備份", translate:"翻譯", original:"原文", annotate:"截圖批註", largeViewer:"大檔案檢視器", resetOrder:"重設排序", updLabel:"版本與更新", updAuto:"自動檢查更新", updCheck:"檢查更新", updChecking:"檢查中…", updLatest:"已是最新", updNew:"發現新版本", updReady:"已就緒 · 重新啟動安裝", updPreparing:"準備中…", updRestart:"重新啟動並安裝", updCopyCmd:"複製更新指令", updCopied:"已複製", updRelease:"查看發布" },
  en: { greet:["Still up","Good morning","Good afternoon","Good evening"], overview:"Overview", models:"Models", restore:"Restore defaults", search:"Filter settings…", all:"All", prism:"Prism", extras:"Prism extras", themeStore:"Theme store", catOverview:"Overview & Companions", catTheme:"Theme Store", catVisual:"Visual & Motion", catWall:"Wallpaper & Stage", catWork:"Workspace & Sidebar", catCode:"Code & Diff", catAi:"AI Helpers", catBackup:"Language & Backup", translate:"Translate", original:"Original", annotate:"Annotate", largeViewer:"Large viewer", resetOrder:"Reset order", updLabel:"Prism updates", updAuto:"Auto-check updates", updCheck:"Check now", updChecking:"Checking…", updLatest:"Up to date", updNew:"New version", updReady:"Ready · installs on restart", updPreparing:"Preparing…", updRestart:"Restart & install", updCopyCmd:"Copy update cmd", updCopied:"Copied", updRelease:"Release" },
  ja: { greet:["まだ起きていますか","おはようございます","こんにちは","こんばんは"], overview:"概要", models:"モデル", restore:"初期設定に戻す", search:"設定を絞り込む…", all:"すべて", prism:"Prism", extras:"Prism 拡張", themeStore:"テーマストア", catOverview:"概要とコンパニオン", catTheme:"テーマストア", catVisual:"外観とモーション", catWall:"壁紙とステージ", catWork:"ワークスペースとサイドバー", catCode:"コードと差分", catAi:"AI アシスタント", catBackup:"言語とバックアップ", translate:"翻訳", original:"原文", annotate:"注釈", largeViewer:"大容量ビューア", resetOrder:"並び順をリセット", updLabel:"アップデート", updAuto:"更新を自動確認", updCheck:"今すぐ確認", updChecking:"確認中…", updLatest:"最新です", updNew:"新しいバージョン", updReady:"準備完了 · 再起動で適用", updPreparing:"準備中…", updRestart:"再起動して適用", updCopyCmd:"更新コマンドをコピー", updCopied:"コピーしました", updRelease:"リリース" },
  ko: { greet:["늦은 밤이네요","좋은 아침입니다","안녕하세요","좋은 저녁입니다"], overview:"개요", models:"모델", restore:"기본값 복원", search:"설정 검색…", all:"전체", prism:"Prism", extras:"Prism 확장", themeStore:"테마 스토어", catOverview:"개요 및 컴패니언", catTheme:"테마 스토어", catVisual:"외관 및 모션", catWall:"배경화면 및 무대", catWork:"워크스페이스 및 사이드바", catCode:"코드 및 Diff", catAi:"AI 도우미", catBackup:"언어 및 백업", translate:"번역", original:"원문", annotate:"주석", largeViewer:"대용량 뷰어", resetOrder:"정렬 초기화", updLabel:"업데이트", updAuto:"자동 업데이트 확인", updCheck:"지금 확인", updChecking:"확인 중…", updLatest:"최신 버전", updNew:"새 버전", updReady:"준비됨 · 재시작 시 설치", updPreparing:"준비 중…", updRestart:"재시작 및 설치", updCopyCmd:"업데이트 명령 복사", updCopied:"복사됨", updRelease:"릴리스" },
  es: { greet:["Aún despierto","Buenos días","Buenas tardes","Buenas noches"], overview:"Resumen", models:"Modelos", restore:"Restaurar", search:"Filtrar ajustes…", all:"Todo", prism:"Prism", extras:"Extras Prism", themeStore:"Tienda de temas", catOverview:"Resumen y compañeros", catTheme:"Tienda de temas", catVisual:"Visual y movimiento", catWall:"Fondo y escenario", catWork:"Espacio y barra lateral", catCode:"Código y diff", catAi:"Asistentes IA", catBackup:"Idioma y copia", translate:"Traducir", original:"Original", annotate:"Anotar", largeViewer:"Visor grande", resetOrder:"Restablecer orden", updLabel:"Actualizaciones", updAuto:"Buscar automáticamente", updCheck:"Buscar ahora", updChecking:"Comprobando…", updLatest:"Al día", updNew:"Nueva versión", updReady:"Listo · al reiniciar", updPreparing:"Preparando…", updRestart:"Reiniciar e instalar", updCopyCmd:"Copiar comando", updCopied:"Copiado", updRelease:"Versión" },
  fr: { greet:["Encore debout","Bonjour","Bon après-midi","Bonsoir"], overview:"Aperçu", models:"Modèles", restore:"Réinitialiser", search:"Filtrer les réglages…", all:"Tout", prism:"Prism", extras:"Extensions Prism", themeStore:"Boutique de thèmes", catOverview:"Aperçu et compagnons", catTheme:"Boutique de thèmes", catVisual:"Visuel et animations", catWall:"Fond et scène", catWork:"Espace et barre latérale", catCode:"Code et diff", catAi:"Assistants IA", catBackup:"Langue et sauvegarde", translate:"Traduire", original:"Original", annotate:"Annoter", largeViewer:"Grand lecteur", resetOrder:"Réinitialiser l'ordre", updLabel:"Mises à jour", updAuto:"Vérifier automatiquement", updCheck:"Vérifier", updChecking:"Vérification…", updLatest:"À jour", updNew:"Nouvelle version", updReady:"Prêt · au redémarrage", updPreparing:"Préparation…", updRestart:"Redémarrer", updCopyCmd:"Copier la commande", updCopied:"Copié", updRelease:"Version" },
  de: { greet:["Noch wach","Guten Morgen","Guten Tag","Guten Abend"], overview:"Übersicht", models:"Modelle", restore:"Zurücksetzen", search:"Einstellungen filtern…", all:"Alle", prism:"Prism", extras:"Prism-Erweiterungen", themeStore:"Theme-Store", catOverview:"Übersicht & Begleiter", catTheme:"Theme-Store", catVisual:"Optik & Bewegung", catWall:"Hintergrund & Bühne", catWork:"Arbeitsbereich & Seitenleiste", catCode:"Code & Diff", catAi:"KI-Helfer", catBackup:"Sprache & Sicherung", translate:"Übersetzen", original:"Original", annotate:"Anmerken", largeViewer:"Großdatei-Viewer", resetOrder:"Reihenfolge zurücksetzen", updLabel:"Updates", updAuto:"Automatisch prüfen", updCheck:"Jetzt prüfen", updChecking:"Prüfe…", updLatest:"Aktuell", updNew:"Neue Version", updReady:"Bereit · beim Neustart", updPreparing:"Vorbereitung…", updRestart:"Neu starten", updCopyCmd:"Befehl kopieren", updCopied:"Kopiert", updRelease:"Release" },
  tr: { greet:["Hâlâ uyanık","Günaydın","Tünaydın","İyi akşamlar"], overview:"Özet", models:"Modeller", restore:"Varsayılanlar", search:"Ayarlarda filtrele…", all:"Tümü", prism:"Prism", extras:"Prism eklentileri", themeStore:"Tema mağazası", catOverview:"Özet ve eşlikçiler", catTheme:"Tema mağazası", catVisual:"Görünüm ve hareket", catWall:"Duvar kâğıdı ve sahne", catWork:"Çalışma alanı ve kenar çubuğu", catCode:"Kod ve fark", catAi:"YZ yardımcıları", catBackup:"Dil ve yedek", translate:"Çevir", original:"Orijinal", annotate:"İşaretle", largeViewer:"Büyük dosya görüntüleyici", resetOrder:"Sırayı sıfırla", updLabel:"Güncellemeler", updAuto:"Otomatik denetle", updCheck:"Şimdi denetle", updChecking:"Denetleniyor…", updLatest:"Güncel", updNew:"Yeni sürüm", updReady:"Hazır · yeniden başlatınca", updPreparing:"Hazırlanıyor…", updRestart:"Yeniden başlat", updCopyCmd:"Komutu kopyala", updCopied:"Kopyalandı", updRelease:"Sürüm" },
  vi: { greet:["Vẫn còn thức","Chào buổi sáng","Chào buổi chiều","Chào buổi tối"], overview:"Tổng quan", models:"Mô hình", restore:"Khôi phục mặc định", search:"Lọc cài đặt…", all:"Tất cả", prism:"Prism", extras:"Tiện ích Prism", themeStore:"Kho chủ đề", catOverview:"Tổng quan & bạn đồng hành", catTheme:"Kho chủ đề", catVisual:"Giao diện & chuyển động", catWall:"Hình nền & sân khấu", catWork:"Không gian & thanh bên", catCode:"Mã & Diff", catAi:"Trợ lý AI", catBackup:"Ngôn ngữ & sao lưu", translate:"Dịch", original:"Gốc", annotate:"Chú thích", largeViewer:"Trình xem lớn", resetOrder:"Đặt lại thứ tự", updLabel:"Cập nhật", updAuto:"Tự động kiểm tra", updCheck:"Kiểm tra", updChecking:"Đang kiểm tra…", updLatest:"Mới nhất", updNew:"Phiên bản mới", updReady:"Sẵn sàng · khi khởi động lại", updPreparing:"Đang chuẩn bị…", updRestart:"Khởi động lại", updCopyCmd:"Chép lệnh cập nhật", updCopied:"Đã chép", updRelease:"Phát hành" },
  "pt-BR": { greet:["Ainda acordado","Bom dia","Boa tarde","Boa noite"], overview:"Visão geral", models:"Modelos", restore:"Restaurar padrões", search:"Filtrar ajustes…", all:"Tudo", prism:"Prism", extras:"Extras Prism", themeStore:"Loja de temas", catOverview:"Visão geral e mascotes", catTheme:"Loja de temas", catVisual:"Visual e movimento", catWall:"Papel de parede e palco", catWork:"Workspace e barra lateral", catCode:"Código e diff", catAi:"Assistentes IA", catBackup:"Idioma e backup", translate:"Traduzir", original:"Original", annotate:"Anotar", largeViewer:"Visualizador grande", resetOrder:"Redefinir ordem", updLabel:"Atualizações", updAuto:"Verificar automaticamente", updCheck:"Verificar", updChecking:"Verificando…", updLatest:"Atualizado", updNew:"Nova versão", updReady:"Pronto · ao reiniciar", updPreparing:"Preparando…", updRestart:"Reiniciar", updCopyCmd:"Copiar comando", updCopied:"Copiado", updRelease:"Versão" },
};
export function t3Tr(lang, key, fallback = "") {
  return T3_I18N[lang]?.[key] ?? T3_I18N.en[key] ?? fallback ?? key;
}

export function t3LandingCount(n) {
  if (n < 1000) return String(n);
  const [size,unit] = n >= 1e9 ? [1e9,"B"] : n >= 1e6 ? [1e6,"M"] : [1e3,"K"];
  return Number((n / size).toFixed(1)) + unit;
}

export function t3LandingSettings(raw) {
  const out = { ...T3_LANDING_DEFAULTS };
  let data;
  try { data = JSON.parse(raw); } catch { return out; }
  for (const [k,v] of Object.entries(data ?? {})) {
    if (!(k in out)) continue;
    const valid = T3_LANDING_CHOICES[k] ? T3_LANDING_CHOICES[k].includes(v)
      : k === "name" || k === "petName" ? typeof v === "string" && v.length <= 24
      : k === "petHex" ? /^#[0-9a-f]{6}$/i.test(v)
      : k === "petPos" ? Number.isFinite(v) && (v === -1 || (v >= 0 && v <= 1))
      : typeof v === "boolean";
    if (valid) out[k] = v;
  }
  return out;
}

const t3DayKey = d => d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
const t3DayShift = (d,n) => new Date(d.getFullYear(), d.getMonth(), d.getDate()+n);

export function t3LandingSummary(stats, range = "all", now = new Date()) {
  const days = stats?.days ?? {};
  const since = range === "all" ? "" : t3DayKey(t3DayShift(now, -(range === "7d" ? 6 : 29)));
  const sum = { sessions:0, messages:0, tokens:0, turns:0, reported:0, activeDays:0 };
  const hours = new Array(24).fill(0), models = new Map();
  for (const [day,v] of Object.entries(days)) {
    if (day < since) continue;
    for (const k of ["sessions","messages","tokens","turns","reported"]) sum[k] += v[k] ?? 0;
    if (v.messages > 0) sum.activeDays++;
    for (const [h,n] of Object.entries(v.hours ?? {})) hours[+h] += n;
    for (const [name,[runs,tokens]] of Object.entries(v.models ?? {})) {
      const m = models.get(name) ?? { name, runs:0, tokens:0 };
      m.runs += runs; m.tokens += tokens; models.set(name,m);
    }
  }
  sum.models = [...models.values()].sort((a,b) => b.runs - a.runs || a.name.localeCompare(b.name));
  sum.favorite = sum.models[0]?.name ?? null;
  const peak = Math.max(...hours);
  sum.peakHour = peak > 0 ? hours.indexOf(peak) : null;
  // Streaks use the whole history; the range tabs do not reset them.
  const active = d => (days[t3DayKey(d)]?.messages ?? 0) > 0;
  let cursor = active(now) ? now : t3DayShift(now,-1);
  sum.streak = 0;
  while (active(cursor)) { sum.streak++; cursor = t3DayShift(cursor,-1); }
  sum.longest = 0;
  let run = 0, previous = null;
  for (const day of Object.keys(days).filter(k => days[k].messages > 0).sort()) {
    const [y,m,d] = day.split("-").map(Number);
    run = previous && t3DayKey(t3DayShift(new Date(y,m-1,d),-1)) === previous ? run + 1 : 1;
    previous = day;
    sum.longest = Math.max(sum.longest,run);
  }
  return sum;
}

export function t3LandingHeat(stats, weeks = 26, now = new Date()) {
  const days = stats?.days ?? {};
  const end = t3DayShift(now, 6 - now.getDay()), today = t3DayKey(now), cells = [];
  for (let i = weeks*7 - 1; i >= 0; i--) {
    const day = t3DayKey(t3DayShift(end,-i));
    cells.push({ day, messages: days[day]?.messages ?? 0, future: day > today });
  }
  const sorted = cells.map(c => c.messages).filter(n => n > 0).sort((a,b) => a-b);
  const q = p => sorted[Math.floor(p * (sorted.length-1))] ?? 0;
  const edges = [q(.25), q(.5), q(.75)];
  for (const c of cells) c.level = c.messages > 0 ? 1 + edges.filter(e => c.messages > e).length : 0;
  return cells;
}

export function t3Greeting(name, langOrZh = false, now = new Date()) {
  const h = now.getHours();
  const slot = h < 5 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3;
  const code = typeof langOrZh === "string" ? t3ResolveLang(langOrZh) : (langOrZh ? "zh-CN" : "en");
  const base = (T3_I18N[code]?.greet ?? T3_I18N.en.greet)[slot];
  const who = String(name ?? "").trim();
  const sep = code.startsWith("zh") ? "，" : ", ";
  return base + (who ? sep + who : "");
}

// Everything the pet says comes from the clock or this computer's own counts.
export function t3PetLines(stats, settings, zh = false, now = new Date()) {
  const lines = [t3Greeting(settings?.name, zh, now) + (zh ? "！" : "!")];
  if (settings?.petName) lines.push(zh ? "我是" + settings.petName : "I'm " + settings.petName);
  if (stats?.days) {
    const s = t3LandingSummary(stats,"all",now), today = stats.days[t3DayKey(now)]?.messages ?? 0;
    lines.push(zh ? "今天 " + today + " 条消息" : today + " messages today");
    if (s.streak > 1) lines.push(zh ? "已经连续 " + s.streak + " 天啦" : s.streak + " days in a row");
    if (s.tokens) lines.push(zh ? "累计 " + t3LandingCount(s.tokens) + " 令牌" : t3LandingCount(s.tokens) + " tokens so far");
  }
  const h = now.getHours();
  if (h >= 23 || h < 5) lines.push(zh ? "早点休息" : "Get some rest");
  return lines;
}

// Pixel art: X body, o eye, . empty. Row 0 is the top.
const T3_PETS = {
  crab:["..XXXXXXXX..","..XoXXXXoX..","XXXXXXXXXXXX","XXXXXXXXXXXX","..XXXXXXXX..","..X.X..X.X..","..X.X..X.X.."],
  cat:[".X......X...",".XX....XX...",".XXXXXXXX...",".XoXXXXoX...",".XXXXXXXX..X","..XXXXXXXXXX","..X.X..X.X.."],
  dog:["XX.......XX.","XXXXXXXXXXX.",".XoXXXXXoX..",".XXXX..XXX..",".XXXXXXXXX.X","..XXXXXXXXXX","..X.X..X.X.."],
  bunny:["..XX....XX..","..XX....XX..","..XXXXXXXX..","..XoXXXXoX..",".XXXXXXXXXX.","..XXXXXXXX..","..XX....XX.."],
  penguin:["....XXXX....","...XXXXXX...","...XoXXoX...","..XXX..XXX..",".XXX....XXX.","..XX....XX..","..XXX..XXX.."],
  ghost:["...XXXXXX...","..XXXXXXXX..",".XXoXXXXoXX.",".XXXXXXXXXX.",".XXXXXXXXXX.",".XXXXXXXXXX.",".X.XX..XX.X."],
  robot:[".....XX.....","..XXXXXXXX..","..XoXXXXoX..","..XXXXXXXX..","XXXX....XXXX","..XXXXXXXX..","...XX..XX..."],
};
const T3_HEAT = { theme:"var(--primary)", blue:"#4f7fe0", green:"#2f9e68", orange:"#d9822b", purple:"#8b5cd6" };
const T3_PET_COLORS = { coral:"#c4735a", theme:"var(--primary)", blue:"#4f7fe0", green:"#3f9d6b", gray:"var(--muted-foreground)" };

// Themes draw their panel trim (for example a snow cap) as an image on a pseudo
// element. Copy whatever the live theme uses so our panels wear the same one.
export function t3ThemeTrim(win, doc) {
  for (const source of doc.querySelectorAll('aside,[data-slot="composer-shell"] .relative,[data-thread-details-card]')) {
    for (const pseudo of ["::after","::before"]) {
      const s = win.getComputedStyle(source,pseudo);
      if (!s?.backgroundImage?.includes("url(") || !(parseFloat(s.height) <= 24) || s.backgroundRepeat !== "repeat-x") continue;
      return '.t3e-landing::after,.t3e-prefs-box::after,.t3e-dock::after,.t3e-tavern-wrap::after,.t3e-keys-panel::after{content:"";position:absolute;pointer-events:none;z-index:4;top:' + s.top +
        ';left:' + s.left + ';right:' + s.right + ';height:' + s.height + ';background-image:' + s.backgroundImage +
        ';background-size:' + s.backgroundSize + ';background-repeat:repeat-x;background-position:' + s.backgroundPosition + '}' +
        '.t3e-dock::after,.t3e-keys-panel::after{top:0!important;left:10px!important;right:10px!important;z-index:6!important}';
    }
  }
  return "";
}

export function t3PetSvg(kind) {
  const rows = T3_PETS[kind] ?? T3_PETS.crab;
  let body = "", eyes = "";
  rows.forEach((row,y) => [...row].forEach((ch,x) => {
    if (ch === "X" || ch === "o") body += `M${x} ${y}h1v1h-1z`;
    if (ch === "o") eyes += `M${x} ${y}h1v1h-1z`;
  }));
  return `<svg viewBox="0 0 12 7" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${body}"/><path class="t3e-pet-eyes" fill="#111" d="${eyes}"/></svg>`;
}

const T3_LANDING_CSS = `
.t3e-landing,.t3e-pet,.t3e-prefs{font-family:inherit;color:var(--foreground);box-sizing:border-box}
.t3e-landing *,.t3e-prefs *{box-sizing:border-box}
.t3e-landing{position:fixed;z-index:5;padding:10px;border-radius:calc(var(--radius,.5rem) + 4px);border:1px solid var(--app-theme-border,var(--border));
 background-color:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 88%,transparent);color:var(--app-theme-text,var(--card-foreground,var(--foreground)));backdrop-filter:blur(12px);box-shadow:0 1px 3px color-mix(in srgb,var(--app-theme-text,var(--foreground)) 6%,transparent);transform-origin:top center;font-size:11px}
.t3e-nc-hero[data-t3e-has-card="1"]{justify-content:flex-start!important;padding-top:clamp(18px,5vh,64px)!important}
@media (max-width:640px){
 .t3e-nc-hero[data-t3e-has-card="1"]{padding-top:clamp(10px,2.5vh,24px)!important}
 .t3e-landing{padding:8px;font-size:10.5px}
 .t3e-landing-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
 .t3e-landing-tile{padding:4px 6px}
 .t3e-landing-tile b{font-size:12px}
}
.t3e-landing-bar{display:flex;gap:2px;margin-bottom:8px}
.t3e-landing button,.t3e-prefs button{font:inherit;color:var(--muted-foreground);background:none;border:0;border-radius:6px;padding:3px 8px;cursor:pointer}
.t3e-landing button[aria-pressed=true],.t3e-prefs button[aria-pressed=true]{background:color-mix(in srgb,var(--foreground) 11%,transparent);color:var(--foreground)}
.t3e-landing button:focus-visible,.t3e-prefs button:focus-visible,.t3e-pet:focus-visible{outline:2px solid var(--primary);outline-offset:1px}
.t3e-landing-gap{flex:1}
.t3e-landing-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
.t3e-landing-tile{background:color-mix(in srgb,var(--muted,var(--foreground)) 48%,transparent);border-radius:calc(var(--radius,.5rem) - 1px);padding:5px 7px;min-width:0}
.dark .t3e-landing-tile{background:color-mix(in srgb,var(--foreground) 6%,transparent)}
.t3e-landing-tile span{display:block;color:var(--muted-foreground);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.t3e-landing-tile b{display:block;font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.t3e-landing-heat{display:grid;grid-template-rows:repeat(7,1fr);grid-auto-flow:column;grid-auto-columns:1fr;gap:3px;margin-top:8px}
.t3e-landing-heat i{aspect-ratio:1.5;border-radius:2px;background:color-mix(in srgb,var(--foreground) 8%,transparent)}
.t3e-landing-heat i[data-l="1"]{background:color-mix(in srgb,var(--heat) 32%,transparent)}
.t3e-landing-heat i[data-l="2"]{background:color-mix(in srgb,var(--heat) 52%,transparent)}
.t3e-landing-heat i[data-l="3"]{background:color-mix(in srgb,var(--heat) 74%,transparent)}
.t3e-landing-heat i[data-l="4"]{background:var(--heat)}
.t3e-landing-heat i[data-f]{visibility:hidden}
.t3e-landing-foot{margin-top:7px;color:var(--muted-foreground);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.t3e-landing[data-compact] .t3e-landing-heat,.t3e-landing[data-compact] .t3e-landing-foot{display:none}
.t3e-landing-models{max-height:184px;overflow:auto}
.t3e-landing-model{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:12px;padding:3px 4px}
.t3e-landing-model span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.t3e-landing-model em{font-style:normal;color:var(--muted-foreground)}
.t3e-pet{position:fixed;z-index:14;background:none;border:0;padding:0;cursor:pointer;line-height:0;image-rendering:pixelated;transition:transform 1.6s linear}
.t3e-pet svg{width:100%;height:100%;overflow:visible}
.t3e-pet[data-motion] svg{animation:t3e-pet-breathe 3s steps(2) infinite}
.t3e-pet[data-motion] .t3e-pet-eyes{animation:t3e-pet-blink 5s steps(1) infinite}
.t3e-pet[data-state=work][data-motion] svg{animation:t3e-pet-hop .6s steps(3) infinite}
.t3e-pet[data-state=jump][data-motion] svg{animation:t3e-pet-jump .5s ease-out 1}
.t3e-pet[data-state=sleep] .t3e-pet-eyes{opacity:0}
.t3e-pet[data-state=sleep]::after{content:"z z";position:absolute;right:-4px;top:-12px;font-size:10px;line-height:1;color:var(--muted-foreground)}
@keyframes t3e-pet-breathe{50%{transform:translateY(1px)}}
@keyframes t3e-pet-blink{0%,94%{opacity:1}95%,100%{opacity:0}}
@keyframes t3e-pet-hop{50%{transform:translateY(-4px)}}
@keyframes t3e-pet-jump{40%{transform:translateY(-14px)}}
@media (prefers-reduced-motion:reduce){.t3e-pet,.t3e-pet *{animation:none!important;transition:none!important}}
.t3e-prefs,.t3e-prefs-extra,[data-workspace-area="settings"] .overflow-y-auto{overflow-anchor:none}
.t3e-prefs{margin-top:24px;font-size:13px}
.t3e-prefs h2{font-size:14px;font-weight:600;margin:0 0 10px;padding:0 4px}
.t3e-cat-block{margin-bottom:14px;scroll-margin-top:104px}
.t3e-cat-head{font-size:12px;font-weight:600;letter-spacing:.02em;color:var(--muted-foreground);margin:14px 0 6px;padding:0 4px}
.t3e-cat-head:first-child{margin-top:0}
.t3e-prefs-box{position:relative;border:1px solid var(--app-theme-border,var(--border));border-radius:calc(var(--radius,.5rem) + 4px);background-color:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 90%,transparent);color:var(--app-theme-text,var(--card-foreground,var(--foreground)));backdrop-filter:blur(10px)}
.t3e-kbd{display:inline-flex;align-items:center;margin-left:6px;padding:1px 5px;font:500 10px/1.3 var(--font-mono,ui-monospace,monospace);color:var(--muted-foreground);border:1px solid var(--border);border-radius:4px;background:color-mix(in srgb,var(--muted,var(--foreground)) 35%,transparent);vertical-align:middle}
.t3e-scene-status{display:inline-block;margin-left:8px;font-size:11px;color:var(--muted-foreground);font-weight:400}
.t3e-prefs-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:11px 16px}
.t3e-prefs-row+.t3e-prefs-row{border-top:1px solid var(--border)}
.t3e-prefs-row[data-disabled]{opacity:.45}
.t3e-prefs-row[data-disabled] button{pointer-events:none}
.t3e-prefs-row>div:first-child{min-width:180px;flex:1}
.t3e-prefs-row small{display:block;color:var(--muted-foreground);font-size:12px}
.t3e-range-wrap{display:inline-flex;align-items:center;gap:8px}
.t3e-range-val{min-width:3.2em;text-align:right;font-variant-numeric:tabular-nums;font-size:12px;color:var(--muted-foreground)}
.t3e-prefs-group{display:flex;flex-wrap:wrap;gap:2px;padding:2px;border:1px solid var(--border);border-radius:8px}
.t3e-nc-hero-title[data-t3e-greet]{font-size:0!important}
.t3e-nc-hero-title[data-t3e-greet]::after{content:attr(data-t3e-greet);font-size:var(--t3e-greet-size)}
.t3e-pet{touch-action:none}
.t3e-rig{position:fixed;z-index:14;height:84px;pointer-events:none}
.t3e-rig[hidden]{display:none}
.t3e-rig *{box-sizing:border-box}
.t3e-rig .ag-v2-mascot-actor{position:absolute;inset:auto auto 0 0;width:96px;height:84px;pointer-events:auto;cursor:grab;touch-action:none;outline:0}
.t3e-rig .ag-v2-mascot-canvas{position:relative;z-index:1;width:96px;height:84px;display:block;image-rendering:pixelated;pointer-events:none}
.t3e-rig .ag-v2-mini-crab-canvas{position:absolute;inset:auto auto 0 0;width:40px;height:32px;image-rendering:pixelated;pointer-events:auto;cursor:grab;touch-action:none}
.t3e-pet-say{position:fixed;z-index:19;max-width:248px;padding:6px 12px;border-radius:14px;border:1px solid color-mix(in srgb,var(--t3e-pet-accent,var(--app-theme-border,var(--border))) 42%,var(--app-theme-border,var(--border)));font-size:12px;font-weight:500;line-height:1.42;letter-spacing:.005em;color:var(--app-theme-text,var(--card-foreground,var(--foreground)));pointer-events:none;user-select:none;background-color:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 96%,#fff 4%);backdrop-filter:blur(14px) saturate(140%);-webkit-backdrop-filter:blur(14px) saturate(140%);box-shadow:inset 0 1px 0 rgba(255,255,255,.72),0 6px 18px color-mix(in srgb,var(--t3e-pet-accent,#0f172a) 16%,rgba(15,23,42,.08)),0 2px 5px rgba(15,23,42,.06);transform-origin:var(--t3e-tail-x,50%) calc(100% + 7px);will-change:transform,opacity}
html.dark .t3e-pet-say{background-color:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 94%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 8px 22px rgba(0,0,0,.42),0 2px 6px rgba(0,0,0,.28)}
.t3e-pet-say::before,.t3e-pet-say::after{content:"";position:absolute;left:var(--t3e-tail-x,50%);width:10px;height:10px;transform:translateX(-50%) rotate(45deg);border-bottom-right-radius:2.5px;pointer-events:none}
.t3e-pet-say::before{bottom:-6px;background:color-mix(in srgb,var(--t3e-pet-accent,var(--app-theme-border,var(--border))) 42%,var(--app-theme-border,var(--border)));z-index:-2}
.t3e-pet-say::after{bottom:-4.5px;background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 96%,#fff 4%);z-index:-1}
html.dark .t3e-pet-say::after{background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 94%,transparent)}
.t3e-pet-say[data-speaker="clawd"]{--t3e-pet-accent:#e0785a}
.t3e-pet-say[data-speaker="cat"]{--t3e-pet-accent:#9b7bf7}
.t3e-pet-say[data-speaker="dragon"]{--t3e-pet-accent:#6da8e8}
.t3e-pet-say[data-speaker="whale"]{--t3e-pet-accent:#3b82f6}
.t3e-pet-say[data-speaker="mini"]{--t3e-pet-accent:#d97706}
.t3e-pet-say[data-mood="celebrate"]{border-color:color-mix(in srgb,#f59e0b 62%,var(--app-theme-border,var(--border)));box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 8px 24px color-mix(in srgb,#f59e0b 26%,rgba(15,23,42,.12))}
.t3e-pet-say[data-mood="worry"]{border-color:color-mix(in srgb,#ef4444 52%,var(--app-theme-border,var(--border)))}
.t3e-pet-say[data-pop="1"]:not([hidden]){animation:t3e-bubble-pop .42s cubic-bezier(.22,1,.36,1) 1,t3e-bubble-float 2.8s ease-in-out .44s infinite}
.t3e-pet-say[data-pop="1"][data-mood="feed"]:not([hidden]),.t3e-pet-say[data-pop="1"][data-mood="excited"]:not([hidden]),.t3e-pet-say[data-pop="1"][data-mood="trick"]:not([hidden]),.t3e-pet-say[data-pop="1"][data-mood="celebrate"]:not([hidden]){animation:t3e-bubble-pop .42s cubic-bezier(.22,1,.36,1) 1,t3e-bubble-wiggle .72s ease-in-out .42s 1,t3e-bubble-float 2.8s ease-in-out 1.15s infinite}
.t3e-pet-say[data-closing="1"]:not([hidden]){animation:t3e-bubble-out .17s ease-in forwards!important}
.t3e-pet-say[data-motion="0"]{animation:none!important}
@keyframes t3e-bubble-pop{0%{opacity:0;transform:translateY(8px) scale(.56,.46)}48%{opacity:1;transform:translateY(-4px) scale(1.06,1.08)}72%{transform:translateY(1.5px) scale(.97,.97)}88%{transform:translateY(-.5px) scale(1.015,1.015)}100%{opacity:1;transform:translateY(0) scale(1,1)}}
@keyframes t3e-bubble-float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-2.5px) rotate(-.35deg)}}
@keyframes t3e-bubble-wiggle{0%,100%{transform:rotate(0deg) scale(1)}20%{transform:rotate(-2.4deg) scale(1.03)}45%{transform:rotate(2.2deg) scale(1.03)}70%{transform:rotate(-1.2deg) scale(1.01)}}
@keyframes t3e-bubble-out{from{opacity:1;transform:translateY(0) scale(1)}to{opacity:0;transform:translateY(6px) scale(.62,.52)}}
.t3e-pet-fx{position:fixed;z-index:20;pointer-events:none;user-select:none;font-size:13px;line-height:1;will-change:transform,opacity;animation:t3e-pet-fx-rise .92s cubic-bezier(.18,.84,.32,1) forwards}
@keyframes t3e-pet-fx-rise{0%{opacity:0;transform:translate(-50%,2px) scale(.55)}18%{opacity:1;transform:translate(calc(-50% + var(--fx-dx,0px)*.35),-10px) scale(1.12)}100%{opacity:0;transform:translate(calc(-50% + var(--fx-dx,0px)),-38px) scale(.86) rotate(var(--fx-rot,0deg))}}
.t3e-pet-paw{position:fixed;z-index:17;width:24px;height:24px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 82%,rgba(255,255,255,.4));background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--background))) 88%,transparent);color:var(--app-theme-text,var(--foreground));backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 3px 10px rgba(15,23,42,.12);font-size:12px;line-height:1;cursor:pointer;opacity:.52;transition:opacity .18s ease,transform .22s cubic-bezier(.22,1,.36,1),border-color .16s ease}
.t3e-pet-paw:hover,.t3e-pet-paw[aria-expanded="true"],.t3e-pet-paw:focus-visible{opacity:1;transform:translateY(-1.5px) scale(1.06);border-color:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 65%,var(--border))}
.t3e-pet-paw[hidden],.t3e-pet-bar[hidden]{display:none}
.t3e-pet-bar{position:fixed;z-index:18;display:inline-flex;align-items:center;gap:4px;padding:4px 6px;border-radius:999px;border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 78%,rgba(255,255,255,.48));background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 94%,#fff 6%);color:var(--app-theme-text,var(--foreground));backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);box-shadow:inset 0 1px 0 rgba(255,255,255,.72),0 10px 28px rgba(15,23,42,.16);transform-origin:bottom right;animation:t3e-bubble-pop .28s cubic-bezier(.22,1,.36,1) 1}
html.dark .t3e-pet-bar{background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 92%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 12px 32px rgba(0,0,0,.48)}
.t3e-pet-bar button{display:inline-flex;align-items:center;gap:3px;font:inherit;font-size:11px;font-weight:500;padding:4px 8px;border-radius:999px;border:1px solid transparent;background:transparent;color:var(--app-theme-text,var(--foreground));cursor:pointer;white-space:nowrap;transition:background .14s ease,transform .14s ease,border-color .14s ease}
.t3e-pet-bar button:hover{background:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 15%,transparent);border-color:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 36%,transparent);transform:translateY(-1px)}
.t3e-pet-bar button:active{transform:scale(.95)}
.t3e-pet-badge{font-size:10px;padding:0 4px;border-radius:999px;background:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 18%,transparent);color:var(--app-theme-accent,var(--primary));font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.t3e-pet-say,.t3e-pet-say::before,.t3e-pet-say::after,.t3e-pet-fx,.t3e-pet-bar,.t3e-pet-paw{animation:none!important;transition:none!important}}
.t3e-prefs input[type=text]{font:inherit;color:var(--foreground);background:transparent;border:1px solid var(--border);border-radius:8px;padding:4px 10px;width:180px}
.t3e-prefs input[type=color]{width:34px;height:26px;padding:0;border:1px solid var(--border);border-radius:6px;background:transparent;cursor:pointer;vertical-align:middle}
.t3e-prefs-reset{margin-top:8px;text-align:right}
.t3e-prefs-pet{display:inline-block;width:36px;height:21px;vertical-align:middle;margin-right:10px}
.t3e-prefs select{font:inherit;color:var(--foreground);background:var(--popover,var(--background));border:1px solid var(--border);border-radius:8px;padding:4px 10px;max-width:220px}
.t3e-prefs-row[data-cond-hidden="1"]{display:none!important}
.t3e-prefs-toolbar{position:sticky;top:10px;z-index:12;display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:10px;margin:0 0 16px;padding:6px 8px 6px 10px;border-radius:999px;font-family:inherit;color:var(--app-theme-text,var(--card-foreground,var(--foreground)));box-sizing:border-box;background:linear-gradient(180deg,rgba(255,255,255,.68) 0%,color-mix(in srgb,var(--app-theme-surface-raised,var(--card,#ffffff)) 48%,transparent) 100%);backdrop-filter:blur(28px) saturate(190%) brightness(1.03);-webkit-backdrop-filter:blur(28px) saturate(190%) brightness(1.03);border:1px solid rgba(255,255,255,.78);box-shadow:inset 0 1px 0 rgba(255,255,255,.92),inset 0 -1px 0 rgba(255,255,255,.32),0 8px 28px rgba(15,23,42,.08),0 1px 4px rgba(15,23,42,.05);transition:box-shadow 200ms ease,border-color 200ms ease}
html.dark .t3e-prefs-toolbar{background:linear-gradient(180deg,rgba(255,255,255,.11) 0%,color-mix(in srgb,var(--app-theme-surface-raised,var(--card,#111318)) 54%,transparent) 100%);backdrop-filter:blur(28px) saturate(180%) brightness(1.08);-webkit-backdrop-filter:blur(28px) saturate(180%) brightness(1.08);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 -1px 0 rgba(255,255,255,.04),0 12px 34px rgba(0,0,0,.44)}
.t3e-prefs-toolbar *{box-sizing:border-box}
.t3e-prefs-cats{display:flex;flex:1 1 auto;min-width:0;align-items:center;flex-wrap:nowrap;overflow-x:auto;gap:3px;scrollbar-width:none;-ms-overflow-style:none}
.t3e-prefs-cats::-webkit-scrollbar{display:none}
.t3e-prefs-cats button{flex:0 0 auto;white-space:nowrap;font:inherit;font-size:11.5px;font-weight:500;padding:5px 11px;border-radius:999px;border:1px solid transparent;background:transparent;color:var(--muted-foreground);cursor:pointer;transition:background 150ms ease,color 150ms ease,border-color 150ms ease,box-shadow 150ms ease}
.t3e-prefs-cats button:hover{color:var(--foreground);background:color-mix(in srgb,var(--foreground) 7%,transparent)}
.t3e-prefs-cats button[aria-pressed=true]{color:var(--app-theme-text,var(--foreground));border-color:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 55%,transparent);background:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 18%,color-mix(in srgb,#fff 45%,transparent));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 1px 4px color-mix(in srgb,var(--app-theme-accent,var(--primary)) 22%,transparent)}
html.dark .t3e-prefs-cats button[aria-pressed=true]{background:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 24%,rgba(255,255,255,.08));box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 1px 6px color-mix(in srgb,var(--app-theme-accent,var(--primary)) 28%,transparent)}
.t3e-search-wrap{position:relative;flex:0 0 auto;display:inline-flex;align-items:center;border-radius:999px;background:rgba(255,255,255,.52);border:1px solid rgba(255,255,255,.68);box-shadow:inset 0 1px 2px rgba(15,23,42,.06),inset 0 -1px 0 rgba(255,255,255,.5);padding:0 8px 0 10px;height:30px;transition:width 220ms cubic-bezier(.22,1,.36,1),border-color 160ms ease,box-shadow 160ms ease}
html.dark .t3e-search-wrap{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 2px rgba(0,0,0,.28),inset 0 -1px 0 rgba(255,255,255,.08)}
.t3e-search-wrap:focus-within{border-color:color-mix(in srgb,var(--primary) 62%,transparent);box-shadow:0 0 0 2px color-mix(in srgb,var(--primary) 20%,transparent),inset 0 1px 0 rgba(255,255,255,.45)}
.t3e-search-ico{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;color:var(--muted-foreground);pointer-events:none;flex:none;margin-right:6px}
.t3e-prefs-toolbar input[type=search]{width:142px;min-width:0;height:100%;font:inherit;font-size:12px;color:var(--foreground);background:transparent;border:0;border-radius:999px;padding:0;outline:0;box-shadow:none;-webkit-appearance:none;appearance:none;transition:width 220ms cubic-bezier(.22,1,.36,1)}
.t3e-prefs-toolbar input[type=search]::-webkit-search-cancel-button,.t3e-prefs-toolbar input[type=search]::-webkit-search-decoration{display:none}
.t3e-prefs-toolbar input[type=search]:focus{width:206px}
.t3e-prefs-toolbar input[type=search]::placeholder{color:var(--muted-foreground)}
.t3e-search-clr{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;margin-left:4px;padding:0;border:0;border-radius:999px;background:color-mix(in srgb,var(--foreground) 12%,transparent);color:var(--foreground);font-size:12px;line-height:1;cursor:pointer;flex:none}
.t3e-search-clr[hidden]{display:none}
@media (max-width:720px){.t3e-prefs-toolbar{flex-wrap:wrap;border-radius:20px;padding:8px}.t3e-search-wrap{width:100%}.t3e-prefs-toolbar input[type=search],.t3e-prefs-toolbar input[type=search]:focus{width:100%;flex:1}}
[data-t3e-prism-only="1"] > :not(.t3e-prefs):not(.t3e-prefs-toolbar){display:none!important}
[data-t3e-prism-only="1"] .t3e-prefs:not(.t3e-prefs-extra){margin-top:0!important}
[data-t3e-prism-nav="1"] button[data-active="true"]{background:var(--sidebar-row-active,color-mix(in srgb,var(--primary) 15%,transparent))!important;color:var(--sidebar-foreground,var(--foreground))!important;font-weight:600}
[data-t3e-prism-sidebar-active] button:is([aria-current="page"],[data-active="true"]):not([data-t3e-prism-nav-btn]){background:transparent!important;background-image:none!important;font-weight:400!important;box-shadow:none!important}
[data-t3e-prism-sidebar-active] button:is([aria-current="page"],[data-active="true"]):not([data-t3e-prism-nav-btn])::before{opacity:0!important}
[data-t3e-prism-nav-btn]{position:relative}
[data-t3e-prism-nav-btn][data-t3e-update-dot="1"]::after{content:"";position:absolute;top:50%;right:10px;width:6px;height:6px;border-radius:999px;background:var(--app-theme-accent,var(--primary,#3b82f6));transform:translateY(-50%);box-shadow:0 0 0 2px color-mix(in srgb,var(--app-theme-accent,var(--primary,#3b82f6)) 24%,transparent)}
.t3e-upd-meta{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted-foreground)}
.t3e-upd-pill{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:500;background:color-mix(in srgb,var(--foreground) 8%,transparent);color:var(--foreground)}
.t3e-upd-pill[data-kind="ready"],.t3e-upd-pill[data-kind="new"]{background:color-mix(in srgb,var(--app-theme-accent,var(--primary,#3b82f6)) 18%,transparent);color:var(--app-theme-accent,var(--primary,#3b82f6))}
.t3e-upd-link{display:inline-flex;align-items:center;padding:4px 9px;border-radius:calc(var(--radius,.5rem) - 2px);border:1px solid var(--border);font-size:12px;color:var(--foreground);text-decoration:none}
.t3e-upd-link:hover{background:color-mix(in srgb,var(--foreground) 8%,transparent)}
.t3e-prefs-row[hidden],.t3e-cat-block[hidden],.t3e-store-wrap[hidden],.t3e-prefs-toolbar[hidden]{display:none!important}
`;

const T3_PET_HABITAT_OPTIONS = Object.freeze([
  ["auto","Auto (by time)","自动（随昼夜）"],
  ["campfire","Campfire","篝火"],
  ["lantern","Lantern","灯笼"],
  ["lamp","Desk lamp","台灯"],
  ["candle","Candle","蜡烛"],
  ["crystal","Crystal","水晶"],
  ["starjar","Star jar","星瓶"],
  ["coffee","Coffee mug","咖啡杯"],
  ["cactus","Cactus","仙人掌"],
  ["books","Mini books","迷你书堆"],
  ["vinyl","Vinyl record","黑胶唱片"],
  ["hourglass","Hourglass","沙漏"],
]);
const T3_PREF_ROWS = [
  ["lang","Language","语言","For Prism UI, card, pet and settings (11 languages)","Prism 界面、卡片、桌宠与设置的语言（11 种语言）","langSelect"],
  ["greeting","New chat greeting","新会话问候语","By time of day, with your name","按时间问好，带上你的称呼",[["default","Original","原样"],["time","By time","按时间"],["off","Hidden","隐藏"]]],
  ["name","Your name","你的称呼","Used in the greeting and by the pet","用在问候语和桌宠对话里","text"],
  ["card","New chat stats card","新会话统计卡片","Activity on this computer","这台电脑上的使用记录",[[true,"On","开"],[false,"Off","关"]]],
  ["range","Default range","默认时间范围","","",[["all","All","全部"],["30d","30d","30天"],["7d","7d","7天"]]],
  ["heat","Heatmap color","热力图颜色","Theme follows your current theme","“主题”跟随当前主题色",[["theme","Theme","主题"],["blue","Blue","蓝"],["green","Green","绿"],["orange","Orange","橙"],["purple","Purple","紫"]]],
  ["heatmap","Heatmap","热力图","","",[[true,"On","开"],[false,"Off","关"]]],
  ["footer","Footer line","卡片底部说明","","",[[true,"On","开"],[false,"Off","关"]]],
  ["pet","Desk pet","桌宠","Drag it along the message box; click to hear from it","可以沿输入框拖动，点一下会说话",[[true,"On","开"],[false,"Off","关"]]],
  ["companions","Companions","伙伴","From Obsidian Prism by @RMvdesi (GPL-3.0). Drag them along the message box.","来自 @RMvdesi 的 Obsidian Prism（GPL-3.0）。可以沿输入框拖动",[["crab","Clawd + Cat","螃蟹和猫"],["r:c1","Clawd","螃蟹"],["r:k1","Cat","猫"],["r:d1","Dragon","龙"],["r:w1","Whale","鲸鱼"],["quad","All four","四只"],["quad-minis","Four + minis","四只加小螃蟹"],["pixel","Simple","简约像素"]]],
  ["petKind","Character","形象","","",[["crab","Crab","螃蟹"],["cat","Cat","猫"],["dog","Dog","狗"],["bunny","Bunny","兔子"],["penguin","Penguin","企鹅"],["ghost","Ghost","幽灵"],["robot","Robot","机器人"]]],
  ["petName","Pet name","桌宠名字","","","text"],
  ["petTalk","Speech bubbles","桌宠说话","","",[[true,"On","开"],[false,"Off","关"]]],
  ["petTalkRate","Speech frequency","说话频次","How often the pet speaks while bubbles are on","开启气泡时桌宠多久说一句",[["often","Often","活跃"],["normal","Normal","适中"],["quiet","Quiet","安静"]]],
  ["petColor","Pet color","桌宠颜色","","",[["theme","Theme","主题"],["coral","Coral","珊瑚"],["blue","Blue","蓝"],["green","Green","绿"],["gray","Gray","灰"],["custom","Custom","自定义"]]],
  ["petSize","Size","大小","","",[["s","S","小"],["m","M","中"],["l","L","大"]]],
  ["petMotion","Animation","动画","Also off when the system reduces motion","系统开启“减弱动态效果”时也会关闭",[[true,"On","开"],[false,"Off","关"]]],
  ["petHabitat","Habitat prop","桌面摆件","Desk prop beside companions (Auto follows time of day)","伙伴身旁的桌面小摆件（“自动”随昼夜切换）","habitatSelect"],
  ["petWinter","Winter outfit","冬日装扮","Santa hat & scarf for Clawd","螃蟹的冬日圣诞帽与围巾",[["auto","Auto","自动"],["on","On","开启"],["off","Off","关闭"]]],
  ["petDock","Pet action pill","桌宠互动浮钮","Show a subtle paw button on the composer corner to feed & play (Alt+Shift+C)","在输入框右上角显示小巧互动按钮，随时喂食、看才艺与开图鉴（Alt+Shift+C）",[[true,"On","开"],[false,"Off","关"]]],
  ["petWhere","Show pet in","桌宠显示在","","",[["all","All chats","所有会话"],["new","New chat only","仅新会话"]]],
];

export function t3StartLanding(win = globalThis.window) {
  const doc = win?.document;
  if (!doc?.body || win.__t3ePrismLanding) return null;
  win.__t3ePrismLanding = true;
  let settings, stats = null, fetchedAt = 0, busy = false, tab = "overview", range = null, drawn = "";
  let lastInput = Date.now(), jumpUntil = 0, walkAt = 0, walk = 0;
  let drag = null, sayUntil = 0, sayIndex = 0;
  const load = () => { try { settings = t3LandingSettings(win.localStorage.getItem(T3_LANDING_KEY)); } catch { settings = t3LandingSettings(); } };
  load();
  const lang = () => t3ResolveLang(settings.lang, doc.documentElement?.lang, win.navigator?.language);
  const zh = () => lang().startsWith("zh");
  const tr = (key, fb) => t3Tr(lang(), key, fb);
  const t = (en,cn) => zh() ? cn : en;
  let prismTabActive = false;
  let prismNavPendingUntil = 0, selfClickingApp = false;
  let settingsFilter = "";
  let settingsCat = "all";
  let scrollLockUntil = 0, pendingPrismReset = false, spyScroller = null, spyRaf = 0, toolbarHost = null, toolbarEl = null, lastFilterSig = "";
  const el = (tag,cls,text) => { const n = doc.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const save = (key,value) => {
    const changed = settings[key] !== value;
    settings = { ...settings, [key]:value };
    try { win.localStorage.setItem(T3_LANDING_KEY, JSON.stringify(settings)); } catch {}
    // A speech-rate pick is answered by the pet once it is visible again.
    if (key === "petTalkRate" && changed && settings.petTalk) { try { win.sessionStorage.setItem(T3_TALK_FEEDBACK_KEY, settings.petTalkRate); } catch {} }
    if (key === "range") range = null;
    drawn = ""; tick();
  };
  const button = (label,pressed,onClick) => {
    const b = el("button","",label); b.type = "button";
    b.setAttribute("aria-pressed",String(pressed)); b.addEventListener("click",onClick); return b;
  };
  const style = el("style"); style.textContent = T3_LANDING_CSS; doc.head.appendChild(style);
  const card = el("section","t3e-landing"); card.setAttribute("aria-label","Usage overview");
  const pet = el("button","t3e-pet"); pet.type = "button";
  const bubble = el("div","t3e-pet-say"); bubble.setAttribute("role","status");
  const petPaw = el("button","t3e-pet-paw","🐾"); petPaw.type = "button"; petPaw.hidden = true;
  petPaw.setAttribute("aria-label","Pet actions"); petPaw.setAttribute("aria-expanded","false");
  const petBar = el("div","t3e-pet-bar"); petBar.setAttribute("role","toolbar"); petBar.hidden = true;
  let nextSpeech = 0, lastActor = null, lastSpeakerKind = "", wasBusy = false, justDone = false, lastLine = "", lastTalkRate = settings.petTalkRate;
  let bubbleRaf = 0, bubbleCloseTimer = 0, banterTimer = 0, popFlipTimer = 0, dragCheckTimer = 0, errorClearTimer = 0;
  let lastModelLabel = "", lastTypeChimeAt = 0, lastSlashChimeAt = 0, lastCopyChimeAt = 0, lastModelChimeAt = 0, lastSendChimeAt = 0, lastRubAt = 0, lastPokeClickAt = 0, lastPokeActorId = "";
  let activeCamp = "claude", lastAppliedHabitat = "", wasYielding = false, lastVialBubbleAt = 0, lastDiffBlockCount = 0, turnHasError = false;
  let lastSlashKey = "", lastSlashKeyAt = 0, lastRippleAt = 0, lastRimMoveAt = 0, lastBondToastAt = 0, trickIdx = 0, petBarOpen = false, petBarLang = "", petBarSig = "";
  const fxNodes = new Set();
  const pokeCombos = new Map();
  const rubState = new Map();
  const actorDragState = new Map();
  const spoke = [];
  const speechRate = () => T3_PET_SPEECH[settings.petTalkRate] || T3_PET_SPEECH.normal;
  const actorKindOf = node => {
    if (!node) return "";
    if (node.classList?.contains?.("ag-v2-mini-crab-canvas")) return "mini";
    const id = String(node.getAttribute?.("data-mascot-id") || "").toLowerCase();
    if (id.startsWith("clawd")) return "clawd";
    if (id.startsWith("cat")) return "cat";
    if (id.startsWith("dragon")) return "dragon";
    if (id.startsWith("whale")) return "whale";
    return settings.petKind || "";
  };
  const cancelBanter = () => {
    if (banterTimer) { win.clearTimeout?.(banterTimer); banterTimer = 0; }
  };
  const stopBubbleFollow = () => {
    if (bubbleRaf) { win.cancelAnimationFrame?.(bubbleRaf); bubbleRaf = 0; }
  };
  const positionBubble = () => {
    if (bubble.hidden) return;
    const anchorEl = lastActor?.isConnected ? lastActor : null;
    if (!anchorEl) { hideBubble(true); return; }
    const pos = t3MeasureSpriteAnchor(anchorEl, lastSpeakerKind);
    if (!pos) return;
    const bw = bubble.offsetWidth || 120;
    const bh = bubble.offsetHeight || 30;
    const left = Math.round(Math.max(8, Math.min(win.innerWidth - bw - 8, pos.centerX - bw / 2)));
    let top = Math.round(Math.max(8, pos.headY - bh - 9));
    if (!petBar.hidden) {
      top = t3AvoidPetBarOverlap({ left, top, width: bw, height: bh }, petBar.getBoundingClientRect?.(), 10);
    }
    const tailX = Math.round(Math.max(14, Math.min(bw - 14, pos.centerX - left)));
    bubble.style.left = left + "px";
    bubble.style.top = top + "px";
    bubble.style.setProperty?.("--t3e-tail-x", tailX + "px");
  };
  const stepBubbleFollow = () => {
    bubbleRaf = 0;
    if (bubble.hidden || doc.hidden) return;
    positionBubble();
    bubbleRaf = win.requestAnimationFrame?.(stepBubbleFollow) ?? 0;
  };
  const startBubbleFollow = () => {
    if (!bubbleRaf && !bubble.hidden && typeof win.requestAnimationFrame === "function") {
      bubbleRaf = win.requestAnimationFrame(stepBubbleFollow);
    }
  };
  const hideBubble = (immediate = false) => {
    cancelBanter();
    if (immediate || !settings.petMotion || bubble.hidden) {
      if (bubbleCloseTimer) { win.clearTimeout?.(bubbleCloseTimer); bubbleCloseTimer = 0; }
      stopBubbleFollow();
      bubble.removeAttribute("data-closing");
      bubble.hidden = true;
      return;
    }
    if (bubble.getAttribute("data-closing") === "1") return;
    bubble.setAttribute("data-closing", "1");
    bubbleCloseTimer = win.setTimeout(() => {
      bubbleCloseTimer = 0;
      stopBubbleFollow();
      bubble.removeAttribute("data-closing");
      bubble.hidden = true;
    }, 175);
  };
  const restartBubblePop = (mood = "") => {
    const motionOn = Boolean(settings.petMotion && !win.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    bubble.setAttribute("data-motion", motionOn ? "1" : "0");
    if (mood) bubble.setAttribute("data-mood", mood);
    else bubble.removeAttribute("data-mood");
    bubble.removeAttribute("data-closing");
    if (bubbleCloseTimer) { win.clearTimeout?.(bubbleCloseTimer); bubbleCloseTimer = 0; }
    if (popFlipTimer) { win.clearTimeout?.(popFlipTimer); popFlipTimer = 0; }
    bubble.removeAttribute("data-pop");
    if (motionOn) {
      void bubble.offsetWidth;
      bubble.setAttribute("data-pop", "1");
    }
  };
  // A new rate is acknowledged once: either it changed on this page or the pick
  // was made on the settings page and is waiting in sessionStorage.
  const takeRateFeedback = () => {
    const changed = settings.petTalkRate !== lastTalkRate;
    lastTalkRate = settings.petTalkRate;
    try {
      if (win.sessionStorage.getItem(T3_TALK_FEEDBACK_KEY) === settings.petTalkRate) {
        win.sessionStorage.removeItem(T3_TALK_FEEDBACK_KEY);
        return Boolean(settings.petTalkRate && settings.petTalk);
      }
    } catch {}
    return changed && settings.petTalk;
  };
  const pickSlotLines = slot => zh() ? slot.zh : slot.en;
  const timeSlotKey = nowMs => {
    const h = new Date(nowMs).getHours();
    return h < 5 || h >= 23 ? "lateNight" : h < 12 ? "morning" : h < 18 ? "afternoon" : "evening";
  };
  const showDirectLine = (anchor, text, now, mood = "", holdMs = 0) => {
    if (!settings.petTalk || !anchor) return;
    const cleaned = t3CleanPetLine(text);
    if (!cleaned) return;
    const kind = actorKindOf(anchor);
    spoke.push(cleaned); while (spoke.length > 12) spoke.shift();
    lastLine = cleaned;
    sayIndex++;
    lastActor = anchor;
    lastSpeakerKind = kind;
    bubble.textContent = cleaned;
    if (kind) bubble.setAttribute("data-speaker", kind);
    else bubble.removeAttribute("data-speaker");
    bubble.hidden = false;
    restartBubblePop(mood);
    positionBubble();
    startBubbleFollow();
    const rate = speechRate();
    sayUntil = now + (holdMs || rate.visibleMs);
    nextSpeech = Math.max(nextSpeech, now + rate.everyMs + Math.floor(Math.random()*rate.jitterMs));
  };
  const spawnPetFx = (anchorEl, glyphs, kind = "") => {
    if (!anchorEl || !Array.isArray(glyphs) || !glyphs.length || !settings.petMotion || win.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const pos = t3MeasureSpriteAnchor(anchorEl, kind || actorKindOf(anchorEl));
    if (!pos) return;
    while (fxNodes.size > 12) {
      const oldest = fxNodes.values().next().value;
      if (!oldest) break;
      fxNodes.delete(oldest);
      oldest.remove?.();
    }
    const items = glyphs.slice(0, 4);
    items.forEach((glyph, idx) => {
      const n = el("span", "t3e-pet-fx", glyph);
      const spread = items.length > 1 ? (idx - (items.length - 1) / 2) * 18 : 0;
      const dx = Math.round(spread + (Math.random() - 0.5) * 12);
      const rot = Math.round((Math.random() - 0.5) * 32);
      n.style.left = Math.round(pos.centerX + spread * 0.45) + "px";
      n.style.top = Math.round(Math.max(12, pos.headY - 4)) + "px";
      n.style.animationDelay = (idx * 55) + "ms";
      n.style.setProperty?.("--fx-dx", dx + "px");
      n.style.setProperty?.("--fx-rot", rot + "deg");
      fxNodes.add(n);
      doc.body.append(n);
      win.setTimeout?.(() => { fxNodes.delete(n); n.remove?.(); }, 1050 + idx * 60);
    });
  };
  const readCodexCounts = () => {
    const bc = typeof t3PrismBondCore !== "undefined" ? t3PrismBondCore : globalThis.__agPrismMascotBond;
    try {
      const snap = bc?.readSnapshot?.(win);
      const unlocked = Object.values(snap?.codex || {}).filter(v => (v?.n || 0) > 0 || (v?.p?.length || 0) > 0).length;
      return { unlocked, total: 18 };
    } catch { return { unlocked: 0, total: 18 }; }
  };
  const refreshCodexBadges = () => {
    const { unlocked, total } = readCodexCounts();
    const label = `${unlocked}/${total}`;
    for (const badge of doc.querySelectorAll(".t3e-pet-badge")) {
      if (badge.textContent !== label) badge.textContent = label;
    }
  };
  const say = (actor, now, working, why, extra = null) => {
    if (!settings.petTalk) return;
    const anchor = typeof actor === "function" ? actor() : actor;
    const kind = actorKindOf(anchor);
    const personaPool = T3_PET_INTERACT.persona[kind] ? pickSlotLines(T3_PET_INTERACT.persona[kind]) : [];
    const side = pickSlotLines;
    let text = "", mood = "", startBanter = false, fx = null;
    if (why === "poke") {
      const usePersona = personaPool.length && Math.random() < 0.45;
      text = t3PetPick(usePersona ? personaPool : side(T3_PET_CHAT.poke), spoke);
    } else if (why === "pokeCombo") { text = t3PetPick(side(T3_PET_INTERACT.pokeCombo), spoke); mood = "excited"; fx = ["✨","♪"]; }
    else if (why === "doubleClick") { text = t3PetPick(side(T3_PET_INTERACT.doubleClick), spoke); mood = "trick"; fx = ["✨","★"]; }
    else if (why === "rub") { text = t3PetPick(side(T3_PET_INTERACT.rub), spoke); mood = "cozy"; fx = ["♥","♪"]; }
    else if (why === "feedDonut") { text = t3PetPick(side(T3_PET_INTERACT.feedDonut), spoke); mood = "feed"; fx = ["🍩","♥","✨"]; }
    else if (why === "feedCoffee") { text = t3PetPick(side(T3_PET_INTERACT.feedCoffee), spoke); mood = "feed"; fx = ["☕","⚡","✨"]; }
    else if (why === "toss") { text = t3PetPick(side(T3_PET_INTERACT.toss), spoke); mood = "excited"; }
    else if (why === "stack") { text = t3PetPick(side(T3_PET_INTERACT.stack), spoke); mood = "trick"; fx = ["★","✨"]; }
    else if (why === "trickShow") { text = t3PetPick(side(T3_PET_INTERACT.trickShow), spoke); mood = "trick"; fx = ["✨","★"]; }
    else if (why === "campSwitch") { text = t3PetPick(side(T3_PET_INTERACT.campSwitch), spoke); mood = "excited"; fx = ["✨","★"]; }
    else if (why === "vialHigh") { text = t3PetPick(side(T3_PET_INTERACT.vialHigh), spoke); mood = "worry"; }
    else if (why === "errorComfort") { text = t3PetPick(side(T3_PET_INTERACT.errorComfort), spoke); mood = "cozy"; }
    else if (why === "doze") { text = t3PetPick(side(T3_PET_INTERACT.doze), spoke); mood = "cozy"; }
    else if (why === "wakeUp") { text = t3PetPick(side(T3_PET_INTERACT.wakeUp), spoke); mood = "excited"; fx = ["✨"]; }
    else if (why === "habitat") {
      const propLabel = extra?.label ? (extra.label + " · ") : "";
      text = propLabel + t3PetPick(side(T3_PET_INTERACT.habitat), spoke); mood = "cozy"; fx = ["✨"];
    } else if (why === "mini") {
      const miniPool = side(T3_PET_INTERACT.mini).concat(side(T3_PET_INTERACT.persona.mini));
      text = t3PetPick(miniPool, spoke); mood = "excited"; fx = ["★"];
    } else if (why === "typingQ") text = t3PetPick(side(T3_PET_INTERACT.typingQ), spoke);
    else if (why === "typingBang") { text = t3PetPick(side(T3_PET_INTERACT.typingBang), spoke); mood = "excited"; }
    else if (why === "slashCmd") {
      const scSlot = extra?.cmd && T3_PET_INTERACT.slashMap?.[extra.cmd];
      text = t3PetPick(side(scSlot || T3_PET_INTERACT.slashCmd), spoke);
      mood = scSlot ? "excited" : "";
    } else if (why === "send") { text = t3PetPick(side(T3_PET_INTERACT.send), spoke); mood = "excited"; }
    else if (why === "copied") text = t3PetPick(side(T3_PET_INTERACT.copied), spoke);
    else if (why === "modelShift") text = t3PetPick(side(T3_PET_INTERACT.modelShift), spoke);
    else if (why === "rate") text = t3PetPick(side(T3_PET_CHAT.rate[settings.petTalkRate] || T3_PET_CHAT.rate.normal), spoke);
    else if (why === "done") { text = t3PetPick(side(T3_PET_CHAT.done), spoke); mood = "excited"; fx = ["✨"]; }
    else if (why === "busy") text = t3PetPick(side(T3_PET_CHAT.busy), spoke);
    else {
      const peers = rigHost && !rigHost.hidden ? [...rigHost.querySelectorAll(".ag-v2-mascot-actor")] : [];
      if (!working && peers.length >= 2 && Math.random() < 0.22) {
        const pairList = pickSlotLines(T3_PET_INTERACT.banter);
        const pair = pairList[Math.floor(Math.random() * pairList.length)];
        if (Array.isArray(pair) && pair.length >= 2) {
          const idxA = sayIndex % peers.length;
          const actorA = peers[idxA], actorB = peers[(idxA + 1) % peers.length];
          showDirectLine(actorA, pair[0], now, "", 3200);
          cancelBanter();
          banterTimer = win.setTimeout(() => {
            banterTimer = 0;
            if (!settings.petTalk || !actorB.isConnected || rigHost?.hidden) return;
            showDirectLine(actorB, pair[1], Date.now(), "cozy", 4200);
          }, 2800);
          startBanter = true;
        }
      }
      if (!startBanter) {
        const tKey = timeSlotKey(now);
        const pool = t3PetLines(stats,settings,zh(),new Date(now))
          .concat(side(T3_PET_CHAT.ambient))
          .concat(side(T3_PET_INTERACT.time[tKey]))
          .concat(personaPool);
        text = t3PetPick(pool, spoke);
      }
    }
    if (startBanter || !text) return;
    cancelBanter();
    const targetEl = anchor || lastActor;
    if (fx && targetEl) spawnPetFx(targetEl, fx, kind);
    showDirectLine(targetEl, text, now, mood);
  };
  const countDiffBlocks = () => doc.querySelectorAll('[data-diff-line-type],[data-line-type],.t3e-diff-bar').length;
  const detectTurnError = () => {
    const scope = [...doc.querySelectorAll('[data-message-role="assistant"]')].at(-1) || doc.querySelector('[data-chat-composer-form]');
    if (!scope) return false;
    return [...scope.querySelectorAll('[role="alert"],[data-turn-error]')].some(n => {
      if (n.closest?.(".t3e-pet-say")) return false;
      const r = n.getBoundingClientRect?.();
      return Boolean(r && r.width > 0 && r.height > 0 && String(n.textContent || "").trim());
    });
  };
  const updateSpeech = (actor, working, force, why, extra = null) => {
    const now = Date.now();
    const rate = speechRate();
    const anchor = typeof actor === "function" ? actor() : actor;
    if (!settings.petTalk || !anchor) {
      hideBubble(true);
      if (!settings.petTalk) { nextSpeech = sayUntil = 0; lastActor = null; lastSpeakerKind = ""; wasBusy = false; justDone = false; lastLine = ""; spoke.length = 0; }
      else if (nextSpeech) nextSpeech = Math.min(nextSpeech, now + rate.firstMs);
      return;
    }
    if (!nextSpeech) nextSpeech = now + rate.firstMs;
    const wasWorking = wasBusy;
    wasBusy = working;
    if (!wasWorking && working) {
      lastDiffBlockCount = countDiffBlocks();
      turnHasError = false;
      if (errorClearTimer) { win.clearTimeout?.(errorClearTimer); errorClearTimer = 0; }
    }
    if (wasWorking && !working) {
      if (detectTurnError()) {
        turnHasError = true;
        if (errorClearTimer) win.clearTimeout?.(errorClearTimer);
        errorClearTimer = win.setTimeout?.(() => { errorClearTimer = 0; turnHasError = false; }, 8000) ?? 0;
        justDone = "error";
        try { rig?.notify?.("streamDone", { error: true }); } catch {}
      } else {
        turnHasError = false;
        justDone = "done";
        try {
          rig?.notify?.("streamDone", { error: false });
          rig?.notify?.("aura-complete");
          if (countDiffBlocks() > lastDiffBlockCount) rig?.notify?.("files-changed");
        } catch {}
      }
    }
    if (force) { cancelBanter(); say(actor,now,working,why || "poke",extra); justDone = false; }
    else if (justDone && now >= sayUntil) { say(actor,now,working,justDone === "error" ? "errorComfort" : "done"); justDone = false; }
    else if (now >= nextSpeech || (!wasWorking && working && now >= sayUntil + 600)) say(actor,now,working,!wasWorking && working ? "busy" : "");
    if (now >= sayUntil) { hideBubble(false); return; }
    positionBubble();
    startBubbleFollow();
  };
  const pokePixel = (why = "poke", extra = null) => {
    lastInput = Date.now(); jumpUntil = lastInput+550;
    if (settings.petTalk) { refresh(); updateSpeech(pet,false,true,why,extra); }
    tick();
  };
  const triggerActorSpeech = (actorEl, why, extra = null) => {
    if (!actorEl || !settings.petTalk) return;
    lastInput = Date.now();
    refresh();
    updateSpeech(actorEl, false, true, why, extra);
  };
  const handlePixelPokeClick = () => {
    const now = Date.now();
    const isDbl = lastPokeActorId === "__pixel" && now - lastPokeClickAt <= 320;
    lastPokeClickAt = now; lastPokeActorId = "__pixel";
    if (isDbl) { pokePixel("doubleClick"); return; }
    const rec = pokeCombos.get("__pixel") || { count: 0, at: 0 };
    rec.count = now - rec.at < 2400 ? rec.count + 1 : 1;
    rec.at = now; pokeCombos.set("__pixel", rec);
    pokePixel(rec.count >= 3 ? "pokeCombo" : "poke");
  };
  pet.addEventListener("pointerdown",e => {
    if (e.altKey || e.shiftKey) { pokePixel("feedCoffee"); e.preventDefault(); return; }
    drag = { x:e.clientX, moved:false, pos:settings.petPos }; pet.setPointerCapture?.(e.pointerId);
  });
  pet.addEventListener("pointermove",e => {
    if (e.buttons === 0 && !drag) {
      const now = Date.now();
      const rs = rubState.get("__pixel") || { x: e.clientX, dir: 0, flips: 0, at: now };
      const dx = e.clientX - rs.x;
      if (Math.abs(dx) > 4) {
        const nd = dx > 0 ? 1 : -1;
        if (rs.dir && nd !== rs.dir) rs.flips = now - rs.at < 750 ? rs.flips + 1 : 1;
        rs.dir = nd; rs.x = e.clientX; rs.at = now; rubState.set("__pixel", rs);
        if (rs.flips >= 3 && now - lastRubAt > 5000) { lastRubAt = now; rs.flips = 0; pokePixel("rub"); }
      }
      return;
    }
    if (!drag || (!drag.moved && Math.abs(e.clientX-drag.x) < 5)) return;
    drag.moved = true;
    const form = doc.querySelector("[data-chat-composer-form]");
    const r = (form?.closest('[data-slot="composer-shell"]') ?? form)?.getBoundingClientRect();
    if (!r) return;
    const w = pet.offsetWidth;
    drag.pos = Math.min(1,Math.max(0,(e.clientX - r.left - w/2)/Math.max(1,r.width-w)));
    tick();
  });
  pet.addEventListener("contextmenu", e => { e.preventDefault(); pokePixel("feedDonut"); });
  const drop = () => { if (drag?.moved) { const pos = drag.pos; drag.done = true; save("petPos",pos); pokePixel("toss"); } };
  pet.addEventListener("pointerup",drop);
  pet.addEventListener("pointercancel",() => { drag = null; tick(); });
  // A click follows every pointer release; only an unmoved one is a poke.
  pet.addEventListener("click",e => {
    const moved = drag?.moved; drag = null;
    if (e.altKey || e.shiftKey) return;
    if (!moved) handlePixelPokeClick(); else tick();
  });
  const trim = el("style"); doc.head.appendChild(trim);
  let trimAt = 0;
  card.hidden = pet.hidden = bubble.hidden = petPaw.hidden = petBar.hidden = true;
  doc.body.append(card,pet,bubble,petPaw,petBar);

  const timeout = ms => win.AbortSignal?.timeout?.(ms);
  const refresh = async () => {
    if (busy || Date.now() - fetchedAt < 60000) return;
    if (!["t3code://app","http://127.0.0.1:3773","http://localhost:3773"].includes(win.location.protocol+"//"+win.location.host)) return;
    busy = true;
    try {
      const env = await (await win.fetch("/.well-known/t3/environment",{cache:"no-store",signal:timeout(3500)})).json()
        .catch(() => null);
      const rawSeg = t3RoutePath(win).split("/")[1] || "";
      const envId = env?.environmentId || (rawSeg && rawSeg !== "draft" ? rawSeg : "*");
      const r = await win.fetch("http://127.0.0.1:18482/activity",{method:"POST",body:JSON.stringify([envId,"*stats"]),
        credentials:"omit",cache:"no-store",redirect:"error",signal:timeout(5000)});
      const data = r.ok ? await r.json() : null;
      if (data?.days) { stats = data; drawn = ""; }
    } catch {}
    busy = false; fetchedAt = Date.now() - (stats ? 0 : 50000);
  };

  const draw = () => {
    const shown = range ?? settings.range;
    const signature = JSON.stringify([tab,shown,settings.heat,settings.heatmap,settings.footer,zh(),fetchedAt,t3DayKey(new Date())]);
    if (signature === drawn) return;
    drawn = signature;
    const s = t3LandingSummary(stats,shown), num = n => n.toLocaleString("en-US");
    card.style.setProperty("--heat", T3_HEAT[settings.heat]);
    const bar = el("div","t3e-landing-bar");
    for (const [key,en,cn] of [["overview","Overview","概览"],["models","Models","模型"]])
      bar.append(button(t(en,cn),tab === key,() => { tab = key; drawn = ""; tick(); }));
    bar.append(el("div","t3e-landing-gap"));
    for (const [key,en,cn] of [["all","All","全部"],["30d","30d","30天"],["7d","7d","7天"]])
      bar.append(button(t(en,cn),shown === key,() => { range = key; drawn = ""; tick(); }));
    card.replaceChildren(bar);
    const short = name => String(name).split("/").pop();
    if (tab === "models") {
      const list = el("div","t3e-landing-models");
      for (const m of s.models) {
        const row = el("div","t3e-landing-model");
        row.append(el("span","",short(m.name)), el("em","",num(m.runs)+t(" runs"," 次")),
          el("em","",m.tokens ? t3LandingCount(m.tokens)+" tok" : "—"));
        row.title = m.name; list.append(row);
      }
      if (!s.models.length) list.append(el("div","t3e-landing-foot",t("No runs in this range","这个时间段没有记录")));
      card.append(list);
      return;
    }
    const tiles = el("div","t3e-landing-tiles");
    const coverage = t("Providers reported tokens for "+num(s.reported)+" of "+num(s.turns)+" turns. Other turns are not counted.",
      num(s.turns)+" 轮里有 "+num(s.reported)+" 轮上报了令牌数，其余不计入。");
    for (const [label,value,title] of [
      [t("Sessions","会话"),num(s.sessions)], [t("Messages","消息"),num(s.messages)],
      [t("Total tokens","总令牌"),s.reported ? t3LandingCount(s.tokens) : "—",coverage], [t("Active days","活跃天数"),num(s.activeDays)],
      [t("Current streak","当前连续"),s.streak+t("d"," 天")], [t("Longest streak","最长连续"),s.longest+t("d"," 天")],
      [t("Peak hour","高峰时段"),s.peakHour === null ? "—" : s.peakHour+":00"],
      [t("Favorite model","常用模型"),s.favorite ? short(s.favorite) : "—",s.favorite ?? ""],
    ]) {
      const tile = el("div","t3e-landing-tile"); tile.append(el("span","",label), el("b","",value));
      tile.title = title ?? value; tiles.append(tile);
    }
    const heat = el("div","t3e-landing-heat");
    for (const c of t3LandingHeat(stats)) {
      const i = el("i"); i.dataset.l = c.level; if (c.future) i.dataset.f = "";
      else i.title = c.day+" · "+num(c.messages)+t(" messages"," 条消息");
      heat.append(i);
    }
    // The Dune trilogy opener is about 188k words, roughly 250k tokens.
    const times = Math.floor(s.tokens / 250000);
    card.append(tiles);
    if (settings.heatmap) card.append(heat);
    if (settings.footer) card.append(el("div","t3e-landing-foot",
      times >= 2 ? t("This computer · about "+num(times)+"× more tokens than Dune","这台电脑 · 约等于 "+num(times)+" 本《沙丘》的令牌量")
                 : t("Activity on this computer","这台电脑上的使用记录")));
  };

  // Obsidian Prism's companions replace the simple pixel pet when the rig is bundled.
  if (typeof t3PrismWinterDecor !== "undefined") { globalThis.__agPrismMascotWinterDecor = t3PrismWinterDecor; win.__agPrismMascotWinterDecor = t3PrismWinterDecor; }
  if (typeof t3PrismBondI18n !== "undefined") { globalThis.__agPrismMascotBondI18n = t3PrismBondI18n; win.__agPrismMascotBondI18n = t3PrismBondI18n; }
  if (typeof t3PrismBondCore !== "undefined") { globalThis.__agPrismMascotBond = t3PrismBondCore; win.__agPrismMascotBond = t3PrismBondCore; }
  if (typeof t3PrismCodexUi !== "undefined") { globalThis.__agPrismMascotCodexUi = t3PrismCodexUi; win.__agPrismMascotCodexUi = t3PrismCodexUi; }
  if (typeof t3PrismMascotHop !== "undefined") { globalThis.__agPrismMascotHop = t3PrismMascotHop; win.__agPrismMascotHop = t3PrismMascotHop; }
  if (typeof t3PrismCtxMenuI18n !== "undefined") { globalThis.__agPrismContextMenuI18n = t3PrismCtxMenuI18n; win.__agPrismContextMenuI18n = t3PrismCtxMenuI18n; }
  if (typeof t3PrismOpticsColor !== "undefined") { globalThis.__agPrismWpOpticsColor = t3PrismOpticsColor; win.__agPrismWpOpticsColor = t3PrismOpticsColor; }
  const rigModule = typeof t3PrismRig !== "undefined" ? t3PrismRig : null;
  let rig = null, rigHost = null, rigSpec = "";
  const dropRig = () => { try { rig?.dispose?.(); rig?.destroy?.(); } catch {} rigHost?.remove(); rig = rigHost = null; rigSpec = ""; };
  const useRig = () => Boolean(rigModule?.mountDualMascotStage && settings.companions !== "pixel");
  const bindRigInteractions = host => {
    host.addEventListener("pointerdown", e => {
      const mini = e.target.closest?.(".ag-v2-mini-crab-canvas");
      const actor = e.target.closest?.(".ag-v2-mascot-actor");
      const ent = mini || actor;
      if (!ent) return;
      const id = mini ? ("mini:" + (mini.dataset?.miniCrab || "")) : (actor.getAttribute("data-mascot-id") || "");
      const before = rig?.getLayoutSnapshot?.()?.actors?.find?.(a => a.id === id);
      actorDragState.set(id, { x: e.clientX, y: e.clientY, moved: false, stackedBefore: before?.stackedOn || null, el: ent, isMini: Boolean(mini) });
      if (actor && (e.altKey || e.shiftKey)) {
        try { rig?.feed?.(id, "coffee"); } catch {}
        triggerActorSpeech(actor, "feedCoffee");
      }
    }, true);
    host.addEventListener("pointermove", e => {
      const mini = e.target.closest?.(".ag-v2-mini-crab-canvas");
      const actor = e.target.closest?.(".ag-v2-mascot-actor");
      if (e.buttons === 0 && actor && !mini) {
        const id = actor.getAttribute("data-mascot-id") || "";
        const now = Date.now();
        const rs = rubState.get(id) || { x: e.clientX, dir: 0, flips: 0, at: now };
        const dx = e.clientX - rs.x;
        if (Math.abs(dx) > 4) {
          const nd = dx > 0 ? 1 : -1;
          if (rs.dir && nd !== rs.dir) rs.flips = now - rs.at < 750 ? rs.flips + 1 : 1;
          rs.dir = nd; rs.x = e.clientX; rs.at = now; rubState.set(id, rs);
          if (rs.flips >= 3 && now - lastRubAt > 5000) { lastRubAt = now; rs.flips = 0; triggerActorSpeech(actor, "rub"); }
        }
        return;
      }
      for (const st of actorDragState.values()) {
        if (!st.moved && Math.hypot(e.clientX - st.x, e.clientY - st.y) > 6) st.moved = true;
      }
    }, true);
    host.addEventListener("pointerup", e => {
      for (const [id, st] of actorDragState.entries()) {
        actorDragState.delete(id);
        const dist = Math.hypot(e.clientX - st.x, e.clientY - st.y);
        if (st.moved && !st.isMini) {
          if (dragCheckTimer) win.clearTimeout?.(dragCheckTimer);
          dragCheckTimer = win.setTimeout(() => {
            dragCheckTimer = 0;
            const after = rig?.getLayoutSnapshot?.()?.actors?.find?.(a => a.id === id);
            if (after?.stackedOn && after.stackedOn !== st.stackedBefore) triggerActorSpeech(st.el, "stack");
            else if (dist > 35) triggerActorSpeech(st.el, "toss");
          }, 200);
        }
      }
    }, true);
    host.addEventListener("contextmenu", e => {
      const actor = e.target.closest?.(".ag-v2-mascot-actor");
      if (actor && settings.petTalk) triggerActorSpeech(actor, "feedDonut");
    }, true);
    host.addEventListener("click", e => {
      const mini = e.target.closest?.(".ag-v2-mini-crab-canvas");
      if (mini) {
        if (settings.petTalk) triggerActorSpeech(mini, "mini");
        return;
      }
      const actor = e.target.closest?.(".ag-v2-mascot-actor");
      if (!actor || !settings.petTalk || e.altKey || e.shiftKey) return;
      const id = actor.getAttribute("data-mascot-id") || "";
      const now = Date.now();
      const isDbl = lastPokeActorId === id && now - lastPokeClickAt <= 320;
      lastPokeClickAt = now; lastPokeActorId = id;
      if (isDbl) {
        try { rig?.poke?.(id); } catch {}
        triggerActorSpeech(actor, "doubleClick");
        return;
      }
      const rec = pokeCombos.get(id) || { count: 0, at: 0 };
      rec.count = now - rec.at < 2400 ? rec.count + 1 : 1;
      rec.at = now; pokeCombos.set(id, rec);
      triggerActorSpeech(actor, rec.count >= 3 ? "pokeCombo" : "poke");
    }, true);
  };
  const findCampLeaderEl = campName => {
    if (!rigHost || rigHost.hidden) return null;
    const prefix = campName === "gemini" ? "cat" : campName === "gpt" ? "dragon" : campName === "deepseek" ? "whale" : "clawd";
    const list = [...rigHost.querySelectorAll(".ag-v2-mascot-actor")];
    return list.find(n => String(n.getAttribute("data-mascot-id") || "").toLowerCase().startsWith(prefix)) || list[0] || null;
  };
  const detectComposerPopover = (shell, stack) => {
    if (!shell || !stack) return false;
    for (const pop of doc.querySelectorAll('[role="listbox"],[role="menu"],[data-slot="popover-popup"],[data-slot="autocomplete-popup"],[data-composer-menu]')) {
      if (pop.closest?.(".t3e-pet-bar,.t3e-pet-paw,.t3e-pet-say,.t3e-rig,.t3e-landing,.t3e-ctx-menu")) continue;
      const r = visible(pop);
      if (r && r.right > shell.left && r.left < shell.right && r.bottom >= stack.top - 104 && r.top <= stack.top + 36) return true;
    }
    return false;
  };
  const readLiveSpeedTier = working => {
    if (!working) return 2;
    const speedTxt = String(doc.querySelector(".t3e-ctx-speed")?.textContent || "");
    const m = speedTxt.match(/([\d.]+)\s*tok\/s/i);
    return m ? t3StreamSpeedTier(Number(m[1])) : 2;
  };
  const showRig = (stack,shell,working,yielding = false) => {
    const winter = settings.petWinter === "on" ? true : settings.petWinter === "off" ? false
      : Boolean(doc.documentElement.dataset.themeId?.includes("xmas") || /xmas|winter|snow/i.test(doc.documentElement.className) || trim.textContent.length > 0 || [11,0,1].includes(new Date().getMonth()));
    const streamTier = readLiveSpeedTier(working);
    const state = { mascot:settings.companions, streaming:working, streamTier, winter, camp:activeCamp,
      hasError:turnHasError, yieldMode:yielding ? "peek" : "none",
      reducedMotion:!settings.petMotion || Boolean(win.matchMedia?.("(prefers-reduced-motion: reduce)").matches) };
    if (!rigHost) {
      rigHost = el("div","t3e-rig");
      bindRigInteractions(rigHost);
      doc.body.append(rigHost);
      lastAppliedHabitat = "";
    }
    Object.assign(rigHost.style,{ left:Math.round(shell.left)+"px", width:Math.round(shell.width)+"px", top:Math.round(stack.top-84+2)+"px" });
    rigHost.hidden = false;
    const spec = JSON.stringify(state);
    if (!rig) { rig = rigModule.mountDualMascotStage(rigHost,state); rigSpec = spec; lastAppliedHabitat = ""; }
    else if (rigSpec !== spec) { rig.setState?.(state); rigSpec = spec; }
    const desiredHab = settings.petHabitat || "auto";
    if (lastAppliedHabitat !== desiredHab) {
      lastAppliedHabitat = desiredHab;
      try { rig?.setHabitatPreview?.(desiredHab); } catch {}
    }
    if (wasYielding && !yielding) {
      try { rig?.notify?.("roof-land"); } catch {}
    }
    wasYielding = yielding;
  };
  const PET_TRICK_DEMOS = ["theater","cheer","crabRide","bump","fire","toss","leapfrog"];
  const runPetAction = action => {
    lastInput = Date.now();
    const hasRig = Boolean(rig && rigHost && !rigHost.hidden && useRig());
    const actors = hasRig ? [...rigHost.querySelectorAll(".ag-v2-mascot-actor")] : [];
    const target = actors.length ? (findCampLeaderEl(activeCamp) || actors[0]) : (!pet.hidden ? pet : null);
    const targetId = target?.getAttribute?.("data-mascot-id") || undefined;
    if (action === "feedDonut") {
      if (hasRig) { try { rig.feed?.(targetId, "donut"); } catch {} if (target) triggerActorSpeech(target, "feedDonut"); }
      else pokePixel("feedDonut");
    } else if (action === "feedCoffee") {
      if (hasRig) { try { rig.feed?.(targetId, "coffee"); } catch {} if (target) triggerActorSpeech(target, "feedCoffee"); }
      else pokePixel("feedCoffee");
    } else if (action === "trick") {
      if (hasRig) {
        const demo = PET_TRICK_DEMOS[trickIdx % PET_TRICK_DEMOS.length];
        trickIdx++;
        try { rig.triggerDemo?.(demo); } catch {}
        if (target) triggerActorSpeech(target, "trickShow");
      } else pokePixel("trickShow");
    } else if (action === "stack") {
      if (hasRig) {
        const stacked = Boolean(rig.getLayoutSnapshot?.()?.towers?.length > 0);
        try { rig.triggerDemo?.(stacked ? "unstack" : "stack"); } catch {}
        if (target) triggerActorSpeech(target, stacked ? "toss" : "stack");
      } else pokePixel("doubleClick");
    } else if (action === "nap") {
      if (hasRig) {
        const dozing = Boolean(rig.getLayoutSnapshot?.()?.dozing);
        try { rig.triggerDemo?.(dozing ? "wake" : "doze"); } catch {}
        if (target) triggerActorSpeech(target, dozing ? "wakeUp" : "doze");
      } else pokePixel("poke");
    } else if (action === "habitat") {
      const list = T3_LANDING_CHOICES.petHabitat;
      const curIdx = list.indexOf(settings.petHabitat || "auto");
      const nextMode = list[(curIdx + 1) % list.length];
      lastAppliedHabitat = nextMode;
      save("petHabitat", nextMode);
      try { rig?.setHabitatPreview?.(nextMode); } catch {}
      const opt = T3_PET_HABITAT_OPTIONS.find(([id]) => id === nextMode);
      const label = opt ? t(opt[1], opt[2]) : nextMode;
      if (target) {
        if (hasRig) triggerActorSpeech(target, "habitat", { label });
        else pokePixel("habitat", { label });
      }
    } else if (action === "codex") {
      petBarOpen = false;
      petBar.hidden = true;
      petPaw.setAttribute("aria-expanded", "false");
      try { win.dispatchEvent(new win.Event("t3e-prism-open-codex")); } catch {}
      return;
    }
    if (petBarOpen) renderPetBar(true);
  };
  const renderPetBar = (force = false) => {
    const curLang = lang();
    const hasRig = Boolean(rig && rigHost && !rigHost.hidden && useRig());
    const snap = hasRig ? rig?.getLayoutSnapshot?.() : null;
    const stacked = Boolean(snap?.towers?.length > 0);
    const dozing = Boolean(snap?.dozing);
    const { unlocked, total } = readCodexCounts();
    const sig = JSON.stringify([curLang, hasRig, stacked, dozing, unlocked, settings.petHabitat]);
    if (!force && petBarLang === curLang && petBarSig === sig) return;
    petBarLang = curLang;
    petBarSig = sig;
    const mk = (emoji, label, act, badgeTxt = "") => {
      const b = el("button", ""); b.type = "button"; b.dataset.petAct = act;
      b.append(doc.createTextNode(emoji + " " + label));
      if (badgeTxt) b.append(el("span", "t3e-pet-badge", badgeTxt));
      b.addEventListener("click", ev => { ev.stopPropagation(); runPetAction(act); });
      return b;
    };
    const items = [
      mk("🍩", t("Donut","甜甜圈"), "feedDonut"),
      mk("☕", t("Coffee","咖啡"), "feedCoffee"),
      mk("🎭", t("Show","才艺"), "trick"),
    ];
    if (hasRig) {
      items.push(mk(stacked ? "↘" : "🗼", stacked ? t("Unstack","散开") : t("Stack","叠叠乐"), "stack"));
      items.push(mk(dozing ? "☀" : "🌙", dozing ? t("Wake","唤醒") : t("Nap","小憩"), "nap"));
      items.push(mk("🪴", t("Prop","摆件"), "habitat"));
    }
    items.push(mk("📖", t("Codex","图鉴"), "codex", `${unlocked}/${total}`));
    petBar.replaceChildren(...items);
  };
  const positionPetControls = (shell, stack, show) => {
    petPaw.hidden = !show;
    if (!show) {
      petBar.hidden = true;
      petPaw.setAttribute("aria-expanded", "false");
      return;
    }
    const pawLeft = Math.round(Math.max(8, Math.min(win.innerWidth - 32, shell.right - 26)));
    const pawTop = Math.round(Math.max(8, stack.top - 26));
    petPaw.style.left = pawLeft + "px";
    petPaw.style.top = pawTop + "px";
    petPaw.title = t("Pet actions (Alt+Shift+C)", "桌宠互动（Alt+Shift+C）");
    petPaw.setAttribute("aria-expanded", String(petBarOpen));
    if (!petBarOpen) { petBar.hidden = true; return; }
    renderPetBar();
    petBar.hidden = false;
    const bw = petBar.offsetWidth || 320;
    const bh = petBar.offsetHeight || 34;
    const barLeft = Math.round(Math.max(8, Math.min(win.innerWidth - bw - 8, shell.right - bw)));
    const barTop = Math.round(Math.max(8, stack.top - 52 - bh));
    petBar.style.left = barLeft + "px";
    petBar.style.top = barTop + "px";
  };
  petPaw.addEventListener("click", ev => {
    ev.stopPropagation();
    petBarOpen = !petBarOpen;
    tick();
  });
  const petColor = () => settings.petColor === "custom" ? settings.petHex : T3_PET_COLORS[settings.petColor];
  // The greeting is drawn with CSS so React keeps owning the title's text.
  const greet = title => {
    if (!title) return;
    if (settings.greeting === "default") { title.removeAttribute("data-t3e-greet"); title.style.removeProperty("visibility"); return; }
    if (settings.greeting === "off") { title.removeAttribute("data-t3e-greet"); title.style.visibility = "hidden"; return; }
    title.style.removeProperty("visibility");
    if (!title.hasAttribute("data-t3e-greet"))
      title.style.setProperty("--t3e-greet-size",win.getComputedStyle(title).fontSize);
    const text = t3Greeting(settings.name,lang());
    if (title.getAttribute("data-t3e-greet") !== text) title.setAttribute("data-t3e-greet",text);
  };
  const syncSettingsNav = () => {
    const nav = doc.querySelector('[data-settings-section="/settings/appearance"]')?.closest("nav") || doc.querySelector('nav[aria-label="Settings sections"]');
    const dlg = nav?.closest('[role="dialog"]') || doc.querySelector('[role="dialog"]');
    const contentRegion = dlg?.querySelector('[data-workspace-area="settings"]') || doc.querySelector('[data-workspace-area="settings"]') || dlg?.querySelector('[aria-label="Settings content"]') || null;
    if (!nav) {
      prismTabActive = false;
      dlg?.removeAttribute("data-t3e-prism-sidebar-active");
      doc.querySelectorAll("[data-t3e-prism-only]").forEach(n => n.removeAttribute("data-t3e-prism-only"));
      return;
    }
    const onAppearance = t3RoutePath(win).endsWith("/settings/appearance") || Boolean(nav.querySelector('button[data-settings-section="/settings/appearance"][aria-current="page"]'));
    if (onAppearance) prismNavPendingUntil = 0;
    else if (Date.now() > prismNavPendingUntil) prismTabActive = false;
    const uls = [...nav.querySelectorAll("ul")];
    for (const ul of uls) {
      const appBtn = ul.querySelector('button[data-settings-section="/settings/appearance"]') || [...ul.querySelectorAll("button")].find(b => /^(appearance|外观|外觀|外観|모양|외관)$/i.test((b.textContent || "").trim()));
      if (!appBtn) continue;
      let li = ul.querySelector('[data-t3e-prism-nav="1"]');
      if (!li) {
        const srcLi = appBtn.closest("li");
        li = doc.createElement("li");
        li.className = srcLi?.className || "";
        li.setAttribute("data-t3e-prism-nav", "1");
        const btn = doc.createElement("button");
        btn.type = "button";
        btn.className = appBtn.className;
        btn.setAttribute("data-t3e-prism-nav-btn", "1");
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M8 2 14.2 13H1.8L8 2Z"/><path d="M8 2l1.2 7.4L1.8 13M9.2 9.4 14.2 13"/></svg><span></span>';
        btn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          prismTabActive = true;
          const needNav = !(t3RoutePath(win).endsWith("/settings/appearance") || appBtn.getAttribute("aria-current") === "page");
          if (needNav) {
            prismNavPendingUntil = Date.now() + 1200;
            selfClickingApp = true;
            try { appBtn.click(); } finally { selfClickingApp = false; }
          }
          const reveal = () => {
            if (!pendingPrismReset) return;
            const region = doc.querySelector('[data-workspace-area="settings"]') || doc.querySelector('[aria-label="Settings content"]');
            const scroller = findScroller(doc.querySelector(".t3e-prefs") || region);
            if (scroller) scroller.scrollTop = 0;
            pendingPrismReset = false;
            drawPrefs();
          };
          pendingPrismReset = true;
          if (!needNav) reveal();
          else win.setTimeout(reveal, 120);
        });
        li.append(btn);
        if (srcLi?.nextSibling) ul.insertBefore(li, srcLi.nextSibling);
        else ul.append(li);
      }
      const pBtn = li.querySelector("button");
      const label = pBtn.querySelector("span");
      if (label && label.textContent !== tr("prism", "Prism")) label.textContent = tr("prism", "Prism");
      pBtn.setAttribute("data-active", prismTabActive ? "true" : "false");
      if (prismTabActive) pBtn.setAttribute("aria-current", "page");
      else pBtn.removeAttribute("aria-current");
    }
    if (!nav.dataset.t3ePrismBound) {
      nav.dataset.t3ePrismBound = "1";
      nav.addEventListener("click", (ev) => {
        if (selfClickingApp) return;
        const hit = ev.target?.closest?.("button");
        if (hit && !hit.hasAttribute("data-t3e-prism-nav-btn")) {
          prismTabActive = false;
          prismNavPendingUntil = 0;
          win.setTimeout(drawPrefs, 10);
        }
      }, true);
    }
    nav.toggleAttribute("data-t3e-prism-sidebar-active", prismTabActive);
  };
  const findScroller = start => {
    let cur = start, firstAuto = null;
    while (cur && cur !== doc.body) {
      const oy = win.getComputedStyle?.(cur)?.overflowY || "";
      if (oy === "auto" || oy === "scroll") {
        if (cur.scrollHeight > cur.clientHeight + 4) return cur;
        if (!firstAuto) firstAuto = cur;
      }
      cur = cur.parentElement;
    }
    return firstAuto || start?.closest?.(".overflow-y-auto, .topbar-scroll-fade") || null;
  };
  const onUserSpyInput = () => { scrollLockUntil = 0; pendingPrismReset = false; };
  const detachSpy = () => {
    if (!spyScroller) return;
    spyScroller.removeEventListener("scroll", onSpyScroll);
    spyScroller.removeEventListener("wheel", onUserSpyInput);
    spyScroller.removeEventListener("touchstart", onUserSpyInput);
    spyScroller.removeEventListener("pointerdown", onUserSpyInput);
    spyScroller = null;
  };
  const setActiveCatPill = cid => {
    settingsCat = cid;
    if (!toolbarEl) return;
    const catsEl = toolbarEl.querySelector(".t3e-prefs-cats");
    for (const x of toolbarEl.querySelectorAll(".t3e-prefs-cats button")) {
      const on = x.dataset.cat === cid;
      if (x.getAttribute("aria-pressed") !== String(on)) x.setAttribute("aria-pressed", String(on));
      // Adjust only the horizontal pill strip so the sticky toolbar never hijacks vertical scrollTop.
      if (on && catsEl && catsEl.scrollWidth > catsEl.clientWidth) {
        const pad = 8, left = x.offsetLeft, right = left + x.offsetWidth;
        if (left < catsEl.scrollLeft + pad) catsEl.scrollLeft = Math.max(0, left - pad);
        else if (right > catsEl.scrollLeft + catsEl.clientWidth - pad) {
          catsEl.scrollLeft = Math.min(catsEl.scrollWidth - catsEl.clientWidth, right - catsEl.clientWidth + pad);
        }
      }
    }
  };
  const updateScrollSpy = () => {
    if (!toolbarEl || !spyScroller || Date.now() < scrollLockUntil || settingsFilter.trim()) return;
    const scTop = spyScroller.getBoundingClientRect().top;
    const tbH = toolbarEl.getBoundingClientRect().height || 80;
    const cutoff = scTop + tbH + 34;
    if (spyScroller.scrollTop < 24) { if (settingsCat !== "all") setActiveCatPill("all"); return; }
    let best = null;
    for (const blk of doc.querySelectorAll(".t3e-cat-block")) {
      if (blk.hidden || blk.closest(".t3e-dock")) continue;
      const top = blk.getBoundingClientRect().top;
      if (top <= cutoff) best = blk.dataset.cat;
    }
    if (best && best !== settingsCat) setActiveCatPill(best);
  };
  const onSpyScroll = () => {
    if (spyRaf) return;
    spyRaf = win.requestAnimationFrame?.(() => { spyRaf = 0; updateScrollSpy(); }) ?? 0;
  };
  const bindSpy = host => {
    const next = findScroller(host);
    if (next === spyScroller) return;
    detachSpy();
    spyScroller = next;
    if (!spyScroller) return;
    spyScroller.addEventListener("scroll", onSpyScroll, { passive: true });
    spyScroller.addEventListener("wheel", onUserSpyInput, { passive: true });
    spyScroller.addEventListener("touchstart", onUserSpyInput, { passive: true });
    spyScroller.addEventListener("pointerdown", onUserSpyInput, { passive: true });
  };
  const scrollToCat = cid => {
    scrollLockUntil = Date.now() + 750;
    const stillMotion = Boolean(win.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    const behavior = stillMotion ? "auto" : "smooth";
    setActiveCatPill(cid);
    const sc = findScroller(toolbarHost);
    if (cid === "all") {
      if (settingsFilter) {
        settingsFilter = "";
        const inp = toolbarEl?.querySelector("input[type=search]");
        if (inp) inp.value = "";
        lastFilterSig = "";
        applySettingsFilter();
      }
      sc?.scrollTo?.({ top: 0, behavior });
      return;
    }
    lastFilterSig = "";
    applySettingsFilter();
    const target = [...doc.querySelectorAll(`.t3e-cat-block[data-cat="${cid}"]`)].find(n => !n.hidden && !n.closest(".t3e-dock"));
    if (target && sc) {
      const tbH = toolbarEl?.getBoundingClientRect().height || 80;
      const delta = target.getBoundingClientRect().top - sc.getBoundingClientRect().top - tbH - 16;
      sc.scrollTo({ top: Math.max(0, sc.scrollTop + delta), behavior });
    } else if (target && !sc) {
      target.scrollIntoView?.({ block: "start", behavior });
    }
  };
  const applySettingsFilter = (ev) => {
    const q = settingsFilter.trim().toLowerCase();
    const secs = [...doc.querySelectorAll(".t3e-prefs")].filter(sec => !sec.closest(".t3e-dock"));
    let sig = q + "|" + secs.length + "|";
    for (const sec of secs) {
      sig += (sec.dataset.lang || "") + ":";
      for (const r of sec.querySelectorAll(".t3e-prefs-row")) sig += r.dataset.condHidden === "1" ? "0" : "1";
      sig += ";";
    }
    if (!ev && sig === lastFilterSig) return;
    lastFilterSig = sig;
    for (const sec of secs) {
      for (const r of sec.querySelectorAll(".t3e-prefs-row")) {
        const txt = (r.textContent || "").toLowerCase();
        const hideRow = Boolean(q && !txt.includes(q));
        if (r.hidden !== hideRow) r.hidden = hideRow;
      }
      const storeEl = sec.querySelector(".t3e-store");
      if (storeEl) {
        const prev1 = storeEl.previousElementSibling;
        const storeHint = prev1?.tagName === "P" ? prev1 : null;
        const storeTitle = storeHint ? storeHint.previousElementSibling : prev1;
        const showStore = !q || (storeEl.textContent || "").toLowerCase().includes(q) || "theme store 主题商店 主題商店 テーマストア 테마 스토어".includes(q);
        if (storeEl.hidden !== !showStore) storeEl.hidden = !showStore;
        if ((storeTitle?.tagName === "H2" || storeTitle?.tagName === "H3") && storeTitle.hidden !== !showStore) storeTitle.hidden = !showStore;
        if (storeHint && storeHint.hidden !== !showStore) storeHint.hidden = !showStore;
        const storeWrap = storeEl.closest(".t3e-cat-block");
        if (storeWrap && storeWrap.hidden !== !showStore) storeWrap.hidden = !showStore;
      }
      for (const boxEl of sec.querySelectorAll(".t3e-prefs-box")) {
        const anyVis = [...boxEl.querySelectorAll(".t3e-prefs-row")].some(r => !r.hidden && r.dataset.condHidden !== "1");
        if (boxEl.hidden !== !anyVis) boxEl.hidden = !anyVis;
        const blk = boxEl.closest(".t3e-cat-block");
        if (blk && !blk.querySelector(".t3e-store") && blk.hidden !== !anyVis) blk.hidden = !anyVis;
        const prevH2 = boxEl.previousElementSibling;
        if (prevH2?.tagName === "H2" && sec.classList.contains("t3e-prefs-extra") && prevH2.hidden !== !anyVis) prevH2.hidden = !anyVis;
      }
    }
  };
  const ensureToolbar = (host, curLang) => {
    let tb = doc.querySelector('.t3e-prefs-toolbar[data-t3e-prism-toolbar="1"]');
    if (tb && tb.parentElement === host && tb.dataset.lang === curLang) {
      toolbarEl = tb; toolbarHost = host;
      const inp = tb.querySelector("input[type=search]");
      if (inp && doc.activeElement !== inp && inp.value !== settingsFilter) { inp.value = settingsFilter; const clr = tb.querySelector(".t3e-search-clr"); if (clr) clr.hidden = !settingsFilter; }
      return tb;
    }
    const prevSearchFocus = tb?.contains(doc.activeElement);
    const nextTb = el("div","t3e-prefs-toolbar");
    nextTb.setAttribute("data-t3e-prism-toolbar", "1");
    nextTb.dataset.lang = curLang;
    const cats = el("div","t3e-prefs-cats");
    for (const [cid, key] of [
      ["all","all"], ["overview","catOverview"], ["theme","catTheme"], ["visual","catVisual"],
      ["wall","catWall"], ["work","catWork"], ["code","catCode"], ["ai","catAi"], ["backup","catBackup"],
    ]) {
      const cb = button(tr(key,cid), settingsCat === cid, () => scrollToCat(cid));
      cb.dataset.cat = cid;
      cats.append(cb);
    }
    const searchWrap = el("div","t3e-search-wrap");
    const ico = el("span","t3e-search-ico");
    ico.innerHTML = '<svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="m14 14 4 4"/></svg>';
    const search = el("input"); search.type = "search"; search.value = settingsFilter;
    search.dataset.pref = "__search"; search.placeholder = tr("search","Filter settings…");
    search.setAttribute("aria-label", search.placeholder);
    const clr = el("button","t3e-search-clr","×"); clr.type = "button"; clr.hidden = !settingsFilter;
    clr.setAttribute("aria-label", t("Clear search","清空搜索"));
    clr.addEventListener("click", () => { settingsFilter = ""; search.value = ""; clr.hidden = true; lastFilterSig = ""; applySettingsFilter(); search.focus({ preventScroll: true }); });
    search.addEventListener("input", () => { settingsFilter = search.value; clr.hidden = !search.value; lastFilterSig = ""; applySettingsFilter(); });
    searchWrap.append(ico, search, clr);
    nextTb.append(cats, searchWrap);
    if (tb && tb.parentElement === host) tb.replaceWith(nextTb);
    else {
      tb?.remove();
      const firstPrism = host.querySelector(".t3e-prefs:not(.t3e-prefs-extra)");
      if (firstPrism) host.insertBefore(nextTb, firstPrism);
      else host.append(nextTb);
    }
    toolbarEl = nextTb; toolbarHost = host;
    if (prevSearchFocus) search.focus({ preventScroll: true });
    return nextTb;
  };
  const syncPrefsValues = box => {
    for (const [key, , , , , choices] of T3_PREF_ROWS) {
      if (key === "petKind") {
        const pv = box.querySelector(".t3e-prefs-pet");
        if (pv) {
          if (pv.dataset.kind !== settings.petKind) { pv.innerHTML = t3PetSvg(settings.petKind); pv.dataset.kind = settings.petKind; }
          pv.style.color = petColor();
        }
      }
      if (choices === "langSelect") {
        const sel = box.querySelector('select[data-pref="lang"]');
        const cur = settings.lang === "zh" ? "zh-CN" : settings.lang;
        if (sel && doc.activeElement !== sel && sel.value !== cur) sel.value = cur;
        continue;
      }
      if (choices === "habitatSelect") {
        const sel = box.querySelector('select[data-pref="petHabitat"]');
        const cur = settings.petHabitat || "auto";
        if (sel && doc.activeElement !== sel && sel.value !== cur) sel.value = cur;
        continue;
      }
      if (choices === "text") {
        const inp = box.querySelector(`input[data-pref="${key}"]`);
        if (inp && doc.activeElement !== inp && inp.value !== settings[key]) inp.value = settings[key];
        continue;
      }
      for (const [value] of choices) {
        const btn = box.querySelector(`button[data-pref="${key}:${value}"]`);
        const nextPressed = String(settings[key] === value);
        if (btn && btn.getAttribute("aria-pressed") !== nextPressed) btn.setAttribute("aria-pressed", nextPressed);
      }
      if (key === "petColor") {
        const pk = box.querySelector('input[data-pref="petHex"]');
        if (pk && doc.activeElement !== pk && pk.value !== settings.petHex) pk.value = settings.petHex;
      }
    }
    const rateRow = box.querySelector('button[data-pref^="petTalkRate:"]')?.closest(".t3e-prefs-row");
    if (rateRow) {
      const off = !settings.petTalk;
      if (off !== rateRow.hasAttribute("data-disabled")) rateRow.toggleAttribute("data-disabled", off);
      for (const b of rateRow.querySelectorAll("button")) {
        if (b.disabled !== off) b.disabled = off;
        const nextAria = String(off);
        if (b.getAttribute("aria-disabled") !== nextAria) b.setAttribute("aria-disabled", nextAria);
      }
    }
  };
  const drawPrefs = () => {
    syncSettingsNav();
    const onPage = t3RoutePath(win).endsWith("/settings/appearance") || Boolean(doc.querySelector('button[data-settings-section="/settings/appearance"][aria-current="page"]'));
    let box = doc.querySelector(".t3e-prefs:not(.t3e-prefs-extra)");
    if (!onPage) {
      box?.remove();
      doc.querySelector('.t3e-prefs-toolbar[data-t3e-prism-toolbar="1"]')?.remove();
      toolbarEl = toolbarHost = null;
      lastFilterSig = "";
      detachSpy();
      doc.querySelectorAll("[data-t3e-prism-only]").forEach(n => n.removeAttribute("data-t3e-prism-only"));
      return;
    }
    const scope = doc.querySelector('[data-workspace-area="settings"]') || doc.querySelector("[role=dialog]") || doc;
    const heads = [...scope.querySelectorAll("h2")].filter(h => !h.closest(".t3e-prefs") && !h.closest("nav"));
    let host = heads[0]?.parentElement;
    while (host && !heads.every(h => host.contains(h))) host = host.parentElement;
    if (heads.length < 2 || !host) return;
    if (prismTabActive) host.setAttribute("data-t3e-prism-only", "1");
    else host.removeAttribute("data-t3e-prism-only");
    const curLang = lang();
    ensureToolbar(host, curLang);
    bindSpy(host);
    if (box && box.parentElement === host && box.dataset.lang === curLang) {
      syncPrefsValues(box);
      applySettingsFilter();
      return;
    }
    const prevScroll = spyScroller?.scrollTop ?? 0;
    const focused = box?.contains(doc.activeElement) ? doc.activeElement.dataset.pref : null;
    const nextBox = el("section","t3e-prefs"); nextBox.dataset.lang = curLang;
    const overviewBlk = el("div","t3e-cat-block"); overviewBlk.dataset.cat = "overview";
    const overviewRows = el("div","t3e-prefs-box");
    for (const [key,en,cn,,,choices] of T3_PREF_ROWS) {
      const row = el("div","t3e-prefs-row"), label = el("div"), group = el("div","t3e-prefs-group");
      row.dataset.cat = "overview";
      group.setAttribute("role","group"); group.setAttribute("aria-label",t(en,cn));
      if (key === "petKind") {
        const preview = el("span","t3e-prefs-pet"); preview.dataset.kind = settings.petKind; preview.innerHTML = t3PetSvg(settings.petKind);
        preview.style.color = petColor(); label.append(preview);
      }
      label.append(doc.createTextNode(t(en,cn)));
      const targetRows = overviewRows;
      if (choices === "langSelect") {
        const sel = el("select"); sel.dataset.pref = "lang"; sel.setAttribute("aria-label",t(en,cn));
        const cur = settings.lang === "zh" ? "zh-CN" : settings.lang;
        for (const [code, a, b] of T3_LANG_LIST) {
          const opt = el("option","",code === "auto" ? t(a,b) : a);
          opt.value = code; opt.selected = cur === code; sel.append(opt);
        }
        sel.addEventListener("change", () => save("lang", sel.value));
        row.append(label, sel); targetRows.append(row);
        continue;
      }
      if (choices === "habitatSelect") {
        const sel = el("select"); sel.dataset.pref = "petHabitat"; sel.setAttribute("aria-label",t(en,cn));
        const cur = settings.petHabitat || "auto";
        for (const [code, a, b] of T3_PET_HABITAT_OPTIONS) {
          const opt = el("option","",t(a,b));
          opt.value = code; opt.selected = cur === code; sel.append(opt);
        }
        sel.addEventListener("change", () => save("petHabitat", sel.value));
        row.append(label, sel); targetRows.append(row);
        continue;
      }
      if (choices === "text") {
        const input = el("input"); input.type = "text"; input.maxLength = 24; input.value = settings[key];
        input.dataset.pref = key; input.setAttribute("aria-label",t(en,cn));
        input.addEventListener("change",() => save(key,input.value.trim()));
        row.append(label,input); targetRows.append(row);
        continue;
      }
      for (const [value,a,b] of choices) {
        const choice = button(t(a,b),settings[key] === value,() => save(key,value));
        choice.dataset.pref = key+":"+value; group.append(choice);
      }
      if (key === "petColor") {
        const picker = el("input"); picker.type = "color"; picker.value = settings.petHex;
        picker.dataset.pref = "petHex"; picker.setAttribute("aria-label",t("Custom pet color","自定义桌宠颜色"));
        picker.addEventListener("change",() => { settings = { ...settings, petColor:"custom" }; save("petHex",picker.value); });
        group.append(picker);
      }
      row.append(label,group); targetRows.append(row);
    }
    const codexRow = el("div","t3e-prefs-row"); codexRow.dataset.cat = "overview";
    const codexLbl = el("div","");
    const { unlocked: cxDone, total: cxTotal } = readCodexCounts();
    codexLbl.append(doc.createTextNode(t("Companion Codex","伙伴图鉴") + " "), el("span","t3e-pet-badge",`${cxDone}/${cxTotal}`));
    const codexGrp = el("div","t3e-prefs-group");
    codexGrp.append(
      button(t("Feed 🍩","喂甜甜圈"), false, () => { try { win.dispatchEvent(new win.CustomEvent("t3e-prism-pet-action",{detail:"feedDonut"})); } catch {} }),
      button(t("Show 🎭","才艺秀"), false, () => { try { win.dispatchEvent(new win.CustomEvent("t3e-prism-pet-action",{detail:"trick"})); } catch {} }),
      button(t("Open Codex","打开图鉴"), false, () => { try { win.dispatchEvent(new win.Event("t3e-prism-open-codex")); } catch {} })
    );
    codexRow.append(codexLbl, codexGrp);
    overviewRows.append(codexRow);
    overviewBlk.append(el("h3","t3e-cat-head",tr("catOverview","Overview & Companions")), overviewRows);
    const reset = el("div","t3e-prefs-reset");
    reset.append(button(tr("restore","Restore defaults"),false,() => {
      settings = { ...T3_LANDING_DEFAULTS }; range = null; save("petPos",-1);
    }));
    nextBox.append(el("h2","",tr("prism","Prism")), overviewBlk, reset);
    if (box && box.parentElement === host) box.replaceWith(nextBox);
    else { box?.remove(); host.append(nextBox); }
    if (toolbarEl && toolbarEl.parentElement === host && toolbarEl.nextElementSibling !== nextBox) {
      host.insertBefore(toolbarEl, nextBox);
    }
    syncPrefsValues(nextBox);
    lastFilterSig = "";
    applySettingsFilter();
    try { win.dispatchEvent(new win.Event("t3e-prism-prefs-mounted")); } catch {}
    if (spyScroller) spyScroller.scrollTop = prevScroll;
    if (focused) nextBox.querySelector('[data-pref="'+focused+'"]')?.focus({ preventScroll: true });
  };

  const visible = n => { const r = n?.getBoundingClientRect(); return r && r.width > 0 && r.height > 0 ? r : null; };
  const tick = () => {
    try {
      // Re-read the trim every few seconds so a theme switch carries over.
      if (Date.now() - trimAt > 3000 && !doc.hidden) {
        trimAt = Date.now();
        const css = t3ThemeTrim(win,doc);
        if (trim.textContent !== css) trim.textContent = css;
      }
      drawPrefs();
      const blocked = doc.hidden || [...doc.querySelectorAll('[role="alertdialog"],[role="dialog"][aria-modal="true"]:not([data-slot="popover-popup"])')].some(visible);
      const form = doc.querySelector("[data-chat-composer-form]");
      const shell = visible(form?.closest('[data-slot="composer-shell"]') ?? form?.querySelector('[data-slot="composer-shell"]') ?? form);
      const stack = visible(doc.querySelector('[data-chat-composer-stack="true"]')) ?? shell;
      const title = doc.querySelector(".t3e-nc-hero-title");
      const heroWrap = title?.closest?.(".t3e-nc-hero");
      greet(title);
      let hero = visible(title);
      // Stats card: on the empty new-chat screen, desktop & mobile, lifted cleanly above the composer.
      if (!blocked && settings.card && hero && shell) refresh();
      let showCard = !blocked && settings.card && hero && shell && stats;
      if (showCard) {
        if (heroWrap && heroWrap.getAttribute("data-t3e-has-card") !== "1") {
          heroWrap.setAttribute("data-t3e-has-card", "1");
          hero = visible(title) ?? hero;
        }
        draw();
        card.hidden = false;
        const width = Math.min(560, Math.min(win.innerWidth - 16, Math.max(260, shell.width, win.innerWidth < 520 ? win.innerWidth - 24 : 0)));
        const petBox = visible(rigHost?.querySelector(".ag-v2-mascot-actor")) ?? visible(pet);
        const edge = Math.max(8, Math.min(win.innerWidth - width - 8, shell.left + (shell.width - width) / 2));
        const under = petBox && petBox.right > edge && petBox.left < edge + width;
        const room = stack.top - hero.bottom - 20 - (under ? 20 : 0);
        card.style.width = Math.round(width)+"px";
        card.style.left = Math.round(edge)+"px";
        card.style.transform = "";
        card.removeAttribute("data-compact");
        if (room < card.offsetHeight || win.innerHeight < 680) card.setAttribute("data-compact","");
        const scale = Math.min(1, room / Math.max(1, card.offsetHeight));
        if (scale < 0.62) showCard = false;
        else {
          card.style.transform = scale < 1 ? "scale("+scale+")" : "";
          card.style.top = Math.round(hero.bottom + 10 + Math.max(0,(room - card.offsetHeight*scale)/2))+"px";
        }
      }
      if (!showCard) heroWrap?.removeAttribute("data-t3e-has-card");
      card.hidden = !showCard;
      // Detect model switch & dynamic provider camp handoff.
      const modelLbl = (doc.querySelector("[data-chat-provider-model-picker-label]")?.innerText || "").trim().slice(0, 80);
      const prevCamp = activeCamp;
      const resolvedCamp = t3ResolvePetCamp(modelLbl);
      const campChanged = Boolean(resolvedCamp && resolvedCamp !== prevCamp && lastModelLabel);
      if (resolvedCamp) activeCamp = resolvedCamp;
      if (modelLbl && lastModelLabel && modelLbl !== lastModelLabel) {
        const nowM = Date.now();
        try { rig?.notify?.("model-shift"); } catch {}
        if (settings.petTalk && (campChanged || nowM - lastModelChimeAt > 25000) && nowM >= sayUntil + 400) {
          lastModelChimeAt = nowM;
          const pick = campChanged ? (findCampLeaderEl(activeCamp) || (pet.hidden ? null : pet))
            : ((() => { const pool = rigHost && !rigHost.hidden ? [...rigHost.querySelectorAll(".ag-v2-mascot-actor")] : []; return pool.length ? pool[sayIndex % pool.length] : (pet.hidden ? null : pet); })());
          if (pick) updateSpeech(pick, false, true, campChanged ? "campSwitch" : "modelShift");
        }
      }
      if (modelLbl) lastModelLabel = modelLbl;
      // Desk pet on the composer's top edge.
      const showPet = !blocked && settings.pet && shell && (settings.petWhere === "all" || hero);
      const yielding = showPet && useRig() ? detectComposerPopover(shell, stack) : false;
      positionPetControls(shell, stack, Boolean(showPet && settings.petDock && !yielding));
      // Context capacity alert (>= 80%, 10 min cooldown).
      if (showPet && !yielding) {
        const ctxBtn = [...doc.querySelectorAll('button,[role="button"]')].find(b => /^(Context|上下文)\s*([\d.]+)%/i.test(b.getAttribute("aria-label") || ""));
        const ctxPct = Number(ctxBtn?.getAttribute("aria-label")?.match(/([\d.]+)%/)?.[1] || 0);
        const nowC = Date.now();
        if (ctxPct >= 80 && nowC - lastVialBubbleAt > 600000) {
          lastVialBubbleAt = nowC;
          try { rig?.notify?.("vial-high"); } catch {}
          if (settings.petTalk) {
            const leftEl = rigHost && !rigHost.hidden ? (rigHost.querySelector(".ag-v2-mascot-actor") || null) : (pet.hidden ? null : pet);
            if (leftEl) updateSpeech(leftEl, false, true, "vialHigh");
          }
        }
      }
      if (showPet && useRig()) {
        pet.hidden = true;
        const busy = Boolean(form.querySelector('button[aria-label*="Stop" i],button[aria-label*="Interrupt" i],button[aria-label*="Cancel" i],button[aria-label*="停止"],button[aria-label*="中断"],button[aria-label*="取消"]'));
        showRig(stack,shell,busy,yielding);
        const pickActor = () => {
          const list = rigHost ? [...rigHost.querySelectorAll(".ag-v2-mascot-actor")] : [];
          return list.length ? list[sayIndex % list.length] : rigHost;
        };
        updateSpeech(pickActor,busy,takeRateFeedback(),"rate");
        return;
      }
      wasYielding = false;
      if (!useRig()) dropRig(); else if (rigHost) rigHost.hidden = true;
      pet.hidden = !showPet;
      if (!showPet) { updateSpeech(null,false); return; }
      const scale = { s:3, m:4, l:5 }[settings.petSize], w = 12*scale, h = 7*scale;
      if (pet.dataset.kind !== settings.petKind) { pet.innerHTML = t3PetSvg(settings.petKind); pet.dataset.kind = settings.petKind; }
      pet.setAttribute("aria-label",settings.petName || t("Desk pet","桌宠"));
      pet.title = (settings.petName ? settings.petName + " · " : "") + t("Click to chat","点我聊天");
      pet.style.color = petColor();
      Object.assign(pet.style,{ width:w+"px", height:h+"px", left:Math.round((drag?.moved && !drag.done ? drag.pos : settings.petPos) >= 0
        ? shell.left + (drag?.moved && !drag.done ? drag.pos : settings.petPos) * (shell.width - w)
        : shell.right - w - 28)+"px", top:Math.round(stack.top - h + 1)+"px" });
      pet.toggleAttribute("data-motion",settings.petMotion);
      const now = Date.now();
      const working = Boolean(form.querySelector('button[aria-label*="Stop" i],button[aria-label*="Interrupt" i],button[aria-label*="Cancel" i],button[aria-label*="停止"],button[aria-label*="中断"],button[aria-label*="取消"]'));
      const state = now < jumpUntil ? "jump" : working ? "work" : now - lastInput > 120000 ? "sleep" : "idle";
      if (pet.dataset.state !== state) pet.dataset.state = state;
      if (!settings.petMotion || state === "sleep") walk = 0;
      else if (now - walkAt > 9000) { walkAt = now; walk = -Math.floor(Math.random()*Math.min(120, shell.width/5)); }
      // A pet the user placed stays where it was put.
      if (settings.petPos >= 0 || drag) walk = 0;
      pet.style.transition = drag ? "none" : "";
      pet.style.transform = "translateX("+walk+"px)";
      updateSpeech(pet,working,takeRateFeedback(),"rate");
    } catch { card.hidden = pet.hidden = bubble.hidden = petPaw.hidden = petBar.hidden = true; }
  };

  const touch = () => { lastInput = Date.now(); };
  const pickActivePetEl = () => {
    if (rigHost && !rigHost.hidden) {
      const list = [...rigHost.querySelectorAll(".ag-v2-mascot-actor")];
      if (list.length) return list[sayIndex % list.length];
    }
    return pet.hidden ? null : pet;
  };
  let lastTypeFwdAt = 0;
  const onComposerInput = e => {
    const ed = e.target?.closest?.('[data-chat-composer-form] [contenteditable="true"], [data-chat-composer-form] textarea');
    if (!ed) return;
    const now = Date.now();
    if (now - lastTypeFwdAt < 180) return;
    lastTypeFwdAt = now;
    const txt = String(ed.innerText ?? ed.value ?? "").trim();
    try { rig?.onUserType?.(txt); } catch {}
    if (!txt) return;
    const slashCmd = t3ExtractSlashCmd(txt);
    const actor = pickActivePetEl();
    if (slashCmd && (slashCmd !== lastSlashKey || now - lastSlashKeyAt > 8000)) {
      lastSlashKey = slashCmd; lastSlashKeyAt = now; lastSlashChimeAt = now;
      try { rig?.notify?.("slash-cmd", { cmd: slashCmd }); } catch {}
      if (settings.petTalk && actor) updateSpeech(actor, false, true, "slashCmd", { cmd: slashCmd });
      return;
    }
    if (!settings.petTalk || now < sayUntil - 400 || !actor) return;
    if (/^\/[a-z]/i.test(txt) && txt.length <= 24 && now - lastSlashChimeAt > 12000) {
      lastSlashChimeAt = now;
      try { rig?.notify?.("slash-cmd", {}); } catch {}
      updateSpeech(actor, false, true, "slashCmd");
    } else if (/[?？]$/.test(txt) && txt.length >= 6 && now - lastTypeChimeAt > 18000) {
      lastTypeChimeAt = now;
      updateSpeech(actor, false, true, "typingQ");
    } else if (/[!！]$/.test(txt) && txt.length >= 6 && now - lastTypeChimeAt > 18000) {
      lastTypeChimeAt = now;
      updateSpeech(actor, false, true, "typingBang");
    }
  };
  const notifySend = () => {
    const now = Date.now();
    if (now - lastSendChimeAt < 1200) return;
    lastSendChimeAt = now;
    const ed = doc.querySelector('[data-chat-composer-form] [contenteditable="true"], [data-chat-composer-form] textarea');
    const txt = String(ed?.innerText ?? ed?.value ?? "").trim();
    const slashCmd = t3ExtractSlashCmd(txt);
    if (slashCmd && (slashCmd !== lastSlashKey || now - lastSlashKeyAt > 4000)) {
      lastSlashKey = slashCmd; lastSlashKeyAt = now;
      try { rig?.notify?.("slash-cmd", { cmd: slashCmd }); } catch {}
      if (settings.petTalk && now >= sayUntil - 200) {
        const actor = pickActivePetEl();
        if (actor) updateSpeech(actor, true, true, "slashCmd", { cmd: slashCmd });
      }
      return;
    }
    try { rig?.notify?.("send"); } catch {}
    if (settings.petTalk && now >= sayUntil - 200 && Math.random() < 0.4) {
      const actor = pickActivePetEl();
      if (actor) updateSpeech(actor, true, true, "send");
    }
  };
  const onComposerKey = e => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
    if (e.target?.closest?.('[data-chat-composer-form] [contenteditable="true"], [data-chat-composer-form] textarea')) notifySend();
  };
  const onComposerSendClick = e => {
    const btn = e.target?.closest?.('[data-chat-composer-form] button[type="submit"], [data-chat-composer-form] button[aria-label*="Send" i], [data-chat-composer-form] button[aria-label*="发送"]');
    if (btn && !btn.disabled) notifySend();
  };
  const onChatCopy = e => {
    if (!e.target?.closest?.("[data-message-role]")) return;
    const now = Date.now();
    try { rig?.notify?.("code-copied"); } catch {}
    if (settings.petTalk && now - lastCopyChimeAt > 20000 && now >= sayUntil - 200 && Math.random() < 0.5) {
      lastCopyChimeAt = now;
      const actor = pickActivePetEl();
      if (actor) updateSpeech(actor, false, true, "copied");
    }
  };
  const onBondUpdated = ev => {
    refreshCodexBadges();
    const info = t3FormatPetBondEvent(ev?.detail, zh());
    if (!info || !settings.petTalk) return;
    const now = Date.now();
    if (info.kind !== "levelUp" && now - lastBondToastAt <= 2500) return;
    lastBondToastAt = now;
    const actor = (info.species && rigHost && !rigHost.hidden ? [...rigHost.querySelectorAll(".ag-v2-mascot-actor")].find(n => String(n.getAttribute("data-mascot-id") || "").toLowerCase().startsWith(info.species)) : null) || pickActivePetEl();
    if (!actor) return;
    spawnPetFx(actor, ["★","✨","♥"], info.species);
    showDirectLine(actor, info.text, now, "celebrate", 5800);
  };
  const onPetActionEvent = ev => {
    const act = typeof ev?.detail === "string" ? ev.detail : ev?.detail?.action;
    if (act) runPetAction(act);
  };
  const onPetShortcut = e => {
    if (e.key === "Escape" && petBarOpen) {
      petBarOpen = false; tick(); return;
    }
    if (e.altKey && e.shiftKey && String(e.key || "").toLowerCase() === "c") {
      if (petPaw.hidden) return;
      e.preventDefault();
      petBarOpen = !petBarOpen;
      tick();
    }
  };
  const onDocPointerDownPet = e => {
    if (petBarOpen && !petBar.contains?.(e.target) && !petPaw.contains?.(e.target)) {
      petBarOpen = false;
      petBar.hidden = true;
      petPaw.setAttribute("aria-expanded", "false");
    }
    if (!rig || !rigHost || rigHost.hidden || wasYielding) return;
    if (rigHost.contains?.(e.target) || petBar.contains?.(e.target) || petPaw.contains?.(e.target)) return;
    const now = Date.now();
    if (now - lastRippleAt <= 900) return;
    const form = doc.querySelector("[data-chat-composer-form]");
    const shell = visible(form?.closest('[data-slot="composer-shell"]') ?? form);
    const stack = visible(doc.querySelector('[data-chat-composer-stack="true"]')) ?? shell;
    if (!shell || !stack || Math.abs(e.clientY - stack.top) >= 260) return;
    lastRippleAt = now;
    try { rig.notify?.("ripple", { x: e.clientX - shell.left }); } catch {}
  };
  const onDocEffortClick = e => {
    const btn = e.target?.closest?.('[data-model-picker-effort] button, [data-effort-row] button, button[data-effort-level], [data-effort-level], button[data-effort]');
    if (!btn || !rig) return;
    const raw = String(btn.getAttribute?.("data-effort-level") || btn.getAttribute?.("data-effort") || btn.innerText || "").trim();
    if (/xhigh|极高/i.test(raw)) { try { rig.notify?.("effort-tier", { tier: "xhigh" }); } catch {} }
    else if (/high|高/i.test(raw)) { try { rig.notify?.("effort-tier", { tier: "high" }); } catch {} }
  };
  const onDocRimMove = e => {
    if (!rig || !rigHost || rigHost.hidden || !settings.petMotion || wasYielding) return;
    const now = Date.now();
    if (now - lastRimMoveAt < 85) return;
    lastRimMoveAt = now;
    const form = doc.querySelector("[data-chat-composer-form]");
    const shell = visible(form?.closest('[data-slot="composer-shell"]') ?? form);
    const stack = visible(doc.querySelector('[data-chat-composer-stack="true"]')) ?? shell;
    if (!shell || !stack) { try { rig.setRimLight?.(null); } catch {} return; }
    const dy = Math.abs(e.clientY - stack.top);
    const insideX = e.clientX >= shell.left - 60 && e.clientX <= shell.right + 60;
    if (dy <= 170 && insideX) {
      const strength = Math.max(0.08, Math.min(1, 1 - dy / 170));
      try { rig.setRimLight?.({ active: true, localX: e.clientX - shell.left, strength, toneKey: "default", dark: doc.documentElement.classList.contains("dark") }); } catch {}
    } else {
      try { rig.setRimLight?.(null); } catch {}
    }
  };
  doc.addEventListener("keydown",touch,{capture:true,passive:true});
  doc.addEventListener("pointerdown",touch,{capture:true,passive:true});
  doc.addEventListener("pointerdown",onDocPointerDownPet,{capture:true,passive:true});
  doc.addEventListener("pointermove",onDocRimMove,{passive:true});
  doc.addEventListener("keydown",onPetShortcut,true);
  doc.addEventListener("input",onComposerInput,{capture:true,passive:true});
  doc.addEventListener("keydown",onComposerKey,{capture:true,passive:true});
  doc.addEventListener("click",onComposerSendClick,{capture:true,passive:true});
  doc.addEventListener("click",onDocEffortClick,{capture:true,passive:true});
  doc.addEventListener("copy",onChatCopy,{capture:true,passive:true});
  win.addEventListener("ag-prism:mascot-bond-updated", onBondUpdated);
  win.addEventListener("t3e-prism-pet-action", onPetActionEvent);
  const refreshTrim = () => {
    trimAt = Date.now();
    const css = t3ThemeTrim(win,doc);
    if (trim.textContent !== css) trim.textContent = css;
  };
  let trimMo = null;
  if (typeof win.MutationObserver === "function") {
    trimMo = new win.MutationObserver(() => {
      trimAt = 0; refreshTrim(); win.setTimeout(refreshTrim, 120);
    });
    trimMo.observe(doc.documentElement, { attributes: true, attributeFilter: ["class", "data-theme-id", "style"] });
  }
  const onOpenAiCfg = () => {
    prismTabActive = true;
    scrollLockUntil = Date.now() + 800;
    const appBtn = doc.querySelector('button[data-settings-section="/settings/appearance"]');
    if (appBtn) { selfClickingApp = true; try { appBtn.click(); } finally { selfClickingApp = false; } }
    win.setTimeout(() => { drawPrefs(); scrollToCat("ai"); }, 120);
  };
  win.addEventListener("t3e-prism-open-ai", onOpenAiCfg);
  win.addEventListener("resize",tick);
  win.addEventListener("hashchange",tick);
  const onLandingSync = () => { load(); drawn = ""; tick(); };
  const onLandingStorage = e => { if (e.key === T3_LANDING_KEY) onLandingSync(); };
  win.addEventListener("storage",onLandingStorage);
  win.addEventListener("t3e-prism-landing-sync",onLandingSync);
  win.addEventListener("t3e-prism-prefs-filter",applySettingsFilter);
  const timer = win.setInterval(tick,300);
  tick();
  return { tick, stop:() => { win.clearInterval(timer); cancelBanter(); stopBubbleFollow(); if (bubbleCloseTimer) win.clearTimeout?.(bubbleCloseTimer); if (popFlipTimer) win.clearTimeout?.(popFlipTimer); if (dragCheckTimer) win.clearTimeout?.(dragCheckTimer); if (errorClearTimer) win.clearTimeout?.(errorClearTimer); if (spyRaf) win.cancelAnimationFrame?.(spyRaf); trimMo?.disconnect(); detachSpy(); for (const fxEl of fxNodes) fxEl.remove?.(); fxNodes.clear(); doc.removeEventListener("keydown",touch,true); doc.removeEventListener("pointerdown",touch,true); doc.removeEventListener("pointerdown",onDocPointerDownPet,true); doc.removeEventListener("pointermove",onDocRimMove); doc.removeEventListener("keydown",onPetShortcut,true); doc.removeEventListener("input",onComposerInput,true); doc.removeEventListener("keydown",onComposerKey,true); doc.removeEventListener("click",onComposerSendClick,true); doc.removeEventListener("click",onDocEffortClick,true); doc.removeEventListener("copy",onChatCopy,true); win.removeEventListener("ag-prism:mascot-bond-updated", onBondUpdated); win.removeEventListener("t3e-prism-pet-action", onPetActionEvent); win.removeEventListener("t3e-prism-open-ai", onOpenAiCfg); win.removeEventListener("resize",tick); win.removeEventListener("hashchange",tick); win.removeEventListener("storage",onLandingStorage); win.removeEventListener("t3e-prism-landing-sync",onLandingSync); win.removeEventListener("t3e-prism-prefs-filter",applySettingsFilter); card.remove(); trim.remove(); pet.remove(); bubble.remove(); petPaw.remove(); petBar.remove(); dropRig(); style.remove(); doc.querySelector(".t3e-prefs")?.remove(); doc.querySelector('.t3e-prefs-toolbar[data-t3e-prism-toolbar="1"]')?.remove(); win.__t3ePrismLanding = false; } };
}

if (typeof window !== "undefined" && typeof document !== "undefined" && window.location &&
    ["http:","https:","t3code:"].includes(window.location.protocol)) {
  try { t3StartLanding(window); } catch {}
}

// ---- Extras: effects and appearance (all off by default) ----
export const T3_EXTRA_DEFAULTS = Object.freeze({
  glow:"off", caret:false, quote:false, chatFont:"default", codeFont:"default",
  corners:"default", bubble:"default", wallDim:60, wallpaper:"", css:"",
  palette:"theme", accent:"", fontSize:"default", ligatures:false, sidebarCompact:false, rim:false,
  ripple:false, streamFade:false, scrollSmooth:false, middleScroll:false, strictFocus:false,
  drafts:false, stickyCode:false, quietDiff:false, outline:false, sideStage:false,
  motion:"full", snow:false, chime:false,
  modelKeys:"off", dock:false, turnKeys:false, codeHeader:false, wallVideo:false, workshop:false, shaderWorld:"off", island:"off",
  uiFont:"default", foldCode:false, aiUrl:"", aiKey:"", aiModel:"", aiTranslate:false, aiEnhance:false, aiSuggest:false,
  thoughtTranslate:"off", annotate:false, convReorder:false, projectPartitions:false, inlineDiffEnhance:false, largeFileViewer:false,
  auroraOrb:"off", codexFlow:false, effortMemory:false, contextMenu:false, scrollButtons:false, batterySaver:false, terminalFont:"default",
  accentTone:"follow", ambientIntensity:100, convRippleIntensity:25, darkAura:"off", darkAuraStyle:"prism", convRipple:"off",
  thoughtView:"immersive", permissionIconTone:"off", placeholderStyle:"default", composerRestyle:false,
  sidebarRestyle:false, sidebarNavFold:false, sidePanelVerticalTabs:false, ignoreReducedMotion:false,
  contextGuard:false, prismDockPinned:false, aiEnhancePreset:"concise", singleTildeGuard:false,
  uiFontCustom:"", chatFontCustom:"", codeFontCustom:"", terminalFontCustom:"",
  vialMode:false, annotationBasket:false, homePlaque:false, compactThreshold:80, perfMode:"balanced",
  updateCheck:true,
});
const T3_EXTRA_CHOICES = {
  glow:["off","running","always"], chatFont:["default","serif","rounded","kaiti","mono","system"],
  codeFont:["default","menlo","monaco","jetbrains","fira","ptmono"], corners:["default","sharp","soft","round"],
  palette:["theme","obsidian","warm","crystal","alabaster","terracotta","porcelain","lilac","night",
    "terracottaNight","terracottaDay","jadeNight","jadeDay","violetNight","violetDay","oceanNight","oceanDay"],
  fontSize:["default","small","large","xlarge"], motion:["full","calm","off"],
  bubble:["default","prism","aura","outline","tint","plain"],
  shaderWorld:["off","obsidian-caustics","liquid-mica","obsidian-facets","monolith-meridian"], island:["off","mini","large"], modelKeys:["off","flat","deep"], uiFont:["default","system","serif","rounded","kaiti","mono"],
  thoughtTranslate:["off","button","auto"],
  auroraOrb:["off","on"], terminalFont:["default","menlo","monaco","jetbrains","fira","ptmono"],
  accentTone:["follow","cobalt","iris","amber","mono"],
  darkAura:["off","subtle","medium","full"], darkAuraStyle:["prism","neon","classic","amber","mono"],
  convRipple:["off","subtle","medium","full"], thoughtView:["immersive","bilingual"],
  permissionIconTone:["off","duotone"], placeholderStyle:["default","studio"],
  aiEnhancePreset:["concise","architecture","debug","elaborate"],
  compactThreshold:[60,70,80,90], perfMode:["balanced","quality","eco"],
};
const T3_THREAD_ORDER_KEY = "t3e-prism-thread-order";
export function t3ProjectHue(name) {
  let h = 0;
  const s = String(name || "");
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
  return h;
}
export function t3ComputeDiffStats(lines) {
  let add = 0, del = 0;
  for (const row of lines || []) {
    if (row === "addition") add++;
    else if (row === "deletion") del++;
  }
  return { add, del };
}
export function t3SliceLinesWindow(text, startLine, count) {
  const all = String(text ?? "").split("\n");
  const total = all.length;
  const s = Math.max(0, Math.min(total - 1, Math.floor(startLine || 0)));
  const c = Math.max(1, Math.min(total - s, Math.floor(count || 120)));
  return { total, start: s, lines: all.slice(s, s + c) };
}
export function t3FindMatches(text, query, limit = 500) {
  const q = String(query || "").toLowerCase();
  if (!q) return [];
  const all = String(text ?? "").split("\n");
  const hits = [];
  for (let i = 0; i < all.length && hits.length < limit; i++) {
    if (all[i].toLowerCase().includes(q)) hits.push(i);
  }
  return hits;
}
const T3_EXTRA_KEY = "t3e-prism-extras";
const T3_CHAT_FONTS = {
  system:'"Heiti SC",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
  serif:'"New York",ui-serif,Georgia,"Songti SC","STSong","Hiragino Mincho ProN","Noto Serif CJK SC",serif',
  rounded:'ui-rounded,"Hiragino Maru Gothic ProN","Yuanti SC","STYuanti-SC-Regular","Arial Rounded MT Bold",sans-serif',
  kaiti:'"Kaiti SC","STKaiti","Kai","BiauKai",Georgia,serif',
  mono:'ui-monospace,"SF Mono",Menlo,"PingFang SC",monospace',
};
const T3_CODE_FONTS = {
  menlo:'Menlo,"SF Mono",monospace',
  monaco:'Monaco,Menlo,monospace',
  jetbrains:'"JetBrains Mono","SF Mono",Menlo,monospace',
  fira:'"Fira Code","SF Mono",Menlo,monospace',
  ptmono:'"PT Mono","SF Mono",Menlo,monospace',
};
const T3_ACCENT_TONES = { cobalt:"#3B82F6", iris:"#8B5CF6", amber:"#D97706", mono:"#64748B" };
const T3_CUSTOM_FONT_KEYS = new Set(["uiFontCustom","chatFontCustom","codeFontCustom","terminalFontCustom"]);
const t3CleanFont = v => (typeof v === "string" && /^[a-zA-Z0-9\u4e00-\u9fff ,"'_-]{0,120}$/.test(v.trim())) ? v.trim() : "";

export function t3ExtraSettings(raw) {
  const out = { ...T3_EXTRA_DEFAULTS };
  let data;
  try { data = JSON.parse(raw); } catch { return out; }
  for (const [k,v] of Object.entries(data ?? {})) {
    if (!(k in out)) continue;
    const ok = T3_EXTRA_CHOICES[k] ? T3_EXTRA_CHOICES[k].includes(v)
      : (k === "wallDim" || k === "ambientIntensity" || k === "convRippleIntensity") ? Number.isInteger(v) && v >= 0 && v <= (k === "wallDim" ? 95 : 100)
      : T3_CUSTOM_FONT_KEYS.has(k) ? typeof v === "string" && v.trim() === t3CleanFont(v)
      : k === "wallpaper" ? typeof v === "string" && (v === "" || /^data:image\/(png|jpeg|webp|gif);base64,[a-zA-Z0-9+/=]+$/.test(v)) && v.length < 4_000_000
      : k === "css" ? typeof v === "string" && v.length <= 8000
      // Plain HTTP only for this computer: a key must not cross a network unencrypted.
      : k === "aiUrl" ? typeof v === "string" && v.length <= 300 && (v === "" || /^https:\/\/[^\s"']+$|^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/[^\s"']*)?$/.test(v))
      : k === "aiKey" ? typeof v === "string" && v.length <= 400 && !/\s/.test(v)
      : k === "aiModel" ? typeof v === "string" && v.length <= 120
      : k === "accent" ? v === "" || /^#[0-9a-f]{6}$/i.test(v)
      : typeof v === "boolean";
    if (ok) out[k] = v;
  }
  return out;
}

// Obsidian Prism's palettes, mapped onto T3's theme variables. "theme" keeps
// whatever theme (and its decorations) is active.
const T3_PALETTES = {
  obsidian:["#0E0E11","#09090B","#17171C","#E8E8EC","#2A2A31","#669DF6"],
  warm:["#141413","#10100F","#1C1C1A","#EDEAE3","#2E2D29","#D7A25A"],
  crystal:["#F4F7FB","#E8EEF6","#FFFFFF","#17212F","#D5DEEA","#3A6FD8"],
  alabaster:["#F6F4EE","#EBE6DC","#FFFDF8","#2A2620","#DDD6C8","#A86B2D"],
  terracotta:["#1B1412","#140F0D","#261C19","#F1E4DC","#3A2A25","#D9795A"],
  porcelain:["#F5F6F7","#E9ECEF","#FFFFFF","#1E252B","#D8DDE2","#3E7C8C"],
  lilac:["#F4F2F9","#E9E5F4","#FFFFFF","#252036","#D9D3EA","#7A63C9"],
  night:["#0B1020","#070B18","#131A2E","#DCE4F7","#232C47","#7FA2FF"],
  terracottaNight:["#1C1816","#151211","#26211E","#F1E6DE","#302723","#E6915C"],
  terracottaDay:["#F8F5F0","#EFE9E2","#FFFFFF","#2B231E","#ECE3D9","#C25E28"],
  jadeNight:["#161D1B","#101514","#202A27","#E2F0EB","#24312D","#5EC4A6"],
  jadeDay:["#F4F8F6","#E8F0ED","#FFFFFF","#1B2925","#DDE9E4","#1D836B"],
  violetNight:["#1A1721","#131118","#24202E","#EAE6F5","#2A2437","#A98EF5"],
  violetDay:["#F7F5FB","#EDE9F5","#FFFFFF","#241F33","#E4DDF2","#7350C4"],
  oceanNight:["#171B22","#101318","#212733","#E0EAF2","#252E3C","#4FC3E8"],
  oceanDay:["#F4F7FA","#E9EEF4","#FFFFFF","#1B2530","#DDE6F0","#2B76A8"],
};
const T3_LIGHT_PALETTES = ["crystal","alabaster","porcelain","lilac","terracottaDay","jadeDay","violetDay","oceanDay"];
export const T3_THEME_STORE = [
  ["Classic","经典",[["theme","Current theme","当前主题"],["obsidian","Obsidian","曜石黑"],["warm","Warm black","暖黑"],["night","Night","夜蓝"],["terracotta","Terracotta","陶土"],["crystal","Crystal","水晶"],["alabaster","Alabaster","象牙"],["porcelain","Porcelain","瓷白"],["lilac","Lilac","丁香"]]],
  ["Borealis ceramic","Borealis 陶瓷",[["terracottaNight","Terracotta dark","赤陶·深"],["jadeNight","Jade dark","青瓷·深"],["violetNight","Violet dark","紫釉·深"],["oceanNight","Deep sea dark","深海·深"],["terracottaDay","Terracotta light","赤陶·浅"],["jadeDay","Jade light","青瓷·浅"],["violetDay","Violet light","紫釉·浅"],["oceanDay","Deep sea light","深海·浅"]]],
];
export function t3PaletteCss(name, accent = "") {
  const out = [], p = T3_PALETTES[name];
  if (p) {
    const [bg,side,card,fg,border,primary] = p;
    const vars = { background:bg, "app-theme-canvas":bg, "app-theme-chrome":side, "app-theme-toolbar":card,
      sidebar:side, "sidebar-border":border, card, popover:card, foreground:fg,
      "card-foreground":fg, "popover-foreground":fg, "sidebar-foreground":fg, border, input:border,
      muted:`color-mix(in srgb,${fg} 8%,${bg})`, "muted-foreground":`color-mix(in srgb,${fg} 64%,${bg})`,
      accent:`color-mix(in srgb,${primary} 16%,transparent)`, "app-theme-accent":primary, primary, ring:primary };
    // A light palette under a dark theme (or the reverse) would leave unreadable text,
    // so each palette only applies in its own mode.
    const light = T3_LIGHT_PALETTES.includes(name);
    const root = light ? "html:root:not(.dark)" : "html:root.dark";
    out.push(`${root}{${Object.entries(vars).map(([k,v]) => `--${k}:${v}!important`).join(";")}}`,
      `${root},${root} body{background-color:${bg}!important}`);
  }
  if (accent) out.push(`:root,:root.dark,html[data-theme-id]{--primary:${accent}!important;--ring:${accent}!important;--app-theme-accent:${accent}!important}`);
  return out.join("\n");
}

export function t3ExtraCss(s) {
  const css = [], msg = "[data-message-role]";
  const effAccent = s.accent || T3_ACCENT_TONES[s.accentTone] || "";
  const palette = t3PaletteCss(s.palette, effAccent);
  if (palette) css.push(palette);
  const size = { small:"13px", large:"15.5px", xlarge:"17px" }[s.fontSize];
  if (size) css.push(`${msg},${msg} p,${msg} li,[data-chat-composer-form] [contenteditable]{font-size:${size}!important}`);
  if (s.ligatures) css.push(`pre,code{font-variant-ligatures:contextual common-ligatures!important}`);
  if (s.sidebarCompact) css.push(`[data-sidebar="content"] [data-thread-item] [data-testid="sidebar-row-card"],[data-sidebar="content"] [data-testid="sidebar-row-slim"]{padding-top:1px!important;padding-bottom:1px!important;min-height:0!important}`);
  if (s.rim) css.push(`[data-slot="composer-shell"],[data-chat-composer-main-surface][data-ag-cs-prism-box],.t3e-card[data-ag-cs-prism-box]{position:relative}`);
  // Never apply scroll-behavior:smooth to .messages-timeline-scroll: LegendList relies on synchronous scrollBy/scrollTop reads.
  if (s.scrollSmooth) css.push(`.t3e-dock-body,.t3e-lfv-body{scroll-behavior:smooth}`);
  // With contained long code the header already sits above the scrolling box.
  if (s.codeHeader) css.push(`.chat-markdown-codeblock{overflow:clip!important}.chat-markdown-codeblock-header{position:sticky;top:0;z-index:2;background:var(--card,var(--background))}`);
  if (s.stickyCode) css.push(`[data-message-role="assistant"] pre{max-height:60vh;overflow:auto}`);
  if (s.quietDiff) css.push(`[data-diff-line-type="addition"],[data-line-type="addition"]{background:color-mix(in srgb,#2f9e68 9%,transparent)!important;box-shadow:inset 2px 0 0 #2f9e68}[data-diff-line-type="deletion"],[data-line-type="deletion"]{background:color-mix(in srgb,#c2525a 9%,transparent)!important;box-shadow:inset 2px 0 0 #c2525a}[data-diff-file-key],[data-diff],[data-diff-type]{border-left:2px solid color-mix(in srgb,var(--primary) 45%,transparent)!important}`);
  if (s.codexFlow) css.push(`[data-timeline-row-kind="work"] .border,[data-timeline-row-kind="working"] .border{border-color:color-mix(in srgb,var(--border) 35%,transparent)!important;background:transparent!important}[data-timeline-row-kind="work"]{padding-top:2px!important;padding-bottom:2px!important}`);
  if (s.streamFade && s.motion === "full") css.push(`[data-message-role="assistant"] :is(p,li,pre,table){animation:t3e-fade .32s cubic-bezier(.2,.7,.2,1)}@keyframes t3e-fade{from{opacity:.2}to{opacity:1}}`);
  if (s.motion === "calm") css.push(`*,*::before,*::after{animation-duration:.6s!important;transition-duration:.08s!important}`);
  if (s.motion === "off") css.push(`*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}`);
  const uiF = t3CleanFont(s.uiFontCustom) || T3_CHAT_FONTS[s.uiFont] || "";
  if (uiF) css.push(`:root,:host{--font-sans:${uiF}!important}html,body,body *:not(pre):not(pre *):not(code):not(code *):not(.xterm):not(.xterm *):not(kbd){font-family:var(--font-sans)!important}`);
  if (s.foldCode) css.push(`.chat-markdown-codeblock[data-t3e-folded] pre{max-height:12em!important;overflow:hidden!important;-webkit-mask-image:linear-gradient(#000 60%,transparent)}.t3e-fold{display:block;width:100%;border:0;border-top:1px solid var(--border);background:transparent;color:var(--muted-foreground);font:inherit;font-size:11.5px;padding:3px;cursor:pointer}`);
  const chatF = t3CleanFont(s.chatFontCustom) || T3_CHAT_FONTS[s.chatFont] || "";
  if (chatF) css.push(`${msg},${msg} *:not(pre):not(pre *):not(code):not(code *):not(kbd),[data-chat-composer-form] [contenteditable],[data-chat-composer-form] [contenteditable] *{font-family:${chatF}!important}`);
  const codeF = t3CleanFont(s.codeFontCustom) || T3_CODE_FONTS[s.codeFont] || "";
  if (codeF) css.push(`:root,:host{--font-mono:${codeF}!important}pre,pre *,code,code *,kbd{font-family:var(--font-mono)!important}`);
  const termF = t3CleanFont(s.terminalFontCustom) || T3_CODE_FONTS[s.terminalFont] || "";
  if (termF) css.push(`.xterm,.xterm-rows,.xterm-screen,.xterm span{font-family:${termF}!important}`);
  const radius = { sharp:"0.125rem", soft:"0.75rem", round:"1.1rem" }[s.corners];
  if (radius) css.push(`:root{--radius:${radius}!important;--radius-sm:calc(${radius} * .6)!important;--radius-md:calc(${radius} * .85)!important;--radius-lg:${radius}!important;--radius-xl:calc(${radius} * 1.25)!important;--radius-2xl:calc(${radius} * 1.5)!important}[data-slot="composer-shell"],[data-slot="composer-host"],[data-chat-composer-main-surface],[data-chat-composer-surface],[data-user-message-bubble],.t3e-landing,.t3e-prefs-box,.t3e-card{border-radius:${radius}!important}`);
  const bubble = '[data-message-role="user"] [data-user-message-bubble],[data-message-role="user"] .rounded-2xl';
  if (s.bubble === "prism") css.push(`${bubble}{background:linear-gradient(135deg,color-mix(in srgb,var(--primary) 16%,var(--card,var(--background))),color-mix(in srgb,var(--app-theme-accent,var(--primary)) 8%,var(--card,var(--background))))!important;border:1px solid color-mix(in srgb,var(--primary) 42%,var(--border))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 6px 20px color-mix(in srgb,var(--primary) 12%,transparent)!important;backdrop-filter:blur(14px)}`);
  if (s.bubble === "aura") css.push(`${bubble}{background:color-mix(in srgb,var(--card,var(--background)) 90%,var(--primary) 10%)!important;border:1px solid color-mix(in srgb,var(--primary) 30%,var(--border))!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--primary) 14%,transparent),0 8px 26px color-mix(in srgb,var(--primary) 18%,transparent)!important}`);
  if (s.bubble === "outline") css.push(`${bubble}{background:transparent!important;border:1px solid var(--border)!important}`);
  if (s.bubble === "tint") css.push(`${bubble}{background:color-mix(in srgb,var(--primary) 16%,var(--background))!important}`);
  if (s.bubble === "plain") css.push(`${bubble}{background:transparent!important;border-color:transparent!important;box-shadow:none!important}`);
  if (s.composerRestyle) css.push(`[data-slot="composer-shell"],[data-chat-composer-main-surface]{background:color-mix(in srgb,var(--card,var(--background)) 82%,transparent)!important;backdrop-filter:blur(22px) saturate(165%)!important;border:1px solid color-mix(in srgb,var(--foreground) 14%,var(--border))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 14px 36px rgba(0,0,0,.16)!important}[data-chat-composer-surface]{background:transparent!important}`);
  if (s.sidebarRestyle) css.push(`[data-sidebar="sidebar"],aside[data-slot="sidebar"]{background:color-mix(in srgb,var(--sidebar,var(--card,var(--background))) 84%,transparent)!important;backdrop-filter:blur(20px) saturate(150%)!important;border-right:1px solid color-mix(in srgb,var(--border) 78%,transparent)!important}`);
  if (s.sidebarNavFold) css.push(`[data-sidebar="content"] [data-thread-item]{margin-top:0!important;margin-bottom:0!important}[data-sidebar="header"]{padding-top:6px!important;padding-bottom:6px!important}`);
  if (s.sidePanelVerticalTabs) css.push(`[data-right-panel-tab-list]{flex-direction:column!important;align-items:stretch!important;width:auto!important;height:auto!important;overflow:visible!important}[data-right-panel-tab-list] > div{flex-direction:column!important;align-items:stretch!important;width:auto!important;height:auto!important}[data-right-panel-tab-list] [data-active-tab]{max-width:none!important;width:auto!important;justify-content:flex-start!important}[data-right-panel-tab-list] .t3e-new-tab-add{position:static!important;flex:none!important}`);
  if (s.permissionIconTone === "duotone") css.push(`.t3e-perm-btn svg,[data-composer-permissions-trigger] svg,[data-composer-permissions] svg,[data-chat-composer-form] button[aria-label*="access" i] svg{color:var(--primary)!important;fill:color-mix(in srgb,var(--primary) 22%,transparent)!important}`);
  if (s.placeholderStyle === "studio") css.push(`[data-chat-composer-form] [contenteditable][data-empty="true"]::before,[data-chat-composer-form] [data-placeholder]::before,[data-chat-composer-form] .pointer-events-none.select-none{font-style:italic!important;letter-spacing:.015em!important;opacity:.7!important}`);
  const amb = Math.max(0, Math.min(100, Number.isFinite(s.ambientIntensity) ? s.ambientIntensity : 100)) / 100;
  if (amb !== 1 || s.auroraOrb === "on" || s.glow !== "off" || s.darkAura !== "off") {
    css.push(`:root{--t3e-amb:${amb}}.t3e-aurora-orb{opacity:${(0.64 * amb).toFixed(3)}!important}`);
  }
  // The picture sits above the theme's own art with adjustable transparency and
  // never takes clicks, so theme decorations stay visible around it.
  if (!s.workshop && s.wallpaper) css.push(`.t3e-wall{position:fixed;inset:0;z-index:2147483000;pointer-events:none;background:url("${s.wallpaper}") center/cover no-repeat;opacity:${(100 - s.wallDim) / 400}}`);
  if (s.css) css.push(s.css);
  return css.join("\n");
}

// Two-letter keycap symbol, like an element in a periodic table.
export function t3ModelSymbol(name) {
  const words = String(name ?? "").replace(/^(claude|gpt|gemini)[\s-]+/i,"").split(/[^a-z0-9.]+/i).filter(Boolean);
  const word = words.find(w => /^[a-z]/i.test(w)) ?? words[0] ?? "?";
  const version = words.join(" ").match(/\d+(\.\d+)?/)?.[0];
  return version ? word[0].toUpperCase() + version : word[0].toUpperCase() + (word[1] ?? "").toLowerCase();
}
export function t3ModelKeys(props, query = "") {
  const q = String(query).trim().toLowerCase(), groups = [];
  for (const entry of props?.instanceEntries ?? []) {
    if (entry.enabled === false || entry.isAvailable === false || (entry.status && entry.status !== "ready" && entry.status !== "warning")) continue;
    // A running thread may only switch within its own provider, exactly as T3's picker does.
    if (props.lockedProvider && entry.driverKind !== props.lockedProvider) continue;
    if (props.lockedContinuationGroupKey && entry.continuationGroupKey !== props.lockedContinuationGroupKey) continue;
    const models = (props.modelOptionsByInstance?.get?.(entry.instanceId) ?? []).filter(m =>
      !m.isLegacy && !m.isUnavailable && (!q || `${m.name} ${m.slug} ${entry.displayName}`.toLowerCase().includes(q)));
    if (models.length) groups.push({ id:entry.instanceId, name:entry.displayName ?? entry.instanceId, models });
  }
  return groups;
}

// One OpenAI-compatible chat call to the endpoint the user typed in. Nothing is sent without it.
export async function t3AiRequest(settings, system, user, fetchFn = globalThis.fetch) {
  const base = String(settings?.aiUrl ?? "").replace(/\/+$/,""), model = String(settings?.aiModel ?? "").trim();
  if (!base || !model) throw new Error("not-configured");
  const url = base.endsWith("/chat/completions") ? base : base + "/chat/completions";
  const response = await fetchFn(url, {
    method:"POST", credentials:"omit", cache:"no-store", redirect:"error", signal:globalThis.AbortSignal?.timeout?.(60000),
    headers:{ "Content-Type":"application/json", ...(settings.aiKey ? { Authorization:"Bearer " + settings.aiKey } : {}) },
    body:JSON.stringify({ model, stream:false, messages:[{ role:"system", content:system },{ role:"user", content:String(user).slice(0,12000) }] }),
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const text = (await response.json())?.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) throw new Error("empty reply");
  return text.trim();
}
export function t3Suggestions(reply) {
  const text = String(reply ?? "");
  let list;
  try { list = JSON.parse(text.slice(text.indexOf("["), text.lastIndexOf("]") + 1)); }
  catch { list = text.split("\n").map(line => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/,"")); }
  return (Array.isArray(list) ? list : []).filter(x => typeof x === "string" && x.trim()).slice(0,3).map(x => x.trim().slice(0,200));
}

export const t3QuoteText = selection => {
  const text = String(selection ?? "").trim().slice(0,4000);
  return text ? text.split("\n").map(line => "> " + line).join("\n") + "\n" : "";
};

// Stabilize LegendList's virtualized timeline scroll during active streaming without blocking user scrolling.
export function t3BindTimelineScrollGuard(win, doc, opts = {}) {
  const isWorking = typeof opts.isWorking === "function" ? opts.isWorking : () => false;
  const isFindOpen = typeof opts.isFindOpen === "function"
    ? opts.isFindOpen
    : () => Boolean(doc?.querySelector?.("[data-thread-find-highlights]"));
  const getNow = typeof opts.now === "function" ? opts.now : () => Date.now();
  let lastUserActionAt = 0, lastUserUpAt = 0, allowJumpUntil = 0, allowSmoothUntil = 0;
  const records = new Map();
  const onWheel = e => {
    const t = getNow();
    lastUserActionAt = t;
    if ((e?.deltaY ?? 0) < 0) lastUserUpAt = t;
  };
  const onPtr = () => { lastUserActionAt = getNow(); };
  const onKey = e => {
    const key = String(e?.key || "");
    if (!["PageUp","PageDown","Home","End","ArrowUp","ArrowDown"," "].includes(key)) return;
    const isPage = key === "PageUp" || key === "PageDown" || key === "Home" || key === "End";
    if (!isPage && e?.target?.closest?.("input,textarea,select,[contenteditable='true']")) return;
    const t = getNow();
    lastUserActionAt = t;
    if (key === "PageUp" || key === "Home" || key === "ArrowUp") lastUserUpAt = t;
  };
  doc?.addEventListener?.("wheel", onWheel, { capture: true, passive: true });
  doc?.addEventListener?.("touchstart", onPtr, { capture: true, passive: true });
  doc?.addEventListener?.("pointerdown", onPtr, { capture: true, passive: true });
  doc?.addEventListener?.("keydown", onKey, { capture: true, passive: true });
  const isSettling = el => Boolean(el?.closest?.("[data-chat-column]")?.hasAttribute?.("data-t3e-chat-settling"));
  const attach = el => {
    if (!el || records.has(el)) return;
    const origScrollTo = el.scrollTo;
    const origScrollBy = el.scrollBy;
    const hasOwnTo = Object.prototype.hasOwnProperty.call(el, "scrollTo");
    const hasOwnBy = Object.prototype.hasOwnProperty.call(el, "scrollBy");
    const wrappedTo = typeof origScrollTo === "function" ? function (...args) {
      if (isSettling(this)) return origScrollTo.apply(this, args);
      const t = getNow();
      const arg0 = args[0];
      const isObj = Boolean(arg0 && typeof arg0 === "object");
      const targetTop = isObj ? Number(arg0.top) : (args.length >= 2 ? Number(args[1]) : NaN);
      const working = Boolean(isWorking());
      const allowJump = t <= allowJumpUntil || Boolean(isFindOpen());
      const userRecent = (t - lastUserActionAt) <= 450 || (t - lastUserUpAt) <= 650;
      let nextArgs = args;
      if (working && !allowJump && !userRecent && Number.isFinite(targetTop)) {
        const cur = Number(this.scrollTop) || 0;
        const maxTop = Math.max(0, (Number(this.scrollHeight) || 0) - (Number(this.clientHeight) || 0));
        if (maxTop > 60 && (maxTop - cur) <= 180 && targetTop < cur - 24 && targetTop < maxTop - 24) {
          nextArgs = [isObj ? { ...arg0, top: maxTop, behavior: "instant" } : { left: Number(arg0) || 0, top: maxTop, behavior: "instant" }];
        }
      }
      if (working && t > allowSmoothUntil && nextArgs[0] && typeof nextArgs[0] === "object" && nextArgs[0].behavior === "smooth") {
        nextArgs = [{ ...nextArgs[0], behavior: "instant" }];
      }
      return origScrollTo.apply(this, nextArgs);
    } : null;
    const wrappedBy = typeof origScrollBy === "function" ? function (...args) {
      if (isSettling(this)) return origScrollBy.apply(this, args);
      const t = getNow();
      if (Boolean(isWorking()) && t > allowSmoothUntil && args[0] && typeof args[0] === "object" && args[0].behavior === "smooth") {
        args = [{ ...args[0], behavior: "instant" }];
      }
      return origScrollBy.apply(this, args);
    } : null;
    if (wrappedTo) el.scrollTo = wrappedTo;
    if (wrappedBy) el.scrollBy = wrappedBy;
    records.set(el, { origScrollTo, origScrollBy, hasOwnTo, hasOwnBy, wrappedTo, wrappedBy });
  };
  const sync = () => {
    for (const [el, rec] of records.entries()) {
      if (el?.isConnected === false) {
        if (rec.wrappedTo && el.scrollTo === rec.wrappedTo) { if (rec.hasOwnTo) el.scrollTo = rec.origScrollTo; else delete el.scrollTo; }
        if (rec.wrappedBy && el.scrollBy === rec.wrappedBy) { if (rec.hasOwnBy) el.scrollBy = rec.origScrollBy; else delete el.scrollBy; }
        records.delete(el);
      }
    }
    const list = doc?.querySelectorAll?.(".messages-timeline-scroll") || [];
    for (const el of list) attach(el);
  };
  const allowIntentionalJump = (ms = 900) => {
    const until = getNow() + Math.max(0, ms);
    allowJumpUntil = Math.max(allowJumpUntil, until);
    allowSmoothUntil = Math.max(allowSmoothUntil, until);
  };
  const destroy = () => {
    doc?.removeEventListener?.("wheel", onWheel, true);
    doc?.removeEventListener?.("touchstart", onPtr, true);
    doc?.removeEventListener?.("pointerdown", onPtr, true);
    doc?.removeEventListener?.("keydown", onKey, true);
    for (const [el, rec] of records.entries()) {
      if (rec.wrappedTo && el.scrollTo === rec.wrappedTo) { if (rec.hasOwnTo) el.scrollTo = rec.origScrollTo; else delete el.scrollTo; }
      if (rec.wrappedBy && el.scrollBy === rec.wrappedBy) { if (rec.hasOwnBy) el.scrollBy = rec.origScrollBy; else delete el.scrollBy; }
    }
    records.clear();
  };
  sync();
  return { sync, attach, allowIntentionalJump, destroy };
}

const T3_EXTRA_STYLE = `
.messages-timeline-scroll{scroll-behavior:auto!important}
:root,:root.dark{
 --ag-prism-bg-canvas:var(--app-theme-canvas,var(--background));
 --ag-prism-bg-surface:var(--app-theme-surface,var(--card,var(--background)));
 --ag-prism-bg-elevated:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 94%,transparent);
 --ag-prism-bg-card:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--background))) 90%,transparent);
 --ag-prism-bg-popover:var(--app-theme-surface-raised,var(--popover,var(--card,var(--background))));
 --ag-prism-bg-pill:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 8%,transparent);
 --ag-prism-bg-hover:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 12%,transparent);
 --ag-prism-bg-active:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 18%,transparent);
 --ag-prism-border-subtle:color-mix(in srgb,var(--app-theme-border,var(--border)) 62%,transparent);
 --ag-prism-border-default:var(--app-theme-border,var(--border));
 --ag-prism-border-strong:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 28%,var(--app-theme-border,var(--border)));
 --ag-prism-text-primary:var(--app-theme-text,var(--foreground));
 --ag-prism-text-secondary:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 80%,var(--app-theme-canvas,var(--background)));
 --ag-prism-text-muted:var(--muted-foreground,color-mix(in srgb,var(--app-theme-text,var(--foreground)) 58%,var(--app-theme-canvas,var(--background))));
 --ag-prism-accent:var(--app-theme-accent,var(--primary));
 --ag-prism-accent-soft:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 18%,transparent);
 --ag-prism-accent-border:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 45%,transparent);
 --ag-prism-status-success:#34d399;
 --ag-prism-status-error:#f87171;
 --ag-prism-glass-sheen:rgba(255,255,255,.08);
 --ag-prism-shadow-popover:0 22px 56px rgba(0,0,0,.55);
 --ag-prism-font-sans:var(--font-sans,-apple-system,BlinkMacSystemFont,sans-serif);
 --ag-prism-font-mono:var(--font-mono,ui-monospace,Menlo,monospace);
 --ag-cs-accent:var(--app-theme-accent,var(--primary));
 --ag-cs-border:var(--app-theme-border,var(--border));
 --ag-cs-surface-2:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--background))) 86%,var(--app-theme-text,var(--foreground)) 4%);
 --ag-prism-codex-bg:var(--app-theme-surface-raised,var(--popover,var(--card,var(--background))));
 --ag-prism-codex-border:var(--app-theme-border,var(--border));
 --ag-prism-codex-fg:var(--app-theme-text,var(--foreground));
 --ag-borealis-canvas:var(--app-theme-canvas,var(--background));
 --ag-borealis-surface:var(--app-theme-surface,var(--card,var(--background)));
 --ag-borealis-surface-high:var(--app-theme-surface-raised,var(--popover,var(--card,var(--background))));
 --ag-borealis-well:color-mix(in srgb,var(--app-theme-canvas,var(--background)) 92%,var(--app-theme-text,var(--foreground)) 6%);
 --ag-borealis-ink-1:var(--app-theme-text,var(--foreground));
 --ag-borealis-ink-2:var(--muted-foreground,color-mix(in srgb,var(--app-theme-text,var(--foreground)) 65%,var(--app-theme-canvas,var(--background))));
 --ag-borealis-island-shadow:0 22px 52px rgba(0,0,0,.48);
}
html:not(.dark){
 --ag-prism-status-success:#15803d;
 --ag-prism-status-error:#dc2626;
 --ag-prism-glass-sheen:rgba(255,255,255,.55);
 --ag-prism-shadow-popover:0 20px 48px rgba(15,23,42,.16);
 --ag-borealis-island-shadow:0 20px 48px rgba(15,23,42,.14);
}
.t3e-glow,.t3e-glow-edge{position:fixed;pointer-events:none;z-index:11}
.t3e-glow-edge{z-index:12}
.t3e-glow{mask-image:radial-gradient(51% 72% at 50% 70%,#000 58%,transparent),linear-gradient(transparent,#000 24%,#000 94%,transparent);mask-composite:intersect}
html.dark .t3e-glow{mix-blend-mode:screen}
.t3e-glow-edge[data-live][data-flow]::before{content:"";position:absolute;inset:-2px;padding:2px;border-radius:inherit;background:linear-gradient(110deg,transparent 18%,var(--halo) 36%,#51d5ff 48%,#bd8aff 58%,transparent 76%) 100% 0/240% 100%;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:t3e-orbit 2.8s linear infinite}
@keyframes t3e-orbit{to{background-position:-70% 0}}
html[data-ag-cs-motion="ultra"] .t3e-ctx-speed-dot{animation:t3e-live-beat 1.7s ease-out infinite}
@keyframes t3e-live-beat{from{box-shadow:0 0 0 0 color-mix(in srgb,var(--app-theme-accent,var(--primary)) 75%,transparent)}70%,to{box-shadow:0 0 0 6px transparent}}
@media(prefers-reduced-motion:reduce){html:not([data-ag-cs-ignore-rm="1"]) :is(.t3e-ctx-speed-dot,.t3e-aurora-orb,[data-message-role="assistant"] :is(p,li,pre,table)){animation:none!important}}
.t3e-glow-edge{--halo:color-mix(in oklab,var(--app-theme-accent,var(--primary,#5986ef)) 65%,#7584ff);
box-shadow:0 0 0 1px color-mix(in srgb,var(--halo) 72%,transparent),0 0 14px 2px color-mix(in srgb,var(--halo) 46%,transparent),0 5px 35px 5px color-mix(in srgb,var(--halo) 26%,transparent)}
@media(prefers-reduced-motion:no-preference){.t3e-glow-edge[data-flow]{transition:opacity .22s ease}}
.t3e-crystal-bar{position:fixed;pointer-events:none;z-index:13;border-radius:999px;opacity:.96;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.t3e-crystal-bar[hidden]{display:none}
.t3e-shader-world,.t3e-shader-atmo{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147482990}
html.dark .t3e-shader-world{mix-blend-mode:screen}
html:not(.dark) .t3e-shader-world{mix-blend-mode:multiply}
.t3e-shader-world[hidden],.t3e-shader-atmo[hidden]{display:none}
html[data-ag-wp-admire="1"] #root{opacity:.04!important;transition:opacity 280ms ease!important;pointer-events:none!important}
html[data-ag-wp-admire="1"] :is(.t3e-shader-world,.t3e-shader-atmo,.t3e-wall,.t3e-wall-video,.t3e-workshop){opacity:1!important;z-index:2147482995!important;transition:opacity 280ms ease!important}
::highlight(t3e-ink-0){color:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 18%,transparent)}
::highlight(t3e-ink-1){color:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 36%,transparent)}
::highlight(t3e-ink-2){color:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 58%,transparent)}
::highlight(t3e-ink-3){color:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 78%,transparent)}
::highlight(t3e-ink-4){color:color-mix(in srgb,var(--app-theme-text,var(--foreground)) 92%,transparent)}
.t3e-tavern-wrap{position:fixed;z-index:13;display:flex;flex-direction:column;gap:6px;padding:7px;border-radius:15px;border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 76%,rgba(255,255,255,.32));background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 80%,transparent);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);box-shadow:0 18px 46px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.28);color:var(--app-theme-text,var(--card-foreground,var(--foreground)))}
.t3e-tavern-wrap[hidden]{display:none}
.t3e-tavern-frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 80%,transparent);background:#0c1020;line-height:0}
html:not(.dark) .t3e-tavern-frame{background:color-mix(in srgb,var(--app-theme-surface,#e8eef6) 85%,#1e293b 15%)}
.t3e-tavern-canvas{width:100%;height:100%;display:block;image-rendering:pixelated;cursor:pointer}
.t3e-tavern-bar{display:flex;align-items:center;justify-content:space-between;gap:4px}
.t3e-tavern-slots{display:flex;align-items:center;gap:4px;min-width:0;flex:1}
.t3e-tavern-slots button,.t3e-tavern-bar>.t3e-tv-act{flex:1;min-width:0;font:600 10.5px var(--font-sans,inherit);padding:3px 5px;border-radius:7px;border:1px solid color-mix(in srgb,var(--border) 82%,transparent);background:color-mix(in srgb,var(--background) 42%,transparent);color:var(--muted-foreground);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.t3e-tavern-slots button[aria-pressed="true"]{color:var(--foreground);border-color:color-mix(in srgb,var(--t3e-tv-c,var(--primary)) 72%,transparent);background:color-mix(in srgb,var(--t3e-tv-c,var(--primary)) 22%,transparent)}
.t3e-tavern-bar>.t3e-tv-act{flex:none;padding:3px 7px}
.ag-cs-prism-rim-cv{filter:saturate(1.45) drop-shadow(0 0 3px var(--ag-wp-prism-2,var(--primary)));position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:15;margin:0!important;padding:0!important;border:0!important}
.ag-cs-smooth-caret{position:absolute;inset:0 auto auto 0;width:2px;height:20px;border-radius:1px;contain:layout style;will-change:transform,opacity;background:var(--primary);box-shadow:0 0 6px color-mix(in srgb,var(--primary) 55%,#0000);pointer-events:none;z-index:12;opacity:0;visibility:hidden;transition:transform 55ms ease,opacity 70ms ease}
.ag-cs-smooth-caret[data-ag-cs-caret-visible="1"]{opacity:1;visibility:visible;animation:t3e-caret 1.05s step-end infinite}
.ag-cs-smooth-caret[data-ag-cs-caret-visible="1"][data-ag-cs-caret-typing="1"]{animation:none}
[contenteditable="true"][data-ag-cs-smooth-caret="1"]{caret-color:#0000!important}
[data-ag-cs-caret-host="1"]{position:relative!important}
@keyframes t3e-caret{50%{opacity:0}}
.t3e-quote{position:fixed;z-index:8;font:inherit;font-size:12px;padding:4px 10px;border-radius:8px;border:1px solid var(--app-theme-border,var(--border));background:var(--app-theme-surface-raised,var(--popover,var(--background)));color:var(--app-theme-text,var(--foreground));cursor:pointer;box-shadow:0 6px 20px #0003}
.t3e-ripple{position:fixed;z-index:9;width:12px;height:12px;margin:-6px;border-radius:50%;pointer-events:none;border:1px solid var(--primary);animation:t3e-ripple .7s ease-out forwards}
@keyframes t3e-ripple{to{transform:scale(14);opacity:0}}
.t3e-snow{position:fixed;inset:0;z-index:9;pointer-events:none}
.t3e-outline{position:fixed;left:auto;right:12px;top:45%;z-index:14;max-width:200px;max-height:38vh;overflow:auto;display:flex;flex-direction:column;gap:1px;padding:6px;border:1px solid var(--app-theme-border,var(--border));border-radius:10px;background:color-mix(in srgb,var(--app-theme-surface-raised,var(--popover,var(--background))) 88%,transparent);color:var(--app-theme-text,var(--foreground));font-size:11px;backdrop-filter:blur(12px)}
.t3e-outline[hidden],.t3e-stage[hidden]{display:none}
.t3e-outline button{font:inherit;text-align:start;color:var(--muted-foreground);background:none;border:0;border-radius:5px;padding:3px 6px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}
.t3e-outline button:hover{background:color-mix(in srgb,var(--foreground) 9%,transparent);color:var(--foreground)}
.t3e-stage{position:fixed;inset:0;z-index:2147483001;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--background) 88%,transparent);cursor:zoom-out}
.t3e-stage img{max-width:94vw;max-height:94vh;border-radius:8px;box-shadow:0 20px 60px #0008}
.t3e-wall-video{position:fixed;inset:0;width:100vw;height:100vh;object-fit:cover;z-index:2147483000;pointer-events:none}
.t3e-keys{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;background:rgba(4,6,12,.52);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);padding:24px}
.t3e-keys[hidden],.t3e-dock[hidden],.t3e-keys-open[hidden],.t3e-dock-tab[hidden]{display:none}
.t3e-keys-panel{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:10px;width:min(1000px,100%);max-height:82vh;padding:16px;border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 82%,rgba(255,255,255,.22));border-radius:18px;background:color-mix(in srgb,var(--app-theme-surface-raised,var(--popover,var(--background))) 80%,transparent);backdrop-filter:blur(26px) saturate(185%);-webkit-backdrop-filter:blur(26px) saturate(185%);color:var(--app-theme-text,var(--foreground));box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 28px 80px rgba(0,0,0,.58)}
.t3e-keys-panel::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(240px circle at var(--p2-mx,50%) var(--p2-my,50%),color-mix(in srgb,var(--app-theme-accent,var(--primary)) 22%,transparent),color-mix(in srgb,var(--app-theme-accent,var(--primary)) 8%,transparent) 44%,transparent 74%);z-index:0}
.t3e-keys-veil{position:absolute;inset:-20% -60%;pointer-events:none;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.08) 50%,transparent 62%);animation:t3e-pp-veil 1.15s cubic-bezier(.22,1,.36,1) both;z-index:0}
.t3e-keys-panel>*{position:relative;z-index:1}
.t3e-keys input{font:inherit;padding:9px 14px;border-radius:999px;border:1px solid color-mix(in srgb,var(--border) 82%,rgba(255,255,255,.22));background:color-mix(in srgb,var(--background) 52%,transparent);color:inherit;outline:none;backdrop-filter:blur(12px)}
.t3e-keys input:focus{border-color:var(--primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary) 20%,transparent)}
.t3e-keys-grid{overflow:auto;display:flex;flex-direction:column;gap:14px;padding:4px 4px 10px}
.t3e-keys h3{margin:0 0 7px;font-size:11.5px;font-weight:650;letter-spacing:.03em;text-transform:uppercase;color:var(--muted-foreground)}
.t3e-keys-row{display:flex;flex-wrap:wrap;gap:8px}
.t3e-key{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;width:110px;height:78px;padding:9px;font:inherit;text-align:start;cursor:pointer;color:inherit;border-radius:10px;border:1px solid color-mix(in srgb,hsl(var(--h) 72% 58%) 48%,var(--border));background:linear-gradient(160deg,color-mix(in srgb,hsl(var(--h) 72% 58%) 16%,transparent),color-mix(in srgb,hsl(var(--h) 72% 58%) 5%,var(--card,var(--background))));box-shadow:inset 0 1px 0 rgba(255,255,255,.16);transition:transform 140ms cubic-bezier(.22,1,.36,1),border-color 140ms ease,box-shadow 140ms ease;animation:t3e-pp-in 210ms cubic-bezier(.22,1,.36,1) var(--stagger,0ms) both}
.t3e-key::before{content:"";position:absolute;left:18%;right:18%;bottom:2px;height:2px;border-radius:2px;background:hsl(var(--h) 82% 62%);opacity:.85;pointer-events:none;transition:left 140ms ease,right 140ms ease,opacity 140ms ease}
.t3e-key::after{content:"";position:absolute;inset:-4px -60%;pointer-events:none;opacity:0;transform:translateX(-110%) skewX(-24deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.34) 50%,transparent)}
.t3e-key b{font-size:19px;font-weight:700;line-height:1.1;color:color-mix(in srgb,hsl(var(--h) 80% 68%) 78%,var(--foreground))}
.t3e-key span{font-size:10.5px;line-height:1.25;max-height:2.5em;overflow:hidden;overflow-wrap:anywhere;opacity:.9}
.t3e-key:hover,.t3e-key:focus-visible{transform:translateY(-1.5px);border-color:hsl(var(--h) 84% 64%);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 8px 22px -6px color-mix(in srgb,hsl(var(--h) 80% 56%) 45%,transparent);outline:none}
.t3e-key:hover::before{left:10%;right:10%;opacity:1}
.t3e-key:hover::after{animation:t3e-pp-sheen 320ms cubic-bezier(.2,.8,.3,1) both}
.t3e-key[aria-current=true]{background:linear-gradient(158deg,color-mix(in srgb,hsl(var(--h) 82% 56%) 78%,#0b1020),color-mix(in srgb,hsl(var(--h) 76% 42%) 90%,#0b1020));border-color:rgba(255,255,255,.45);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.42),0 8px 24px -4px color-mix(in srgb,hsl(var(--h) 85% 58%) 55%,transparent)}
.t3e-key[aria-current=true] b{color:#fff}
.t3e-key[aria-current=true]::before{background:rgba(255,255,255,.85);left:16%;right:16%}
.t3e-key:disabled{opacity:.38;cursor:default}
.t3e-keys[data-look=deep] .t3e-keys-grid{perspective:1200px}
.t3e-keys[data-look=deep] .t3e-keys-row{transform:rotateX(10deg);transform-origin:top}
.t3e-keys[data-look=deep] .t3e-key{border-width:1px 1px 6px;border-bottom-color:color-mix(in srgb,hsl(var(--h) 62% 36%) 78%,var(--background));box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 8px 16px rgba(0,0,0,.38)}
.t3e-keys[data-look=deep] .t3e-key:active{transform:translateY(4px);border-bottom-width:2px;box-shadow:none}
.t3e-pp-rip{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:999px;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.55),color-mix(in srgb,hsl(var(--h,215) 85% 65%) 48%,transparent) 45%,transparent 72%);animation:t3e-pp-ripple 380ms cubic-bezier(.16,.82,.28,1) forwards}
@keyframes t3e-pp-veil{0%{opacity:0;transform:translateX(-85%)}35%{opacity:1}100%{opacity:0;transform:translateX(105%)}}
@keyframes t3e-pp-in{0%{opacity:0;transform:translateY(5px) scale(.95)}100%{opacity:1;transform:translateY(0) scale(1)}}
@keyframes t3e-pp-sheen{0%{opacity:0;transform:translateX(-110%) skewX(-24deg)}35%{opacity:.95}100%{opacity:0;transform:translateX(135%) skewX(-24deg)}}
@keyframes t3e-pp-ripple{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(6)}}
.t3e-keys-open{position:fixed;z-index:14;width:30px;height:30px;border-radius:9px;border:1px solid var(--app-theme-border,var(--border));background:var(--app-theme-surface-raised,var(--popover,var(--background)));color:var(--app-theme-text,var(--foreground));cursor:pointer}
.t3e-dock-tab{position:fixed;right:0;top:28%;z-index:14;writing-mode:vertical-rl;padding:11px 5px;font:600 11px var(--font-sans,inherit);letter-spacing:.08em;border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 80%,rgba(255,255,255,.35));border-right:0;border-radius:12px 0 0 12px;background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 78%,transparent);color:var(--app-theme-text,var(--card-foreground,var(--foreground)));backdrop-filter:blur(22px) saturate(175%);-webkit-backdrop-filter:blur(22px) saturate(175%);box-shadow:-4px 6px 20px rgba(0,0,0,.14),inset 1px 1px 0 rgba(255,255,255,.35);cursor:pointer}
.t3e-dock{position:fixed;top:8px;right:8px;bottom:8px;z-index:2147481000;width:min(var(--t3e-dock-w,440px),calc(100vw - 16px));display:flex;flex-direction:column;border-radius:calc(var(--radius,.75rem) + 8px);border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 72%,rgba(255,255,255,.45));background:linear-gradient(180deg,color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 84%,rgba(255,255,255,.16)) 0%,color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 78%,transparent) 100%);color:var(--app-theme-text,var(--card-foreground,var(--foreground)));backdrop-filter:blur(28px) saturate(185%);-webkit-backdrop-filter:blur(28px) saturate(185%);box-shadow:inset 0 1px 0 rgba(255,255,255,.42),-18px 8px 48px rgba(0,0,0,.28);overflow:hidden}
html.dark .t3e-dock{background:linear-gradient(180deg,rgba(255,255,255,.07) 0%,color-mix(in srgb,var(--card,var(--popover,var(--background))) 80%,transparent) 100%);border-color:color-mix(in srgb,var(--border) 70%,rgba(255,255,255,.16));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),-18px 8px 54px rgba(0,0,0,.55)}
.t3e-dock-resize{position:absolute;left:0;top:0;bottom:0;width:6px;cursor:ew-resize;z-index:5;-webkit-app-region:no-drag}
.t3e-dock-resize:hover::after{content:"";position:absolute;left:1px;top:35%;bottom:35%;width:3px;border-radius:99px;background:color-mix(in srgb,var(--primary) 65%,transparent)}
.t3e-dock header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:18px 16px 8px}
.t3e-dock-head-acts{display:flex;align-items:center;gap:6px}
.t3e-dock nav{display:flex;gap:5px;padding:0 16px 8px;flex-wrap:wrap}
.t3e-dock-cats{display:flex;gap:4px;padding:0 16px 10px;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none;border-bottom:1px solid color-mix(in srgb,var(--border) 65%,transparent)}
.t3e-dock-cats::-webkit-scrollbar{display:none}
.t3e-dock-cats button{flex:0 0 auto;font:inherit;font-size:11px;padding:3px 9px;border-radius:999px;border:1px solid transparent;background:transparent;color:var(--muted-foreground);cursor:pointer;white-space:nowrap}
.t3e-dock-cats button[aria-pressed=true]{color:var(--foreground);border-color:color-mix(in srgb,var(--primary) 55%,transparent);background:color-mix(in srgb,var(--primary) 16%,transparent)}
.t3e-dock header button,.t3e-dock nav button{font:inherit;font-size:12px;padding:4px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--border) 82%,transparent);background:color-mix(in srgb,var(--background) 42%,transparent);color:inherit;cursor:pointer;backdrop-filter:blur(10px)}
.t3e-dock header button[aria-pressed=true]{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 18%,transparent)}
.t3e-dock-body{overflow:auto;padding:10px 14px 28px;-webkit-app-region:no-drag;flex:1}
.t3e-rim-canvas{position:fixed;pointer-events:none;z-index:7}
.t3e-rim-canvas[hidden]{display:none}
.t3e-ripple-canvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:4}
.t3e-ripple-canvas[hidden]{display:none}
.t3e-ctx-guard{position:fixed;z-index:14;display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font:600 11.5px var(--font-sans,inherit);border:1px solid color-mix(in srgb,#f59e0b 55%,transparent);background:color-mix(in srgb,var(--card,var(--background)) 88%,#f59e0b 12%);color:var(--foreground);backdrop-filter:blur(12px);pointer-events:auto;cursor:pointer;font-family:inherit;line-height:1.35}
.t3e-ctx-guard:hover{filter:brightness(1.06)}
.t3e-ctx-guard[data-high="1"]{border-color:color-mix(in srgb,#ef4444 65%,transparent);background:color-mix(in srgb,var(--card,var(--background)) 86%,#ef4444 14%)}
.t3e-ctx-guard[hidden]{display:none}
.t3e-enhance-preset{position:fixed;z-index:8;display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:999px;border:1px solid var(--border);background:color-mix(in srgb,var(--card,var(--background)) 86%,transparent);backdrop-filter:blur(12px)}
.t3e-enhance-preset[hidden]{display:none}
.t3e-enhance-preset button{font:inherit;font-size:10.5px;padding:2px 7px;border:0;border-radius:999px;background:transparent;color:var(--muted-foreground);cursor:pointer}
.t3e-enhance-preset button[aria-pressed=true]{background:color-mix(in srgb,var(--primary) 18%,transparent);color:var(--foreground)}
.t3e-dock .t3e-prefs-row{flex-direction:column;align-items:stretch;gap:6px}
.t3e-store h3{margin:8px 0 6px;font-size:12px;color:var(--muted-foreground)}
.t3e-store-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}
.t3e-store-grid button{display:flex;flex-direction:column;gap:5px;padding:5px;font:inherit;font-size:11.5px;color:inherit;background:transparent;border:1px solid var(--border);border-radius:10px;cursor:pointer}
.t3e-store-grid button[aria-pressed=true]{border-color:var(--primary);outline:2px solid var(--primary)}
.t3e-store-art{display:grid;grid-template-columns:1fr 2fr 8px;gap:4px;height:44px;padding:5px;border:1px solid var(--border);border-radius:7px}
.t3e-store-art i{border-radius:3px}
.t3e-ai-input{min-width:220px;max-width:100%;font:inherit;font-size:12px;padding:5px 9px;border-radius:8px;border:1px solid var(--border);background:transparent;color:var(--foreground)}
.t3e-ai{position:fixed;z-index:2147481500;right:16px;bottom:96px;width:min(420px,calc(100vw - 32px));max-height:50vh;display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--app-theme-border,var(--border));border-radius:12px;background:var(--app-theme-surface-raised,var(--popover,var(--background)));color:var(--app-theme-text,var(--foreground));box-shadow:0 16px 48px #0005}
.t3e-ai-presets{display:flex;flex-wrap:wrap;gap:4px;margin-top:2px}
.t3e-ai-presets button[aria-pressed="true"]{border-color:var(--app-theme-accent,var(--primary));background:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 16%,transparent)}
.t3e-ai[hidden],.t3e-ideas[hidden]{display:none}
.t3e-ai header{display:flex;justify-content:space-between;align-items:center;font-size:12px}
.t3e-ai-body{overflow:auto;white-space:pre-wrap;font-size:13px;line-height:1.5;user-select:text}
.t3e-ai footer{display:flex;gap:6px;justify-content:flex-end}
.t3e-ai button,.t3e-ideas button{font:inherit;font-size:12px;padding:4px 10px;border-radius:8px;border:1px solid var(--border);background:var(--popover,var(--background));color:var(--foreground);cursor:pointer}
.t3e-ideas{position:fixed;z-index:7;display:flex;flex-wrap:wrap;gap:6px}
.t3e-prefs textarea{width:100%;min-height:72px;font:12px var(--font-mono);color:var(--foreground);background:transparent;border:1px solid var(--border);border-radius:8px;padding:8px}
.t3e-prefs input[type=range]{width:160px;accent-color:var(--primary)}
.t3e-thought-btn{margin-left:8px;font:inherit;font-size:11px;padding:1px 7px;border-radius:6px;border:1px solid var(--app-theme-border,var(--border));background:color-mix(in srgb,var(--app-theme-surface-raised,var(--popover,var(--background))) 88%,transparent);color:var(--muted-foreground);cursor:pointer;font-style:normal}
.t3e-thought-btn:hover{color:var(--app-theme-text,var(--foreground));border-color:var(--app-theme-accent,var(--primary))}
.t3e-thought-tr{margin-top:6px;padding:6px 9px;border-left:2px solid var(--app-theme-accent,var(--primary));border-radius:0 6px 6px 0;background:color-mix(in srgb,var(--app-theme-accent,var(--primary)) 7%,transparent);color:var(--app-theme-text,var(--foreground));font-style:normal;white-space:pre-wrap;font-size:12.5px;line-height:1.5}
.t3e-thought-orig-hidden{display:none!important}
.t3e-annotate{position:fixed;inset:0;z-index:2147482500;display:flex;flex-direction:column;background:color-mix(in srgb,var(--background) 92%,transparent);backdrop-filter:blur(8px);color:var(--foreground)}
.t3e-annotate[hidden],.t3e-lfv[hidden]{display:none}
.t3e-annotate-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:10px 14px;border-bottom:1px solid var(--app-theme-border,var(--border));background:var(--app-theme-surface-raised,var(--popover,var(--background)));color:var(--app-theme-text,var(--foreground))}
.t3e-annotate-bar button,.t3e-lfv-bar button,.t3e-diff-bar button,.t3e-lfv-open{font:inherit;font-size:12px;padding:4px 9px;border-radius:7px;border:1px solid var(--border);background:transparent;color:var(--foreground);cursor:pointer}
.t3e-annotate-bar button[aria-pressed=true],.t3e-lfv-bar button[aria-pressed=true]{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 16%,transparent)}
.t3e-annotate-stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;padding:16px}
.t3e-annotate-stage canvas{max-width:100%;max-height:100%;border:1px solid var(--app-theme-border,var(--border));border-radius:10px;background:var(--app-theme-surface,var(--card,var(--background)));box-shadow:0 18px 50px #0004;cursor:crosshair;touch-action:none}
.t3e-annotate-swatch{width:20px;height:20px;padding:0!important;border-radius:999px!important;border:2px solid var(--border)!important}
.t3e-annotate-swatch[aria-pressed=true]{border-color:var(--foreground)!important;transform:scale(1.1)}
[data-t3e-proj-break]{position:relative;margin-top:14px!important}
[data-t3e-proj-break]::before{content:attr(data-t3e-proj-break);display:inline-flex;align-items:center;position:relative;margin:0 0 4px 8px;padding:1px 7px;border-radius:999px;font-size:10px;font-weight:600;letter-spacing:.02em;color:hsl(var(--t3e-proj-h,210) 68% 45%);background:color-mix(in srgb,hsl(var(--t3e-proj-h,210) 70% 50%) 13%,transparent);border:1px solid color-mix(in srgb,hsl(var(--t3e-proj-h,210) 70% 50%) 28%,transparent)}
.dark [data-t3e-proj-break]::before{color:hsl(var(--t3e-proj-h,210) 75% 74%)}
[data-t3e-proj-h]{box-shadow:inset 2px 0 0 color-mix(in srgb,hsl(var(--t3e-proj-h,210) 68% 55%) 55%,transparent)}
[data-t3e-drop="before"]{box-shadow:inset 0 2px 0 var(--primary)!important}
[data-t3e-drop="after"]{box-shadow:inset 0 -2px 0 var(--primary)!important}
.t3e-diff-bar{display:inline-flex;align-items:center;gap:6px;margin:4px 0;padding:2px 6px;border-radius:8px;border:1px solid var(--app-theme-border,var(--border));background:color-mix(in srgb,var(--app-theme-surface-raised,var(--popover,var(--background))) 90%,transparent);font-size:11px;color:var(--muted-foreground)}
.t3e-diff-add{color:#2f9e68;font-weight:600}
.t3e-diff-del{color:#c2525a;font-weight:600}
[data-t3e-diff-compact="1"] [data-diff-line-type],[data-t3e-diff-compact="1"] [data-line-type]{padding-top:0!important;padding-bottom:0!important;line-height:1.25!important;font-size:11px!important}
.t3e-lfv-open{font-size:11px;padding:2px 7px;margin-left:6px}
.t3e-lfv{position:fixed;inset:16px;z-index:2147482600;display:flex;flex-direction:column;border:1px solid var(--app-theme-border,var(--border));border-radius:14px;background:var(--app-theme-surface-raised,var(--popover,var(--background)));color:var(--app-theme-text,var(--foreground));box-shadow:0 24px 80px #0007;overflow:hidden}
.t3e-lfv-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:10px 12px;border-bottom:1px solid var(--border)}
.t3e-lfv-bar input{font:inherit;font-size:12px;padding:4px 8px;border-radius:7px;border:1px solid var(--border);background:transparent;color:var(--foreground)}
.t3e-lfv-body{flex:1;min-height:0;overflow:auto;position:relative;font:12px/20px var(--font-mono,Menlo,monospace)}
.t3e-lfv-row{display:flex;gap:12px;padding:0 12px;white-space:pre;height:20px;box-sizing:border-box}
.t3e-lfv-body[data-wrap="1"] .t3e-lfv-row{white-space:pre-wrap;height:auto;min-height:20px;overflow-wrap:anywhere}
.t3e-lfv-ln{flex:none;width:48px;text-align:right;color:var(--muted-foreground);user-select:none;opacity:.7}
.t3e-lfv-row[data-hit="1"]{background:color-mix(in srgb,var(--primary) 16%,transparent)}
.t3e-lfv-code{min-width:0;flex:1}
.t3e-lfv-row .ag-dt-kw{color:#7c3aed}
.t3e-lfv-row .ag-dt-str{color:#15803d}
.t3e-lfv-row .ag-dt-num{color:#b45309}
.t3e-lfv-row .ag-dt-cmt{color:var(--muted-foreground);font-style:italic}
.t3e-lfv-row .ag-dt-fn{color:#2563eb}
html.dark .t3e-lfv-row .ag-dt-kw{color:#c4b5fd}
html.dark .t3e-lfv-row .ag-dt-str{color:#86efac}
html.dark .t3e-lfv-row .ag-dt-num{color:#fbbf24}
html.dark .t3e-lfv-row .ag-dt-fn{color:#93c5fd}
.t3e-aurora-orb{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:.48;background:radial-gradient(52vw 38vw at 82% 18%,color-mix(in srgb,color-mix(in oklab,var(--app-theme-accent,var(--primary)) 56%,#9773ff) 46%,transparent),transparent 70%),radial-gradient(46vw 32vw at 16% 84%,color-mix(in srgb,color-mix(in oklab,var(--app-theme-accent,var(--primary)) 55%,#1dcadd) 38%,transparent),transparent 72%);animation:t3e-orb 10s ease-in-out infinite alternate}
html.dark .t3e-aurora-orb{mix-blend-mode:screen}
@keyframes t3e-orb{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-4%,4%,0) scale(1.12)}}
.t3e-aurora-orb[data-paused="1"]{animation-play-state:paused}
.t3e-ctx-menu{position:fixed;z-index:2147482900;min-width:168px;display:flex;flex-direction:column;gap:2px;padding:5px;border:1px solid var(--app-theme-border,var(--border));border-radius:10px;background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 96%,transparent);color:var(--app-theme-text,var(--card-foreground,var(--foreground)));backdrop-filter:blur(12px);box-shadow:0 12px 36px #0004}
.t3e-ctx-menu[hidden]{display:none}
.t3e-ctx-menu button{font:inherit;font-size:12.5px;text-align:left;padding:6px 10px;border:0;border-radius:7px;background:transparent;color:inherit;cursor:pointer}
.t3e-ctx-menu button:hover{background:color-mix(in srgb,var(--primary) 14%,transparent)}
.t3e-scroll-btns{position:fixed;right:18px;bottom:118px;z-index:14;display:flex;flex-direction:column;gap:6px}
.t3e-vial-wrap{position:fixed;z-index:13;bottom:16px;right:16px;width:58px;height:118px;padding:4px 4px 18px;border-radius:14px;border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 74%,rgba(255,255,255,.32));background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 78%,transparent);backdrop-filter:blur(18px) saturate(165%);-webkit-backdrop-filter:blur(18px) saturate(165%);box-shadow:0 14px 36px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.26);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:var(--app-theme-text,var(--foreground))}
.t3e-vial-wrap[hidden]{display:none}
.t3e-vial-canvas{width:46px;height:96px;display:block}
.t3e-vial-pct{position:absolute;bottom:3px;left:0;right:0;text-align:center;font:600 10px/1 var(--font-mono,ui-monospace,monospace);color:var(--app-theme-text,var(--foreground));opacity:.88;pointer-events:none}
.ag-prism-wp-plaque{position:fixed!important;left:var(--t3e-plaque-left,274px);bottom:18px;z-index:14!important;display:flex;flex-direction:column;gap:7px;min-width:196px;max-width:260px;padding:10px 12px;border-radius:14px;border:1px solid color-mix(in srgb,var(--app-theme-border,var(--border)) 72%,rgba(255,255,255,.32));background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 78%,transparent);color:var(--app-theme-text,var(--foreground));backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);box-shadow:0 16px 42px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.28);font-size:12px}
.ag-prism-wp-plaque[hidden]{display:none!important}
.ag-wp-plq-head{display:flex;flex-direction:column;gap:2px}
.ag-wp-plq-title{font-weight:600;color:var(--app-theme-text,var(--foreground))}
.ag-wp-plq-badge{font-size:10.5px;color:var(--muted-foreground)}
.ag-wp-plq-row{display:flex;align-items:center;gap:6px}
.ag-wp-plq-swatches{display:flex;gap:5px}
.ag-wp-plq-dot{width:14px;height:14px;border-radius:999px;border:1px solid rgba(255,255,255,.45);padding:0;cursor:pointer}
.ag-wp-plq-actions{display:flex;gap:6px}
.ag-wp-plq-btn{font:inherit;font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid var(--app-theme-border,var(--border));background:color-mix(in srgb,var(--app-theme-surface,var(--background)) 45%,transparent);color:var(--app-theme-text,var(--foreground));cursor:pointer}
.t3e-scroll-btns[hidden]{display:none}
.t3e-scroll-btns button{width:30px;height:30px;border-radius:999px;border:1px solid var(--app-theme-border,var(--border));background:color-mix(in srgb,var(--app-theme-surface-raised,var(--card,var(--popover,var(--background)))) 90%,transparent);color:var(--app-theme-text,var(--foreground));cursor:pointer;backdrop-filter:blur(8px)}
.t3e-thought-cfg{margin-left:8px;font:inherit;font-size:11px;padding:1px 7px;border-radius:6px;border:1px solid var(--primary);background:transparent;color:var(--primary);cursor:pointer}
`;

const T3_EXTRA_ROWS = [
  ["thoughtTranslate","Thought translation","思维链翻译","Translate reasoning blocks with your model below (cache only in memory)","用下方配置的模型翻译思考过程（仅内存缓存）",[["off","Off","关"],["button","Button","按钮"],["auto","Auto","自动"]]],
  ["annotate","Screenshot & annotate","框选截图批注","Open with Alt+S or the button beside the message box; paste, draw and insert PNG","按 Alt+S 或点输入框旁按钮打开；支持粘贴/选图、画笔框选箭头文字并插入输入框",[[true,"On","开"],[false,"Off","关"]]],
  ["convReorder","Drag-reorder threads","对话拖动排序","Drag sidebar threads to reorder via CSS order without touching React DOM","拖动侧栏对话重排（仅改 CSS order，不破坏 React）",[[true,"On","开"],[false,"Off","关"]]],
  ["projectPartitions","Project partitions","项目分区","Group consecutive sidebar threads by project with subtle color headers","按项目为侧栏连续对话添加柔和分区徽章",[[true,"On","开"],[false,"Off","关"]]],
  ["inlineDiffEnhance","Inline diff toolbar","内联 Diff 增强","Show +/- summary, compact toggle and copy button on diff blocks","在 diff 块上方显示 +/- 统计、紧凑切换和复制按钮",[[true,"On","开"],[false,"Off","关"]]],
  ["largeFileViewer","Large file viewer","大文件查看器","Open long code blocks (40+ lines) in a virtualized searchable viewer","长代码块（40 行以上）提供虚拟滚动与正则/行号搜索查看器",[[true,"On","开"],[false,"Off","关"]]],
  ["shaderWorld","Dynamic optical world","动态光影世界","","",[["off","Off","关"],["obsidian-caustics","Caustics","黑曜焦散"],["liquid-mica","Liquid mica","液态云母"],["obsidian-facets","Crystal facets","晶面折射"],["monolith-meridian","Meridian","极光仪轨"]]],
  ["island","3D Star Tavern stage","3D 星辰酒馆舞台","","",[["off","Off","关"],["mini","Small","小"],["large","Large","大"]]],
  ["uiFont","Interface font","界面字体","","",[["default","Default","默认"],["system","System","系统"],["serif","Serif","衬线"],["rounded","Rounded","圆体"],["kaiti","Kaiti","楷体"],["mono","Mono","等宽"]]],
  ["foldCode","Fold long code","长代码折叠","Blocks over 48 lines get a fold button; nothing is cut off","超过 48 行的代码块可折叠，不会截断",[[true,"On","开"],[false,"Off","关"]]],
  ["aiTranslate","Translate selection","划词翻译","Sends the selected text to your model below","把选中的文字发给下面填写的模型",[[true,"On","开"],[false,"Off","关"]]],
  ["aiEnhance","Improve my prompt","提示词优化","Sends your draft to your model; you confirm before it replaces anything","把草稿发给你的模型，确认后才替换",[[true,"On","开"],[false,"Off","关"]]],
  ["aiSuggest","Follow-up ideas","追问建议","After a reply, sends that exchange to your model","回复结束后把这一问一答发给你的模型",[[true,"On","开"],[false,"Off","关"]]],
  ["modelKeys","Model keyboard","模型键盘","A key grid of every model. Open with Alt+M or the button beside the message box","所有模型排成键盘，按 Alt+M 或点输入框旁的按钮打开",[["off","Off","关"],["flat","Flat","平面"],["deep","3D keys","立体键帽"]]],
  ["dock","Prism dock","Prism 侧边面板","A right-side drawer with themes and these settings (Alt+P)","右侧抽屉：主题商店和这些设置（Alt+P）",[[true,"On","开"],[false,"Off","关"]]],
  ["turnKeys","Jump between turns","轮次跳转","Alt+↑ / Alt+↓ moves between your messages","Alt+↑ / Alt+↓ 在你的提问之间跳转",[[true,"On","开"],[false,"Off","关"]]],
  ["codeHeader","Sticky code header","代码头部吸顶","The language and copy bar stays in view while you scroll long code","滚动长代码时语言和复制栏保持可见",[[true,"On","开"],[false,"Off","关"]]],
  ["rim","Prism rim","棱镜边框","The message box edge lights up near the pointer","指针靠近时输入框边缘发光",[[true,"On","开"],[false,"Off","关"]]],
  ["ripple","Click ripple","点击水波","A ripple where you click on the new chat screen","新会话页点击处泛起水波",[[true,"On","开"],[false,"Off","关"]]],
  ["snow","Falling snow","飘雪","Light snow over the window; theme decorations stay","窗口上的轻雪，主题装饰保留",[[true,"On","开"],[false,"Off","关"]]],
  ["streamFade","Soft streaming","流式淡入","New paragraphs fade in","新段落淡入",[[true,"On","开"],[false,"Off","关"]]],
  ["motion","Motion","动效","","",[["full","Full","完整"],["calm","Calm","克制"],["off","Off","关闭"]]],
  ["fontSize","Text size","字号","","",[["small","Small","小"],["default","Default","默认"],["large","Large","大"],["xlarge","Huge","特大"]]],
  ["ligatures","Code ligatures","代码连字","","",[[true,"On","开"],[false,"Off","关"]]],
  ["sidebarCompact","Compact sidebar","紧凑侧栏","","",[[true,"On","开"],[false,"Off","关"]]],
  ["scrollSmooth","Smooth scrolling","平滑滚动","","",[[true,"On","开"],[false,"Off","关"]]],
  ["middleScroll","Middle-button scroll","中键滚动","Hold the wheel button and move to scroll","按住滚轮键移动即可滚动",[[true,"On","开"],[false,"Off","关"]]],
  ["strictFocus","Keep my focus","焦点保护","Streaming replies cannot steal the cursor from where you type","回复生成时不抢走你的光标",[[true,"On","开"],[false,"Off","关"]]],
  ["drafts","Draft safety copy","草稿备份","Keeps a copy of unsent text on this device","在本机保留未发送文字的副本",[[true,"On","开"],[false,"Off","关"]]],
  ["stickyCode","Contain long code","长代码收纳","Long code blocks scroll inside their own box","长代码块在框内滚动",[[true,"On","开"],[false,"Off","关"]]],
  ["quietDiff","Quiet diffs","柔和 diff","A thin colored rail instead of solid walls","用细色条代替大色块",[[true,"On","开"],[false,"Off","关"]]],
  ["outline","Turn outline","对话目录","A list of your questions; click to jump","列出你的提问，点击跳转",[[true,"On","开"],[false,"Off","关"]]],
  ["sideStage","Image stage","图片舞台","Click a picture in a chat to view it large","点击对话里的图片放大查看",[[true,"On","开"],[false,"Off","关"]]],
  ["chime","Done sound","完成提示音","A short tone when a reply finishes","回复完成时轻响一声",[[true,"On","开"],[false,"Off","关"]]],
  ["glow","Aura","光晕","A soft glow behind the message box (Obsidian Prism)","输入框后的柔光（Obsidian Prism）",[["off","Off","关"],["running","While replying","回复时"],["always","Always","一直"]]],
  ["caret","Smooth caret","顺滑光标","Gliding text cursor in the message box","输入框里滑动的文字光标",[[true,"On","开"],[false,"Off","关"]]],
  ["quote","Quote selection","划词引用","Select text in a chat to quote it into your message","在对话里选中文字，一键引用到输入框",[[true,"On","开"],[false,"Off","关"]]],
  ["chatFont","Chat font","对话字体","","",[["default","Default","默认"],["system","System","系统"],["serif","Serif","衬线"],["rounded","Rounded","圆体"],["kaiti","Kaiti","楷体"],["mono","Mono","等宽"]]],
  ["codeFont","Code font","代码字体","Uses the font if it is installed","需本机已安装该字体",[["default","Default","默认"],["menlo","Menlo","Menlo"],["monaco","Monaco","Monaco"],["jetbrains","JetBrains","JetBrains"],["fira","Fira","Fira"],["ptmono","PT Mono","PT Mono"]]],
  ["corners","Corners","圆角","","",[["default","Theme","主题"],["sharp","Sharp","直角"],["soft","Soft","柔和"],["round","Round","圆润"]]],
  ["bubble","Your messages","我的气泡","","",[["default","Theme","主题"],["prism","Prism","棱镜"],["aura","Aura","光晕"],["outline","Outline","描边"],["tint","Tint","淡彩"],["plain","Plain","无框"]]],
  ["auroraOrb","Aurora orb","极光氛围球","","",[["off","Off","关"],["on","On","开"]]],
  ["codexFlow","Borderless step flow","无边框步骤流","","",[[true,"On","开"],[false,"Off","关"]]],
  ["effortMemory","Effort memory","思考强度记忆","","",[[true,"On","开"],[false,"Off","关"]]],
  ["contextMenu","Prism context menu","Prism 右键菜单","","",[[true,"On","开"],[false,"Off","关"]]],
  ["scrollButtons","Quick scroll buttons","上下快跳按钮","","",[[true,"On","开"],[false,"Off","关"]]],
  ["batterySaver","Battery saver","省电模式","","",[[true,"On","开"],[false,"Off","关"]]],
  ["terminalFont","Terminal font","终端字体","","",[["default","Default","默认"],["menlo","Menlo","Menlo"],["monaco","Monaco","Monaco"],["jetbrains","JetBrains","JetBrains"],["fira","Fira","Fira"],["ptmono","PT Mono","PT Mono"]]],
  ["accentTone","Accent spectrum","光谱强调","","",[["follow","Follow","跟随"],["cobalt","Cobalt","钴蓝"],["iris","Iris","鸢尾"],["amber","Amber","琥珀"],["mono","Mono","石墨"]]],
  ["darkAura","Bottom aura","底部极光","","",[["off","Off","关"],["subtle","Subtle","柔和"],["medium","Medium","适中"],["full","Full","饱满"]]],
  ["darkAuraStyle","Aura style","极光样式","","",[["prism","Prism","棱镜"],["neon","Neon","霓虹"],["classic","Classic","经典"],["amber","Amber","琥珀"],["mono","Mono","石墨"]]],
  ["convRipple","Chat glyph ripple","对话字符水波","","",[["off","Off","关"],["subtle","Subtle","柔和"],["medium","Medium","适中"],["full","Full","饱满"]]],
  ["thoughtView","Thought layout","思考译文排版","","",[["immersive","Immersive","沉浸"],["bilingual","Bilingual","双语"]]],
  ["permissionIconTone","Permission icons","权限图标色","","",[["off","Default","默认"],["duotone","Duotone","双色"]]],
  ["placeholderStyle","Placeholder style","占位符样式","","",[["default","Default","默认"],["studio","Studio","书卷"]]],
  ["composerRestyle","Composer glass","输入框玻璃化","","",[[true,"On","开"],[false,"Off","关"]]],
  ["sidebarRestyle","Sidebar glass","侧栏玻璃化","","",[[true,"On","开"],[false,"Off","关"]]],
  ["sidebarNavFold","Compact nav","精简导航间距","","",[[true,"On","开"],[false,"Off","关"]]],
  ["sidePanelVerticalTabs","Vertical panel tabs","侧栏竖向标签","","",[[true,"On","开"],[false,"Off","关"]]],
  ["ignoreReducedMotion","Ignore OS reduced motion","忽略系统减弱动效","","",[[true,"On","开"],[false,"Off","关"]]],
  ["contextGuard","Context guard badge","上下文警戒徽章","","",[[true,"On","开"],[false,"Off","关"]]],
  ["prismDockPinned","Pin Prism dock","固定侧边面板","","",[[true,"On","开"],[false,"Off","关"]]],
  ["aiEnhancePreset","Prompt preset","优化预设","","",[["concise","Concise","精简"],["architecture","Arch","架构"],["debug","Debug","排错"],["elaborate","Detail","详尽"]]],
  ["singleTildeGuard","Single-tilde guard","单波浪号保护","","",[[true,"On","开"],[false,"Off","关"]]],
  ["vialMode","Liquid water vial","液态水瓶刻度","","",[[true,"On","开"],[false,"Off","关"]]],
  ["annotationBasket","Annotation basket","共享批注篮","","",[[true,"On","开"],[false,"Off","关"]]],
  ["homePlaque","Gallery plaque","主页画册铭牌","","",[[true,"On","开"],[false,"Off","关"]]],
  ["compactThreshold","Guard threshold","警戒阈值","","",[[60,"60%","60%"],[70,"70%","70%"],[80,"80%","80%"],[90,"90%","90%"]]],
  ["perfMode","Performance mode","性能模式","","",[["balanced","Balanced","均衡"],["quality","Quality","高画质"],["eco","Eco","省电"]]],
];

// Wallpaper Engine projects are data only. No filesystem paths, scripts, web
// pages or shader source are passed to the host. PKGV entries stay Blob slices.
export async function t3ScenePackage(file) {
  const data = new Uint8Array(await file.slice(0, 4194304).arrayBuffer());
  const view = new DataView(data.buffer), decoder = new TextDecoder();
  let offset = 0;
  const int = () => { offset += 4; return view.getUint32(offset-4,true); };
  const str = () => {
    const n = int(); if (!n || n > 1024 || offset+n > data.length) throw Error("name");
    offset += n; return decoder.decode(data.subarray(offset-n,offset)).replace(/\\/g,"/").toLowerCase();
  };
  if (!/^pkgv\d+$/.test(str())) throw Error("package");
  const count = int(); if (count > 16000) throw Error("entries");
  const entries = new Map();
  for (let i=0;i<count;i++) {
    const key = str(), start = int(), size = int();
    if (key.split("/").includes("..") || entries.has(key)) throw Error("entry");
    entries.set(key,[start,size]);
  }
  for (const [key,[start,size]] of entries) {
    if (offset+start+size > file.size) throw Error("range");
    entries.set(key,file.slice(offset+start,offset+start+size));
  }
  return entries;
}

function t3SceneLz4(src,size) {
  if (size > 67108864 || !size) throw Error("size");
  const out = new Uint8Array(size);
  let i=0, j=0;
  const length = n => {
    if (n === 15) {
      let b;
      do { if (i >= src.length) throw Error("length"); b=src[i++]; n+=b; } while (b === 255);
    }
    return n;
  };
  while (i < src.length) {
    const code=src[i++], literals=length(code>>4);
    if (i+literals>src.length || j+literals>size) throw Error("literal");
    out.set(src.subarray(i,i+literals),j); i+=literals; j+=literals;
    if (i === src.length) break;
    if (i+2 > src.length) throw Error("offset");
    const back=src[i++] + 256*src[i++], n=4+length(code&15);
    if (!back || back>j || j+n>size) throw Error("match");
    for (let k=0;k<n;k++,j++) out[j]=out[j-back];
  }
  if (j !== size) throw Error("truncated");
  return out;
}

// Decode the first mip of RGBA8 / BC1 / BC2 / BC3 textures once on import.
export function t3SceneTexture(buffer) {
  const v=new DataView(buffer), bytes=new Uint8Array(buffer);
  let i=0;
  const int=()=>{i+=4; return v.getUint32(i-4,true);};
  const str=(max=16)=>{
    const a=i;
    while (i<bytes.length && bytes[i] && i-a<max) i++;
    if (bytes[i++]!==0) throw Error("string");
    return new TextDecoder().decode(bytes.slice(a,i-1));
  };
  if (str()!=="TEXV0005" || str()!=="TEXI0001") throw Error("texture");
  const format=int(); i+=12;
  const imageWidth=int(), imageHeight=int(); i+=4;
  const magic=str(); if (!/^TEXB000[1-4]$/.test(magic) || !int()) throw Error("container");
  const version=Number(magic.at(-1));
  if (version>=3) int();
  if (version===4 && int()) throw Error("video");
  if (!int()) throw Error("mip");
  if (version===4) { i+=8; str(65536); i+=4; }
  const w=int(), h=int();
  if (!w || !h || w>8192 || h>8192 || w*h>16777216) throw Error("dimensions");
  const compressed=version>1 && int()===1, size=version>1 ? int() : 0, n=int();
  if (i+n > bytes.length) throw Error("data");
  const src=bytes.subarray(i,i+n), raw=compressed ? t3SceneLz4(src,size) : src;
  if (raw[0]===137 && raw[1]===80 || raw[0]===255 && raw[1]===216)
    return {blob:new Blob([raw],{type:raw[0]===137?"image/png":"image/jpeg"})};
  const width=Math.min(w,imageWidth||w), height=Math.min(h,imageHeight||h);
  if (format===0 && raw.length===w*h*4) return {w,h,width,height,rgba:new Uint8ClampedArray(raw)};
  if (![4,6,7].includes(format)) throw Error("format");
  const stride=format===7 ? 8 : 16;
  if (raw.length!==Math.ceil(w/4)*Math.ceil(h/4)*stride) throw Error("block");
  const rgba=new Uint8ClampedArray(w*h*4);
  const rgb=c=>[(c>>11)*255/31,((c>>5)&63)*255/63,(c&31)*255/31];
  let p=0;
  for (let y=0;y<h;y+=4) for (let x=0;x<w;x+=4,p+=stride) {
    const b=p+stride-8, a=raw[b]+256*raw[b+1], d=raw[b+2]+256*raw[b+3];
    const l=rgb(a), r=rgb(d), three=format===7 && a<=d;
    const colors=[l,r,l.map((c,k)=>three?(c+r[k])/2:(2*c+r[k])/3),r.map((c,k)=>(2*c+l[k])/3)];
    const alpha=[raw[p],raw[p+1]], steps=alpha[0]>alpha[1]?7:5;
    for(let k=1;k<steps;k++) alpha.push(((steps-k)*alpha[0]+k*alpha[1])/steps);
    alpha.push(0,255);
    for (let k=0;k<16;k++) {
      const u=x+(k&3), v=y+(k>>2); if (u>=w || v>=h) continue;
      const color=(raw[b+4+(k>>2)]>>((k&3)*2))&3, j=(v*w+u)*4;
      rgba.set(colors[color],j);
      const q=p+2+((k*3)>>3);
      rgba[j+3]=format===4 ? alpha[((raw[q]+256*raw[q+1])>>((k*3)&7))&7]
        : format===6 ? ((raw[p+(k>>1)]>>((k&1)*4))&15)*17 : three && color===3 ? 0 : 255;
    }
  }
  return {w,h,width,height,rgba};
}

export async function t3ReadWorkshop(files,win) {
  const list=Array.from(files);
  if (!list.length || list.length>16000) throw Error("folder");
  const map=new Map(list.map(f=>[(f.webkitRelativePath?.split("/").slice(1).join("/") || f.name).toLowerCase(),f]));
  const path=k=>typeof k==="string"?k.replace(/\\/g,"/").replace(/^\.\//,"").toLowerCase():"";
  const json=async key=>{
    const f=map.get(path(key)); if (!f || f.size>4000000) return null;
    try { return JSON.parse((await f.text()).replace(/^\uFEFF/,"")); } catch { return null; }
  };
  const project=await json("project.json");
  if (!project) throw Error("project.json");
  const title=String(project.title||"Workshop").slice(0,90);
  const media=path(project.file);
  if (/\.(mp4|webm|mov)$/.test(media) && map.has(media) && map.get(media).size<=80000000)
    return {title,mode:"video",video:map.get(media)};
  const image=async key=>{
    key=path(key);
    const f=map.get(key); if (!f || f.size>80000000) return null;
    if (key.endsWith(".tex")) {
      const tex=t3SceneTexture(await f.arrayBuffer());
      if (tex.blob) return tex.blob;
      const c=win.document.createElement("canvas"); c.width=tex.width; c.height=tex.height;
      c.getContext("2d").putImageData(new win.ImageData(tex.rgba,tex.w,tex.h),0,0);
      return new Promise(resolve=>c.toBlob(resolve,"image/png"));
    }
    const match=key.match(/\.(png|jpe?g|gif|webp|avif)$/);
    return match ? f.slice(0,f.size,"image/"+match[1].replace("jpg","jpeg")) : null;
  };
  const layers=[];
  try {
    if (map.has("scene.pkg")) for (const [k,f] of await t3ScenePackage(map.get("scene.pkg"))) if (!map.has(k)) map.set(k,f);
    const scene=await json(media||"scene.json");
    const projection=scene?.general?.orthogonalprojection;
    const num=(n,def)=>Number.isFinite(+n)&&+n>0&&+n<=32768 ? +n : def;
    const w=num(projection?.width,1920), h=num(projection?.height,1080);
    const vec=(v,d)=>{
      const pair=String(v?.value??v??"").trim().split(/\s+/).slice(0,2).map(Number);
      return pair.length===2 && pair.every(n=>Number.isFinite(n)&&Math.abs(n)<100000) ? pair : d;
    };
    let pixels=0, total=0, attempts=0;
    for (const obj of (scene?.objects||[]).slice(0,512)) {
      if (!obj?.image || (obj.visible?.value??obj.visible)===false) continue;
      total++;
      if (layers.length>=12 || attempts>=32 || pixels>24000000) continue;
      try {
        const model=await json(obj.image), mat=await json(model?.material);
        const key=mat?.passes?.[0]?.textures?.[0] || obj.image;
        const target=[key,"materials/"+key+".tex",key+".tex"].find(k=>map.has(path(k)) && !/\.json$/i.test(k));
        if (!target) continue;
        attempts++;
        const blob=await image(target); if (!blob) continue;
        const bmp=await win.createImageBitmap(blob);
        pixels+=bmp.width*bmp.height; bmp.close();
        const [x,y]=vec(obj.origin,[w/2,h/2]), [sx,sy]=vec(obj.size,[w,h]), [ax,ay]=vec(obj.scale,[1,1]);
        const [depth]=vec(obj.parallaxDepth,[0,0]);
        layers.push({blob,x:x/w,y:1-y/h,w:sx*ax/w,h:sy*ay/h,depth:Math.min(2,Math.max(-2,depth))});
      } catch { /* A proprietary pass must not discard the other layers. */ }
    }
    if (layers.length) return {title,mode:"layers",w,h,layers,total};
  } catch { /* Unsupported package: identify the project's own preview explicitly. */ }
  const blob=await image(project.preview);
  if (!blob) throw Error("unsupported");
  const bmp=await win.createImageBitmap(blob), w=bmp.width,h=bmp.height; bmp.close();
  return {title,mode:"preview",w,h,layers:[{blob,x:.5,y:.5,w:1,h:1,depth:0}]};
}

// Orthographic voxel diorama. Project actual XYZ corners, shade the three
// camera-facing planes, then depth-test each pixel on a low-resolution grid.
export function t3PixelIsland(ctx,angle,time,dark,working) {
  const ca=Math.cos(angle), sa=Math.sin(angle);
  const frame=ctx.createImageData(192,160), depth=new Float32Array(192*160).fill(-Infinity);
  const project=([x,y,z])=>[96+7.8*(x*ca-z*sa),100+3.64*(x*sa+z*ca)-6.955*y,x*sa+z*ca+y*.52];
  const box=(x,y,z,w,h,d,color)=>{
    const X=x+w/2,L=x-w/2,Z=z+d/2,B=z-d/2,Y=y+h;
    const face=(points,light)=>{
      const [o,a,,b]=points.map(project);
      const dx=a[0]-o[0],dy=a[1]-o[1],ex=b[0]-o[0],ey=b[1]-o[1],det=dx*ey-dy*ex;
      if (Math.abs(det)<.001) return;
      const ink=[16,8,0].map(k=>Math.min(255,Math.round(((color>>k)&255)*light)));
      const left=Math.max(0,Math.floor(o[0]+Math.min(0,dx)+Math.min(0,ex)));
      const top=Math.max(0,Math.floor(o[1]+Math.min(0,dy)+Math.min(0,ey)));
      for(let j=top;j<Math.min(160,top+Math.abs(dy)+Math.abs(ey)+1);j++)
        for(let i=left;i<Math.min(192,left+Math.abs(dx)+Math.abs(ex)+1);i++){
          const x=i+.5-o[0], y=j+.5-o[1], u=(x*ey-y*ex)/det, v=(dx*y-dy*x)/det;
          if (u<0 || v<0 || u>1 || v>1) continue;
          const z=o[2]+u*(a[2]-o[2])+v*(b[2]-o[2]), k=j*192+i;
          if (z<=depth[k]) continue;
          depth[k]=z; frame.data.set(ink,k*4); frame.data[k*4+3]=255;
        }
    };
    const front=ca>=0?Z:B, right=sa>=0?X:L;
    face([[L,y,front],[X,y,front],[X,Y,front],[L,Y,front]],.88);
    face([[right,y,B],[right,y,Z],[right,Y,Z],[right,Y,B]],.68);
    face([[L,Y,B],[X,Y,B],[X,Y,Z],[L,Y,Z]],1.12);
  };
  const bob=Math.sin(time*2.4)*.24;
  const grass=dark?0x328b81:0x87c895, leaf=dark?0x247369:0x409d77, light=dark?0xffc86c:0xff9963;
  for(let x=-5;x<=5;x++) for(let z=-4;z<=4;z++){
    const q=x*x+z*z*1.24; if(q>29) continue;
    const h=1+Math.round((29-q)/10);
    box(x,-h,z,1,h,1,(x+z)%2?0x66577c:0x796286);
    box(x,0,z,1,.52,1,Math.abs(x+1)<1.8 && z>0?0xe2bb86:grass+((x*x+z*z)%3)*0x030604);
  }
  for(const [x,z,n] of [[-3,-2,4],[2.5,-2.6,3.2],[4,.6,2.2]]){
    box(x,.5,z,.64,n,.64,0x966347);
    for(let i=0;i<3;i++) box(x,n*.53+i*1.16,z,3-i*.8,1.4,3-i*.8,leaf+i*0x0c1210);
    box(x,n*.53+3.7,z,.44,.5,.44,light);
  }
  for(const [x,z] of [[-3,1],[2,2],[1,3],[-4,0],[-2,3]]) {
    box(x,.5,z,.2,.65,.2,leaf); box(x,1.1,z,.55,.52,.55,(x&1)?0xff9181:0xffdc80);
  }
  const y=1.05+bob;
  box(0,y,0,2.2,1.6,1.5,0x74bcdb);
  box(0,y+1.53,0,3.5,2.45,2.36,0xfff0d1);
  box(0,y+1.95,1.19,2.8,1.54,.2,0x302e54);
  for(const i of [-1,1]){
    box(i*.65,y+2.44,1.34,.34,time%5>4.8?.12:.65,.2,working?0xffc14c:0x80ffda);
    box(i*1.44,y+.55+Math.sin(time*3+i)*.3,0,.64,1,.85,0xffc776);
    box(i*.66,y-.48,0,.68,.52,1.02,0x37486a);
  }
  box(0,y+3.94,0,.23,1,.23,0x9570b3);
  box(0,y+4.9,0,.7,.65,.7,working?0xff7864:light);
  ctx.putImageData(frame,0,0);
  for(let i=0;i<12;i++){
    ctx.fillStyle=(i%2?dark?"#ffe193":"#e99539":dark?"#9cf6f0":"#459db0");
    ctx.fillRect(Math.round(96+Math.cos(i*8+time*.4)*52),Math.round(73+18*Math.sin(i+time)-i%4*6),2,2);
  }
}

export function t3StartExtras(win = globalThis.window) {
  const doc = win?.document;
  if (!doc?.body || win.__t3ePrismExtras) return null;
  win.__t3ePrismExtras = true;
  if (typeof t3PrismWinterDecor !== "undefined") { globalThis.__agPrismMascotWinterDecor = t3PrismWinterDecor; win.__agPrismMascotWinterDecor = t3PrismWinterDecor; }
  if (typeof t3PrismBondI18n !== "undefined") { globalThis.__agPrismMascotBondI18n = t3PrismBondI18n; win.__agPrismMascotBondI18n = t3PrismBondI18n; }
  if (typeof t3PrismBondCore !== "undefined") { globalThis.__agPrismMascotBond = t3PrismBondCore; win.__agPrismMascotBond = t3PrismBondCore; }
  if (typeof t3PrismCodexUi !== "undefined") { globalThis.__agPrismMascotCodexUi = t3PrismCodexUi; win.__agPrismMascotCodexUi = t3PrismCodexUi; }
  if (typeof t3PrismMascotHop !== "undefined") { globalThis.__agPrismMascotHop = t3PrismMascotHop; win.__agPrismMascotHop = t3PrismMascotHop; }
  if (typeof t3PrismCtxMenuI18n !== "undefined") { globalThis.__agPrismContextMenuI18n = t3PrismCtxMenuI18n; win.__agPrismContextMenuI18n = t3PrismCtxMenuI18n; }
  if (typeof t3PrismOpticsColor !== "undefined") { globalThis.__agPrismWpOpticsColor = t3PrismOpticsColor; win.__agPrismWpOpticsColor = t3PrismOpticsColor; }
  if (typeof t3PrismOpticsDna !== "undefined") { globalThis.__agPrismWpOpticsDna = t3PrismOpticsDna; win.__agPrismWpOpticsDna = t3PrismOpticsDna; }
  if (typeof t3PrismHomePlaque !== "undefined") { globalThis.__agPrismWpHomePlaque = t3PrismHomePlaque; win.__agPrismWpHomePlaque = t3PrismHomePlaque; }
  if (typeof t3PrismVialCore !== "undefined") { globalThis.__agPrismVialCore = t3PrismVialCore; win.__agPrismVialCore = t3PrismVialCore; }
  if (typeof t3PrismAnnotationBasket !== "undefined") { globalThis.__agPrismAnnotationBasketFactory = t3PrismAnnotationBasket.createAnnotationBasket; win.__agPrismAnnotationBasketFactory = t3PrismAnnotationBasket.createAnnotationBasket; }
  let accentRgbCache = { at: 0, rgb: [91, 137, 214] }, accentSampleCv = null, accentThemeMo = null;
  const readThemeAccentRgb = () => {
    const now = Date.now();
    if (now - accentRgbCache.at < 2000) return accentRgbCache.rgb;
    try {
      const cs = win.getComputedStyle(doc.documentElement);
      const raw = (cs.getPropertyValue("--app-theme-accent") || cs.getPropertyValue("--primary") || "").trim();
      if (raw) {
        if (!accentSampleCv) { accentSampleCv = doc.createElement("canvas"); accentSampleCv.width = 1; accentSampleCv.height = 1; }
        const ctx = accentSampleCv.getContext?.("2d", { willReadFrequently: true });
        if (ctx) { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = raw; ctx.fillRect(0, 0, 1, 1); const d = ctx.getImageData(0, 0, 1, 1).data; if (d[3] > 0) accentRgbCache = { at: now, rgb: [d[0], d[1], d[2]] }; }
      }
    } catch {}
    accentRgbCache.at = now;
    return accentRgbCache.rgb;
  };
  if (typeof win.MutationObserver === "function") {
    accentThemeMo = new win.MutationObserver(() => { accentRgbCache.at = 0; });
    accentThemeMo.observe(doc.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme-id"] });
  }
  let s;
  const load = () => { try { s = t3ExtraSettings(win.localStorage.getItem(T3_EXTRA_KEY)); } catch { s = t3ExtraSettings(); } };
  load();
  const zh = () => {
    let raw = "auto";
    try { raw = t3LandingSettings(win.localStorage.getItem(T3_LANDING_KEY)).lang; } catch {}
    return t3ResolveLang(raw, doc.documentElement?.lang, win.navigator?.language).startsWith("zh");
  };
  const curLang = () => {
    let raw = "auto";
    try { raw = t3LandingSettings(win.localStorage.getItem(T3_LANDING_KEY)).lang; } catch {}
    return t3ResolveLang(raw, doc.documentElement?.lang, win.navigator?.language);
  };
  const tr = (key, fb) => t3Tr(curLang(), key, fb);
  const EXTRA_CAT = {
    shaderWorld:"wall", island:"wall", uiFont:"visual", foldCode:"code", codeHeader:"code", stickyCode:"code", ligatures:"code",
    quietDiff:"code", inlineDiffEnhance:"code", largeFileViewer:"code", terminalFont:"code",
    aiTranslate:"ai", aiEnhance:"ai", aiSuggest:"ai", thoughtTranslate:"ai",
    modelKeys:"work", dock:"work", turnKeys:"work", outline:"work", sideStage:"work",
    annotate:"work", convReorder:"work", projectPartitions:"work", sidebarCompact:"work", drafts:"work",
    codexFlow:"work", effortMemory:"work", contextMenu:"work", scrollButtons:"work",
    rim:"visual", ripple:"visual", snow:"visual", streamFade:"visual", motion:"visual", fontSize:"visual",
    scrollSmooth:"visual", middleScroll:"visual", strictFocus:"visual", chime:"visual",
    glow:"visual", caret:"visual", quote:"visual", chatFont:"visual", codeFont:"visual", corners:"visual", bubble:"visual",
    auroraOrb:"visual", batterySaver:"backup",
    accentTone:"theme", ambientIntensity:"visual", darkAura:"visual", darkAuraStyle:"visual",
    convRipple:"visual", convRippleIntensity:"visual", thoughtView:"ai", permissionIconTone:"visual", placeholderStyle:"visual",
    composerRestyle:"visual", sidebarRestyle:"work", sidebarNavFold:"work", sidePanelVerticalTabs:"work",
    ignoreReducedMotion:"visual", contextGuard:"work", prismDockPinned:"work", aiEnhancePreset:"ai", singleTildeGuard:"code",
    vialMode:"visual", annotationBasket:"work", homePlaque:"wall", compactThreshold:"work", perfMode:"backup",
  };
  const t = (en,cn) => zh() ? cn : en;
  const UPD_CACHE_KEY = "t3e-prism-update-cache";
  const UPD_TTL_MS = 6 * 3600 * 1000;
  let updState = {
    checking: false, ok: false, currentVersion: T3_PRISM_VERSION, latestVersion: null, latestTag: null,
    hasUpdate: false, releaseUrl: `https://github.com/${T3_PRISM_REPO}/releases/latest`, checkedAt: null,
    stagedReady: null, officialLatest: null, hasOfficialUpdate: false, enhancerLatest: null,
    hasPluginUpdate: false, canRestart: false, restarting: false, error: null, copiedCmd: false,
  };
  try {
    const cachedUpd = JSON.parse(win.localStorage.getItem(UPD_CACHE_KEY) || "null");
    if (cachedUpd && typeof cachedUpd === "object" && cachedUpd.latestVersion) {
      updState.latestVersion = cachedUpd.latestVersion;
      updState.latestTag = cachedUpd.latestTag || ("v" + cachedUpd.latestVersion);
      updState.hasUpdate = t3CompareSemver(cachedUpd.latestVersion, T3_PRISM_VERSION) > 0;
      updState.releaseUrl = cachedUpd.releaseUrl || updState.releaseUrl;
      updState.checkedAt = cachedUpd.checkedAt || null;
      updState.ok = Boolean(cachedUpd.ok);
    }
  } catch {}
  let updTimers = [];
  const syncUpdateDot = () => {
    const show = Boolean(updState.stagedReady || updState.hasUpdate);
    for (const btn of doc.querySelectorAll("[data-t3e-prism-nav-btn]")) {
      if (show) btn.setAttribute("data-t3e-update-dot", "1");
      else btn.removeAttribute("data-t3e-update-dot");
    }
  };
  const applyUpdatePayload = (data, fromLoopback = false) => {
    if (!data || typeof data !== "object") return false;
    const rawVer = String(data.latestVersion || data.tag_name || "").trim().replace(/^v/i, "");
    if (/^\d+\.\d+\.\d+$/.test(rawVer)) {
      updState.latestVersion = rawVer;
      updState.latestTag = data.latestTag || data.tag_name || ("v" + rawVer);
      updState.hasUpdate = t3CompareSemver(rawVer, T3_PRISM_VERSION) > 0;
      updState.ok = data.ok !== false;
      const url = String(data.releaseUrl || data.html_url || "");
      if (url.startsWith(`https://github.com/${T3_PRISM_REPO}/releases/`)) updState.releaseUrl = url;
      updState.checkedAt = data.checkedAt || new Date().toISOString();
      try {
        win.localStorage.setItem(UPD_CACHE_KEY, JSON.stringify({
          ok: updState.ok, latestVersion: updState.latestVersion, latestTag: updState.latestTag,
          releaseUrl: updState.releaseUrl, checkedAt: updState.checkedAt,
        }));
      } catch {}
    }
    if (fromLoopback) {
      updState.stagedReady = data.stagedReady && typeof data.stagedReady === "object" ? data.stagedReady : null;
      updState.officialLatest = typeof data.officialLatest === "string" ? data.officialLatest : null;
      updState.hasOfficialUpdate = Boolean(data.hasOfficialUpdate);
      updState.enhancerLatest = typeof data.enhancerLatest === "string" ? data.enhancerLatest : null;
      updState.hasPluginUpdate = Boolean(data.hasPluginUpdate);
      updState.canRestart = Boolean(data.canRestart);
    }
    if (data.error) updState.error = String(data.error);
    else if (updState.ok) updState.error = null;
    syncUpdateDot();
    for (const rowEl of doc.querySelectorAll('[data-t3e-update-row="1"]')) renderUpdateRow(rowEl);
    return true;
  };
  const postActivityJson = async (body, ms = 4000) => {
    if (typeof win.fetch !== "function") return null;
    const ac = typeof win.AbortController === "function" ? new win.AbortController() : null;
    const tid = ac ? win.setTimeout(() => { try { ac.abort(); } catch {} }, ms) : 0;
    try {
      const r = await win.fetch("http://127.0.0.1:18482/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        ...(ac ? { signal: ac.signal } : {}),
      });
      if (!r.ok) return null;
      return await r.json();
    } catch { return null; }
    finally { if (tid) win.clearTimeout(tid); }
  };
  const fetchUpdateInfo = async (manual = false, loopbackOnly = false) => {
    if (updState.checking && !manual) return;
    if (manual) {
      updState.checking = true;
      updState.error = null;
      for (const rowEl of doc.querySelectorAll('[data-t3e-update-row="1"]')) renderUpdateRow(rowEl);
    }
    try {
      const local = await postActivityJson(["*", manual ? "*update-check" : "*update-status"], manual ? 9000 : 4000);
      if (local && typeof local === "object") {
        applyUpdatePayload(local, true);
        if (local.ok === true && local.latestVersion) return;
      }
      if (loopbackOnly || (!manual && !s.updateCheck) || typeof win.fetch !== "function") return;
      if (!manual && updState.checkedAt && Date.now() - Date.parse(updState.checkedAt) < UPD_TTL_MS) return;
      const ac = typeof win.AbortController === "function" ? new win.AbortController() : null;
      const tid = ac ? win.setTimeout(() => { try { ac.abort(); } catch {} }, 8000) : 0;
      try {
        const r = await win.fetch(`https://api.github.com/repos/${T3_PRISM_REPO}/releases/latest`, {
          headers: { Accept: "application/vnd.github+json" },
          ...(ac ? { signal: ac.signal } : {}),
        });
        if (!r.ok) { updState.error = "http_" + r.status; return; }
        const rel = await r.json();
        if (rel && !rel.draft && !rel.prerelease) applyUpdatePayload(rel, false);
      } catch (e) {
        updState.error = String(e?.message || "check_failed").slice(0, 120);
      } finally { if (tid) win.clearTimeout(tid); }
    } finally {
      if (manual) {
        updState.checking = false;
        for (const rowEl of doc.querySelectorAll('[data-t3e-update-row="1"]')) renderUpdateRow(rowEl);
      }
    }
  };
  const renderUpdateRow = rowEl => {
    const sig = JSON.stringify([curLang(), updState.checking, updState.latestVersion, updState.hasUpdate, updState.stagedReady, updState.officialLatest, updState.hasOfficialUpdate, updState.canRestart, updState.restarting, updState.copiedCmd]);
    if (rowEl.dataset.sig === sig) return;
    rowEl.dataset.sig = sig;
    const grp = rowEl.querySelector(".t3e-prefs-group") || el("div","t3e-prefs-group");
    const children = [];
    const meta = el("span","t3e-upd-meta");
    meta.append(doc.createTextNode("v" + T3_PRISM_VERSION));
    const pill = el("span","t3e-upd-pill");
    if (updState.stagedReady?.t3Version) {
      pill.dataset.kind = "ready";
      pill.textContent = `${tr("updReady","Ready · installs on restart")} (T3 ${updState.stagedReady.t3Version})`;
    } else if (updState.hasUpdate && updState.latestVersion) {
      pill.dataset.kind = "new";
      pill.textContent = `${tr("updNew","New version")} v${updState.latestVersion}`;
    } else if (updState.checking) {
      pill.textContent = tr("updChecking","Checking…");
    } else if (updState.hasOfficialUpdate && updState.officialLatest) {
      pill.textContent = `T3 ${updState.officialLatest} · ${tr("updPreparing","Preparing…")}`;
    } else {
      pill.textContent = tr("updLatest","Up to date");
    }
    meta.append(pill);
    children.push(meta);
    if (updState.stagedReady && updState.canRestart) {
      const rb = button(tr("updRestart","Restart & install"), false, async () => {
        if (updState.restarting) return;
        updState.restarting = true;
        renderUpdateRow(rowEl);
        await postActivityJson(["*", "*update-restart"], 5000);
        win.setTimeout(() => { updState.restarting = false; renderUpdateRow(rowEl); }, 8000);
      });
      rb.disabled = updState.restarting;
      children.push(rb);
    } else if (updState.hasUpdate && updState.latestVersion) {
      const link = el("a","t3e-upd-link",tr("updRelease","Release"));
      link.href = updState.releaseUrl; link.target = "_blank"; link.rel = "noopener noreferrer";
      const copyCmd = button(updState.copiedCmd ? tr("updCopied","Copied") : tr("updCopyCmd","Copy update cmd"), false, async () => {
        const cmd = "node scripts/update-overlay.mjs --apply --enhancer-dir <path-to-t3code-enhancer> --rebuild";
        try { await win.navigator?.clipboard?.writeText?.(cmd); } catch {}
        updState.copiedCmd = true;
        renderUpdateRow(rowEl);
        win.setTimeout(() => { updState.copiedCmd = false; renderUpdateRow(rowEl); }, 2000);
      });
      children.push(link, copyCmd);
    }
    const chk = button(updState.checking ? tr("updChecking","Checking…") : tr("updCheck","Check now"), false, () => { fetchUpdateInfo(true, false); });
    chk.disabled = updState.checking;
    children.push(chk);
    grp.replaceChildren(...children);
    if (!grp.parentElement) rowEl.append(grp);
  };
  const el = (tag,cls,text) => { const n = doc.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const base = el("style"); base.textContent = T3_EXTRA_STYLE;
  const custom = el("style"); doc.head.append(base,custom);
  // A real element, so a theme's own body pseudo elements are never replaced.
  const wall = el("div","t3e-wall"); wall.setAttribute("aria-hidden","true"); doc.body.append(wall);
  const apply = () => { const css = t3ExtraCss(s); if (custom.textContent !== css) custom.textContent = css; };
  const switchHostMode = wantLight => {
    const mode = wantLight ? "light" : "dark";
    try { win.localStorage.setItem("t3code:theme-appearance-mode", mode); } catch {}
    doc.documentElement.classList.toggle("dark", !wantLight);
    doc.documentElement.classList.toggle("light", wantLight);
    const area = doc.querySelector('[data-workspace-area="settings"]');
    if (area) {
      const rx = wantLight ? /^(light|浅色|淺色|ライト|라이트)$/i : /^(dark|深色|深色|ダーク|다크)$/i;
      const btn = [...area.querySelectorAll("button")].find(b => !b.closest(".t3e-prefs") && rx.test((b.innerText || "").trim()));
      btn?.click();
    }
  };
  const save = (key,value) => {
    s = { ...s, [key]:value };
    if (key === "palette" && value !== "theme") {
      const wantLight = T3_LIGHT_PALETTES.includes(value);
      const isDark = doc.documentElement.classList.contains("dark");
      if (wantLight === isDark) switchHostMode(wantLight);
    }
    let stored = true;
    try { win.localStorage.setItem(T3_EXTRA_KEY, JSON.stringify(s)); } catch { stored = false; }
    apply(); tick();
    return stored;
  };
  const button = (label,pressed,onClick) => { const b = el("button","",label); b.type = "button"; b.setAttribute("aria-pressed",String(pressed)); b.addEventListener("click",onClick); return b; };

  // Real Obsidian Prism WebGL2 Horizon Aura driven by conv-aura optical phase state machine.
  let canvas = null, edge = null, glow = null, frame = 0, drawnAt = 0, box = null, glowFrames = 0;
  let auraPhase = "idle", auraPhaseAt = 0, auraWasWorking = false;
  const auraOptOut = {};
  const dropGlow = () => { win.cancelAnimationFrame?.(frame); frame = 0; try { glow?.dispose?.(); } catch {} canvas?.remove(); edge?.remove(); canvas = glow = edge = null; box = null; glowFrames = drawnAt = 0; auraPhase = "idle"; auraWasWorking = false; };
  const paint = now => {
    frame = 0;
    if (!glow || !box) return;
    if (doc.hidden) return;
    if (!drawnAt || now - drawnAt >= (box.working ? 32 : box.focused ? 48 : 100)) {
      drawnAt = now;
      const dark = doc.documentElement.classList.contains("dark");
      const rm = still();
      const amb = Math.max(0, Math.min(100, s.ambientIntensity)) / 100;
      const convMod = typeof t3PrismConvAura !== "undefined" ? t3PrismConvAura : globalThis.__agPrismConvAura;
      const daKey = s.darkAura === "full" ? "vivid" : s.darkAura === "medium" ? "balanced" : "subtle";
      const opt = convMod?.computeConvAuraOptics
        ? convMod.computeConvAuraOptics(auraPhase, auraPhaseAt, now, dark, auraWasWorking, auraOptOut, daKey)
        : { strength: box.working ? 0.85 : 0.56, reach: 0.58, prism: 0.72, surge: box.working ? 0.3 : 0.04, speed: box.working ? 1.45 : 0.65, semantic: "none" };
      const auraLv = { off:0, subtle:0.52, medium:0.78, full:1 }[s.darkAura] || 0;
      // The upstream renderer multiplies strength by ambientIntensity itself.
      const strength = Math.min(1, Math.max(box.level, opt.strength * (0.78 + auraLv * 0.42)));
      const spec = s.darkAuraStyle === "prism"
        ? (s.accentTone === "follow" ? "default" : s.accentTone)
        : (s.darkAuraStyle === "classic" ? (s.accentTone === "follow" ? "default" : s.accentTone) : s.darkAuraStyle);
      const extra = {
        reach: Math.max(0.45, opt.reach || 0.58),
        prism: s.darkAuraStyle === "mono" ? 0.25 : Math.max(0.32, opt.prism || 0.65),
        surge: box.working ? Math.max(0.24, opt.surge || 0.24) : (opt.surge || 0),
        speed: box.working ? Math.max(1.25, opt.speed || 1.25) : Math.max(0.42, opt.speed || 0.42),
        semantic: opt.semantic || "none",
        spectrum: spec,
        ambientIntensity: amb,
        still: rm,
        conv: true,
        continuous: !rm,
      };
      try {
        const ok = rm ? glow.drawStaticSnapshot?.(now, dark, strength, extra) : glow.draw?.(now, dark, strength, extra);
        if (ok !== false && canvas) canvas.dataset.frames = String(++glowFrames);
      } catch {}
      if (rm) return;
    }
    frame = win.requestAnimationFrame(paint);
  };
  const composerSurfaceOf = shell => shell?.querySelector?.('[data-chat-composer-main-surface],[data-slot="composer-host"]') || shell;
  const showGlow = (shell, rect, working) => {
    const core = typeof t3PrismRipple !== "undefined" ? t3PrismRipple : null;
    if (!core?.mountBrandHorizonGlow) return;
    const surf = composerSurfaceOf(shell);
    const sr = surf?.getBoundingClientRect?.();
    if (sr && sr.width > 0 && sr.height > 0) rect = sr;
    const now = win.performance?.now?.() || Date.now();
    if (working && !auraWasWorking) { auraPhase = "start"; auraPhaseAt = now; }
    else if (working && auraPhase === "start" && now - auraPhaseAt > 1150) { auraPhase = "running"; auraPhaseAt = now; }
    else if (!working && auraWasWorking) { auraPhase = "long-task-complete"; auraPhaseAt = now; }
    else if (!working && auraPhase === "long-task-complete" && now - auraPhaseAt > 1250) { auraPhase = "idle"; auraPhaseAt = now; }
    auraWasWorking = working;
    const focused = shell.matches(":focus-within");
    const active = s.glow === "always" || (s.glow === "running" && working);
    const baseLevel = { off:0, subtle:0.45, medium:0.68, full:0.85 }[s.darkAura] || 0;
    const level = Math.min(1, Math.max(baseLevel, active ? 0.62 : 0) + (working ? 0.33 : focused ? 0.2 : 0));
    const pad = Math.min(144,Math.round(rect.width * 0.23));
    const width = Math.round(rect.width) + 2*pad, height = Math.round(Math.max(180,Math.min(360,win.innerHeight*0.32)));
    const bottom = Math.min(24,Math.max(0,win.innerHeight - rect.bottom));
    const radius = Math.min(rect.height/2,rect.width/2,parseFloat(win.getComputedStyle(surf).borderTopLeftRadius) || parseFloat(win.getComputedStyle(shell,"::before").borderTopLeftRadius) || parseFloat(win.getComputedStyle(shell).borderTopLeftRadius) || 16);
    if (!canvas) {
      edge = el("div","t3e-glow-edge"); edge.setAttribute("aria-hidden","true"); doc.body.append(edge);
      canvas = el("canvas","t3e-glow"); canvas.setAttribute("aria-hidden","true"); doc.body.append(canvas);
      glow = core.mountBrandHorizonGlow(canvas, { prefer2D: false, width, height });
      if (!glow || glow.mode === "none") {
        try { glow?.dispose?.(); } catch {}
        glow = core.mountBrandHorizonGlow(canvas, { prefer2D: true, width, height });
      }
      canvas.dataset.backend = glow?.mode || "none";
      canvas.dataset.frames = "0";
    }
    const rm = still();
    edge.toggleAttribute("data-flow",!rm && s.motion === "full");
    edge.toggleAttribute("data-live",working);
    Object.assign(edge.style, { left:rect.left+"px", top:rect.top+"px", width:rect.width+"px", height:rect.height+"px",
      borderRadius:radius+"px", opacity:String(level * s.ambientIntensity / 100) });
    // Keep the entire horizon in view and cut the rounded editor out of the
    // canvas so neither its text nor its controls are tinted by the shader.
    const x = pad, y = height - bottom - rect.height, r = radius, right = x + rect.width, end = height - bottom;
    const cutout = `M${x+r} ${y} H${right-r} Q${right} ${y} ${right} ${y+r} V${end-r} Q${right} ${end} ${right-r} ${end} H${x+r} Q${x} ${end} ${x} ${end-r} V${y+r} Q${x} ${y} ${x+r} ${y} Z`;
    Object.assign(canvas.style, { left:(rect.left-pad)+"px", top:(rect.bottom-end)+"px", width:width+"px", height:height+"px",
      clipPath:`path(evenodd, "M0 0 H${width} V${height} H0 Z ${cutout}")` });
    const resized = box?.width !== width || box?.height !== height;
    if (resized) glow?.resize?.(width, height);
    const key = [working, focused, level, s.ambientIntensity, s.darkAuraStyle, s.accentTone, doc.documentElement.classList.contains("dark")].join("/");
    if (rm && box?.rm && box.key === key && !resized) return;
    box = { width, height, working, focused, level, key, rm };
    if (rm || resized) drawnAt = 0;
    if (!frame) frame = win.requestAnimationFrame(paint);
  };

  // Smooth caret: Obsidian Prism's engine, pointed at T3's composer.
  let caret = null, unbind = [];
  const dropCaret = () => {
    unbind.forEach(f => f()); unbind = [];
    try { caret?.dispose?.(); } catch {} caret = null;
    doc.querySelectorAll(".ag-cs-smooth-caret").forEach(n => n.remove());
    for (const a of ["data-ag-cs-smooth-caret","data-ag-cs-caret-host"]) doc.querySelectorAll("["+a+"]").forEach(n => n.removeAttribute(a));
  };
  const showCaret = shell => {
    const api = typeof t3PrismCaret !== "undefined" ? t3PrismCaret : null;
    if (!api?.createSmoothCaretController) return;
    shell.setAttribute("data-testid","agent-input-box");
    if (caret) return;
    caret = api.createSmoothCaretController({ isDestroyed:() => false, isEnabled:() => s.caret,
      setAttrIfChanged:(n,a,v) => { if (n && n.getAttribute(a) !== String(v)) n.setAttribute(a,v); }, runGuardedMut:f => f() });
    const move = typing => () => caret?.queue?.(typing,false,false,!typing);
    for (const [type,typing] of [["input",true],["selectionchange",false],["scroll",false],["focusin",false],["focusout",false],["compositionupdate",true]]) {
      const f = move(typing); doc.addEventListener(type,f,true); unbind.push(() => doc.removeEventListener(type,f,true));
    }
    move(false)();
  };

  // Quote selection into the composer.
  const quote = el("button","t3e-quote"); quote.type = "button"; quote.hidden = true; doc.body.append(quote);
  let quoted = "";
  const offerQuote = () => {
    const sel = win.getSelection?.();
    const node = sel?.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0).commonAncestorContainer : null;
    const inChat = node && (node.nodeType === 1 ? node : node.parentElement)?.closest("[data-message-role]");
    quoted = s.quote && inChat ? t3QuoteText(sel.toString()) : "";
    quote.hidden = !quoted;
    if (!quoted) return;
    const r = sel.getRangeAt(0).getBoundingClientRect();
    quote.textContent = t("Quote","引用");
    quote.style.left = Math.round(Math.max(8,Math.min(win.innerWidth-80,r.left + r.width/2 - 28)))+"px";
    quote.style.top = Math.round(Math.max(8,r.top - 34))+"px";
  };
  let lastStreamRow = null;
  const isStreamingRow = (node, working) => {
    if (!working || !node) return false;
    if (node.closest?.('[data-timeline-row-kind="working"]')) return true;
    return Boolean(lastStreamRow && lastStreamRow.contains?.(node));
  };
  let liveWorking = false;
  const tlGuard = t3BindTimelineScrollGuard(win, doc, { isWorking: () => liveWorking });
  const scrollTimelineToNode = (node, behavior = "smooth") => {
    if (!node) return;
    const sc = doc.querySelector(".messages-timeline-scroll");
    tlGuard?.allowIntentionalJump?.(950);
    if (sc && typeof node.getBoundingClientRect === "function" && typeof sc.getBoundingClientRect === "function") {
      const top = Math.max(0, sc.scrollTop + node.getBoundingClientRect().top - sc.getBoundingClientRect().top - 12);
      sc.scrollTo?.({ top, behavior });
    } else {
      node.scrollIntoView?.({ block: "start", behavior });
    }
  };
  quote.addEventListener("pointerdown",e => e.preventDefault());
  quote.addEventListener("click",() => {
    const editor = doc.querySelector('[data-chat-composer-form] [contenteditable="true"]');
    if (!editor || !quoted) return;
    focusGuard?.allowReturnFocus?.(editor); editor.focus({ preventScroll: true });
    const sel = win.getSelection(); sel.selectAllChildren(editor); sel.collapseToEnd();
    // A paste event lets the editor keep its own document model in step.
    const data = new win.DataTransfer(); data.setData("text/plain",quoted);
    const handled = !editor.dispatchEvent(new win.ClipboardEvent("paste",{ clipboardData:data, bubbles:true, cancelable:true }));
    if (!handled) doc.execCommand?.("insertText",false,quoted);
    quote.hidden = true;
  });
  // Helpers that use the user's own model endpoint.
  const aiReady = () => Boolean(s.aiUrl && s.aiModel);
  const pop = el("div","t3e-ai"); pop.hidden = true; pop.setAttribute("role","dialog"); doc.body.append(pop);
  let aiRun = 0;
  const closePop = () => { aiRun++; pop.hidden = true; pop.replaceChildren(); };
  const showPop = (title,body,actions = []) => {
    const head = el("header"), foot = el("footer");
    head.append(el("strong","",title),button("✕",false,closePop));
    foot.append(...actions);
    pop.replaceChildren(head,el("div","t3e-ai-body",body),foot); pop.hidden = false;
  };
  const askModel = async (title,system,text,actions) => {
    if (!aiReady()) return showPop(title,t("Fill in the model address and name under Settings → Appearance → Prism extras.","请先在 设置 → 外观 → Prism 扩展 里填写模型地址和模型名。"));
    showPop(title,t("Working…","处理中…"));
    const run = ++aiRun;
    try {
      const reply = await t3AiRequest(s,system,text,win.fetch.bind(win));
      if (run === aiRun) showPop(title,reply,actions?.(reply) ?? []);
    } catch (error) { if (run === aiRun) showPop(title,t("The request failed: ","请求失败：")+String(error?.message ?? error).slice(0,200)); }
  };
  const translate = el("button","t3e-quote"); translate.type = "button"; translate.hidden = true; doc.body.append(translate);
  let picked = "";
  const offerTranslate = () => {
    const sel = win.getSelection?.();
    const node = sel?.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0).commonAncestorContainer : null;
    const inChat = node && (node.nodeType === 1 ? node : node.parentElement)?.closest(".messages-timeline-scroll,[data-message-role]");
    picked = s.aiTranslate && inChat ? sel.toString().trim().slice(0,6000) : "";
    translate.hidden = !picked;
    if (!picked) return;
    const r = sel.getRangeAt(0).getBoundingClientRect();
    translate.textContent = t("Translate","翻译");
    translate.style.left = Math.round(Math.max(8,Math.min(win.innerWidth-80,r.left + r.width/2 + (quote.hidden ? -28 : 36))))+"px";
    translate.style.top = Math.round(Math.max(8,r.top - 34))+"px";
  };
  translate.addEventListener("pointerdown",e => e.preventDefault());
  translate.addEventListener("click",() => {
    translate.hidden = true;
    askModel(t("Translation","译文"), zh() ? "把用户给出的文字翻译成简体中文；如果原文是中文则翻译成英文。只输出译文。" : "Translate the text into English; if it is already English, into Simplified Chinese. Output only the translation.", picked);
  });
  const enhance = el("button","t3e-keys-open t3e-enhance","✨"); enhance.type = "button"; enhance.hidden = true; doc.body.append(enhance);
  let lastDraftUndo = "";
  const ENHANCE_SYS = {
    concise: "Rewrite the user's prompt for a coding agent so it is concise, clear and specific. Keep language, intent, file paths, @mentions and code unchanged. Output only the rewritten prompt.",
    architecture: "Rewrite the user's prompt to emphasize architecture boundaries, invariants, failure modes, and clean interfaces while keeping the exact intent and language. Output only the rewritten prompt.",
    debug: "Rewrite the user's prompt as a focused root-cause debugging request specifying symptoms, reproduction checks, and verification criteria. Keep language and references unchanged. Output only the rewritten prompt.",
    elaborate: "Expand the user's prompt into a thorough, well-structured engineering specification with concrete acceptance checks while keeping original intent and language. Output only the rewritten prompt.",
  };
  const runEnhance = preset => {
    const editor = doc.querySelector('[data-chat-composer-form] [contenteditable="true"]'), draft = editor?.innerText.trim();
    const title = t("Improved prompt","优化后的提示词");
    if (!draft) return showPop(title,t("Write a draft first.","请先写草稿。"));
    const activePreset = ENHANCE_SYS[preset] ? preset : (s.aiEnhancePreset || "concise");
    const presetBar = el("div","t3e-ai-presets");
    for (const [id, en, cn] of [["concise","Concise","精简"],["architecture","Arch","架构"],["debug","Debug","排错"],["elaborate","Detail","详尽"]]) {
      presetBar.append(button(t(en,cn), activePreset === id, () => { save("aiEnhancePreset", id); runEnhance(id); }));
    }
    askModel(title,ENHANCE_SYS[activePreset],draft,reply => [
      presetBar,
      button(t("Replace draft","替换草稿"),false,() => {
        closePop();
        if (editor.innerText.trim() !== draft) return showPop(title,reply);
        lastDraftUndo = draft;
        focusGuard?.allowReturnFocus?.(editor); editor.focus({ preventScroll: true });
        win.getSelection().selectAllChildren(editor);
        win.setTimeout(() => {
          const data = new win.DataTransfer(); data.setData("text/plain",reply);
          if (editor.dispatchEvent(new win.ClipboardEvent("paste",{ clipboardData:data, bubbles:true, cancelable:true }))) doc.execCommand?.("insertText",false,reply);
        },30);
      }),
      ...(lastDraftUndo ? [button(t("Undo last","撤销上次"),false,() => {
        closePop();
        focusGuard?.allowReturnFocus?.(editor); editor.focus({ preventScroll: true });
        win.getSelection().selectAllChildren(editor);
        const u = lastDraftUndo;
        win.setTimeout(() => {
          const data = new win.DataTransfer(); data.setData("text/plain",u);
          if (editor.dispatchEvent(new win.ClipboardEvent("paste",{ clipboardData:data, bubbles:true, cancelable:true }))) doc.execCommand?.("insertText",false,u);
        },30);
      })] : []),
      button(t("Keep mine","保留原文"),false,closePop)]);
  };
  enhance.addEventListener("click",() => runEnhance(s.aiEnhancePreset));
  const ideas = el("div","t3e-ideas"); ideas.hidden = true; doc.body.append(ideas);
  let ideasPath = "", ideaRun = 0;
  const dropIdeas = () => { ideaRun++; ideas.hidden = true; ideas.replaceChildren(); };
  const suggest = async () => {
    if (!aiReady()) return;
    const last = role => [...doc.querySelectorAll(`[data-message-role="${role}"]`)].pop()?.innerText.trim().slice(-3000) ?? "";
    const exchange = "User:\n"+last("user")+"\n\nAssistant:\n"+last("assistant"), path = t3RoutePath(win), run = ++ideaRun;
    try {
      const list = t3Suggestions(await t3AiRequest(s,"Suggest three short follow-up messages the user might send next, in the user's language. Reply with a JSON array of three strings only.",exchange,win.fetch.bind(win)));
      if (run !== ideaRun || path !== t3RoutePath(win) || !list.length) return;
      ideasPath = path;
      ideas.replaceChildren(...list.map(text => button(text,false,() => { const editor = doc.querySelector('[data-chat-composer-form] [contenteditable="true"]'); if (editor) insertText(editor,text); dropIdeas(); })), button("✕",false,dropIdeas));
      ideas.hidden = false;
    } catch {}
  };

  // Fold buttons for long code; the code itself is never removed.
  const foldCode = (working = false) => {
    for (const block of doc.querySelectorAll(".chat-markdown-codeblock")) {
      let b = block.querySelector(":scope > .t3e-fold");
      if (!s.foldCode || (block.querySelector("pre")?.textContent.split("\n").length ?? 0) < 48) { b?.remove(); block.removeAttribute("data-t3e-folded"); continue; }
      if (!b && isStreamingRow(block, working)) continue;
      const label = block.hasAttribute("data-t3e-folded") ? t("Show all","展开全部") : t("Fold","折叠");
      if (!b) { b = el("button","t3e-fold"); b.type = "button"; b.addEventListener("click",() => { block.toggleAttribute("data-t3e-folded"); tick(); }); block.append(b); }
      if (b.textContent !== label) b.textContent = label;
    }
  };

  const onUp = () => win.setTimeout(() => { offerQuote(); offerTranslate(); },0);
  doc.addEventListener("pointerup",onUp,true);
  doc.addEventListener("keyup",onUp,true);

  // Sync Obsidian Prism HTML attributes consumed by prism-rim-canvas, motion-engine, and crystal-prism-core
  let lastWpPrismSig = "";
  const clearWpPrismVars = () => {
    const de = doc.documentElement;
    if (de.hasAttribute("data-ag-wp-tint")) de.removeAttribute("data-ag-wp-tint");
    if (de.hasAttribute("data-ag-prism-wallpaper")) de.removeAttribute("data-ag-prism-wallpaper");
    for (let i = 0; i < 4; i++) de.style?.removeProperty?.("--ag-wp-prism-" + i);
    if (lastWpPrismSig) {
      lastWpPrismSig = "";
      try { if (typeof win.CustomEvent === "function") win.dispatchEvent(new win.CustomEvent("ag-prism-wp-vars-updated", { detail: {} })); } catch {}
    }
  };
  const lerpRgb = (a, b, t) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t));
  const rgbHex = c => "#" + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const syncPrismHtmlAttrs = () => {
    const de = doc.documentElement;
    const dark = de.classList.contains("dark");
    const setIf = (k, v) => { if (de.getAttribute(k) !== String(v)) de.setAttribute(k, String(v)); };
    setIf("data-ag-cs-theme", dark ? "dark" : "light");
    setIf("data-ag-cs-motion", s.motion === "off" ? "off" : (s.motion === "calm" ? "subtle" : "ultra"));
    setIf("data-ag-cs-ambient", String(s.ambientIntensity));
    setIf("data-ag-cs-accent", s.accentTone || "follow");
    setIf("data-ag-cs-palette", s.palette === "warm" || s.palette === "terracotta" ? "warm" : "obsidian");
    setIf("data-ag-cs-light-preset", s.palette === "alabaster" || s.palette === "terracottaDay" ? "alabaster" : "crystal");
    setIf("data-ag-cs-perf-mode", s.perfMode === "eco" ? "eco" : (s.perfMode === "quality" ? "quality" : "balanced"));
    if (typeof t3PrismReducedMotionGuard !== "undefined") t3PrismReducedMotionGuard.applyIgnoreReducedMotion(s.ignoreReducedMotion,doc,win);
    else setIf("data-ag-cs-ignore-rm", s.ignoreReducedMotion ? "1" : "0");
    if (s.rim && s.accentTone === "follow") {
      const oc = typeof t3PrismOpticsColor !== "undefined" ? t3PrismOpticsColor : globalThis.__agPrismWpOpticsColor;
      const mix = oc?.mixRgb || lerpRgb;
      const toHex = oc?.rgbToHex || rgbHex;
      const rgb = readThemeAccentRgb();
      const s0 = toHex(mix(rgb, [255, 255, 255], 0.38));
      const s1 = toHex(rgb);
      const s2 = toHex(mix(rgb, dark ? [168, 140, 255] : [80, 140, 240], 0.35));
      const s3 = toHex(mix(rgb, dark ? [72, 186, 255] : [130, 90, 220], 0.48));
      const sig = `${dark ? 1 : 0}|${s0}|${s1}|${s2}|${s3}`;
      if (sig !== lastWpPrismSig) {
        lastWpPrismSig = sig;
        de.style?.setProperty?.("--ag-wp-prism-0", s0);
        de.style?.setProperty?.("--ag-wp-prism-1", s1);
        de.style?.setProperty?.("--ag-wp-prism-2", s2);
        de.style?.setProperty?.("--ag-wp-prism-3", s3);
        setIf("data-ag-prism-wallpaper", "on");
        setIf("data-ag-wp-tint", "1");
        try { if (typeof win.CustomEvent === "function") win.dispatchEvent(new win.CustomEvent("ag-prism-wp-vars-updated", { detail: { prism0: s0, prism1: s1, prism2: s2, prism3: s3 } })); } catch {}
      }
    } else if (lastWpPrismSig || de.hasAttribute("data-ag-wp-tint")) {
      clearWpPrismVars();
    }
  };
  let batteryCtl = null, tildeObs = null, tildeTimer = 0, tildeActive = false, admireCtl = null, admireRt = { destroyed:false, admireActive:false, admireEnteredAt:0, admireKeyDownAt:0, admireKeyHeld:false, state:{ enabled:true } }, inkObs = null, inkRaf = 0, inkItems = [], inkBuckets = null;
  const still = () => s.motion === "off" || Boolean(batteryCtl?.getState?.().saving) || (!s.ignoreReducedMotion && Boolean(win.matchMedia?.("(prefers-reduced-motion: reduce)").matches));

  // Real Obsidian Prism motion-engine.js spring micro-interactions
  let motionBind = null, motionTier = null;
  const syncMotionEngine = () => {
    const me = typeof t3PrismMotion !== "undefined" ? t3PrismMotion : globalThis.__agMotionEngine;
    if (!me?.bindMicroInteractions) return;
    const tier = still() ? "off" : s.motion === "calm" ? "subtle" : "ultra";
    if (motionTier === tier) return;
    try { motionBind?.unbind?.(); } catch {}
    motionBind = null;
    if (tier !== "off") {
      try { motionBind = me.bindMicroInteractions(win, { motionTier:tier }); } catch { return; }
    }
    motionTier = tier;
  };
  const springOpen = (target, kind = "panel") => {
    const me = typeof t3PrismMotion !== "undefined" ? t3PrismMotion : globalThis.__agMotionEngine;
    if (!me?.spring || still() || !target) return;
    try {
      const from = kind === "dock" ? "translate3d(24px,0,0) scale(0.985)" : "translate3d(0,12px,0) scale(0.96)";
      me.spring(target, [{ opacity:0.25, transform:from }, { opacity:1, transform:"translate3d(0,0,0) scale(1)" }], { preset:"snappy", slot:"open" });
    } catch {}
  };

  // Real Obsidian Prism prism-rim-canvas.js + WebGL2 crystal-prism-core.js refractive bar
  const crystalCv = el("canvas","t3e-crystal-bar"); crystalCv.hidden = true; crystalCv.setAttribute("aria-hidden","true"); doc.body.append(crystalCv);
  let rimCtl = null, crystalCtl = null, crystalRaf = 0, crystalLast = 0, crystalFrames = 0, rimPtr = { x:-9999, y:-9999, inside:false };
  const dropCrystal = () => {
    win.cancelAnimationFrame?.(crystalRaf); crystalRaf = 0;
    try { crystalCtl?.dispose?.(); } catch {}
    crystalCtl = null; crystalCv.hidden = true; crystalFrames = 0;
  };
  const stepCrystal = now => {
    crystalRaf = 0;
    if (!crystalCtl || crystalCv.hidden || doc.hidden) return;
    const dt = crystalLast ? Math.min(0.08, Math.max(0.008, (now - crystalLast) / 1000)) : 0.016;
    crystalLast = now;
    try {
      const drew = crystalCtl.step(dt);
      if (drew) crystalCv.dataset.frames = String(++crystalFrames);
    } catch {}
    if (!still()) crystalRaf = win.requestAnimationFrame?.(stepCrystal) ?? 0;
  };
  const syncCrystal = (rect, blocked) => {
    const cm = typeof t3PrismCrystal !== "undefined" ? t3PrismCrystal : globalThis.__agCrystalPrismCore;
    if (!s.rim || s.ambientIntensity === 0 || blocked || !rect?.width || !cm?.mountCrystalPrismBar) { if (crystalCtl) dropCrystal(); return; }
    const barW = Math.max(120, Math.round(rect.width - 28)), barH = 12;
    Object.assign(crystalCv.style, { left:Math.round(rect.left + 14)+"px", top:Math.max(4, Math.round(rect.top - 5))+"px", width:barW+"px", height:barH+"px" });
    crystalCv.hidden = false;
    if (!crystalCtl) {
      crystalCtl = cm.mountCrystalPrismBar(crystalCv, {
        reduceMotion: still(),
        force2D: false,
        getState: () => ({
          isDark: doc.documentElement.classList.contains("dark"),
          prismStrength: 1,
          accentTone: s.accentTone || "follow",
          ambientIntensity: Math.max(0, Math.min(100, s.ambientIntensity)) / 100,
          hideLock: true,
          fillRatio: 1,
          reduceMotion: still(),
        }),
      });
      if (crystalCtl) {
        crystalCv.dataset.backend = crystalCtl.getDebugState?.().rendererMode || "none";
        crystalCtl.wake?.();
      }
    }
    crystalCtl?.setReduceMotion?.(still());
    crystalCtl?.setPointerClient?.(rimPtr.x, rimPtr.y);
    if (!crystalRaf && crystalCtl) crystalRaf = win.requestAnimationFrame?.(stepCrystal) ?? 0;
  };
  const dropRimCtl = () => {
    try { rimCtl?.teardown?.(); } catch {}
    rimCtl = null;
    doc.querySelectorAll("[data-ag-cs-prism-box],[data-ag-cs-prism-mirror]").forEach(n => {
      n.removeAttribute("data-ag-cs-prism-box");
      n.removeAttribute("data-ag-cs-prism-mirror");
    });
  };
  const syncRealRim = (shell, blocked) => {
    const rm = typeof t3PrismRim !== "undefined" ? t3PrismRim : globalThis.__agPrismRimCanvas;
    if (!s.rim || s.ambientIntensity === 0 || blocked || !rm?.createPrismRimCanvasController) { if (rimCtl) dropRimCtl(); return; }
    syncPrismHtmlAttrs();
    const tag = (node, mirror = false) => {
      if (!node) return;
      if (node.getAttribute("data-ag-cs-prism-box") !== "1") node.setAttribute("data-ag-cs-prism-box", "1");
      if (mirror && node.getAttribute("data-ag-cs-prism-mirror") !== "1") node.setAttribute("data-ag-cs-prism-mirror", "1");
    };
    tag(composerSurfaceOf(shell), false);
    for (const panel of doc.querySelectorAll(".t3e-card,.t3e-prefs-toolbar,.t3e-ctx-menu:not([hidden])")) tag(panel);
    tag(doc.querySelector(".t3e-landing"), true);
    if (!dock.hidden) tag(dock, false);
    if (!keys.hidden) tag(keys.querySelector(".t3e-keys-panel"), false);
    if (tavernWrap && !tavernWrap.hidden) tag(tavernWrap.querySelector(".t3e-tavern-frame"), false);
    if (!rimCtl) {
      rimCtl = rm.createPrismRimCanvasController({
        isDestroyed: () => false,
        isAllowed: () => Boolean(s.rim),
        isDarkTheme: () => doc.documentElement.classList.contains("dark"),
        motionReduced: () => still(),
        getMinFrameGapMs: () => 0,
        getAmbientIntensity: () => Math.max(0, Math.min(100, s.ambientIntensity)) / 100,
        getAccentTone: () => s.accentTone || "follow",
        canMountRealCanvas: () => true,
        setAttrIfChanged: (n, k, v) => { if (n && n.getAttribute(k) !== String(v)) n.setAttribute(k, String(v)); },
        runGuardedMut: fn => fn(),
        getActiveCrystalTrack: () => null,
        setCrystalPointerClient: (x, y) => crystalCtl?.setPointerClient?.(x, y),
        onPointerActivity: () => {},
        onComposerRimUpdate: () => {},
      });
    }
    try { rimCtl.mountNewBoxes?.(); } catch {}
  };

  // Real Obsidian Prism WebGL2 Matrix Glyph Wave + Drifting Rainbow Nebula (ripple-core.js)
  const rippleCv = el("canvas","t3e-ripple-canvas"); rippleCv.hidden = true; rippleCv.setAttribute("aria-hidden","true"); doc.body.append(rippleCv);
  let ripWaves = null, ripField = null, ripCols = 0, ripRows = 0, ripRaf = 0, ripLastMove = 0, ripLastDraw = 0, ripFrames = 0;
  const nebulaBuf = [{},{},{}];
  const dropGlyphRipple = () => {
    win.cancelAnimationFrame?.(ripRaf); ripRaf = 0;
    try { ripField?.dispose?.(true); } catch {}
    ripField = null; ripWaves = null; ripCols = 0; ripRows = 0; ripFrames = 0;
    rippleCv.hidden = true;
  };
  const ensureGlyphRipple = () => {
    const core = typeof t3PrismRipple !== "undefined" ? t3PrismRipple : null;
    if (!core?.createWaveField || !core?.createGlyphField) return false;
    const cw = core.RIPPLE?.cellWidth || 7, ch = core.RIPPLE?.cellHeight || 15;
    const cols = Math.max(16, Math.ceil(win.innerWidth / cw));
    const rows = Math.max(12, Math.ceil(win.innerHeight / ch));
    const dpr = Math.min(1.5, win.devicePixelRatio || 1);
    if (ripField && ripCols === cols && ripRows === rows) { rippleCv.hidden = false; return true; }
    dropGlyphRipple();
    rippleCv.width = Math.round(cols * cw * dpr);
    rippleCv.height = Math.round(rows * ch * dpr);
    rippleCv.hidden = false;
    ripCols = cols; ripRows = rows;
    ripWaves = core.createWaveField(cols, rows);
    try {
      ripField = core.createGlyphField(rippleCv, cols, rows, ripWaves, { prefer2D: false });
      if (!ripField || ripField.mode === "none") {
        try { ripField?.dispose?.(true); } catch {}
        ripField = core.createGlyphField(rippleCv, cols, rows, ripWaves, { prefer2D: true });
      }
    } catch {
      try { ripField = core.createGlyphField(rippleCv, cols, rows, ripWaves, { prefer2D: true }); } catch { ripField = null; }
    }
    rippleCv.dataset.backend = ripField?.mode || "none";
    rippleCv.dataset.frames = "0";
    return Boolean(ripField && ripField.mode !== "none");
  };
  const CONV_READ_SEL = "[data-message-role],pre,code,table,diffs-container,[data-diff],[data-diff-panel],[data-file-preview],[data-right-panel],[data-slot='resizable-panel'],[data-slot='sidebar'],aside,.t3e-diff,.t3e-lfv,.shiki,[class*='diff'],[class*='code-block']";
  const CONV_CLEAR_SEL = "pre,diffs-container,[data-diff],[data-diff-panel],[data-file-preview],[data-right-panel],[data-slot='resizable-panel'],.t3e-diff,.t3e-lfv,.shiki,table";
  let ripOverReading = false, ripScrollTimer = 0;
  const isRippleHome = () => Boolean(doc.querySelector(".t3e-nc-hero-title,[data-t3e-new-chat-hero]") || /^\/(?:draft\/|$)/.test(t3RoutePath(win)));
  const convRipplePct = () => Math.max(0, Math.min(100, Number.isFinite(s.convRippleIntensity) ? s.convRippleIntensity : 25)) / 100;
  const collectRippleCalmZones = composerRect => {
    const zones = [];
    const q = v => Math.round(v / 4) * 4;
    if (composerRect?.width > 0) {
      zones.push({ x: q(composerRect.left - 6), y: q(composerRect.top - 6), w: q(composerRect.width + 12), h: q(composerRect.height + 12), alpha: 0, feather: 24 });
    }
    if (!isRippleHome()) {
      const vw = win.innerWidth || 0, vh = win.innerHeight || 0;
      const pushVisible = (sel, alpha, feather, minW, minH, padX, padY, limit) => {
        let nodes;
        try { nodes = doc.querySelectorAll(sel); } catch { return; }
        let added = 0;
        for (const node of nodes) {
          if (added >= limit) break;
          const r = node.getBoundingClientRect?.();
          if (!r || r.width < minW || r.height < minH) continue;
          if (vw > 0 && vh > 0 && (r.right <= 0 || r.bottom <= 0 || r.left >= vw || r.top >= vh)) continue;
          const x = Math.max(0, r.left - padX), y = Math.max(0, r.top - padY);
          const rx = vw > 0 ? Math.min(vw, r.right + padX) : r.right + padX;
          const ry = vh > 0 ? Math.min(vh, r.bottom + padY) : r.bottom + padY;
          const w = rx - x, h = ry - y;
          if (w < minW || h < minH) continue;
          zones.push({ x: q(x), y: q(y), w: q(w), h: q(h), alpha, feather });
          added++;
        }
      };
      pushVisible(CONV_CLEAR_SEL, 0, 18, 36, 18, 8, 6, 24);
      pushVisible("[data-message-role]", 0.12, 18, 80, 20, 8, 6, 12);
      pushVisible('[data-slot="sidebar"]', 0.15, 16, 80, 80, 4, 4, 2);
    }
    return zones;
  };
  const rippleEnabledHere = () => {
    if (still() || doc.hidden || !s.ambientIntensity) return false;
    return isRippleHome() ? s.ripple : (s.convRipple !== "off" && convRipplePct() > 0);
  };
  const getRipplePal = now => {
    const core = typeof t3PrismRipple !== "undefined" ? t3PrismRipple : null;
    const dark = doc.documentElement.classList.contains("dark");
    const amb = Math.max(0, Math.min(100, s.ambientIntensity)) / 100;
    const isHome = isRippleHome();
    const neb = core?.computeNebulaLobes ? core.computeNebulaLobes(now / 1000, win.innerWidth, win.innerHeight, false, nebulaBuf) : undefined;
    const tRgb = s.accentTone === "follow" ? readThemeAccentRgb() : null;
    if (isHome) {
      const intensity = Math.min(1, amb);
      return {
        dark,
        ink: tRgb ? tRgb : (dark ? [168, 178, 200] : [85, 102, 130]),
        wave: tRgb ? tRgb : (dark ? [124, 166, 255] : [37, 99, 235]),
        conv: false,
        ambientIntensity: intensity,
        prismStrength: 1,
        alphaScale: Math.sqrt(intensity),
        nebulaLiftScale: 1,
        auraLiftScale: 1,
        spectrum: s.accentTone === "follow" ? undefined : s.accentTone,
        nebula: neb,
        aura: { x: rimPtr.x, y: rimPtr.y, radius: 270, strength: rimPtr.inside ? 1 : 0, active: rimPtr.inside },
        auraPhase: now * 0.0006,
      };
    }
    const pct = convRipplePct();
    const lvMul = ({ subtle: 0.45, medium: 0.72, full: 1.0 }[s.convRipple] || 0);
    const intensity = Math.min(1, amb * lvMul * pct);
    const alphaScale = Math.min(0.55, intensity * (dark ? 0.72 : 0.52));
    const auraOn = rimPtr.inside && !ripOverReading && pct > 0;
    return {
      dark,
      ink: tRgb ? tRgb : (dark ? [168, 178, 200] : [85, 102, 130]),
      wave: tRgb ? tRgb : (dark ? [124, 166, 255] : [37, 99, 235]),
      conv: true,
      ambientIntensity: intensity,
      prismStrength: Math.min(0.65, 0.55 * pct),
      alphaScale,
      nebulaLiftScale: Math.min(0.5, 0.42 * pct),
      auraLiftScale: Math.min(0.4, 0.32 * pct),
      spectrum: s.accentTone === "follow" ? undefined : s.accentTone,
      nebula: neb,
      aura: { x: rimPtr.x, y: rimPtr.y, radius: 150, strength: auraOn ? Math.min(0.45, 0.4 * pct) : 0, active: auraOn },
      auraPhase: now * 0.0006,
    };
  };
  const stepGlyphRipple = now => {
    ripRaf = 0;
    if (!ripField || !ripWaves || !rippleEnabledHere()) { dropGlyphRipple(); return; }
    const active = Boolean(ripWaves.active() || ripField.busy());
    const minGap = s.perfMode === "eco" ? 80 : (active ? 16 : 33);
    if (ripFrames === 0 || now - ripLastDraw >= minGap) {
      const dt = ripLastDraw ? Math.min(0.066,(now-ripLastDraw)/1000) : 0.016;
      ripLastDraw = now;
      try {
        ripWaves.advance(dt, 4);
        ripField.draw(now, getRipplePal(now), false);
        rippleCv.dataset.frames = String(++ripFrames);
      } catch {}
    }
    if (s.batterySaver && !doc.hasFocus()) return;
    ripRaf = win.requestAnimationFrame?.(stepGlyphRipple) ?? 0;
  };
  const wakeGlyphRipple = () => {
    if (!ripRaf && ripField && rippleEnabledHere()) ripRaf = win.requestAnimationFrame?.(stepGlyphRipple) ?? 0;
  };
  win.addEventListener("focus", wakeGlyphRipple);
  const onMove = e => {
    rimPtr.x = e.clientX; rimPtr.y = e.clientY; rimPtr.inside = true;
    rimCtl?.onPointerMove?.(e);
    crystalCtl?.setPointerClient?.(e.clientX, e.clientY);
    if (tavernStage) {
      const fRect = tavernWrap?.querySelector(".t3e-tavern-frame")?.getBoundingClientRect();
      if (fRect?.width) {
        const nx = Math.max(-1, Math.min(1, ((e.clientX - fRect.left) / fRect.width) * 2 - 1));
        const ny = Math.max(-1, Math.min(1, 1 - ((e.clientY - fRect.top) / fRect.height) * 2));
        tavernStage.setPointer?.(nx, ny, true);
      }
    }
    ripOverReading = !isRippleHome() && Boolean(e.target?.closest?.(CONV_READ_SEL));
    if (!rippleEnabledHere() || Date.now() - ripLastMove < 32) return;
    ripLastMove = Date.now();
    if (ripField && ripWaves) {
      const core = typeof t3PrismRipple !== "undefined" ? t3PrismRipple : null;
      const cw = core?.RIPPLE?.cellWidth || 7, ch = core?.RIPPLE?.cellHeight || 15;
      // In a conversation the hover wave must not get in the way of reading: none over
      // message text, code, diffs, or panels, and scaled gently over the empty margin.
      const conv = !isRippleHome();
      if (conv && ripOverReading) return;
      const pct = convRipplePct();
      ripWaves.disturb(Math.round(e.clientX / cw), Math.round(e.clientY / ch), conv
        ? { wake:true, speedNorm:0.3, amplitudeScale:Math.max(0.02, 0.13 * pct), radiusScale:0.5, duration:0.12 }
        : { wake:true, speedNorm:0.6, amplitudeScale:0.42, radiusScale:0.75, duration:0.18 });
      wakeGlyphRipple();
    }
  };
  const onRipple = e => {
    const isHome = isRippleHome();
    if (!rippleEnabledHere() || e.target.closest?.("button,a,input,textarea,[contenteditable],[role='alertdialog'],[role='dialog'][aria-modal='true'],.t3e-prefs,.t3e-prefs-toolbar,.t3e-ctx-menu,.t3e-dock,.t3e-tavern-wrap")) return;
    if (!isHome && e.target.closest?.(CONV_READ_SEL)) return;
    if (!ensureGlyphRipple()) return;
    const core = typeof t3PrismRipple !== "undefined" ? t3PrismRipple : null;
    const cw = core?.RIPPLE?.cellWidth || 7, ch = core?.RIPPLE?.cellHeight || 15;
    const col = Math.max(0, Math.min(ripCols - 1, Math.round(e.clientX / cw)));
    const row = Math.max(0, Math.min(ripRows - 1, Math.round(e.clientY / ch)));
    const pct = convRipplePct();
    ripWaves.disturb(col, row, isHome
      ? { amplitudeScale:1.5, radiusScale:1.4, duration:0.55, frequency:5.4 }
      : { amplitudeScale:Math.max(0.18, 0.9 * pct), radiusScale:1.0, duration:0.42, frequency:5.0 });
    if (isHome || pct >= 0.35) {
      ripField.triggerLiftoffBurst?.(e.clientX / Math.max(1, win.innerWidth), e.clientY / Math.max(1, win.innerHeight));
    }
    ripField.invalidate?.();
    wakeGlyphRipple();
  };
  const onRipScroll = () => {
    if (isRippleHome() || !ripField || ripScrollTimer) return;
    ripScrollTimer = win.setTimeout?.(() => {
      ripScrollTimer = 0;
      if (!ripField || isRippleHome()) return;
      const f = doc.querySelector("[data-chat-composer-form]");
      const sh = f?.closest('[data-slot="composer-shell"]') ?? f?.querySelector('[data-slot="composer-shell"]') ?? f;
      ripField.setCalmZones?.(collectRippleCalmZones(sh?.getBoundingClientRect()));
      wakeGlyphRipple();
    }, 120) || 0;
  };
  let mx=0,my=0;
  const parallax=e=>{mx=e.clientX/Math.max(1,win.innerWidth)-.5; my=e.clientY/Math.max(1,win.innerHeight)-.5;};
  doc.addEventListener("pointermove", parallax, { passive:true });
  doc.addEventListener("pointermove", onMove, { passive:true });
  doc.addEventListener("pointerdown", onRipple, true);
  doc.addEventListener("scroll", onRipScroll, { capture:true, passive:true });

  let snowCanvas = null, snowFrame = 0, flakes = [];
  const dropSnow = () => { win.cancelAnimationFrame?.(snowFrame); snowFrame = 0; snowCanvas?.remove(); snowCanvas = null; };
  const showSnow = () => {
    if (snowCanvas) return;
    snowCanvas = el("canvas","t3e-snow"); snowCanvas.setAttribute("aria-hidden","true"); doc.body.append(snowCanvas);
    const ctx = snowCanvas.getContext?.("2d"); if (!ctx) return;
    let last = 0;
    flakes = Array.from({ length:70 },() => [Math.random(),Math.random(),1+Math.random()*1.8,0.02+Math.random()*0.04,Math.random()*6.28]);
    const step = now => {
      if (!snowCanvas) return;
      snowFrame = win.requestAnimationFrame(step);
      if (doc.hidden || now-last < 33) return;
      const dt = Math.min(0.1,(now-last)/1000); last = now;
      const w = snowCanvas.width = win.innerWidth, h = snowCanvas.height = win.innerHeight;
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle = doc.documentElement.classList.contains("dark") ? "rgba(255,255,255,.75)" : "rgba(120,140,190,.6)";
      for (const f of flakes) { f[1] = (f[1]+f[3]*dt*(still()?0:1))%1; f[4] += dt; ctx.beginPath(); ctx.arc((f[0]*w+Math.sin(f[4])*12)%w,f[1]*h,f[2],0,6.283); ctx.fill(); }
    };
    snowFrame = win.requestAnimationFrame(step);
  };

  // Obsidian Prism controllers that work on any DOM.
  let scroller = null, focusGuard = null;
  const toggleControllers = () => {
    const sm = typeof t3PrismScroll !== "undefined" ? t3PrismScroll : null;
    const fm = typeof t3PrismFocus !== "undefined" ? t3PrismFocus : null;
    if (s.middleScroll && !scroller && sm?.createMiddleAutoscrollController) { scroller = sm.createMiddleAutoscrollController({ doc, win }); scroller.enable?.(); scroller.start?.(); scroller.mount?.(); }
    else if (!s.middleScroll && scroller) { scroller.destroy?.(); scroller.dispose?.(); scroller = null; }
    if (s.strictFocus && !focusGuard && fm?.mountStrictInputFocus) { focusGuard = fm.mountStrictInputFocus({ doc, win, enabled:true }); focusGuard?.setEnabled?.(true); focusGuard?.enable?.(); }
    else if (!s.strictFocus && focusGuard) { focusGuard.destroy?.(); focusGuard = null; }
  };

  // Draft safety copy: offer it back when the composer is empty again after a reload.
  const DRAFTS = "t3e-prism-drafts";
  const readDrafts = () => { try { return JSON.parse(win.localStorage.getItem(DRAFTS)) ?? {}; } catch { return {}; } };
  const restore = el("button","t3e-quote"); restore.type = "button"; restore.hidden = true; doc.body.append(restore);
  let typedAt = 0, draftPath = "";
  const editorEl = () => doc.querySelector('[data-chat-composer-form] [contenteditable="true"]');
  const insertText = (editor,text) => {
    focusGuard?.allowReturnFocus?.(editor); editor.focus({ preventScroll: true });
    const sel = win.getSelection(); sel.selectAllChildren(editor); sel.collapseToEnd();
    const data = new win.DataTransfer(); data.setData("text/plain",text);
    if (editor.dispatchEvent(new win.ClipboardEvent("paste",{ clipboardData:data, bubbles:true, cancelable:true }))) doc.execCommand?.("insertText",false,text);
  };
  const keepDraft = () => {
    if (!s.drafts) { restore.hidden = true; return; }
    const editor = editorEl(); if (!editor) return;
    const path = t3RoutePath(win), text = editor.innerText.replace(/\n$/,""), all = readDrafts();
    if (Date.now()-typedAt < 1500 && draftPath === path) {
      if (text.trim()) all[path] = [text.slice(0,20000),Date.now()]; else delete all[path];
      const keys = Object.keys(all).sort((a,b) => all[b][1]-all[a][1]).slice(0,30);
      try { win.localStorage.setItem(DRAFTS,JSON.stringify(Object.fromEntries(keys.map(k => [k,all[k]])))); } catch {}
    }
    const saved = all[path];
    restore.hidden = !(saved && !editor.innerText.trim() && Date.now()-typedAt > 3000);
    if (!restore.hidden) {
      const r = editor.getBoundingClientRect();
      restore.textContent = t("Restore draft","恢复草稿")+" · "+saved[0].slice(0,18);
      restore.style.left = Math.round(r.left)+"px"; restore.style.top = Math.round(r.top-30)+"px";
    }
  };
  restore.addEventListener("click",() => { const saved = readDrafts()[t3RoutePath(win)], editor = editorEl(); if (saved && editor) insertText(editor,saved[0]); restore.hidden = true; });
  const onType = e => { if (e.target.closest?.("[data-chat-composer-form]")) { typedAt = Date.now(); draftPath = t3RoutePath(win); } };
  // The editor swallows input events on delete, and sending is a click or Enter.
  const TYPING = ["input","beforeinput","keyup","cut","click"];
  for (const type of TYPING) doc.addEventListener(type,onType,true);

  // Turn outline and image stage.
  const outline = el("nav","t3e-outline"); outline.hidden = true; doc.body.append(outline);
  let outlineSig = "";
  const drawOutline = blocked => {
    const nodes = s.outline && !blocked ? [...doc.querySelectorAll('[data-message-role="user"]')] : [];
    const items = nodes.map(n => (n.querySelector("[data-user-message-bubble]") ?? n).innerText.trim().replace(/\s+/g," ").slice(0,40));
    outline.hidden = items.length < 1 || win.innerWidth < 860;
    const mm = doc.querySelector('[data-testid="timeline-minimap"]')?.getBoundingClientRect();
    const mmRight = mm && mm.width > 0 && mm.left > win.innerWidth * 0.5;
    outline.style.right = mmRight ? Math.round(win.innerWidth - mm.left + 10) + "px" : (dockTab.hidden ? "12px" : "44px");
    const sig = items.join("|");
    if (sig === outlineSig) return;
    outlineSig = sig;
    outline.replaceChildren(...items.map((text,i) => button((i+1)+". "+text,false,() => scrollTimelineToNode(nodes[i], still() ? "auto" : "smooth"))));
  };
  const stage = el("div","t3e-stage"); stage.hidden = true; doc.body.append(stage);
  stage.addEventListener("click",() => { stage.hidden = true; stage.replaceChildren(); });
  const onPick = e => {
    const img = s.sideStage && e.target.tagName === "IMG" && e.target.closest("[data-message-role]") && e.target;
    if (!img || img.naturalWidth < 120) return;
    e.preventDefault(); e.stopPropagation();
    const big = el("img"); big.src = img.currentSrc || img.src; big.alt = img.alt; stage.replaceChildren(big); stage.hidden = false;
  };
  const onEsc = e => {
    if (e.key !== "Escape") return;
    if (!stage.hidden) { stage.hidden = true; e.stopPropagation(); }
    else if (!anno.hidden) { closeAnnotate(); e.preventDefault(); e.stopPropagation(); }
    else if (!lfv.hidden) { closeLfv(); e.preventDefault(); e.stopPropagation(); }
  };
  doc.addEventListener("click",onPick,true);
  doc.addEventListener("keydown",onEsc,true);

  let wasWorking = false, workPath = "";
  const chime = () => {
    try {
      const ctx = new (win.AudioContext || win.webkitAudioContext)(), o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; g.gain.setValueAtTime(0.05,ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+0.35);
      o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime+0.36); o.onended = () => ctx.close();
    } catch {}
  };

  // Built-in WebGL2 Optical Shader Worlds (master-shaders.js & wallpaper-procedural.js)
  let shaderCv = null, shaderAtmoCv = null, shaderRen = null, shaderRaf = 0, shaderLast = 0, shaderStart = 0, shaderFrames = 0, shaderRippleAt = 0;
  const dropShaderWorld = () => {
    win.cancelAnimationFrame?.(shaderRaf); shaderRaf = 0;
    try { shaderRen?.destroy?.(); } catch {}
    shaderRen = null;
    shaderCv?.remove(); shaderCv = null;
    shaderAtmoCv?.remove(); shaderAtmoCv = null;
    shaderFrames = 0;
  };
  const stepShaderWorld = now => {
    shaderRaf = 0;
    if (!shaderCv || s.shaderWorld === "off" || doc.hidden) return;
    if (!shaderStart) shaderStart = now;
    const rm = still();
    const dt = shaderLast ? Math.min(0.1, Math.max(0.008, (now - shaderLast) / 1000)) : 0.016;
    if (!rm && now - shaderLast < (s.perfMode === "eco" ? 80 : 30)) { shaderRaf = win.requestAnimationFrame?.(stepShaderWorld) ?? 0; return; }
    shaderLast = now;
    const dark = doc.documentElement.classList.contains("dark");
    const op = (1 - s.wallDim / 100) * (dark ? 0.76 : 0.47);
    shaderCv.style.opacity = op.toFixed(3);
    if (shaderAtmoCv) shaderAtmoCv.style.opacity = Math.min(0.85, op * 1.15).toFixed(3);
    const ripProg = shaderRippleAt ? Math.max(0, Math.min(1, (now - shaderRippleAt) / 1200)) : 0;
    if (ripProg >= 1) shaderRippleAt = 0;
    const pMod = typeof t3PrismProceduralWp !== "undefined" ? t3PrismProceduralWp : globalThis.__agPrismWpProcedural;
    const prof = pMod?.resolveThemeProfile
      ? pMod.resolveThemeProfile(dark ? "dark" : "light", s.palette === "warm" ? "warm" : "obsidian", s.palette === "alabaster" ? "alabaster" : "crystal", s.accentTone === "amber" ? "amber" : s.accentTone === "iris" ? "violet" : "blue")
      : { isLight: !dark, key: dark ? "obsidian-dark" : "crystal-light", accentRgb: [91, 137, 214] };
    if (s.accentTone === "follow") prof.accentRgb = readThemeAccentRgb();
    const ptr = { x: rm ? 0 : mx * 2, y: rm ? 0 : my * 2 };
    const timeSec = rm ? 0 : (now - shaderStart) / 1000;
    if (shaderRen && (s.shaderWorld === "obsidian-caustics" || s.shaderWorld === "liquid-mica")) {
      try {
        shaderRen.setReducedMotion?.(rm);
        shaderRen.render({ worldId: s.shaderWorld, width: win.innerWidth, height: win.innerHeight, dpr: Math.min(1.25, win.devicePixelRatio || 1), timeSec, pointer: ptr, profile: prof, ripple: ripProg });
        shaderCv.dataset.frames = String(++shaderFrames);
      } catch {}
    } else if (pMod?.renderBuiltinWorld) {
      const ctx = shaderCv.getContext?.("2d");
      if (ctx) {
        const w = Math.min(1280, win.innerWidth), h = Math.max(240, Math.round(w * win.innerHeight / Math.max(1, win.innerWidth)));
        if (shaderCv.width !== w || shaderCv.height !== h) { shaderCv.width = w; shaderCv.height = h; }
        try { pMod.renderBuiltinWorld(ctx, s.shaderWorld, w, h, timeSec, ptr, prof, ripProg); shaderCv.dataset.frames = String(++shaderFrames); } catch {}
      }
    }
    if (shaderAtmoCv && pMod?.renderAtmosphereLayer) {
      const actx = shaderAtmoCv.getContext?.("2d");
      if (actx) {
        const aw = Math.min(1280, win.innerWidth), ah = Math.max(240, Math.round(aw * win.innerHeight / Math.max(1, win.innerWidth)));
        if (shaderAtmoCv.width !== aw || shaderAtmoCv.height !== ah) { shaderAtmoCv.width = aw; shaderAtmoCv.height = ah; }
        try { pMod.renderAtmosphereLayer(actx, aw, ah, rm ? 0 : dt, timeSec, { vibe: wasWorking ? "reactive" : "ambient", motion: s.motion === "off" ? "off" : (s.motion === "calm" ? "subtle" : "ultra"), isLight: !dark, tintRgb: prof.accentRgb, agent: { streaming: wasWorking, phase: wasWorking ? "streaming" : "idle" } }); } catch {}
      }
    }
    if (!rm && (!s.batterySaver || doc.hasFocus())) shaderRaf = win.requestAnimationFrame?.(stepShaderWorld) ?? 0;
  };
  const syncShaderWorld = blocked => {
    if (s.shaderWorld === "off" || blocked) { if (shaderCv) dropShaderWorld(); return; }
    const isGlWorld = s.shaderWorld === "obsidian-caustics" || s.shaderWorld === "liquid-mica";
    if (!shaderCv) {
      shaderCv = el("canvas","t3e-shader-world"); shaderCv.setAttribute("aria-hidden","true"); doc.body.append(shaderCv);
      shaderAtmoCv = el("canvas","t3e-shader-atmo"); shaderAtmoCv.setAttribute("aria-hidden","true"); doc.body.append(shaderAtmoCv);
      shaderFrames = 0;
    }
    if (isGlWorld && !shaderRen) {
      const mMod = typeof t3PrismMasterShaders !== "undefined" ? t3PrismMasterShaders : globalThis.__agPrismWpMasterShaders;
      if (mMod?.createMasterShaderRenderer) {
        try { shaderRen = mMod.createMasterShaderRenderer(shaderCv, { window: win, reducedMotion: still(), maxDpr: 1.15 }); } catch { shaderRen = null; }
      }
      shaderCv.dataset.backend = shaderRen?.mode || "2d";
    } else if (!isGlWorld && shaderRen) {
      try { shaderRen.destroy?.(); } catch {}
      shaderRen = null;
      shaderCv.remove();
      shaderCv = el("canvas","t3e-shader-world"); shaderCv.setAttribute("aria-hidden","true"); doc.body.append(shaderCv);
      shaderCv.dataset.backend = "2d";
    } else if (!isGlWorld) {
      shaderCv.dataset.backend = "2d";
    }
    shaderCv.hidden = false;
    if (shaderAtmoCv) shaderAtmoCv.hidden = false;
    if (!shaderRaf) shaderRaf = win.requestAnimationFrame?.(stepShaderWorld) ?? 0;
  };

  // Real Obsidian Prism WebGL2 HD-2D Octopath 3D Star Tavern Stage (octopath-stage-webgl.js + tavern-atlas-data.js)
  let island=null, tavernWrap=null, tavernCv=null, tavernStage=null, tavernRaf=0, tavernLast=0, tavernFrames=0, tavernSlotsUI=[];
  let scene=null, sceneKey=0, sceneInfo="", angle=.55, drag=null, lastPaint="", motionTimer=0;
  const TAVERN_SLOTS = [
    { key:"c", kind:"clawd", label:"Clawd", col:"#d97757", pose:"happy", sym:"spark" },
    { key:"k", kind:"cat", label:"Cat", col:"#947fd6", pose:"happy", sym:"heart" },
    { key:"d", kind:"dragon", label:"Dragon", col:"#7cc4f8", pose:"dragonFlame", sym:"spark" },
    { key:"w", kind:"whale", label:"Whale", col:"#4e6fff", pose:"whaleSpout", sym:"spark" },
    { key:"m", kind:"minis", label:"Minis", col:"#fb923c", pose:"trick", sym:"spark" },
  ];
  const tavernState = TAVERN_SLOTS.map(sl => ({ key:sl.key, light:1, cheerStart:0, cheerUntil:0 }));
  const readRoster = () => {
    const rig = typeof t3PrismRig !== "undefined" ? t3PrismRig : null;
    try {
      const ls = t3LandingSettings(win.localStorage.getItem(T3_LANDING_KEY));
      if (rig?.parseMascotSpec) return rig.parseMascotSpec(ls.companions || "crab");
    } catch {}
    return { c:1, k:1, d:1, w:1, minis:true };
  };
  const toggleTavernSlot = idx => {
    const rig = typeof t3PrismRig !== "undefined" ? t3PrismRig : null;
    const sl = TAVERN_SLOTS[idx]; if (!sl) return;
    const now = win.performance?.now?.() || Date.now();
    const cur = readRoster();
    const on = sl.key === "m" ? !cur.minis : !(cur[sl.key] > 0);
    if (sl.key === "m") cur.minis = on; else cur[sl.key] = on ? 1 : 0;
    if (on) { tavernState[idx].cheerStart = now; tavernState[idx].cheerUntil = now + 1150; }
    if (rig?.encodeMascotSpec) {
      try {
        const raw = JSON.parse(win.localStorage.getItem(T3_LANDING_KEY) || "{}");
        raw.companions = rig.encodeMascotSpec(cur);
        win.localStorage.setItem(T3_LANDING_KEY, JSON.stringify(raw));
        win.dispatchEvent(new win.Event("t3e-prism-landing-sync"));
      } catch {}
    }
    syncTavernButtons();
  };
  const syncTavernButtons = () => {
    const cur = readRoster();
    tavernSlotsUI.forEach(({ btn, key }) => {
      const on = key === "m" ? Boolean(cur.minis) : (cur[key] > 0);
      btn.setAttribute("aria-pressed", String(on));
    });
  };
  const dropTavern = () => {
    win.cancelAnimationFrame?.(tavernRaf); tavernRaf = 0;
    try { tavernStage?.dispose?.(); } catch {}
    tavernStage = null; tavernWrap?.remove(); tavernWrap = null; tavernCv = null; tavernSlotsUI = []; tavernFrames = 0;
  };
  const stepTavern = now => {
    tavernRaf = 0;
    if (!tavernWrap || tavernWrap.hidden || s.island === "off" || doc.hidden) return;
    const dt = tavernLast ? Math.min(80, Math.max(8, now - tavernLast)) : 33;
    tavernLast = now;
    const dark = doc.documentElement.classList.contains("dark");
    const rm = still();
    const cur = readRoster();
    const tickIdx = Math.floor(now / 150);
    const slotInfos = TAVERN_SLOTS.map((sl, i) => {
      const st = tavernState[i];
      const on = sl.key === "m" ? Boolean(cur.minis) : (cur[sl.key] > 0);
      const tgt = on ? 1 : 0;
      st.light += (tgt - st.light) * (rm ? 1 : Math.min(1, dt / 120));
      const cheering = st.cheerUntil > now;
      const arc = cheering ? Math.abs(Math.sin(((now - st.cheerStart) / 1150) * Math.PI * 2)) : 0;
      return { sl, st, cnt:on ? 1 : 0, isHov:false, light:st.light, cheering, farewell:false, cheerProg:0, rippleProg:0, kind:sl.kind, pose:cheering ? sl.pose : (on ? "idle" : "sleep"), sym:cheering ? sl.sym : null, jumpPx:-Math.round(arc * 16), jumpWorld:arc * 0.36, breath:(tickIdx + i * 3) % 14 === 0, blink:(tickIdx + i * 5) % 22 === 0, animTick:tickIdx + i, clipTick:tickIdx + i };
    });
    const rig = typeof t3PrismRig !== "undefined" ? t3PrismRig : null;
    if (tavernStage && !tavernStage.isContextLost?.()) {
      try {
        tavernStage.render(now, { dt, light:!dark, reducedMotion:rm, art:rig?.mascotArt, tickIdx, slotInfos });
        if (tavernCv) tavernCv.dataset.frames = String(++tavernFrames);
      } catch {}
    } else if (tavernCv) {
      const ctx = tavernCv.getContext?.("2d");
      if (ctx) { t3PixelIsland(ctx, angle + Math.sin(now / 1000 * 0.45) * 0.16, now / 1000, dark, wasWorking); tavernCv.dataset.frames = String(++tavernFrames); }
    }
    if (s.perfMode === "eco" && now - tavernLast < 70) { tavernRaf = win.requestAnimationFrame?.(stepTavern) ?? 0; return; }
    if (!rm && (!s.batterySaver || doc.hasFocus())) tavernRaf = win.requestAnimationFrame?.(stepTavern) ?? 0;
  };
  const dropScene=()=>{
    sceneKey++;
    scene?.node?.pause?.(); scene?.node?.remove();
    if (scene?.url) win.URL.revokeObjectURL(scene.url);
    scene?.images?.forEach(b=>b.close());
    scene=null;
  };
  const describeScene=data=>data.title+" · "+(data.mode==="preview" ? t("Preview only","仅预览图") :
    data.mode==="video" ? t("Video","视频") : t("Basic layers ","基础图层 ")+data.layers.length+"/"+data.total);
  const openScene=async()=>{
    const id=++sceneKey;
    scene={};
    const data=await request((await videoStore("readonly")).get("workshop"));
    if (id!==sceneKey) return;
    if (!data) { sceneInfo=t("Choose a project folder","请选择项目文件夹"); return; }
    sceneInfo=describeScene(data);
    const movie=data.mode==="video";
    const node=el(movie?"video":"canvas","t3e-wall-video t3e-workshop");
    node.setAttribute("aria-hidden","true"); node.dataset.mode=data.mode;
    if (movie) {
      node.muted=true; node.loop=true; node.playsInline=true;
      scene.url=win.URL.createObjectURL(data.video); node.src=scene.url;
      node.onerror=()=>{ if(id===sceneKey) sceneInfo=t("Unsupported video","视频格式不支持"); };
    } else {
      scene.images=[];
      for(const layer of data.layers){
        const bitmap=await win.createImageBitmap(layer.blob);
        if(id!==sceneKey){ bitmap.close(); return; }
        scene.images.push(bitmap);
      }
    }
    Object.assign(scene,{node,data}); node.style.opacity=String((100-s.wallDim)/400); doc.body.append(node);
  };
  const importScene=async files=>{
    if (!files?.length) return;
    try {
      const data=await t3ReadWorkshop(files,win);
      const store=await videoStore("readwrite");
      await new Promise((resolve,reject)=>{
        store.transaction.oncomplete=()=>{ store.transaction.db.close(); resolve(); };
        store.transaction.onabort=()=>reject(Error("storage"));
        store.put(data,"workshop");
      });
      dropScene(); sceneInfo=describeScene(data);
      if (s.wallVideo) save("wallVideo",false);
      save("wallpaper",""); save("workshop",true);
    } catch { win.alert(t("Choose a Workshop project folder with project.json and readable layers, video or preview. Check free space.","请选择含 project.json 和可读取图层、视频或预览图的创意工坊项目文件夹，并检查本机空间。")); }
  };
  const renderDecor=()=>{
    const idleSaver=s.batterySaver && Date.now()-lastActivityAt>20000;
    const active=!doc.hidden && !still() && doc.hasFocus() && !idleSaver;
    if (!scene?.node) return;
    const {node,data,images}=scene;
    const opacity=String((100-s.wallDim)/400);
    if (node.style.opacity!==opacity) node.style.opacity=opacity;
    if (data.mode==="video") {
      if (!active && !node.paused) node.pause();
      else if(active && node.paused && !node.error) node.play().catch(()=>{});
      return;
    }
    const w=Math.min(1600,win.innerWidth), h=Math.max(1,Math.round(w*win.innerHeight/win.innerWidth));
    const dx=active?mx:0, dy=active?my:0;
    const key=[w,h,dx,dy].join();
    if(scene.last===key) return;
    scene.last=key;
    node.width=w; node.height=h;
    const ctx=node.getContext("2d"), scale=Math.max(w/data.w,h/data.h), W=data.w*scale,H=data.h*scale;
    data.layers.forEach((l,i)=>{
      ctx.save(); ctx.translate(w/2+(l.x-.5+dx*l.depth*.035)*W,h/2+(l.y-.5+dy*l.depth*.035)*H);
      ctx.scale(Math.sign(l.w),Math.sign(l.h));
      const a=Math.abs(l.w)*W,b=Math.abs(l.h)*H;
      ctx.drawImage(images[i],-a/2,-b/2,a,b); ctx.restore();
    });
  };
  const stopDecor=()=>{
    win.clearInterval(motionTimer); motionTimer=0;
    doc.removeEventListener("pointermove",parallax);
    island?.remove(); island=null; lastPaint=""; drag=null; dropTavern(); dropScene();
  };
  const syncDecor=(blocked,working)=>{
    if (!s.workshop && s.island==="off") { if(motionTimer || island || tavernWrap || scene) stopDecor(); return; }
    if (s.workshop && !scene) openScene().catch(()=>{ sceneInfo=t("Please reimport","请重新导入"); });
    if (!s.workshop && scene) dropScene();
    if (s.island==="off") { if (tavernWrap) dropTavern(); }
    else {
      if (!tavernWrap) {
        tavernWrap = el("div","t3e-tavern-wrap");
        const frame = el("div","t3e-tavern-frame");
        tavernCv = el("canvas","t3e-tavern-canvas"); tavernCv.width = 640; tavernCv.height = 360;
        tavernCv.setAttribute("aria-label", t("3D Star Tavern stage","3D 星辰酒馆舞台"));
        tavernCv.addEventListener("pointermove", e => {
          const r = tavernCv.getBoundingClientRect(); if (!r.width) return;
          const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
          const ny = 1 - ((e.clientY - r.top) / r.height) * 2;
          tavernStage?.setPointer?.(nx, ny, true);
        }, { passive:true });
        tavernCv.addEventListener("pointerleave", () => tavernStage?.setPointer?.(0, 0, false), { passive:true });
        tavernCv.addEventListener("click", e => {
          const r = tavernCv.getBoundingClientRect(); if (!r.width) return;
          const u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
          const hit = tavernStage?.pickSlot?.(u * 2 - 1, 1 - v * 2);
          const idx = hit >= 0 ? hit : Math.max(0, Math.min(4, Math.floor(u * 5)));
          toggleTavernSlot(idx);
        });
        frame.append(tavernCv);
        const bar = el("div","t3e-tavern-bar"), slots = el("div","t3e-tavern-slots");
        tavernSlotsUI = TAVERN_SLOTS.map((sl, idx) => {
          const b = button(sl.label, true, () => toggleTavernSlot(idx));
          b.style.setProperty("--t3e-tv-c", sl.col);
          slots.append(b);
          return { btn:b, key:sl.key };
        });
        const openCodexModal = () => { const cm = typeof t3PrismCodexUi !== "undefined" ? t3PrismCodexUi : globalThis.__agPrismMascotCodexUi; try { cm?.openCodex?.({ doc, win, getLang: curLang }); } catch {} };
        const cxBtn = button(t("Codex","图鉴"), false, openCodexModal);
        cxBtn.className = "t3e-tv-act"; cxBtn.dataset.tvAct = "codex";
        const szBtn = button(s.island === "large" ? "S" : "L", false, () => save("island", s.island === "large" ? "mini" : "large"));
        szBtn.className = "t3e-tv-act"; szBtn.dataset.tvAct = "size";
        const clBtn = button("✕", false, () => save("island","off"));
        clBtn.className = "t3e-tv-act"; clBtn.dataset.tvAct = "close";
        bar.append(slots, cxBtn, szBtn, clBtn);
        tavernWrap.append(frame, bar);
        doc.body.append(tavernWrap);
        const glMod = typeof t3PrismStageWebGL !== "undefined" ? t3PrismStageWebGL : globalThis.__agStarTavernStageWebGL;
        if (glMod?.createStage) {
          try {
            tavernStage = glMod.createStage({ canvas:tavernCv, doc, onAtlasReady:() => { if (!tavernRaf) tavernRaf = win.requestAnimationFrame?.(stepTavern) ?? 0; } });
          } catch { tavernStage = null; }
        }
        tavernCv.dataset.backend = tavernStage ? "webgl2" : "2d";
        tavernCv.dataset.frames = "0";
        syncTavernButtons();
        springOpen(tavernWrap, "panel");
      }
      const w = s.island === "mini" ? 320 : 480;
      tavernWrap.style.width = w + "px";
      const box = doc.querySelector('[data-slot="composer-shell"]')?.getBoundingClientRect();
      const space = box && win.innerWidth - box.right > w + 24;
      tavernWrap.style.right = "14px";
      tavernWrap.style.bottom = space ? "16px" : Math.round(Math.max(100, (win.innerHeight - (box?.top || win.innerHeight - 100)) + 16)) + "px";
      tavernWrap.hidden = blocked || win.innerWidth < 500 || win.innerHeight < 420 || !dock.hidden;
      const szBtn = tavernWrap.querySelector('[data-tv-act="size"]');
      if (szBtn) szBtn.textContent = s.island === "large" ? "S" : "L";
      syncTavernButtons();
      if (!tavernWrap.hidden && !tavernRaf) tavernRaf = win.requestAnimationFrame?.(stepTavern) ?? 0;
    }
    const animate=!doc.hidden && doc.hasFocus() && !still() && scene?.data?.mode==="layers";
    const delay=s.motion==="calm"?160:84;
    if (motionTimer && (!animate || syncDecor.delay!==delay)) {
      win.clearInterval(motionTimer); motionTimer=0; doc.removeEventListener("pointermove",parallax);
    }
    if (animate && !motionTimer) {
      syncDecor.delay=delay;
      doc.addEventListener("pointermove",parallax,{passive:true});
      motionTimer=win.setInterval(()=>{try { renderDecor(); } catch { stopDecor(); }},delay);
    }
    renderDecor();
  };

  // Video wallpaper: the file stays in this browser's IndexedDB, never uploaded.
  const videoStore = mode => new Promise((resolve,reject) => {
    const open = win.indexedDB.open("t3e-prism",1);
    open.onupgradeneeded = () => open.result.createObjectStore("media");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => { const tx = open.result.transaction("media",mode); tx.oncomplete = () => open.result.close(); resolve(tx.objectStore("media")); };
  });
  const request = r => new Promise((resolve,reject) => { r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); });
  let video = null, videoUrl = "", videoLoading = false;
  const dropVideo = () => { video?.remove(); video = null; if (videoUrl) win.URL.revokeObjectURL(videoUrl); videoUrl = ""; };
  const syncVideo = () => {
    if (s.workshop || !s.wallVideo) { if (video) dropVideo(); return; }
    if (!video) {
      if (videoLoading) return;
      videoLoading = true;
      videoStore("readonly").then(store => request(store.get("video"))).then(blob => {
        if (!blob || s.workshop || !s.wallVideo || video) return;
        videoUrl = win.URL.createObjectURL(blob);
        video = el("video","t3e-wall-video"); video.muted = true; video.loop = true; video.playsInline = true; video.src = videoUrl;
        video.setAttribute("aria-hidden","true"); doc.body.append(video);
      }).catch(() => {}).finally(() => { videoLoading = false; });
      return;
    }
    video.style.opacity = String((100 - s.wallDim) / 400);
    // Hidden windows and reduced motion hold a still frame.
    if (doc.hidden || still()) { if (!video.paused) video.pause(); } else if (video.paused) video.play?.()?.catch(() => {});
  };
  const chooseVideo = async file => {
    if (!file) return;
    if (file.size > 80_000_000) return win.alert(t("Use a video under 80 MB.","请用 80 MB 以内的视频。"));
    try { await request((await videoStore("readwrite")).put(file,"video")); }
    catch { return win.alert(t("The video could not be saved on this device.","视频无法保存到本机。")); }
    if (s.workshop) save("workshop",false);
    dropVideo(); save("wallpaper",""); save("wallVideo",true);
  };
  const removeVideo = () => { save("wallVideo",false); dropVideo(); videoStore("readwrite").then(store => store.delete("video")).catch(() => {}); };

  // Model keyboard: reads T3's own picker props and calls its own change handler.
  const pickerProps = () => {
    const node = doc.querySelector("[data-chat-provider-model-picker]");
    let fiber = node?.[Object.keys(node).find(k => k.startsWith("__reactFiber$"))];
    for (let depth = 0; fiber && depth < 40; depth++, fiber = fiber.return) {
      const p = fiber.memoizedProps;
      if (p?.modelOptionsByInstance && p.instanceEntries && (p.onInstanceModelChange || p.onProviderModelSelect)) return p;
    }
    return null;
  };
  const keys = el("div","t3e-keys"); keys.hidden = true; keys.setAttribute("role","dialog"); keys.setAttribute("aria-modal","true"); doc.body.append(keys);
  const keysButton = el("button","t3e-keys-open","⌨"); keysButton.type = "button"; keysButton.hidden = true; doc.body.append(keysButton);
  // A removed focused element makes T3 focus the whole chat area and ring it; hand focus back instead.
  let cameFrom = null;
  const giveBackFocus = () => {
    const to = cameFrom?.isConnected && cameFrom !== doc.body ? cameFrom : doc.querySelector('[data-chat-composer-form] [contenteditable="true"]');
    cameFrom = null;
    if (to) { focusGuard?.allowReturnFocus?.(to); to.focus({ preventScroll:true }); }
  };
  const closeKeys = () => { const had = keys.contains(doc.activeElement); if (had) giveBackFocus(); keys.hidden = true; keys.replaceChildren(); };
  const openKeys = () => {
    const props = pickerProps();
    if (!props) return false;
    if (keys.hidden) cameFrom = doc.activeElement;
    const panel = el("div","t3e-keys-panel"), search = el("input"), grid = el("div","t3e-keys-grid");
    panel.addEventListener("pointermove", ev => { const r = panel.getBoundingClientRect(); panel.style.setProperty("--p2-mx", Math.round(ev.clientX - r.left)+"px"); panel.style.setProperty("--p2-my", Math.round(ev.clientY - r.top)+"px"); }, { passive:true });
    keys.dataset.look = s.modelKeys; keys.setAttribute("aria-label",t("Model keyboard","模型键盘"));
    search.type = "search"; search.placeholder = t("Search models","搜索模型"); search.setAttribute("aria-label",search.placeholder);
    const draw = () => {
      grid.replaceChildren(...t3ModelKeys(props,search.value).map((group,g) => {
        const block = el("section"), caps = el("div","t3e-keys-row"); block.style.setProperty("--h",String((g*47+205)%360));
        block.append(el("h3","",group.name),caps);
        for (const model of group.models) {
          const reason = props.getModelDisabledReason?.(group.id,model.slug);
          const cap = el("button","t3e-key"); cap.type = "button"; cap.style.setProperty("--stagger", Math.min(240, (g * 3 + caps.childElementCount) * 14) + "ms");
          cap.append(el("b","",t3ModelSymbol(model.shortName ?? model.name)),el("span","",model.shortName ?? model.name));
          cap.title = reason ? `${model.name} — ${reason}` : model.name;
          cap.disabled = Boolean(reason);
          if (group.id === props.activeInstanceId && model.slug === props.model) cap.setAttribute("aria-current","true");
          cap.addEventListener("click", ev => { const rip = el("span","t3e-pp-rip"); const r = cap.getBoundingClientRect(); rip.style.left = Math.round(ev.clientX - r.left)+"px"; rip.style.top = Math.round(ev.clientY - r.top)+"px"; cap.append(rip); win.setTimeout(() => { rip.remove(); closeKeys(); (props.onInstanceModelChange ?? props.onProviderModelSelect)(group.id,model.slug); }, 110); });
          caps.append(cap);
        }
        return block;
      }));
      if (!grid.childElementCount) grid.append(el("p","",t("No matching model","没有匹配的模型")));
    };
    search.addEventListener("input",draw);
    const veil = el("div","t3e-keys-veil"); veil.setAttribute("aria-hidden","true");
    panel.append(veil,search,grid); keys.replaceChildren(panel); keys.hidden = false; draw(); springOpen(panel,"panel"); search.focus({ preventScroll: true });
    return true;
  };
  keys.addEventListener("click",e => { if (e.target === keys) closeKeys(); });
  keys.addEventListener("keydown",e => {
    const caps = [...keys.querySelectorAll(".t3e-key:not(:disabled)")], at = caps.indexOf(doc.activeElement);
    const step = { ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1 }[e.key];
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeKeys(); }
    else if (step && caps.length && (at >= 0 || e.key === "ArrowDown")) { e.preventDefault(); caps[(at < 0 ? 0 : at + step + caps.length) % caps.length].focus({ preventScroll: true }); }
    else if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); caps[0]?.click(); }
  });
  keysButton.addEventListener("click",openKeys);

  // Prism dock: theme-native Liquid Glass drawer with resize handle, Pin toggle, category filter & keyboard 1-8.
  const DOCK_W_KEY = "t3e-prism-dock-w";
  const dock = el("div","t3e-dock"); dock.setAttribute("role","complementary"); dock.hidden = true;
  try { const sw = Number(win.localStorage.getItem(DOCK_W_KEY)); if (sw >= 360 && sw <= 580) dock.style.setProperty("--t3e-dock-w", sw + "px"); } catch {}
  doc.body.append(dock);
  const dockResize = el("div","t3e-dock-resize");
  dockResize.addEventListener("pointerdown", e => {
    e.preventDefault();
    const startX = e.clientX, startW = dock.getBoundingClientRect().width;
    const onDrag = ev => {
      const w = Math.max(360, Math.min(580, Math.round(startW + (startX - ev.clientX))));
      dock.style.setProperty("--t3e-dock-w", w + "px");
      try { win.localStorage.setItem(DOCK_W_KEY, String(w)); } catch {}
    };
    const onUp = () => { doc.removeEventListener("pointermove", onDrag); doc.removeEventListener("pointerup", onUp); };
    doc.addEventListener("pointermove", onDrag);
    doc.addEventListener("pointerup", onUp);
  });
  const dockTab = el("button","t3e-dock-tab","Prism"); dockTab.type = "button"; dockTab.hidden = true; doc.body.append(dockTab);
  const dockBody = el("div","t3e-dock-body");
  let dockCat = "all";
  const DOCK_CATS = [["all","All","全部"],["theme","Themes","主题"],["visual","Visual","外观"],["wall","Wall","壁纸"],["work","Work","工作台"],["code","Code","代码"],["ai","AI","AI"],["backup","Backup","备份"]];
  const applyDockFilter = () => {
    for (const blk of dockBody.querySelectorAll(".t3e-cat-block")) {
      blk.hidden = !(dockCat === "all" || blk.dataset.cat === dockCat);
    }
    for (const btn of dock.querySelectorAll(".t3e-dock-cats button")) {
      btn.setAttribute("aria-pressed", String(btn.dataset.cat === dockCat));
    }
  };
  const go = path => {
    if (!s.prismDockPinned) dock.hidden = true;
    if (win.location.protocol === "t3code:" || (win.location.hash || "").startsWith("#/")) {
      win.location.hash = "#" + path;
      return;
    }
    win.history.pushState({},"",path);
    win.dispatchEvent(new win.PopStateEvent("popstate"));
  };
  const toggleDock = open => {
    const had = dock.contains(doc.activeElement);
    if (dock.hidden && (open ?? true)) cameFrom = doc.activeElement;
    dock.hidden = !(open ?? dock.hidden);
    if (dock.hidden) { if (had) giveBackFocus(); return; }
    const head = el("header"), acts = el("div","t3e-dock-head-acts"), links = el("nav"), cats = el("div","t3e-dock-cats");
    const pinBtn = button(t("Pin","固定"), s.prismDockPinned, () => { save("prismDockPinned", !s.prismDockPinned); pinBtn.setAttribute("aria-pressed", String(s.prismDockPinned)); });
    acts.append(pinBtn, button("✕",false,() => toggleDock(false)));
    head.append(el("strong","","Prism"), acts);
    for (const [en,cn,path] of [["Appearance","外观","/settings/appearance"],["Built-in browser","内置浏览器","/settings/browser"],["Usage","用量","/usage"]])
      links.append(button(t(en,cn),false,() => go(path)));
    for (const [cid,en,cn] of DOCK_CATS) {
      const cb = button(t(en,cn), dockCat === cid, () => { dockCat = cid; applyDockFilter(); });
      cb.dataset.cat = cid;
      cats.append(cb);
    }
    dock.replaceChildren(dockResize,head,links,cats,dockBody);
    drawPrefs();
    applyDockFilter();
    springOpen(dock,"dock");
  };
  dock.addEventListener("keydown", e => {
    if (e.target.closest?.("input,textarea,select")) return;
    const idx = Number(e.key) - 1;
    if (idx >= 0 && idx < DOCK_CATS.length) { dockCat = DOCK_CATS[idx][0]; applyDockFilter(); }
  });
  dockTab.addEventListener("click",() => toggleDock());

  // The timeline only renders what is near the screen, so scroll until the next message appears.
  let jumping = false;
  const jumpTurn = async direction => {
    const scroller = doc.querySelector(".messages-timeline-scroll");
    if (!scroller || jumping) return;
    jumping = true;
    for (let step = 0; step < 60; step++) {
      const top = scroller.getBoundingClientRect().top;
      const turns = [...doc.querySelectorAll('[data-message-role="user"]')];
      const next = direction < 0 ? turns.filter(n => n.getBoundingClientRect().top < top - 8).pop() : turns.find(n => n.getBoundingClientRect().top > top + 80);
      if (next) { scrollTimelineToNode(next, "auto"); break; }
      const before = scroller.scrollTop;
      tlGuard?.allowIntentionalJump?.(400);
      scroller.scrollBy(0,direction * scroller.clientHeight * 0.8);
      await new Promise(done => win.setTimeout(done,90));
      if (scroller.scrollTop === before) break;
    }
    jumping = false;
  };

  // Alt+M keyboard, Alt+P dock, Alt+S annotate, Alt+arrows between your messages.
  const onKey = e => {
    if (!e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.shiftKey && e.code === "KeyP" && s.dock) { e.preventDefault(); e.stopPropagation(); toggleDock(); return; }
    if (e.shiftKey) return;
    if (e.code === "KeyM" && s.modelKeys !== "off") { e.preventDefault(); e.stopPropagation(); keys.hidden ? openKeys() : closeKeys(); }
    else if (e.code === "KeyP" && s.dock) { e.preventDefault(); e.stopPropagation(); toggleDock(); }
    else if (e.code === "KeyS" && s.annotate) { e.preventDefault(); e.stopPropagation(); anno.hidden ? openAnnotate() : closeAnnotate(); }
    else if (s.turnKeys && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      // Alt+arrows keep their word-jump meaning while you are writing.
      if (e.target.closest?.("input,textarea,[contenteditable=true]") && e.target.textContent?.trim()) return;
      e.preventDefault(); e.stopPropagation(); jumpTurn(e.key === "ArrowUp" ? -1 : 1);
    }
  };
  doc.addEventListener("keydown",onKey,true);

  // ---- Thought translation (off / button / auto; never mutates React text) ----
  const thoughtCache = new Map();
  const thoughtBusy = new Set();
  // Static tool-step verbs (vendored Obsidian Prism tool-step-verbs.js; zero API, text-node only so React/icon structure stays intact)
  const toolVerbNodes = new WeakMap();
  let toolVerbActive = false;
  const toolVerbMod = () => (typeof t3PrismToolStepVerbs !== "undefined" ? t3PrismToolStepVerbs : globalThis.__agPrismToolStepVerbs) || null;
  const eachWorkHeaderText = fn => {
    for (const row of doc.querySelectorAll('[data-timeline-row-kind="work"],[data-timeline-row-kind="working"]')) {
      const hdr = row.querySelector("button,summary");
      if (!hdr) continue;
      if (typeof doc.createTreeWalker === "function") {
        try {
          const w = doc.createTreeWalker(hdr, 4);
          let n; while ((n = w.nextNode())) fn(n);
        } catch { fn(hdr); }
      } else fn(hdr);
    }
  };
  const restoreToolVerbs = () => {
    if (!toolVerbActive) return;
    eachWorkHeaderText(node => {
      const rec = toolVerbNodes && toolVerbNodes.get(node);
      if (!rec) return;
      const cur = node.nodeValue || "";
      const tail = cur.startsWith(rec.loc) ? cur.slice(rec.loc.length) : cur.slice(rec.raw.length);
      node.nodeValue = rec.raw + tail;
      toolVerbNodes.delete(node);
    });
    toolVerbActive = false;
  };
  const localizeToolVerbs = () => {
    const tv = toolVerbMod(); if (!tv?.lookupStaticToolVerb) return;
    const lang = curLang();
    eachWorkHeaderText(node => {
      const rec = toolVerbNodes.get(node);
      const cur = node.nodeValue || "";
      if (rec) {
        if (rec.lang !== lang) {
          const tail = cur.startsWith(rec.loc) ? cur.slice(rec.loc.length) : cur.slice(rec.raw.length);
          const next = tv.lookupStaticToolVerb(rec.raw, lang);
          if (next) { node.nodeValue = next + tail; rec.loc = next; rec.lang = lang; }
          else { node.nodeValue = rec.raw + tail; toolVerbNodes.delete(node); }
        } else if (!cur.startsWith(rec.loc)) {
          const m = cur.match(/^(\s*)([A-Za-z]{3,14})(?=[\s.,:;·—–-]|$)([\s\S]*)$/);
          if (m && m[2] === rec.raw) node.nodeValue = m[1] + rec.loc + m[3];
        }
        return;
      }
      const m = cur.match(/^(\s*)([A-Za-z]{3,14})(?=[\s.,:;·—–-]|$)([\s\S]*)$/);
      if (!m) return;
      const loc = tv.lookupStaticToolVerb(m[2], lang);
      if (!loc || loc === m[2]) return;
      toolVerbNodes.set(node, { raw: m[2], loc, lang });
      node.nodeValue = m[1] + loc + m[3];
      toolVerbActive = true;
    });
  };
  const syncThoughts = (working = false) => {
    if (s.thoughtTranslate === "off") {
      doc.querySelectorAll(".t3e-thought-btn,.t3e-thought-tr").forEach(n => n.remove());
      doc.querySelectorAll(".t3e-thought-orig-hidden").forEach(n => n.classList.remove("t3e-thought-orig-hidden"));
      restoreToolVerbs();
      return;
    }
    localizeToolVerbs();
    const candSet = new Set([
      ...doc.querySelectorAll(".rounded-md.border.bg-muted\\/15.italic"),
      ...doc.querySelectorAll('[data-timeline-row-kind="reasoning"]'),
    ]);
    for (const row of doc.querySelectorAll('[data-timeline-row-kind="work"],[data-timeline-row-kind="working"]')) {
      const hdr = row.querySelector("button,summary");
      if (hdr && /^(thought|thinking|思考|worked for)/i.test((hdr.textContent || "").trim())) {
        const body = row.querySelector(".whitespace-pre-wrap, .italic, p");
        if (body && (body.innerText || "").trim().length >= 18) candSet.add(body);
      }
    }
    const nodes = [...candSet];
    for (const box of nodes) {
      const text = (box.innerText || "").trim();
      if (text.length < 18) continue;
      let btn = box.nextElementSibling?.classList?.contains("t3e-thought-btn") ? box.nextElementSibling : null;
      const runTr = async () => {
        if (!aiReady()) {
          let trEl = box.parentElement?.querySelector(":scope > .t3e-thought-tr");
          if (!trEl) { trEl = el("div","t3e-thought-tr"); box.after(trEl); }
          const goAi = el("button","t3e-thought-cfg",t("Configure AI →","去配置 AI →"));
          goAi.type = "button";
          goAi.addEventListener("click", () => win.dispatchEvent(new win.Event("t3e-prism-open-ai")));
          trEl.replaceChildren(doc.createTextNode(t("AI endpoint not configured","尚未配置 AI 接口")), goAi);
          return;
        }
        const key = (zh() ? "zh:" : "en:") + text.slice(0, 6000);
        let trEl = box.parentElement?.querySelector(":scope > .t3e-thought-tr");
        if (trEl && !trEl.hidden) { trEl.hidden = true; box.classList.remove("t3e-thought-orig-hidden"); if (btn) btn.textContent = tr("translate","Translate"); return; }
        if (thoughtCache.has(key)) {
          if (!trEl) { trEl = el("div","t3e-thought-tr"); box.after(trEl); }
          trEl.textContent = thoughtCache.get(key); trEl.dataset.view = s.thoughtView; trEl.hidden = false;
          box.classList.toggle("t3e-thought-orig-hidden", s.thoughtView === "immersive");
          if (btn) btn.textContent = tr("original","Original");
          return;
        }
        if (thoughtBusy.has(key)) return;
        thoughtBusy.add(key);
        if (btn) btn.textContent = "…";
        try {
          const reply = await t3AiRequest(s, zh() ? "把下面的推理过程翻译成简体中文，保持结构与技术名词准确，只输出译文。" : "Translate this reasoning text into English cleanly, preserving technical terms. Output only the translation.", text.slice(0, 6000), win.fetch.bind(win));
          if (thoughtCache.size >= 80) thoughtCache.delete(thoughtCache.keys().next().value);
          thoughtCache.set(key, reply);
          if (!trEl) { trEl = el("div","t3e-thought-tr"); box.after(trEl); }
          trEl.textContent = reply; trEl.dataset.view = s.thoughtView; trEl.hidden = false;
          box.classList.toggle("t3e-thought-orig-hidden", s.thoughtView === "immersive");
          if (btn) btn.textContent = tr("original","Original");
        } catch (err) {
          if (!trEl) { trEl = el("div","t3e-thought-tr"); box.after(trEl); }
          trEl.textContent = t("Translation failed: ","翻译失败：") + String(err?.message || err).slice(0, 120);
          trEl.hidden = false; box.classList.remove("t3e-thought-orig-hidden");
          if (btn) btn.textContent = tr("translate","Translate");
        } finally { thoughtBusy.delete(key); }
      };
      const curTrEl = box.parentElement?.querySelector(":scope > .t3e-thought-tr");
      if (curTrEl) {
        curTrEl.dataset.view = s.thoughtView;
        box.classList.toggle("t3e-thought-orig-hidden", s.thoughtView === "immersive" && !curTrEl.hidden && !curTrEl.querySelector(".t3e-thought-cfg"));
      }
      if (!btn && isStreamingRow(box, working)) continue;
      if (!btn) {
        btn = el("button","t3e-thought-btn",tr("translate","Translate")); btn.type = "button";
        btn.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); runTr(); });
        box.after(btn);
      }
      if (s.thoughtTranslate === "auto" && aiReady() && !box.dataset.t3eTrAuto) {
        box.dataset.t3eTrAuto = "1";
        runTr();
      }
    }
  };

  // ---- Screenshot & Annotation Studio (Alt+S; paste/load/draw/insert PNG) ----
  const anno = el("div","t3e-annotate"); anno.hidden = true; anno.setAttribute("role","dialog"); anno.setAttribute("aria-modal","true"); doc.body.append(anno);
  const annoBtn = el("button","t3e-keys-open t3e-anno-open","✂"); annoBtn.type = "button"; annoBtn.hidden = true; doc.body.append(annoBtn);
  let annoTool = "rect", annoColor = "#ef4444", annoHistory = [], annoBg = null, annoDrawing = null, annoCanvas = null;
  const closeAnnotate = () => {
    const had = anno.contains(doc.activeElement);
    anno.hidden = true; anno.replaceChildren(); annoCanvas = null; annoHistory = []; annoBg = null; annoDrawing = null;
    if (had) giveBackFocus();
  };
  const renderAnno = (preview = null) => {
    if (!annoCanvas) return;
    const ctx = annoCanvas.getContext("2d");
    const w = annoCanvas.width, h = annoCanvas.height;
    ctx.clearRect(0, 0, w, h);
    if (annoBg) ctx.drawImage(annoBg, 0, 0, w, h);
    else { ctx.fillStyle = doc.documentElement.classList.contains("dark") ? "#18181b" : "#f8fafc"; ctx.fillRect(0, 0, w, h); }
    const drawShape = sh => {
      ctx.save(); ctx.strokeStyle = sh.color; ctx.fillStyle = sh.color; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round";
      if (sh.tool === "pen" && sh.pts?.length) {
        ctx.beginPath(); ctx.moveTo(sh.pts[0][0], sh.pts[0][1]);
        for (let i = 1; i < sh.pts.length; i++) ctx.lineTo(sh.pts[i][0], sh.pts[i][1]);
        ctx.stroke();
      } else if (sh.tool === "rect") {
        ctx.strokeRect(sh.x1, sh.y1, sh.x2 - sh.x1, sh.y2 - sh.y1);
      } else if (sh.tool === "arrow") {
        const dx = sh.x2 - sh.x1, dy = sh.y2 - sh.y1, a = Math.atan2(dy, dx), len = 14;
        ctx.beginPath(); ctx.moveTo(sh.x1, sh.y1); ctx.lineTo(sh.x2, sh.y2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sh.x2, sh.y2);
        ctx.lineTo(sh.x2 - len * Math.cos(a - 0.45), sh.y2 - len * Math.sin(a - 0.45));
        ctx.lineTo(sh.x2 - len * Math.cos(a + 0.45), sh.y2 - len * Math.sin(a + 0.45));
        ctx.closePath(); ctx.fill();
      } else if (sh.tool === "text" && sh.text) {
        ctx.font = "600 18px -apple-system,sans-serif"; ctx.fillText(sh.text, sh.x1, sh.y1);
      }
      ctx.restore();
    };
    for (const sh of annoHistory) drawShape(sh);
    if (preview) drawShape(preview);
  };
  const loadAnnoImage = src => {
    const img = new win.Image();
    img.onload = () => {
      const scale = Math.min(1, 1400 / Math.max(img.width, 1), 900 / Math.max(img.height, 1));
      annoCanvas.width = Math.max(320, Math.round(img.width * scale));
      annoCanvas.height = Math.max(200, Math.round(img.height * scale));
      annoBg = img; annoHistory = []; renderAnno();
    };
    img.src = src;
  };
  const openAnnotate = () => {
    if (anno.hidden) cameFrom = doc.activeElement;
    anno.setAttribute("aria-label", tr("annotate","Annotate"));
    const bar = el("div","t3e-annotate-bar"), stageEl = el("div","t3e-annotate-stage");
    annoCanvas = el("canvas"); annoCanvas.width = 880; annoCanvas.height = 500;
    const toolBtns = [];
    for (const [id, en, cn] of [["pen","Pen","画笔"],["rect","Box","框选"],["arrow","Arrow","箭头"],["text","Text","文字"]]) {
      const b = button(t(en,cn), annoTool === id, () => {
        annoTool = id;
        toolBtns.forEach(x => x.setAttribute("aria-pressed", String(x.dataset.tool === id)));
      });
      b.dataset.tool = id; toolBtns.push(b); bar.append(b);
    }
    const swatches = [];
    for (const col of ["#ef4444","#f59e0b","#10b981","#3b82f6","#ffffff"]) {
      const sw = el("button","t3e-annotate-swatch"); sw.type = "button"; sw.style.background = col;
      sw.setAttribute("aria-pressed", String(annoColor === col)); sw.setAttribute("aria-label", col);
      sw.addEventListener("click", () => { annoColor = col; swatches.forEach(x => x.setAttribute("aria-pressed", String(x === sw))); });
      swatches.push(sw); bar.append(sw);
    }
    const fileIn = el("input"); fileIn.type = "file"; fileIn.accept = "image/*"; fileIn.hidden = true;
    fileIn.addEventListener("change", () => { const f = fileIn.files?.[0]; if (f) { const r = new win.FileReader(); r.onload = () => loadAnnoImage(r.result); r.readAsDataURL(f); } });
    bar.append(
      button(t("Open image","选图"), false, () => fileIn.click()), fileIn,
      button(t("Undo","撤销"), false, () => { annoHistory.pop(); renderAnno(); }),
      button(t("Clear","清空"), false, () => { annoHistory = []; renderAnno(); }),
      ...(s.annotationBasket ? [button(t("Add to basket","加入批注篮"), false, () => {
        const b = ensureBasket();
        if (b?.add) b.add({ kind:"visual", note:t("Screenshot annotation","截图批注") + " (" + annoHistory.length + ")", source:"annotate" });
      })] : []),
      button(t("Insert","插入输入框"), false, () => {
        annoCanvas.toBlob(blob => {
          if (!blob) return;
          const editor = editorEl();
          if (editor) {
            const file = new win.File([blob], "annotation.png", { type:"image/png" });
            const dt = new win.DataTransfer(); dt.items.add(file);
            closeAnnotate();
            focusGuard?.allowReturnFocus?.(editor); editor.focus({ preventScroll: true });
            editor.dispatchEvent(new win.ClipboardEvent("paste", { clipboardData:dt, bubbles:true, cancelable:true }));
          }
        }, "image/png");
      }),
      button(t("Copy","复制"), false, () => {
        annoCanvas.toBlob(blob => {
          if (blob && win.ClipboardItem) win.navigator.clipboard?.write([new win.ClipboardItem({ "image/png": blob })]).catch(() => {});
        }, "image/png");
      }),
      button(t("Download","下载"), false, () => {
        const a = el("a"); a.href = annoCanvas.toDataURL("image/png"); a.download = "prism-annotation.png"; a.click();
      }),
      button("✕", false, closeAnnotate)
    );
    const pt = ev => {
      const r = annoCanvas.getBoundingClientRect();
      return [(ev.clientX - r.left) * (annoCanvas.width / Math.max(1, r.width)), (ev.clientY - r.top) * (annoCanvas.height / Math.max(1, r.height))];
    };
    annoCanvas.addEventListener("pointerdown", ev => {
      const [x, y] = pt(ev);
      if (annoTool === "text") {
        const txt = win.prompt?.(t("Annotation text","批注文字"), "");
        if (txt && txt.trim()) { annoHistory.push({ tool:"text", color:annoColor, x1:x, y1:y, text:txt.trim().slice(0,120) }); renderAnno(); }
        return;
      }
      annoDrawing = { tool:annoTool, color:annoColor, x1:x, y1:y, x2:x, y2:y, pts:[[x,y]] };
      annoCanvas.setPointerCapture?.(ev.pointerId);
    });
    annoCanvas.addEventListener("pointermove", ev => {
      if (!annoDrawing) return;
      const [x, y] = pt(ev); annoDrawing.x2 = x; annoDrawing.y2 = y;
      if (annoDrawing.tool === "pen") annoDrawing.pts.push([x,y]);
      renderAnno(annoDrawing);
    });
    const endDraw = () => { if (!annoDrawing) return; annoHistory.push(annoDrawing); annoDrawing = null; renderAnno(); };
    annoCanvas.addEventListener("pointerup", endDraw);
    annoCanvas.addEventListener("pointercancel", () => { annoDrawing = null; renderAnno(); });
    stageEl.append(annoCanvas);
    anno.replaceChildren(bar, stageEl); anno.hidden = false; renderAnno();
    const firstChatImg = [...doc.querySelectorAll('[data-message-role] img')].pop();
    if (firstChatImg?.complete && firstChatImg.naturalWidth > 0) {
      try {
        const tmp = el("canvas"); tmp.width = firstChatImg.naturalWidth; tmp.height = firstChatImg.naturalHeight;
        tmp.getContext("2d").drawImage(firstChatImg, 0, 0);
        loadAnnoImage(tmp.toDataURL("image/png"));
      } catch {}
    }
    bar.querySelector("button")?.focus({ preventScroll: true });
  };
  anno.addEventListener("keydown", e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeAnnotate(); } });
  anno.addEventListener("paste", e => {
    const imgItem = [...(e.clipboardData?.items || [])].find(i => i.type.startsWith("image/"));
    if (!imgItem) return;
    const f = imgItem.getAsFile(); if (!f) return;
    const r = new win.FileReader(); r.onload = () => loadAnnoImage(r.result); r.readAsDataURL(f);
  });
  annoBtn.addEventListener("click", openAnnotate);

  // ---- Sidebar thread drag reorder (CSS order only) & project partitions ----
  const readOrder = () => { try { const v = JSON.parse(win.localStorage.getItem(T3_THREAD_ORDER_KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };
  const saveOrder = arr => { try { win.localStorage.setItem(T3_THREAD_ORDER_KEY, JSON.stringify(arr.slice(0, 600))); } catch {} };
  let draggedThreadId = "";
  const NO_PROJ_RE = /^(No project|无项目|無專案|プロジェクトなし|프로젝트 없음)$/i;
  const syncSidebarExtras = () => {
    const order = s.convReorder ? readOrder() : [];
    const orderMap = new Map(order.map((id, i) => [id, i]));
    const parents = new Set([...doc.querySelectorAll("[data-thread-item]")].map(li => li.parentElement).filter(Boolean));
    for (const ul of parents) {
      const children = [...ul.children];
      // Assign non-thread items their fixed DOM slot order so thread reordering never crosses dividers/headers.
      let run = [], runStart = 0;
      const flushRun = () => {
        if (!run.length) return;
        const ranked = [...run].sort((a, b) => {
          const ia = orderMap.get(a.getAttribute("data-thread-item") || "") ?? 1e6;
          const ib = orderMap.get(b.getAttribute("data-thread-item") || "") ?? 1e6;
          return ia - ib;
        });
        ranked.forEach((li, idx) => {
          const nextOrd = s.convReorder ? String(runStart + idx) : "";
          if (li.style.order !== nextOrd) li.style.order = nextOrd;
        });
        run = [];
      };
      children.forEach((ch, idx) => {
        if (ch.hasAttribute?.("data-thread-item")) {
          if (!run.length) runStart = idx;
          run.push(ch);
        } else {
          flushRun();
          const nextOrd = s.convReorder ? String(idx) : "";
          if (ch.style.order !== nextOrd) ch.style.order = nextOrd;
        }
      });
      flushRun();
    }
    let lastProj = "";
    for (const li of doc.querySelectorAll("[data-thread-item]")) {
      const id = li.getAttribute("data-thread-item") || "";
      if (s.convReorder) {
        if (!li.draggable) li.draggable = true;
        if (!li.dataset.t3eDragBound) {
          li.dataset.t3eDragBound = "1";
          li.addEventListener("dragstart", ev => { draggedThreadId = id; li.style.opacity = "0.5"; ev.dataTransfer?.setData("text/plain", id); });
          li.addEventListener("dragend", () => { draggedThreadId = ""; li.style.opacity = ""; doc.querySelectorAll("[data-t3e-drop]").forEach(n => n.removeAttribute("data-t3e-drop")); });
          li.addEventListener("dragover", ev => {
            if (!s.convReorder || !draggedThreadId || draggedThreadId === id) return;
            ev.preventDefault();
            const r = li.getBoundingClientRect();
            li.setAttribute("data-t3e-drop", ev.clientY < r.top + r.height / 2 ? "before" : "after");
          });
          li.addEventListener("dragleave", () => li.removeAttribute("data-t3e-drop"));
          li.addEventListener("drop", ev => {
            if (!s.convReorder || !draggedThreadId || draggedThreadId === id) return;
            ev.preventDefault();
            const pos = li.getAttribute("data-t3e-drop") || "before";
            li.removeAttribute("data-t3e-drop");
            const cur = [...doc.querySelectorAll("[data-thread-item]")].map(x => x.getAttribute("data-thread-item")).filter(Boolean);
            const sorted = cur.sort((a, b) => (orderMap.get(a) ?? 1e6) - (orderMap.get(b) ?? 1e6));
            const filtered = sorted.filter(x => x !== draggedThreadId);
            const idx = filtered.indexOf(id);
            if (idx >= 0) filtered.splice(pos === "after" ? idx + 1 : idx, 0, draggedThreadId);
            else filtered.push(draggedThreadId);
            saveOrder(filtered); syncSidebarExtras();
          });
        }
      } else {
        if (li.draggable && li.dataset.t3eDragBound) li.draggable = false;
      }
      if (s.projectPartitions) {
        const rawText = (li.querySelector('[data-sidebar-row], [role="button"], button')?.getAttribute("aria-label") || "");
        const parts = rawText.split(",").map(x => x.trim()).filter(Boolean);
        const proj = parts.length >= 2 ? parts[parts.length - 1] : "";
        if (proj && !NO_PROJ_RE.test(proj)) {
          const hue = String(t3ProjectHue(proj));
          if (li.style.getPropertyValue?.("--t3e-proj-h") !== hue) li.style.setProperty("--t3e-proj-h", hue);
          if (li.getAttribute("data-t3e-proj-h") !== "1") li.setAttribute("data-t3e-proj-h", "1");
          if (proj !== lastProj) { if (li.getAttribute("data-t3e-proj-break") !== proj) li.setAttribute("data-t3e-proj-break", proj); }
          else if (li.hasAttribute("data-t3e-proj-break")) li.removeAttribute("data-t3e-proj-break");
          lastProj = proj;
        } else {
          if (li.hasAttribute("data-t3e-proj-h")) li.removeAttribute("data-t3e-proj-h");
          if (li.hasAttribute("data-t3e-proj-break")) li.removeAttribute("data-t3e-proj-break");
          lastProj = "";
        }
      } else {
        if (li.hasAttribute("data-t3e-proj-h")) li.removeAttribute("data-t3e-proj-h");
        if (li.hasAttribute("data-t3e-proj-break")) li.removeAttribute("data-t3e-proj-break");
        if (li.style.getPropertyValue?.("--t3e-proj-h")) li.style.removeProperty("--t3e-proj-h");
      }
    }
  };

  // ---- Inline Diff Enhancer & Virtualized Large File Viewer ----
  const lfv = el("div","t3e-lfv"); lfv.hidden = true; lfv.setAttribute("role","dialog"); lfv.setAttribute("aria-modal","true"); doc.body.append(lfv);
  const closeLfv = () => { const had = lfv.contains(doc.activeElement); lfv.hidden = true; lfv.replaceChildren(); if (had) giveBackFocus(); };
  const openLfv = (title, rawText, lang = "txt") => {
    if (lfv.hidden) cameFrom = doc.activeElement;
    const text = String(rawText ?? "");
    const lines = text.split("\n");
    let query = "", wrap = false, matches = [], hitIdx = 0;
    const bar = el("div","t3e-lfv-bar"), body = el("div","t3e-lfv-body"), spacer = el("div"), content = el("div");
    spacer.style.position = "relative"; content.style.position = "absolute"; content.style.left = content.style.right = "0";
    spacer.append(content); body.append(spacer);
    const search = el("input"); search.type = "search"; search.placeholder = tr("search","Search…");
    const countLabel = el("span","",`${lines.length} lines`);
    const jump = el("input"); jump.type = "number"; jump.min = "1"; jump.max = String(lines.length); jump.placeholder = "Line"; jump.style.width = "76px";
    const rowH = 20;
    const drawWindow = () => {
      spacer.style.height = (wrap ? lines.length * rowH : Math.max(lines.length * rowH, body.clientHeight)) + "px";
      const start = Math.max(0, Math.floor(body.scrollTop / rowH) - 10);
      const count = Math.ceil((body.clientHeight || 600) / rowH) + 30;
      const winSlice = t3SliceLinesWindow(text, start, count);
      const hitSet = new Set(matches);
      content.style.top = (winSlice.start * rowH) + "px";
      const syn = (typeof t3PrismInlineDiffSyntax !== "undefined" ? t3PrismInlineDiffSyntax : globalThis.__agPrismInlineDiffSyntax) || null;
      content.replaceChildren(...winSlice.lines.map((line, i) => {
        const ln = winSlice.start + i;
        const row = el("div","t3e-lfv-row");
        if (hitSet.has(ln)) row.setAttribute("data-hit","1");
        const code = el("span","t3e-lfv-code");
        let tokens = null;
        try { tokens = syn?.tokenizeCodeLine ? syn.tokenizeCodeLine(line, lang) : null; } catch { tokens = null; }
        if (tokens?.length) {
          for (const tk of tokens) {
            if (tk.t) code.append(el("span","ag-dt-" + tk.t, tk.v));
            else code.append(doc.createTextNode(tk.v));
          }
        } else code.textContent = line || " ";
        row.append(el("span","t3e-lfv-ln",String(ln + 1)), code);
        return row;
      }));
    };
    const updateMatches = () => {
      matches = t3FindMatches(text, query);
      hitIdx = 0;
      countLabel.textContent = query ? `${matches.length} / ${lines.length}` : `${lines.length} lines`;
      drawWindow();
    };
    search.addEventListener("input", () => { query = search.value; updateMatches(); });
    jump.addEventListener("change", () => {
      const n = Math.max(1, Math.min(lines.length, Number(jump.value) || 1));
      body.scrollTop = (n - 1) * rowH; drawWindow();
    });
    body.addEventListener("scroll", drawWindow, { passive:true });
    const goHit = dir => {
      if (!matches.length) return;
      hitIdx = (hitIdx + dir + matches.length) % matches.length;
      body.scrollTop = Math.max(0, matches[hitIdx] * rowH - 120); drawWindow();
    };
    bar.append(
      el("strong","",title || tr("largeViewer","Large viewer")),
      search,
      button("↑", false, () => goHit(-1)),
      button("↓", false, () => goHit(1)),
      countLabel,
      jump,
      button(t("Wrap","换行"), false, (ev) => { wrap = !wrap; body.setAttribute("data-wrap", wrap ? "1" : "0"); ev.currentTarget.setAttribute("aria-pressed", String(wrap)); drawWindow(); }),
      button(t("Copy","复制"), false, () => win.navigator.clipboard?.writeText(text).catch(() => {})),
      button("✕", false, closeLfv)
    );
    lfv.setAttribute("aria-label", tr("largeViewer","Large viewer"));
    lfv.replaceChildren(bar, body); lfv.hidden = false;
    drawWindow(); search.focus({ preventScroll: true });
  };
  lfv.addEventListener("keydown", e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeLfv(); } });
  const syncCodeAndDiffTools = (working = false) => {
    // Diff toolbar
    if (!s.inlineDiffEnhance) {
      doc.querySelectorAll(".t3e-diff-bar").forEach(n => n.remove());
      doc.querySelectorAll("[data-t3e-diff-compact]").forEach(n => n.removeAttribute("data-t3e-diff-compact"));
    } else {
      const seen = new Set();
      for (const line of doc.querySelectorAll("[data-diff-line-type],[data-line-type],[data-diff-file-key],[data-diff],[data-diff-type]")) {
        const box = line.closest("pre,table,.chat-markdown-codeblock,[data-slot='diff'],.rounded-md") || line.parentElement?.parentElement;
        if (!box || seen.has(box) || box.previousElementSibling?.classList?.contains("t3e-diff-bar")) continue;
        if (isStreamingRow(box, working)) continue;
        seen.add(box);
        const types = [...box.querySelectorAll("[data-diff-line-type],[data-line-type]")].map(x => x.getAttribute("data-diff-line-type") || x.getAttribute("data-line-type"));
        if (!types.length && !box.querySelector?.("[data-diff-file-key],[data-diff],[data-diff-type]") && !line.hasAttribute?.("data-diff-file-key") && !line.hasAttribute?.("data-diff") && !line.hasAttribute?.("data-diff-type")) continue;
        const { add, del } = t3ComputeDiffStats(types);
        const bar = el("div","t3e-diff-bar");
        const addEl = el("span","t3e-diff-add",`+${add}`), delEl = el("span","t3e-diff-del",`-${del}`);
        const cmp = button(t("Compact","紧凑"), false, () => {
          const next = box.getAttribute("data-t3e-diff-compact") !== "1";
          box.setAttribute("data-t3e-diff-compact", next ? "1" : "0");
          cmp.setAttribute("aria-pressed", String(next));
        });
        const cp = button(t("Copy","复制"), false, () => win.navigator.clipboard?.writeText(box.innerText || "").catch(() => {}));
        if (s.annotationBasket) {
          const nt = button(t("+ Note","+ 批注"), false, () => {
            const note = win.prompt?.(t("Diff note","代码批注"), "");
            if (note && note.trim()) ensureBasket()?.add?.({ kind:"diff", note:note.trim().slice(0,500), target:(box.getAttribute?.("data-diff-file-key") || line.getAttribute?.("data-diff-file-key") || "diff") });
          });
          bar.append(addEl, delEl, cmp, cp, nt);
        } else bar.append(addEl, delEl, cmp, cp);
        box.before(bar);
      }
    }
    // Large file viewer button
    for (const block of doc.querySelectorAll(".chat-markdown-codeblock")) {
      const hdr = block.querySelector(".chat-markdown-codeblock-header") || block;
      let btn = hdr.querySelector(":scope > .t3e-lfv-open");
      const preText = block.querySelector("pre")?.textContent || "";
      const big = s.largeFileViewer && (preText.length >= 3000 || preText.split("\n").length >= 40);
      if (!big) { btn?.remove(); continue; }
      if (!btn && isStreamingRow(block, working)) continue;
      if (!btn) {
        btn = el("button","t3e-lfv-open",tr("largeViewer","Large viewer")); btn.type = "button";
        btn.addEventListener("click", ev => {
          ev.preventDefault(); ev.stopPropagation();
          const codeEl = block.querySelector("code");
          const langRaw = (String(codeEl?.className || "").match(/language-([\w+-]+)/i)?.[1] || String(block.className || "").match(/language-([\w+-]+)/i)?.[1] || "").toLowerCase();
          const langMap = { javascript:"js", typescript:"ts", jsx:"js", tsx:"ts", python:"py", shell:"sh", bash:"sh", yaml:"yml", jsonc:"json", markdown:"md", plaintext:"txt" };
          openLfv(block.querySelector(".chat-markdown-codeblock-header")?.textContent?.slice(0,40)?.trim() || "Code", preText, langMap[langRaw] || langRaw || "txt");
        });
        hdr.append(btn);
      }
    }
  };

  const SHORTCUTS = { annotate:"Alt+S", modelKeys:"Alt+M", dock:"Alt+P", turnKeys:"Alt+↑/↓" };
  const themeStore = wrap => {
    const box = el("div","t3e-store");
    for (const [en,cn,themes] of T3_THEME_STORE) {
      box.append(el("h3","",t(en,cn)));
      const list = el("div","t3e-store-grid");
      for (const [name,a,b] of themes) {
        const p = T3_PALETTES[name], card = button("",s.palette === name,() => save("palette",name)); card.dataset.pref = "palette:"+name;
        const art = el("span","t3e-store-art");
        if (p) Object.assign(art.style,{ background:p[0], borderColor:p[4] }), art.append(...[p[1],p[2],p[5]].map(color => { const i = el("i"); i.style.background = color; return i; }));
        const tone = p && !/dark|light/i.test(a) ? (T3_LIGHT_PALETTES.includes(name) ? t(" · light"," · 浅色") : t(" · dark"," · 深色")) : "";
        card.append(art,el("span","",t(a,b)+tone));
        list.append(card);
      }
      box.append(list);
    }
    wrap.append(el("h2","",tr("themeStore","Theme store")), box);
  };
  const syncExtraValues = own => {
    const setPressed = (btn, on) => {
      if (!btn) return;
      const v = String(on);
      if (btn.getAttribute("aria-pressed") !== v) btn.setAttribute("aria-pressed", v);
    };
    for (const [key,,,, , choices] of T3_EXTRA_ROWS) {
      for (const [value] of choices) {
        setPressed(own.querySelector(`button[data-pref="${key}:${value}"]`), s[key] === value);
      }
    }
    for (const btn of own.querySelectorAll('.t3e-store-grid button[data-pref^="palette:"]')) {
      setPressed(btn, btn.dataset.pref === "palette:" + s.palette);
    }
    const accentIn = own.querySelector('input[data-pref="accent"]');
    const nextAcc = s.accent || "#669df6";
    if (accentIn && doc.activeElement !== accentIn && accentIn.value !== nextAcc) accentIn.value = nextAcc;
    setPressed(own.querySelector('button[data-pref="accent:theme"]'), !s.accent);
    setPressed(own.querySelector('button[data-pref="workshop:import"]'), s.workshop);
    const status = own.querySelector(".t3e-scene-status");
    if (status) {
      const stTxt = s.workshop && sceneInfo ? sceneInfo : "";
      const stHid = !(s.workshop && sceneInfo);
      if (status.textContent !== stTxt) status.textContent = stTxt;
      if (status.hidden !== stHid) status.hidden = stHid;
    }
    const hasWallNow = Boolean(s.wallpaper || s.wallVideo || s.workshop || s.shaderWorld !== "off");
    const condVal = hasWallNow ? "0" : "1";
    const dimRow = own.querySelector('[data-pref-row="wallDim"]');
    if (dimRow && dimRow.dataset.condHidden !== condVal) dimRow.dataset.condHidden = condVal;
    const admRow = own.querySelector('[data-pref-row="admire"]');
    if (admRow && admRow.dataset.condHidden !== condVal) admRow.dataset.condHidden = condVal;
    const dimIn = own.querySelector('input[data-pref="wallDim"]');
    if (dimIn && doc.activeElement !== dimIn && dimIn.value !== String(s.wallDim)) dimIn.value = String(s.wallDim);
    for (const k of ["aiUrl","aiModel","aiKey"]) {
      const inp = own.querySelector(`input[data-pref="${k}"]`);
      if (inp && doc.activeElement !== inp && inp.value !== s[k]) inp.value = s[k];
    }
    for (const rk of ["ambientIntensity","convRippleIntensity"]) {
      const rIn = own.querySelector(`input[data-pref="${rk}"]`);
      if (rIn && doc.activeElement !== rIn && rIn.value !== String(s[rk])) rIn.value = String(s[rk]);
      const rVal = own.querySelector(`[data-pref-val="${rk}"]`);
      const nextLbl = `${s[rk]}%`;
      if (rVal && rVal.textContent !== nextLbl) rVal.textContent = nextLbl;
    }
    for (const k of ["uiFontCustom","chatFontCustom","codeFontCustom","terminalFontCustom"]) {
      const inp = own.querySelector(`input[data-pref="${k}"]`);
      if (inp && doc.activeElement !== inp && inp.value !== s[k]) inp.value = s[k];
    }
    const area = own.querySelector('textarea[data-pref="css"]');
    if (area && doc.activeElement !== area && area.value !== s.css) area.value = s.css;
    for (const value of [true, false]) {
      setPressed(own.querySelector(`button[data-pref="updateCheck:${value}"]`), s.updateCheck === value);
    }
    const updRow = own.querySelector('[data-t3e-update-row="1"]');
    if (updRow) renderUpdateRow(updRow);
    syncUpdateDot();
  };
  const findExtraScroller = start => {
    let cur = start;
    while (cur && cur !== doc.body) {
      const oy = win.getComputedStyle?.(cur)?.overflowY || "";
      if ((oy === "auto" || oy === "scroll") && cur.scrollHeight > cur.clientHeight + 4) return cur;
      cur = cur.parentElement;
    }
    return start?.closest?.(".overflow-y-auto, .topbar-scroll-fade") || null;
  };
  const drawPrefs = () => {
    const prism = doc.querySelector(".t3e-prefs:not(.t3e-prefs-extra)");
    const inPage = [...doc.querySelectorAll(".t3e-prefs-extra")].find(n => n.parentElement !== dockBody);
    if (!prism) inPage?.remove(); else drawSection(own => prism.after(own),inPage,prism);
    if (!dock.hidden) { drawSection(own => dockBody.replaceChildren(own),dockBody.firstElementChild); applyDockFilter(); }
  };
  const drawSection = (mount,own,after) => {
    const langNow = curLang();
    if (own && (!after || own.previousElementSibling === after) && own.dataset.lang === langNow) {
      syncExtraValues(own);
      return;
    }
    const focused = own?.contains(doc.activeElement) ? doc.activeElement.dataset.pref : null;
    const nextOwn = el("section","t3e-prefs t3e-prefs-extra"); nextOwn.dataset.lang = langNow;
    const catBoxes = new Map();
    const catOrder = [
      ["theme","catTheme","Theme Store"],
      ["visual","catVisual","Visual & Motion"],
      ["wall","catWall","Wallpaper & Stage"],
      ["work","catWork","Workspace & Sidebar"],
      ["code","catCode","Code & Diff"],
      ["ai","catAi","AI Helpers"],
      ["backup","catBackup","Language & Backup"],
    ];
    for (const [cid] of catOrder) catBoxes.set(cid, el("div","t3e-prefs-box"));
    const row = (cid,en,cn,kbdText="") => {
      const r = el("div","t3e-prefs-row"), label = el("div");
      r.dataset.cat = cid;
      label.append(doc.createTextNode(t(en,cn)));
      if (kbdText) label.append(el("kbd","t3e-kbd",kbdText));
      r.append(label); catBoxes.get(cid).append(r); return r;
    };
    for (const [key,en,cn,,,choices] of T3_EXTRA_ROWS) {
      const cid = EXTRA_CAT[key] || "visual";
      const group = el("div","t3e-prefs-group"); group.setAttribute("role","group"); group.setAttribute("aria-label",t(en,cn));
      for (const [value,a,b] of choices) { const c = button(t(a,b),s[key] === value,() => save(key,value)); c.dataset.pref = key+":"+value; group.append(c); }
      if (key === "convReorder") {
        group.append(button(tr("resetOrder","Reset order"), false, () => {
          try { win.localStorage.removeItem(T3_THREAD_ORDER_KEY); } catch {}
          syncSidebarExtras();
        }));
      }
      const rEl = row(cid,en,cn,SHORTCUTS[key] || "");
      rEl.append(group);
    }
    const accent = row("theme","Accent color","强调色");
    const tools = el("div","t3e-prefs-group");
    const color = el("input"); color.type = "color"; color.value = s.accent || "#669df6"; color.dataset.pref = "accent"; color.setAttribute("aria-label",t("Accent color","强调色"));
    color.addEventListener("change",() => save("accent",color.value));
    const accentTheme = button(t("Theme","主题"),!s.accent,() => save("accent","")); accentTheme.dataset.pref = "accent:theme";
    tools.append(color, accentTheme);
    accent.append(tools);
    const wall = row("wall","Wallpaper","壁纸");
    const controls = el("div","t3e-prefs-group");
    const file = el("input"); file.type = "file"; file.accept = "image/png,image/jpeg,image/webp,image/gif"; file.hidden = true;
    file.addEventListener("change",() => {
      const picked = file.files?.[0]; if (!picked) return;
      const reader = new win.FileReader();
      reader.onload = () => {
        const valid = t3ExtraSettings(JSON.stringify({ wallpaper:reader.result })).wallpaper;
        if (s.workshop) save("workshop",false);
        if (s.wallVideo) removeVideo();
        if (!valid || !save("wallpaper",valid)) { save("wallpaper",""); win.alert(t("Use a picture under 2 MB.","请用 2 MB 以内的图片。")); }
      };
      reader.readAsDataURL(picked);
    });
    controls.append(button(t("Choose…","选择…"),false,() => file.click()), button(t("Remove","移除"),false,() => save("wallpaper","")), file);
    wall.append(controls);
    const movie = row("wall","Video wallpaper","视频壁纸");
    const films = el("div","t3e-prefs-group");
    const pick = el("input"); pick.type = "file"; pick.accept = "video/mp4,video/webm,video/quicktime"; pick.hidden = true;
    pick.addEventListener("change",() => chooseVideo(pick.files?.[0]));
    films.append(button(t("Choose…","选择…"),false,() => pick.click()), button(t("Remove","移除"),false,removeVideo), pick);
    movie.append(films);
    const workshop = row("wall","Steam scene wallpaper","Steam 场景壁纸");
    const status = el("span","t3e-scene-status",s.workshop && sceneInfo ? sceneInfo : "");
    status.hidden = !(s.workshop && sceneInfo);
    workshop.firstChild.append(status);
    const scenes=el("div","t3e-prefs-group"), folder=el("input");
    folder.type="file"; folder.webkitdirectory=true; folder.multiple=true; folder.hidden=true; folder.dataset.pref="workshop";
    folder.onchange=()=>{ importScene(folder.files); folder.value=""; };
    const wsImport = button(t("Import folder…","导入文件夹…"),s.workshop,()=>folder.click()); wsImport.dataset.pref = "workshop:import";
    scenes.append(wsImport,
      button(t("Remove","移除"),false,()=>{
        dropScene(); sceneInfo=""; save("workshop",false);
        videoStore("readwrite").then(store=>store.delete("workshop")).catch(()=>{});
      }),folder);
    workshop.append(scenes);
    const admRow = row("wall","Admire wallpaper","纯享壁纸","Alt+Shift+V"); admRow.dataset.prefRow = "admire";
    admRow.dataset.condHidden = (s.wallpaper || s.wallVideo || s.workshop || s.shaderWorld !== "off") ? "0" : "1";
    const admGrp = el("div","t3e-prefs-group");
    admGrp.append(button(t("Admire","纯享"), false, () => { admireRt.state.enabled = true; admireCtl?.setAdmire?.(!admireRt.admireActive); }));
    admRow.append(admGrp);
    const dimRow = row("wall","Dimming","淡化"); dimRow.dataset.prefRow = "wallDim";
    dimRow.dataset.condHidden = (s.wallpaper || s.wallVideo || s.workshop || s.shaderWorld !== "off") ? "0" : "1";
    const dimRange = el("input"); dimRange.type = "range"; dimRange.min = 0; dimRange.max = 95; dimRange.value = s.wallDim; dimRange.dataset.pref = "wallDim";
    dimRange.setAttribute("aria-label",t("Wallpaper dimming","壁纸淡化"));
    dimRange.addEventListener("change",() => save("wallDim",Number(dimRange.value)));
    dimRow.append(dimRange);
    for (const [key,en,cn,type,placeholder] of [
      ["aiUrl","Model address","模型地址","url","https://…/v1"],
      ["aiModel","Model name","模型名","text",""],
      ["aiKey","API key","API 密钥","password",""]]) {
      const input = el("input","t3e-ai-input"); input.type = type; input.value = s[key]; input.placeholder = placeholder; input.autocomplete = "off"; input.dataset.pref = key; input.setAttribute("aria-label",t(en,cn));
      input.addEventListener("change",() => {
        const value = input.value.trim(), valid = t3ExtraSettings(JSON.stringify({ [key]:value }))[key];
        if (value !== valid) { input.value = s[key]; return win.alert(t("Use https, or http on 127.0.0.1.","请用 https，本机可用 http://127.0.0.1。")); }
        save(key,valid);
      });
      const aiRow = row("ai",en,cn); aiRow.append(input);
    }
    const ambRow = row("visual","Ambient intensity","氛围强度");
    const ambWrap = el("div","t3e-range-wrap");
    const ambRange = el("input"); ambRange.type = "range"; ambRange.min = 0; ambRange.max = 100; ambRange.value = s.ambientIntensity; ambRange.dataset.pref = "ambientIntensity";
    ambRange.setAttribute("aria-label",t("Ambient intensity","氛围强度"));
    const ambVal = el("span","t3e-range-val",`${s.ambientIntensity}%`); ambVal.dataset.prefVal = "ambientIntensity";
    ambRange.addEventListener("input",() => { const v = Number(ambRange.value); ambVal.textContent = `${v}%`; save("ambientIntensity",v); });
    ambWrap.append(ambRange, ambVal);
    ambRow.append(ambWrap);
    const crRow = row("visual","Chat ripple intensity","对话水波纹强度");
    const crWrap = el("div","t3e-range-wrap");
    const crRange = el("input"); crRange.type = "range"; crRange.min = 0; crRange.max = 100; crRange.value = s.convRippleIntensity; crRange.dataset.pref = "convRippleIntensity";
    crRange.setAttribute("aria-label",t("Chat ripple intensity","对话水波纹强度"));
    const crVal = el("span","t3e-range-val",`${s.convRippleIntensity}%`); crVal.dataset.prefVal = "convRippleIntensity";
    crRange.addEventListener("input",() => { const v = Number(crRange.value); crVal.textContent = `${v}%`; save("convRippleIntensity",v); ripField?.invalidate?.(); });
    crWrap.append(crRange, crVal);
    crRow.append(crWrap);
    for (const [k,en,cn,cat,ph] of [
      ["uiFontCustom","Custom UI font","自定义界面字体","visual","e.g. PingFang SC"],
      ["chatFontCustom","Custom chat font","自定义对话字体","visual","e.g. Songti SC"],
      ["codeFontCustom","Custom code font","自定义代码字体","code","e.g. JetBrains Mono"],
      ["terminalFontCustom","Custom terminal font","自定义终端字体","code","e.g. Menlo"],
    ]) {
      const fi = el("input","t3e-ai-input"); fi.type = "text"; fi.value = s[k]; fi.placeholder = ph; fi.dataset.pref = k; fi.setAttribute("aria-label",t(en,cn));
      fi.addEventListener("change",() => { const v = t3CleanFont(fi.value); fi.value = v; save(k,v); });
      const fr = row(cat,en,cn); fr.append(fi);
    }
    const cssRow = row("visual","Custom CSS","自定义 CSS");
    const area = el("textarea"); area.value = s.css; area.maxLength = 8000; area.spellcheck = false; area.dataset.pref = "css"; area.setAttribute("aria-label",t("Custom CSS","自定义 CSS"));
    area.addEventListener("change",() => save("css",area.value));
    cssRow.append(area);
    const autoUpdRow = row("backup", tr("updAuto","Auto-check updates"), tr("updAuto","自动检查更新"));
    const autoUpdGrp = el("div","t3e-prefs-group");
    autoUpdGrp.setAttribute("role","group"); autoUpdGrp.setAttribute("aria-label", tr("updAuto","Auto-check updates"));
    for (const [value, a, b] of [[true,"On","开"],[false,"Off","关"]]) {
      const ub = button(t(a,b), s.updateCheck === value, () => save("updateCheck", value));
      ub.dataset.pref = "updateCheck:" + value;
      autoUpdGrp.append(ub);
    }
    autoUpdRow.append(autoUpdGrp);
    const updRow = row("backup", tr("updLabel","Prism updates"), tr("updLabel","版本与更新"));
    updRow.setAttribute("data-t3e-update-row","1");
    renderUpdateRow(updRow);
    const share = row("backup","Settings file","设置文件");
    const io = el("div","t3e-prefs-group");
    const load2 = el("input"); load2.type = "file"; load2.accept = "application/json"; load2.hidden = true;
    load2.addEventListener("change",async () => {
      try {
        const data = JSON.parse(await load2.files[0].text());
        win.localStorage.setItem(T3_LANDING_KEY, JSON.stringify(t3LandingSettings(JSON.stringify(data.prism))));
        win.localStorage.setItem(T3_EXTRA_KEY, JSON.stringify(t3ExtraSettings(JSON.stringify({ ...data.extras, aiKey:s.aiKey }))));
        win.location.reload();
      } catch { win.alert(t("Invalid Prism settings file.","无效的 Prism 设置文件。")); }
    });
    io.append(button(t("Export","导出"),false,() => {
      const blob = new win.Blob([JSON.stringify({ prism:t3LandingSettings(win.localStorage.getItem(T3_LANDING_KEY)), extras:{ ...s, aiKey:"" } },null,2)],{ type:"application/json" });
      const a = el("a"); a.href = win.URL.createObjectURL(blob); a.download = "prism-settings.json"; a.click();
      win.setTimeout(() => win.URL.revokeObjectURL(a.href),1000);
    }), button(t("Import","导入"),false,() => load2.click()), load2,
      button(t("Restore extras","恢复默认"),false,() => { s = { ...T3_EXTRA_DEFAULTS }; save("css",""); }));
    share.append(io);
    const themeBlk = el("div","t3e-cat-block"); themeBlk.dataset.cat = "theme";
    themeStore(themeBlk);
    themeBlk.append(catBoxes.get("theme"));
    nextOwn.append(themeBlk);
    for (const [cid, i18nKey, fb] of catOrder) {
      if (cid === "theme") continue;
      const boxEl = catBoxes.get(cid);
      if (!boxEl.childElementCount) continue;
      const blk = el("div","t3e-cat-block"); blk.dataset.cat = cid;
      blk.append(el("h3","t3e-cat-head",tr(i18nKey,fb)), boxEl);
      nextOwn.append(blk);
    }
    const sc = findExtraScroller(own || after);
    const prevScroll = sc?.scrollTop ?? 0;
    if (own && own.parentElement) own.replaceWith(nextOwn);
    else mount(nextOwn);
    try { win.dispatchEvent(new win.Event("t3e-prism-prefs-filter")); } catch {}
    if (sc && sc.scrollTop !== prevScroll) sc.scrollTop = prevScroll;
    if (focused) nextOwn.querySelector('[data-pref="'+focused+'"]')?.focus({ preventScroll: true });
  };

  const tick = () => {
    try {
      drawPrefs();
      const form = doc.querySelector("[data-chat-composer-form]");
      const shell = form?.closest('[data-slot="composer-shell"]') ?? form?.querySelector('[data-slot="composer-shell"]') ?? form;
      const rect = shell?.getBoundingClientRect();
      const blocked = doc.hidden || [...doc.querySelectorAll('[role="alertdialog"],[role="dialog"][aria-modal="true"]:not([data-slot="popover-popup"])')].some(n => n.getBoundingClientRect().width > 0);
      const working = Boolean(form?.querySelector('button[aria-label*="Stop" i],button[aria-label*="Interrupt" i],button[aria-label*="停止"],button[aria-label*="中断"]'));
      liveWorking = working;
      tlGuard?.sync?.();
      const tlRows = working ? doc.querySelectorAll('.messages-timeline-scroll [data-timeline-row-kind]') : null;
      lastStreamRow = tlRows && tlRows.length ? tlRows[tlRows.length - 1] : null;
      if (!blocked && rect?.width && rect.height && s.ambientIntensity > 0 && (s.glow === "always" || (s.glow === "running" && working) || s.darkAura !== "off")) showGlow(shell,rect,working); else if (canvas) dropGlow();
      if (s.caret && shell) showCaret(shell); else if (caret) dropCaret();
      if (!s.quote) quote.hidden = true;
      syncPrismHtmlAttrs();
      syncMotionEngine();
      syncRealRim(shell, blocked);
      syncCrystal(rect, blocked);
      try { syncShaderWorld(blocked); } catch { dropShaderWorld(); }
      if (!blocked && rippleEnabledHere() && ensureGlyphRipple()) {
        ripField.setCalmZones?.(collectRippleCalmZones(rect));
        wakeGlyphRipple();
      }
      else if (ripField) dropGlyphRipple();
      syncContextGuard(rect, blocked);
      if (s.snow && !doc.hidden && !still()) showSnow(); else if (snowCanvas) dropSnow();
      try { syncDecor(blocked,working); } catch { stopDecor(); }
      try { syncVideo(); } catch { dropVideo(); }
      try {
        foldCode(working);
        enhance.hidden = !(s.aiEnhance && !blocked && rect?.width);
        if (!enhance.hidden) {
          enhance.title = t("Improve my prompt","优化提示词"); enhance.setAttribute("aria-label",enhance.title);
          const tight = rect.right + 8 > win.innerWidth - 36;
          Object.assign(enhance.style,{ left:Math.round(tight ? rect.right - 68 : rect.right + 8)+"px", top:Math.round(tight ? rect.top - 34 : rect.bottom - (s.modelKeys === "off" ? 34 : 68))+"px" });
        }
        if (!s.aiTranslate) translate.hidden = true;
        if (!ideas.hidden && (!s.aiSuggest || ideasPath !== t3RoutePath(win) || working || blocked)) dropIdeas();
        if (!ideas.hidden && rect?.width) Object.assign(ideas.style,{ left:Math.round(rect.left)+"px", width:Math.round(rect.width)+"px", bottom:Math.round(win.innerHeight - rect.top + 6)+"px" });
        if (s.aiSuggest && wasWorking && !working && workPath === t3RoutePath(win)) suggest();
      } catch { enhance.hidden = translate.hidden = ideas.hidden = true; }
      try {
        const composer = !blocked && rect?.width;
        keysButton.hidden = !(s.modelKeys !== "off" && composer);
        if (!keysButton.hidden) { keysButton.title = t("Model keyboard (Alt+M)","模型键盘（Alt+M）"); keysButton.setAttribute("aria-label",keysButton.title); Object.assign(keysButton.style,{ left:Math.round(rect.right + 8 > win.innerWidth - 36 ? rect.right - 34 : rect.right + 8)+"px", top:Math.round(rect.right + 8 > win.innerWidth - 36 ? rect.top - 34 : rect.bottom - 34)+"px" }); }
        if (s.modelKeys === "off" && !keys.hidden) closeKeys();
        annoBtn.hidden = !(s.annotate && composer);
        if (!annoBtn.hidden) {
          annoBtn.title = t("Screenshot & annotate (Alt+S)","截图批注（Alt+S）"); annoBtn.setAttribute("aria-label",annoBtn.title);
          const offY = (s.modelKeys !== "off" ? 34 : 0) + (s.aiEnhance ? 34 : 0);
          const tight = rect.right + 8 > win.innerWidth - 36;
          Object.assign(annoBtn.style,{ left:Math.round(tight ? rect.right - 102 : rect.right + 8)+"px", top:Math.round(tight ? rect.top - 34 : rect.bottom - 34 - offY)+"px" });
        }
        if (!s.annotate && !anno.hidden) closeAnnotate();
        dockTab.hidden = !s.dock || !dock.hidden; if (!s.dock) dock.hidden = true;
      } catch { keys.hidden = keysButton.hidden = anno.hidden = annoBtn.hidden = true; }
      try { syncThoughts(working); } catch {}
      try { syncSidebarExtras(); } catch {}
      try { syncCodeAndDiffTools(working); } catch {}
      try { syncParityExtras(blocked); } catch {}
      toggleControllers();
      keepDraft();
      drawOutline(blocked);
      if (wasWorking && !working && workPath === t3RoutePath(win)) {
        if (s.chime) chime();
        if (ripField && (isRippleHome() || s.convRippleIntensity >= 20)) { try { ripField.triggerTideSwell?.(); ripField.invalidate?.(); wakeGlyphRipple(); } catch {} }
        if (shaderCv && !shaderCv.hidden) shaderRippleAt = win.performance?.now?.() || Date.now();
      }
      wasWorking = working; workPath = t3RoutePath(win);
    } catch { try { dropGlow(); dropCaret(); } catch {} }
  };

  // ---- Obsidian Prism parity modules (all default off, crash-isolated) ----
  const EFFORT_MEM_KEY = "t3e-prism-effort-mem";
  let lastActivityAt = Date.now();
  const noteActivity = () => { lastActivityAt = Date.now(); };
  doc.addEventListener("pointerdown", noteActivity, { capture:true, passive:true });
  doc.addEventListener("keydown", noteActivity, { capture:true, passive:true });
  const orb = el("div","t3e-aurora-orb"); orb.hidden = true; orb.setAttribute("aria-hidden","true"); doc.body.append(orb);
  const guardPill = el("button","t3e-ctx-guard"); guardPill.type = "button"; guardPill.hidden = true; guardPill.setAttribute("aria-live","polite"); doc.body.append(guardPill);
  guardPill.addEventListener("click", () => {
    const isCompactBtn = b => !b.closest?.(".t3e-ctx-guard") && /^(Compact now|立即压缩)$/i.test((b.textContent || "").trim());
    const compact = [...doc.querySelectorAll("button,[role='button']")].find(isCompactBtn);
    if (compact) { compact.click(); return; }
    const ctxBtn = [...doc.querySelectorAll('button,[role="button"]')].find(b => /^(Context|上下文)\s*([\d.]+)%/i.test(b.getAttribute("aria-label") || ""));
    if (!ctxBtn) return;
    ctxBtn.click();
    win.setTimeout(() => { try { [...doc.querySelectorAll("button,[role='button']")].find(isCompactBtn)?.click(); } catch {} }, 90);
  });
  const syncContextGuard = (rect, blocked) => {
    if (!s.contextGuard || blocked || !rect?.width) { guardPill.hidden = true; return; }
    const btn = [...doc.querySelectorAll('button,[role="button"]')].find(b => /^(Context|上下文)\s*([\d.]+)%/i.test(b.getAttribute("aria-label") || ""));
    const m = btn?.getAttribute("aria-label")?.match(/([\d.]+)%/);
    const pct = m ? Number(m[1]) : 0;
    const thr = Number.isInteger(s.compactThreshold) ? s.compactThreshold : 80;
    if (pct < thr) { guardPill.hidden = true; return; }
    guardPill.textContent = t(`Context ${pct}% — click to compact`, `上下文已用 ${pct}% · 点击压缩`);
    guardPill.setAttribute("data-high", pct >= Math.min(95, thr + 10) ? "1" : "0");
    Object.assign(guardPill.style, { left:Math.round(rect.left + 8)+"px", top:Math.max(8, Math.round(rect.top - 30))+"px" });
    guardPill.hidden = false;
  };
  const ctxMenu = el("div","t3e-ctx-menu"); ctxMenu.hidden = true; ctxMenu.setAttribute("role","menu"); doc.body.append(ctxMenu);
  let ctxTarget = null;
  const closeCtx = () => { ctxMenu.hidden = true; ctxTarget = null; };
  const onCtx = e => {
    if (!s.contextMenu || e.shiftKey) return;
    const msg = e.target.closest?.("[data-message-role]");
    if (!msg) return;
    e.preventDefault();
    ctxTarget = msg;
    const txt = (msg.innerText || "").trim();
    const sc = doc.querySelector(".messages-timeline-scroll");
    const exportShareCard = () => {
      const scMod = typeof t3PrismShareCard !== "undefined" ? t3PrismShareCard : globalThis.__agPrismContextMenuShareCard;
      if (scMod?.openShareCardModal) {
        if (!globalThis.__agPrismContextMenuI18n) {
          const L = {
            zh: { shareTitle:"分享卡片工坊", close:"关闭", themeObsidian:"黑曜深色", themePorcelain:"瓷白浅色", userRole:"我", assistantRole:"助手", turnLabel:"第 {n} 轮", selectAllTurns:"全选", deselectAllTurns:"全不选", exportMdBtn:"复制 Markdown", savePngBtn:"保存 PNG", copyImageBtn:"复制图片", noTurnsToast:"请至少选择一轮对话", exportedMdToast:"已复制 Markdown", savedPngToast:"已保存 PNG", copiedImageToast:"已复制图片", copyFailedToast:"复制失败" },
            en: { shareTitle:"Share Card Studio", close:"Close", themeObsidian:"Obsidian", themePorcelain:"Porcelain", userRole:"User", assistantRole:"Assistant", turnLabel:"Turn {n}", selectAllTurns:"All", deselectAllTurns:"None", exportMdBtn:"Copy Markdown", savePngBtn:"Save PNG", copyImageBtn:"Copy Image", noTurnsToast:"Select at least one turn", exportedMdToast:"Markdown copied", savedPngToast:"PNG saved", copiedImageToast:"Image copied", copyFailedToast:"Copy failed" },
          };
          globalThis.__agPrismContextMenuI18n = { t: (lg, k, vars) => { const d = String(lg||"").startsWith("zh") ? L.zh : L.en; let out = d[k] || L.en[k] || k; if (vars) for (const [a,b] of Object.entries(vars)) out = out.replace("{"+a+"}", String(b)); return out; } };
        }
        const allMsgs = [...doc.querySelectorAll("[data-message-role]")].slice(-12);
        const turns = allMsgs.map(m => {
          const role = m.getAttribute("data-message-role") === "user" ? "user" : "assistant";
          const codeBlocks = [...m.querySelectorAll("pre code")].slice(0, 6).map(c => ({ lang: (c.className || "").replace(/.*language-([\w+-]+).*/, "$1").slice(0, 20), code: (c.textContent || "").slice(0, 2400) }));
          return { role, markdown: (m.innerText || "").trim().slice(0, 3200), codeBlocks };
        });
        const idx = Math.max(0, allMsgs.indexOf(msg));
        scMod.openShareCardModal({ doc, win, lang: curLang(), theme: doc.documentElement.classList.contains("dark") ? "obsidian" : "porcelain", turns, initialSelectedIndices: [idx] });
        return;
      }
    };
    const exportMd = () => {
      try {
        const blob = new win.Blob([txt + "\n"], { type:"text/markdown;charset=utf-8" });
        const url = win.URL.createObjectURL(blob), a = el("a");
        a.href = url; a.download = "prism-message-" + Date.now() + ".md"; a.click();
        win.setTimeout(() => win.URL.revokeObjectURL(url), 1000);
      } catch {}
    };
    ctxMenu.replaceChildren(
      button(t("Quote selection","引用"), false, () => {
        const q = t3QuoteText(win.getSelection?.()?.toString() || txt.slice(0, 600));
        const ed = editorEl(); if (ed && q) insertText(ed, q); closeCtx();
      }),
      button(t("Side ask (/btw)","旁问 (/btw)"), false, () => {
        const q = t3QuoteText(win.getSelection?.()?.toString() || txt.slice(0, 280));
        const ed = editorEl(); if (ed) insertText(ed, q + "\n/btw "); closeCtx();
      }),
      button(t("Copy message","复制消息"), false, () => { win.navigator.clipboard?.writeText(txt).catch(() => {}); closeCtx(); }),
      button(t("Export Share Card (PNG)","导出分享卡片 (PNG)"), false, () => { exportShareCard(); closeCtx(); }),
      button(t("Export Markdown (.md)","导出 Markdown (.md)"), false, () => { exportMd(); closeCtx(); }),
      button(t("Scroll to top","回到顶部"), false, () => { tlGuard?.allowIntentionalJump?.(950); sc?.scrollTo({ top:0, behavior:"smooth" }); closeCtx(); }),
      button(t("Scroll to bottom","跳到底部"), false, () => { tlGuard?.allowIntentionalJump?.(950); if (sc) sc.scrollTo({ top:sc.scrollHeight, behavior:"smooth" }); closeCtx(); })
    );
    ctxMenu.style.left = Math.round(Math.min(win.innerWidth - 180, Math.max(8, e.clientX))) + "px";
    ctxMenu.style.top = Math.round(Math.min(win.innerHeight - 160, Math.max(8, e.clientY))) + "px";
    ctxMenu.hidden = false;
  };
  doc.addEventListener("contextmenu", onCtx, true);
  doc.addEventListener("pointerdown", e => { if (!ctxMenu.hidden && !ctxMenu.contains(e.target)) closeCtx(); }, true);
  const scrollBox = el("div","t3e-scroll-btns"); scrollBox.hidden = true;
  scrollBox.append(
    button("↑", false, () => { tlGuard?.allowIntentionalJump?.(950); doc.querySelector(".messages-timeline-scroll")?.scrollTo({ top:0, behavior:"smooth" }); }),
    button("↓", false, () => { tlGuard?.allowIntentionalJump?.(950); const sc = doc.querySelector(".messages-timeline-scroll"); if (sc) sc.scrollTo({ top:sc.scrollHeight, behavior:"smooth" }); })
  );
  doc.body.append(scrollBox);
  let lastEffortModel = "", restoredEffortFor = "";
  const syncEffortMemory = () => {
    if (!s.effortMemory) return;
    const model = (doc.querySelector("[data-chat-provider-model-picker-label]")?.innerText || "").trim().slice(0, 80);
    if (!model) return;
    if (model !== lastEffortModel) { lastEffortModel = model; restoredEffortFor = ""; }
    if (restoredEffortFor === model) return;
    let saved = "";
    try { saved = JSON.parse(win.localStorage.getItem(EFFORT_MEM_KEY) || "{}")[model] || ""; } catch {}
    if (!saved) { restoredEffortFor = model; return; }
    const btns = [...doc.querySelectorAll('[data-model-picker-effort] button, [data-effort-row] button, button[data-effort-level], [data-effort-level], button[data-effort]')];
    if (!btns.length) return;
    const target = btns.find(b => (b.getAttribute("data-effort-level") || b.getAttribute("data-effort") || b.innerText || "").trim().slice(0, 32) === saved);
    if (!target) return;
    const active = target.getAttribute("aria-pressed") === "true" || target.getAttribute("aria-checked") === "true" || target.getAttribute("data-state") === "active";
    restoredEffortFor = model;
    if (!active) target.click?.();
  };
  const onEffortClick = e => {
    if (!s.effortMemory) return;
    const btn = e.target.closest?.('[data-model-picker-effort] button, [data-effort-row] button, button[data-effort-level], [data-effort-level], button[data-effort]');
    if (!btn) return;
    const lbl = (btn.getAttribute("data-effort-level") || btn.getAttribute("data-effort") || btn.innerText || "").trim();
    const model = (doc.querySelector("[data-chat-provider-model-picker-label]")?.innerText || "").trim().slice(0, 80);
    if (!model || !lbl) return;
    lastEffortModel = model; restoredEffortFor = model;
    try {
      const mem = JSON.parse(win.localStorage.getItem(EFFORT_MEM_KEY) || "{}");
      mem[model] = lbl.slice(0, 32);
      win.localStorage.setItem(EFFORT_MEM_KEY, JSON.stringify(mem));
    } catch {}
  };
  doc.addEventListener("click", onEffortClick, true);
  const hasAnyWall = () => Boolean(s.wallpaper || s.wallVideo || s.workshop || s.shaderWorld !== "off");
  const onOpenCodex = () => { const cm = typeof t3PrismCodexUi !== "undefined" ? t3PrismCodexUi : globalThis.__agPrismMascotCodexUi; try { cm?.openCodex?.({ doc, win, getLang: curLang }); } catch {} };
  win.addEventListener("t3e-prism-open-codex", onOpenCodex);
  const admMod = typeof t3PrismWpAdmire !== "undefined" ? t3PrismWpAdmire : globalThis.__agPrismWpAdmire;
  const isAdmEditable = node => Boolean(node?.closest?.('input,textarea,select,[contenteditable="true"]'));
  if (admMod?.createAdmireController) {
    try { admireCtl = admMod.createAdmireController({ win, doc, rt: admireRt, alive: hasAnyWall, notify: () => {}, isBrowserHoleActive: () => false, isEditableTarget: isAdmEditable }); } catch { admireCtl = null; }
  }
  const onAdmKey = e => { if (!admireCtl) return; admireRt.state.enabled = hasAnyWall(); admireCtl.handleKeyDown(e, String(e.key || "").toLowerCase()); };
  const onAdmUp = e => { if (!admireCtl) return; admireCtl.handleKeyUp(String(e.key || "").toLowerCase()); };
  const onAdmDbl = e => { if (!admireCtl) return; admireRt.state.enabled = hasAnyWall(); admireCtl.onDocDblClick(e); };
  const onAdmBlur = () => { admireCtl?.handleWindowBlur?.(); };
  doc.addEventListener("keydown", onAdmKey, true);
  doc.addEventListener("keyup", onAdmUp, true);
  doc.addEventListener("dblclick", onAdmDbl, true);
  win.addEventListener("blur", onAdmBlur);
  const dropInkFade = () => {
    if (inkRaf) { win.cancelAnimationFrame?.(inkRaf); inkRaf = 0; }
    inkObs?.disconnect?.(); inkObs = null; inkItems = [];
    if (inkBuckets && win.CSS?.highlights) { for (let i = 0; i < 5; i++) { try { win.CSS.highlights.delete("t3e-ink-" + i); } catch {} } }
    inkBuckets = null;
  };
  const stepInkFade = () => {
    inkRaf = 0;
    if (!inkBuckets || !inkItems.length) return;
    const now = win.performance?.now?.() || Date.now();
    for (let i = 0; i < 5; i++) inkBuckets[i].clear();
    const keep = [];
    for (const it of inkItems) {
      const age = now - it.at;
      if (age >= 260 || !it.range?.startContainer?.isConnected) continue;
      const idx = Math.max(0, Math.min(4, Math.floor((age / 260) * 5)));
      try { inkBuckets[idx].add(it.range); keep.push(it); } catch {}
    }
    inkItems = keep;
    if (inkItems.length) inkRaf = win.requestAnimationFrame?.(stepInkFade) ?? 0;
  };
  const syncInkFade = () => {
    const want = Boolean(s.streamFade && !still() && win.CSS?.highlights && typeof win.Highlight === "function" && typeof doc.createRange === "function");
    if (!want) { if (inkBuckets || inkObs) dropInkFade(); return; }
    if (inkObs) return;
    inkBuckets = [];
    for (let i = 0; i < 5; i++) {
      const hl = new win.Highlight();
      win.CSS.highlights.set("t3e-ink-" + i, hl);
      inkBuckets.push(hl);
    }
    if (typeof win.MutationObserver === "function") {
      inkObs = new win.MutationObserver(muts => {
        const now = win.performance?.now?.() || Date.now();
        let added = false;
        for (const m of muts) {
          const elNode = m.target?.nodeType === 3 ? m.target.parentElement : m.target;
          if (!elNode?.closest?.('[data-message-role="assistant"]')) continue;
          const node = m.type === "characterData" ? m.target : null;
          if (node && node.nodeType === 3 && node.nodeValue) {
            const oldLen = (m.oldValue || "").length, newLen = node.nodeValue.length;
            if (newLen > oldLen) {
              try { const r = doc.createRange(); r.setStart(node, Math.max(0, Math.min(oldLen, newLen))); r.setEnd(node, newLen); inkItems.push({ range: r, at: now }); added = true; } catch {}
            }
          }
        }
        if (inkItems.length > 80) inkItems = inkItems.slice(-80);
        if (added && !inkRaf) inkRaf = win.requestAnimationFrame?.(stepInkFade) ?? 0;
      });
      inkObs.observe(doc.body, { characterData: true, characterDataOldValue: true, subtree: true });
    }
  };
  const syncTildeGuard = () => {
    const tg = typeof t3PrismTildeGuard !== "undefined" ? t3PrismTildeGuard : globalThis.__agPrismStGuard;
    if (!tg) return;
    if (s.singleTildeGuard && !tildeActive) {
      tildeActive = true;
      try { tg.start(doc, { force: true }); } catch {}
      if (typeof win.MutationObserver === "function" && !tildeObs) {
        tildeObs = new win.MutationObserver(() => {
          if (tildeTimer) return;
          tildeTimer = win.setTimeout(() => { tildeTimer = 0; try { tg.scanRoot?.(doc.body); } catch {} }, 120);
        });
        tildeObs.observe(doc.body, { childList: true, subtree: true });
      }
    } else if (!s.singleTildeGuard && tildeActive) {
      tildeActive = false;
      if (tildeTimer) { win.clearTimeout?.(tildeTimer); tildeTimer = 0; }
      tildeObs?.disconnect?.(); tildeObs = null;
      try { tg.destroy?.(doc); } catch {}
    }
  };
  const syncBatteryGuard = () => {
    const bg = typeof t3PrismBatteryGuard !== "undefined" ? t3PrismBatteryGuard : globalThis.__agPrismBatteryGuard;
    if (!bg?.mountBatteryPowerGuard) return;
    if (s.batterySaver && !batteryCtl) {
      try { batteryCtl = bg.mountBatteryPowerGuard({ doc, win, enabled: true, onStateChange: () => tick() }); } catch { batteryCtl = null; }
    } else if (!s.batterySaver && batteryCtl) {
      try { batteryCtl.destroy?.(); } catch {}
      batteryCtl = null;
    }
  };
  let vialWrap = null, vialCv = null, vialPctEl = null, vialCtl = null, vialRaf = 0, vialLast = 0, vialFrames = 0;
  let basketInst = null, plaqueCtl = null;
  const readContextPct = () => {
    const btn = [...doc.querySelectorAll('button,[role="button"]')].find(b => /^(Context|上下文)\s*([\d.]+)%/i.test(b.getAttribute("aria-label") || ""));
    const m = btn?.getAttribute("aria-label")?.match(/([\d.]+)%/);
    return m ? Number(m[1]) : null;
  };
  const dropVial = () => {
    win.cancelAnimationFrame?.(vialRaf); vialRaf = 0;
    try { vialCtl?.dispose?.(); } catch {}
    vialCtl = null; vialWrap?.remove(); vialWrap = vialCv = vialPctEl = null; vialFrames = 0;
  };
  const stepVial = now => {
    vialRaf = 0;
    if (!vialCtl || !vialWrap || vialWrap.hidden || doc.hidden) return;
    const minGap = s.perfMode === "eco" ? 80 : 30;
    if (vialFrames === 0 || now - vialLast >= minGap) {
      const dt = vialLast ? Math.min(0.08, Math.max(0.008, (now - vialLast) / 1000)) : 0.016;
      vialLast = now;
      try { vialCtl.step(dt); if (vialCv) vialCv.dataset.frames = String(++vialFrames); } catch {}
    }
    if (!still() && (!s.batterySaver || doc.hasFocus())) vialRaf = win.requestAnimationFrame?.(stepVial) ?? 0;
  };
  const syncVial = blocked => {
    const vm = typeof t3PrismVialCore !== "undefined" ? t3PrismVialCore : globalThis.__agPrismVialCore;
    if (!s.vialMode || blocked || !vm?.mountPhysicalWaterVial) { if (vialWrap) dropVial(); return; }
    if (!vialWrap) {
      vialWrap = el("div","t3e-vial-wrap");
      vialWrap.setAttribute("role","status");
      vialWrap.setAttribute("aria-label", t("Context vial","上下文液态水瓶"));
      vialCv = el("canvas","t3e-vial-canvas"); vialCv.width = 96; vialCv.height = 220;
      vialPctEl = el("span","t3e-vial-pct","—");
      vialWrap.append(vialCv, vialPctEl);
      vialWrap.addEventListener("click", () => { try { vialCtl?.agitate?.(1.8); if (!vialRaf) vialRaf = win.requestAnimationFrame?.(stepVial) ?? 0; } catch {} });
      doc.body.append(vialWrap);
      try {
        vialCtl = vm.mountPhysicalWaterVial(vialCv, {
          doc, win, reduceMotion: still(),
          getState: () => {
            const pct = readContextPct();
            return { fill: pct === null ? 0.08 : Math.max(0.06, Math.min(0.95, pct / 100)), isDark: doc.documentElement.classList.contains("dark"), streaming: wasWorking, reduceMotion: still() };
          },
        });
      } catch { vialCtl = null; }
      vialCv.dataset.frames = "0";
      vialCv.dataset.backend = vialCtl?.getDebugState?.().rendererMode || "2d";
    }
    const pctNow = readContextPct();
    if (vialPctEl) vialPctEl.textContent = pctNow === null ? "—" : Math.round(pctNow) + "%";
    const tvVis = tavernWrap && !tavernWrap.hidden;
    const tvW = tvVis ? Math.round(tavernWrap.getBoundingClientRect().width || 320) : 0;
    vialWrap.style.right = tvVis ? (tvW + 24) + "px" : "16px";
    vialWrap.style.bottom = "16px";
    vialWrap.hidden = false;
    if (!vialRaf && vialCtl) vialRaf = win.requestAnimationFrame?.(stepVial) ?? 0;
  };
  const ensureBasket = () => {
    const fac = (typeof t3PrismAnnotationBasket !== "undefined" ? t3PrismAnnotationBasket?.createAnnotationBasket : null) || globalThis.__agPrismAnnotationBasketFactory;
    if (!basketInst && typeof fac === "function") {
      try { basketInst = win.__agPrismAnnotationBasket || fac({ win, doc }); basketInst.acquire("t3-prism"); } catch { basketInst = null; }
    }
    const form = doc.querySelector("[data-chat-composer-form]");
    if (form && form.getAttribute("data-testid") !== "agent-input-box") form.setAttribute("data-testid","agent-input-box");
    return basketInst;
  };
  const syncBasket = () => {
    if (!s.annotationBasket) {
      if (basketInst) { try { basketInst.release("t3-prism"); } catch {} basketInst = null; }
      return;
    }
    ensureBasket();
  };
  const dropPlaque = () => {
    try { plaqueCtl?.unmount?.(); } catch {}
    plaqueCtl = null;
  };
  const syncPlaque = blocked => {
    const pm = typeof t3PrismHomePlaque !== "undefined" ? t3PrismHomePlaque : globalThis.__agPrismWpHomePlaque;
    const dnaMod = typeof t3PrismOpticsDna !== "undefined" ? t3PrismOpticsDna : globalThis.__agPrismWpOpticsDna;
    const isHome = Boolean(doc.querySelector(".t3e-nc-hero-title,[data-t3e-new-chat-hero]") || /^\/(?:draft\/|$)/.test(t3RoutePath(win)));
    if (!s.homePlaque || !hasAnyWall() || blocked || !isHome || !pm?.createHomePlaqueController) { if (plaqueCtl) dropPlaque(); return; }
    const sbW = Math.round(doc.querySelector("[data-app-sidebar]")?.getBoundingClientRect?.().width || 256);
    doc.documentElement.style?.setProperty?.("--t3e-plaque-left", (sbW + 18) + "px");
    if (!plaqueCtl) {
      try {
        plaqueCtl = pm.createHomePlaqueController({
          win, doc, markNoTrOwned: n => n, isDestroyed: () => false,
          isEnabled: () => Boolean(s.homePlaque && hasAnyWall()),
          isBrowserHoleActive: () => false,
          getStateRef: () => ({ enabled: true, language: curLang(), admireActive: admireRt.admireActive, syncLightDarkSlot: false, slots: {}, library: { recent: [] } }),
          getActiveSlotKey: () => "home",
          getActiveSlot: () => ({ source: s.shaderWorld !== "off" ? { kind: "builtin", presetId: s.shaderWorld } : { kind: "local", path: s.wallVideo ? "video-wallpaper" : s.workshop ? (sceneInfo || "workshop") : "custom-wallpaper" }, advanced: { homePlaque: true } }),
          getThemeProfile: () => ({ accentRgb: readThemeAccentRgb(), isLight: !doc.documentElement.classList.contains("dark") }),
          getDnaData: () => { try { return dnaMod?.buildFallbackDna?.(readThemeAccentRgb(), !doc.documentElement.classList.contains("dark")) || null; } catch { return null; } },
          getLayoutMetrics: () => ({ scene: "home", plaqueLeft: sbW + 18 }),
          onSelectSwatch: () => {},
          onSetPeek: on => { admireRt.state.enabled = hasAnyWall(); admireCtl?.setAdmire?.(Boolean(on)); },
          onDismissPersist: () => save("homePlaque", false),
        });
      } catch { plaqueCtl = null; }
    }
    try { plaqueCtl?.sync?.(); } catch {}
  };
  const syncParityExtras = blocked => {
    syncBatteryGuard();
    syncTildeGuard();
    syncInkFade();
    syncEffortMemory();
    syncVial(blocked);
    syncBasket();
    syncPlaque(blocked);
    admireRt.state.enabled = hasAnyWall();
    if (!hasAnyWall() && admireRt.admireActive) admireCtl?.setAdmire?.(false);
    const idleSaver = s.batterySaver && (doc.hidden || !doc.hasFocus() || Date.now() - lastActivityAt > 20000 || Boolean(batteryCtl?.getState?.().saving));
    orb.hidden = !(s.auroraOrb === "on" && !blocked);
    orb.setAttribute("data-paused", idleSaver || still() ? "1" : "0");
    const sc = doc.querySelector(".messages-timeline-scroll");
    scrollBox.hidden = !(s.scrollButtons && !blocked && sc && sc.scrollHeight > sc.clientHeight + 240);
    if (!scrollBox.hidden) {
      const tvVis = tavernWrap && !tavernWrap.hidden;
      scrollBox.style.bottom = tvVis ? Math.round((tavernWrap.getBoundingClientRect().height || 220) + 34) + "px" : "118px";
    }
    if (s.batterySaver && idleSaver && snowCanvas) dropSnow();
  };

  apply();
  const onStorage=e=>{ if (e.key === T3_EXTRA_KEY) { dropScene(); load(); apply(); tick(); } };
  const onPrefsMounted = () => { try { drawPrefs(); } catch {} };
  win.addEventListener("t3e-prism-prefs-mounted", onPrefsMounted);
  win.addEventListener("storage",onStorage);
  win.addEventListener("hashchange",tick);
  const timer = win.setInterval(tick,400);
  if (typeof win.fetch === "function") {
    updTimers.push(win.setTimeout(() => { if (!doc.hidden) fetchUpdateInfo(false, !s.updateCheck); }, 10000));
    updTimers.push(win.setInterval(() => { if (!doc.hidden) fetchUpdateInfo(false, true); }, 60000));
  }
  tick();
  return { tick, stop:() => { win.clearInterval(timer); for (const ut of updTimers) { win.clearTimeout?.(ut); win.clearInterval?.(ut); } updTimers = []; win.removeEventListener("t3e-prism-prefs-mounted", onPrefsMounted); win.removeEventListener("storage",onStorage); win.removeEventListener("hashchange",tick); tlGuard?.destroy?.(); stopDecor(); dropGlow(); dropCaret(); quote.remove(); dropVideo(); pop.remove(); translate.remove(); enhance.remove(); ideas.remove(); keys.remove(); keysButton.remove(); anno.remove(); annoBtn.remove(); lfv.remove(); dock.remove(); dockTab.remove(); orb.remove(); guardPill.remove(); ctxMenu.remove(); scrollBox.remove(); dropGlyphRipple(); rippleCv.remove(); doc.removeEventListener("keydown",onKey,true); doc.removeEventListener("contextmenu",onCtx,true); doc.removeEventListener("click",onEffortClick,true); doc.removeEventListener("pointerdown",noteActivity,true); doc.removeEventListener("keydown",noteActivity,true); base.remove(); custom.remove(); wall.remove(); dropRimCtl(); dropCrystal(); crystalCv.remove(); dropShaderWorld(); motionBind?.unbind?.(); motionBind = null; dropSnow(); outline.remove(); stage.remove(); restore.remove();
    restoreToolVerbs();
    doc.querySelectorAll(".t3e-thought-btn,.t3e-thought-tr,.t3e-diff-bar,.t3e-lfv-open").forEach(n => n.remove());
    doc.querySelectorAll(".t3e-thought-orig-hidden").forEach(n => n.classList.remove("t3e-thought-orig-hidden"));
    scroller?.destroy?.(); focusGuard?.destroy?.();
    clearWpPrismVars(); win.removeEventListener("focus", wakeGlyphRipple);
    dropInkFade(); accentThemeMo?.disconnect?.();
    if (tildeTimer) { win.clearTimeout?.(tildeTimer); tildeTimer = 0; }
    tildeObs?.disconnect?.(); tildeObs = null;
    if (tildeActive) { const tg = typeof t3PrismTildeGuard !== "undefined" ? t3PrismTildeGuard : globalThis.__agPrismStGuard; try { tg?.destroy?.(doc); } catch {} tildeActive = false; }
    try { batteryCtl?.destroy?.(); } catch {} batteryCtl = null;
    try { admireCtl?.cleanup?.(); } catch {} admireCtl = null;
    dropVial(); dropPlaque(); if (basketInst) { try { basketInst.release("t3-prism"); } catch {} basketInst = null; }
    win.removeEventListener("t3e-prism-open-codex", onOpenCodex);
    doc.removeEventListener("keydown", onAdmKey, true); doc.removeEventListener("keyup", onAdmUp, true); doc.removeEventListener("dblclick", onAdmDbl, true); win.removeEventListener("blur", onAdmBlur);
    doc.removeEventListener("pointermove",parallax); doc.removeEventListener("pointermove",onMove); doc.removeEventListener("pointerdown",onRipple,true); doc.removeEventListener("scroll",onRipScroll,true); if (ripScrollTimer) { win.clearTimeout?.(ripScrollTimer); ripScrollTimer = 0; } for (const type of TYPING) doc.removeEventListener(type,onType,true);
    doc.removeEventListener("click",onPick,true); doc.removeEventListener("keydown",onEsc,true); doc.querySelector(".t3e-prefs-extra")?.remove(); win.__t3ePrismExtras = false; } };
}

if (typeof window !== "undefined" && typeof document !== "undefined" && window.location &&
    ["http:","https:","t3code:"].includes(window.location.protocol)) {
  try { t3StartExtras(window); } catch {}
}
