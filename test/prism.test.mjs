import test from "node:test";
import assert from "node:assert/strict";
import * as ui from "../src/usage-rings-ui.mjs";
import { groupUsageAccounts, recommendUsageAccount } from "../src/usage-by-account-ui.mjs";

test("real context totals include zero and full capacity", () => {
  for (const n of [0, 1, 123, 75000, 80100, 99500, 100000]) {
    const usage = { usedTokens: n, maxTokens: 100000 };
    const result = ui.t3ContextBreakdownFrom({ usage });
    assert.equal(result.usedTokens, n);
    assert.equal(result.slices.reduce((a, b) => a + b.tokens, 0), 100000);
    assert.ok(Math.abs(result.usedPercentage - ui.t3CompactPct(usage)) < 1e-9);
  }
  assert.equal(ui.t3CompactPct({ usedTokens: 90000 }), null);
  assert.equal(ui.t3CompactPct(null), null);
});

test("per-provider weighted throughput, tool wait, TTFT, and missing reports", () => {
  const turns = Array.from({ length: 7 }, (_, i) => ({
    id: String(i),
    status: "completed",
    providerThreadId: "p",
    startedAt: { epochMillis: 10000 * i },
    completedAt: { epochMillis: 10000 * i + (i + 1) * 1000 },
    turnTokenUsage: { usageStatus: "complete", outputTokens: 100 },
  }));
  const items = turns.map((t, i) => ({
    providerTurnId: t.id,
    type: "assistant_message",
    startedAt: { epochMillis: i * 10000 + 500 },
  }));
  items.push({ providerTurnId: "5", type: "command_execution", startedAt: 52000, completedAt: 53000 });
  turns[6].providerThreadId = "other";
  const snapshot = ui.t3Throughput(turns, items, "p");
  assert.equal(snapshot.count, 6);
  assert.equal(snapshot.recent, 20);
  assert.equal(snapshot.window, 500 / 19);
  assert.equal(snapshot.all, 30);
  assert.equal(ui.t3Throughput(turns, [], "p").all, null);
  turns[5].turnTokenUsage.usageStatus = "unavailable";
  assert.equal(ui.t3Throughput(turns, items, "p").count, 5);
  const stats = { providerTurns: turns, turnItems: items, activeProviderThreadId: "p" };
  const b = ui.t3ContextBreakdownFrom({ stats, usage: { lastInputTokens: 25, inputTokens: 200, cachedInputTokens: 120 } });
  assert.equal(b.ttftMs, 500);
  assert.equal(b.cache.scope, "step");
  assert.equal(b.cache.cachedPct, 60);
});

test("detects suspect clamped ACP usage and keeps step vs cumulative cache scope distinct", () => {
  const base = Date.parse("2026-12-31T04:00:00Z");
  assert.equal(
    ui.t3IsSuspectTurnUsage({ id: "a1" }, { inputTokens: 1894, cachedInputTokens: 1894, outputTokens: 531, reasoningTokens: 157 }, []),
    true
  );
  assert.equal(
    ui.t3IsSuspectTurnUsage(
      { id: "a2" },
      { inputTokens: 5000, cachedInputTokens: 1000, outputTokens: 469, reasoningTokens: 469 },
      [{ providerTurnId: "a2", type: "assistant_message", text: "Done." }]
    ),
    true
  );
  assert.equal(
    ui.t3IsSuspectTurnUsage(
      { id: "ok1" },
      { inputTokens: 138504, cachedInputTokens: 137688, outputTokens: 335, reasoningTokens: 13 },
      [{ providerTurnId: "ok1", type: "assistant_message", text: "Reply" }]
    ),
    false
  );

  const badTurns = [
    {
      id: "b1",
      providerThreadId: "bpt",
      status: "completed",
      startedAt: base,
      completedAt: base + 60000,
      turnTokenUsage: { usageStatus: "complete", inputTokens: 1894, cachedInputTokens: 1894, outputTokens: 531, reasoningTokens: 157, hasSubagents: false },
    },
    {
      id: "b2",
      providerThreadId: "bpt",
      status: "completed",
      startedAt: base + 70000,
      completedAt: base + 111000,
      turnTokenUsage: { usageStatus: "complete", inputTokens: 576, cachedInputTokens: 576, outputTokens: 306, reasoningTokens: 32, hasSubagents: false },
    },
  ];
  const badItems = [
    { providerTurnId: "b1", type: "assistant_message", text: "hi", startedAt: base + 2000 },
    { providerTurnId: "b2", type: "assistant_message", text: "done", startedAt: base + 72000 },
  ];
  const bb = ui.t3ContextBreakdownFrom({
    usage: { usedTokens: 58432, maxTokens: 1048576 },
    stats: { providerTurns: badTurns, turnItems: badItems, activeProviderThreadId: "bpt", runs: [{ id: "r1", status: "completed" }, { id: "r2", status: "completed" }] },
  });
  assert.equal(bb.totalTokens, null);
  assert.equal(bb.cache, null);
  assert.equal(ui.t3Throughput(badTurns, badItems, "bpt").count, 0);

  // Completed turn with usageStatus: "partial" still contributes to throughput and cumulative cache
  const partialTurns = [
    {
      id: "p1",
      providerThreadId: "ppt",
      status: "completed",
      startedAt: base,
      completedAt: base + 100000,
      turnTokenUsage: { usageStatus: "partial", inputTokens: 573387, cachedInputTokens: 405604, outputTokens: 10337, reasoningTokens: 4419, hasSubagents: false },
    },
  ];
  const partialItems = [{ providerTurnId: "p1", type: "assistant_message", text: "answer", startedAt: base + 3000 }];
  const pb = ui.t3ContextBreakdownFrom({
    usage: { usedTokens: 261698, maxTokens: 1048576 },
    stats: { providerTurns: partialTurns, turnItems: partialItems, activeProviderThreadId: "ppt" },
  });
  assert.equal(pb.totalTokens, 583724);
  assert.equal(pb.cache.scope, "cumulative");
  assert.equal(ui.t3Throughput(partialTurns, partialItems, "ppt").count, 1);
});

test("threshold crossings, compaction queue, and reset fallback", () => {
  for (const threshold of [75, 80, 85, 90]) {
    const d = (opts) => ui.t3CompactDecision({ threshold, pct: threshold, ...opts });
    assert.equal(d({}), "request");
    assert.equal(d({ latched: true }), "wait");
    assert.equal(d({ latched: true, pct: threshold - 1 }), "reset");
    assert.equal(d({ pct: null }), "wait");
    assert.equal(d({ blocked: true, manual: true }), "wait");
    assert.equal(d({ manual: true, threshold: 0, pct: null }), "request");
    assert.equal(d({ threshold: 0 }), "wait");
  }
  const bridge = { key: "A", supported: true, instanceId: "a", model: "m" };
  const selection = { providerAvailable: true, selectedModelSelection: { instanceId: "a", model: "m" } };
  assert.ok(ui.t3CanRequestCompact(bridge, selection));
  assert.equal(ui.t3CanRequestCompact({ ...bridge, instanceId: "b" }, selection), false);

  const runs = [{ status: "queued", userMessageId: "x" }];
  assert.ok(ui.t3CompactQueued({ runs, messages: [{ id: "x", text: " /compact " }] }));
  assert.ok(!ui.t3CompactQueued({ runs, messages: [{ id: "y", text: "/compact" }] }));

  const now = 1000000;
  assert.equal(ui.t3PickUsageLimitResetAt([{ usedPercent: 100, resetsAt: now + 5000 }, { usedPercent: 99, resetsAt: now + 9000 }], now), now + 9000);
  assert.equal(ui.t3PickUsageLimitResetAt([{ usedPercent: 30, resetsAt: now + 4000 }], now), now + 4000);
  assert.equal(ui.t3PickUsageLimitResetAt([{ usedPercent: 30, resetsAt: now + 4000 }, { usedPercent: 40, resetsAt: now + 8000 }], now), null);
});

test("multi-pool dual rings, initialFocus:false popovers, and live duration preference", () => {
  const values = new Map();
  const React = {
    createContext: () => ({}),
    useContext: (k) => values.get(k),
    useMemo: (f) => f(),
    useState: (v) => [v === false ? true : v, () => {}],
    useRef: () => ({ current: null }),
    useCallback: (f) => f,
    useEffect: () => {},
    useLayoutEffect: (f) => f(),
    memo: (f) => f,
  };
  const jsx = (type, props) => ({ type, props });
  const noop = () => null;
  const host = {
    React,
    jsx,
    jsxs: jsx,
    Fragment: "fragment",
    useLocale: () => "en",
    useFormatMessage: () => (s) => s,
    useMinuteNow: () => "2026-12-31T04:00",
    useI18n: noop,
    formatCompactTokens: String,
    resolveAccountLimits: noop,
    getLimitsUnavailable: noop,
    getWindowLeftPct: (w) => 100 - w.usedPercent,
    Popover: "popover",
    PopoverPopup: "popup",
    PopoverTrigger: "trigger",
    DetailsSection: "section",
  };
  const rt = ui.createUsageRingsRuntime(host);
  const agWindows = [
    { id: "gemini-5h", kind: "session", label: "Session", usedPercent: 32, windowDurationMins: 300, resetsAt: Date.now() + 3600000 },
    { id: "gemini-weekly", kind: "weekly", label: "Weekly", usedPercent: 65, windowDurationMins: 10080, resetsAt: Date.now() + 86400000 },
    { id: "3p-5h", kind: "session", label: "Claude and GPT session", usedPercent: 0, windowDurationMins: 300 },
    { id: "3p-weekly", kind: "weekly", label: "Claude and GPT weekly", usedPercent: 0, windowDurationMins: 10080 },
  ];
  values.set(rt.T3RingsCtx, { providers: [{ instanceId: "antigravity", usageLimits: { windows: agWindows } }] });
  const qTree = rt.T3ComposerQuotaRing({ providerInstanceId: "antigravity", activeModel: "gemini-pro-orchestrator-neon" });
  assert.equal(qTree.props.children[1].props.initialFocus, false);
  const qCard = qTree.props.children[1].props.children.props;
  assert.equal(qCard.paired.length, 2);
  assert.equal(qCard.paired[0].kind, "dual");
  assert.equal(qCard.paired[1].kind, "dual");
  assert.equal(qCard.activeQuota.key, "gemini-5h:gemini-weekly");

  values.set(rt.T3ContextWindowCtx, { usedTokens: 1000, maxTokens: 10000, durationMs: 5000 });
  values.set(rt.T3ThreadStatsCtx, {
    providerTurns: [{ id: "live1", status: "running", startedAt: Date.now() - 120000, completedAt: null }],
    turnItems: [],
  });
  const [speed, context] = rt.T3ComposerContextRing().props.children;
  assert.equal(speed.type(speed.props).props.children[1].props.initialFocus, false);
  assert.equal(context.props.children[1].props.initialFocus, false);
  const cardBody = context.props.children[1].props.children;
  assert.doesNotMatch(JSON.stringify(cardBody.type(cardBody.props)), /5s|5 秒/);
});

test("/usage account grouping and recommendation with numeric epoch resetsAt", () => {
  const now = 1_700_000_000_000;
  const presentations = new Map([
    [
      "env1",
      {
        entry: { target: { label: "Local" } },
        serverConfig: {
          providers: [
            {
              instanceId: "c1",
              driver: "codex",
              enabled: true,
              usageLimits: {
                windows: [
                  { id: "session", kind: "session", label: "5h", windowDurationMins: 300, usedPercent: 20, resetsAt: now + 3600000 },
                  { id: "weekly", kind: "weekly", label: "7d", windowDurationMins: 10080, usedPercent: 40, resetsAt: now + 86400000 },
                ],
              },
            },
            {
              instanceId: "c2",
              driver: "codex",
              enabled: true,
              usageLimits: {
                windows: [
                  { id: "session", kind: "session", label: "5h", windowDurationMins: 300, usedPercent: 10, resetsAt: now + 3600000 },
                  { id: "weekly", kind: "weekly", label: "7d", windowDurationMins: 10080, usedPercent: 10, resetsAt: now + 43200000 },
                ],
              },
            },
          ],
        },
      },
    ],
  ]);
  const groups = groupUsageAccounts(presentations, (p) => p.instanceId);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].accounts.length, 2);
  assert.equal(recommendUsageAccount(groups[0].accounts, now)?.name, "c2");
});

test("zero snapshots, active context, compaction and missing reports", () => {
  const usage={usedTokens:0,maxTokens:1000000};
  const stats={activeProviderThreadId:"a",providerTurns:[
    {id:"other",providerThreadId:"b",tokenUsage:{usedTokens:9999}},
    {id:"a1",providerThreadId:"a",tokenUsage:{usedTokens:105,updatedAt:30}}],
    turnItems:[{type:"assistant_message",text:"Hello",ordinal:1,providerThreadId:"a"}]};
  const read=()=>ui.t3ContextBreakdownFrom({stats,usage});
  assert.equal(read().usedTokens,105);
  stats.turnItems.push({type:"compaction",status:"completed",completedAt:40,ordinal:2,afterTokenCount:73});
  assert.equal(read().usedTokens,73);
  stats.turnItems.push({type:"user_message",text:"hello again",ordinal:3});
  assert.ok(read().usedTokens>0 && read().usedTokens<73);
  assert.equal(read().source,"estimated");
  assert.equal(read().reserveTokens,0);
  stats.providerTurns[1].tokenUsage={usedTokens:215,updatedAt:44};
  assert.equal(read().usedTokens,215);
  assert.equal(read().totalTokens,null);
  stats.turnItems=[]; stats.providerTurns=[];
  stats.messages=[{id:"u",role:"user",text:"Some input",providerThreadId:"a"}];
  assert.ok(read().usedTokens>0);
  stats.messages=[]; stats.runs=[{id:"r",status:"running"}];
  assert.equal(read().unknown,true);
});
test("queue, rollback, commands and repeated user ids do not inflate turns",()=>{
  const runs=[{id:"r",status:"completed"},{id:"q",status:"queued"},{id:"b",status:"rolled_back"}];
  const messages=["u","u","q","b","c"].map(id=>({role:"user",id,runId:id==="u"?"r":id,text:id==="c"?"/compact instructions":"x"}));
  const stats={runs,messages,turnItems:[{type:"command_execution",runId:"b"}]};
  const b=ui.t3ContextBreakdownFrom({stats});
  assert.equal(b.turns,1);
  assert.equal(b.toolSteps,0);
});

test("compaction without ordinals discards old content and stale snapshots", () => {
  const stats = {turnItems:[
    {type:"user_message",text:"old input".repeat(1000)},
    {type:"compaction",status:"completed",completedAt:200,afterTokenCount:120}
  ]};
  const usage = {usedTokens:999,maxTokens:1000,updatedAt:100};
  const read = () => ui.t3ContextBreakdownFrom({stats,usage});
  assert.equal(read().usedTokens,120);
  stats.turnItems.push({type:"assistant_message",text:"now"});
  assert.ok(read().usedTokens < 10);
  usage.usedTokens = 1024;
  usage.updatedAt = 210;
  usage.autoCompactThreshold = 800;
  assert.equal(read().usedTokens,1024);
  assert.equal(read().reserveTokens,0);
  assert.equal(read().remainingTokens,0);
});
