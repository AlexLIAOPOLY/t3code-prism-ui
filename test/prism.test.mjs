import test from "node:test";
import assert from "node:assert/strict";
import * as ui from "../src/usage-rings-ui.mjs";
import { groupUsageAccounts, recommendUsageAccount, summarizeUsageGroup } from "../src/usage-by-account-ui.mjs";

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
  assert.equal(read().usedTokens,null);
  assert.equal(read().source,"pending");
  assert.equal(read().reserveTokens,0);
  stats.providerTurns[1].tokenUsage={usedTokens:215,updatedAt:44};
  assert.equal(read().usedTokens,215);
  assert.equal(read().totalTokens,null);
  stats.turnItems=[]; stats.providerTurns=[];
  stats.messages=[{id:"u",role:"user",text:"Some input",providerThreadId:"a"}];
  assert.equal(read().usedPercentage,null);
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
  assert.equal(read().usedTokens,null);
  usage.usedTokens = 1024;
  usage.updatedAt = 210;
  usage.autoCompactThreshold = 800;
  assert.equal(read().usedTokens,1024);
  assert.equal(read().reserveTokens,0);
  assert.equal(read().remainingTokens,null);
  assert.equal(read().usedPercentage,null);
});

test("measured window, deduplicated reports, missing limits and timing isolation", () => {
  const turn = {id:"a",providerThreadId:"p",status:"completed",startedAt:1000,completedAt:3000,
    turnTokenUsage:{usageStatus:"complete",inputTokens:600,cachedInputTokens:450,outputTokens:100}};
  const stats={activeProviderThreadId:"p",providerTurns:[turn,turn],
    turnItems:[{type:"assistant_message",text:"x".repeat(5000),providerTurnId:"a",startedAt:1500}]};
  const usage={usedTokens:700,maxTokens:1000,autoCompactThreshold:900};
  const b=ui.t3ContextBreakdownFrom({usage,stats});
  assert.equal(b.totalTokens,700);
  const byKey = Object.fromEntries(b.slices.map(s=>[s.key, s.tokens]));
  const usedSum = b.slices.filter(s=>s.key!=="reserve"&&s.key!=="free").reduce((a,s)=>a+s.tokens,0);
  assert.equal(usedSum, 700);
  assert.equal(byKey.used,700);
  assert.equal(byKey.reserve, 100);
  assert.equal(byKey.free, 200);
  assert.equal(b.slices.reduce((a,s)=>a+s.tokens,0), 1000);
  assert.equal(b.cache.cachedPct,75);
  assert.equal(ui.t3Throughput(stats.providerTurns,stats.turnItems,"p").count,1);
  assert.equal(ui.t3ContextBreakdownFrom({stats,usage:{...usage,providerThreadId:"q"}}).usedTokens,null);
  assert.equal(ui.t3ContextBreakdownFrom({stats,usage:{usedTokens:700},ringsCtx:{activeModel:"gpt"}}).usedPercentage,null);
  stats.providerTurns.push({id:"b",startedAt:4000,providerThreadId:"p"});
  stats.turnItems.push({type:"command_execution",providerTurnId:"b",startedAt:4500});
  assert.equal(ui.t3ContextBreakdownFrom({stats,usage}).ttftMs,null);
});

test("cost label has no estimate markers and expired details windows are filtered", () => {
  const values = new Map();
  const React = { createContext: () => ({}), useContext: (k) => values.get(k), useMemo: (f) => f(),
    useState: (v) => [v === false ? true : v, () => {}], useRef: () => ({ current: null }), useCallback: (f) => f,
    useEffect: () => {}, useLayoutEffect: (f) => f(), memo: (f) => f };
  const jsx = (type, props) => ({ type, props });
  const noop = () => null;
  const host = { React, jsx, jsxs: jsx, Fragment: "fragment", useLocale: () => "en-US", useFormatMessage: () => (s) => s,
    useMinuteNow: () => "2026-12-31T08:00", useI18n: noop, formatCompactTokens: String,
    resolveAccountLimits: noop, getLimitsUnavailable: noop, getWindowLeftPct: (w) => 100 - w.usedPercent,
    Popover: "popover", PopoverPopup: "popup", PopoverTrigger: "trigger", DetailsSection: "section",
    DetailsRow: "row", Link: "link", Tooltip: "tooltip", TooltipTrigger: "tt", TooltipPopup: "tp",
    useSettingsSelector: () => "relative", timestampFormatSelector: null };
  const rt = ui.createUsageRingsRuntime(host);
  const usage = {
    usedTokens: 1400,
    maxTokens: 10000,
    cost: { amount: 1.25, currency: "USD" },
  };
  values.set(rt.T3RingsCtx, { providerInstanceId: "custom", providers: [] });
  values.set(rt.T3ContextWindowCtx, usage);
  values.set(rt.T3ThreadStatsCtx, { providerTurns: [], turnItems: [] });
  const card = rt.T3ContextPopoverCard({ usage, loc: "en-US", control: null });
  const cardJson = JSON.stringify(card);
  assert.match(cardJson, /"Cost"/);
  assert.doesNotMatch(cardJson, /≈|\best\.|t3e-ctxwin-badge|Estimated cost|费用估算/i);

  assert.match(cardJson,/t3e-ctxwin-bar/);
  assert.doesNotMatch(cardJson,/t3e-ctxwin-grid/);
  const expiredOnly = rt.T3DetailsUsageRings({
    providerInstanceId: "codex",
    providers: [{
      instanceId: "codex",
      usageLimits: {
        windows: [{ id: "5h", kind: "session", label: "5h", windowDurationMins: 300, usedPercent: 50, resetsAt: Date.now() - 1000 }],
      },
    }],
    sources: [],
  });
  assert.equal(expiredOnly, null);
});


test("measured partitions never invent system costs or count deferred tools as used", () => {
  const usage = {usedTokens:700,maxTokens:1000};
  const read = (extra={},autoCompactPct=0) => ui.t3ContextBreakdownFrom({usage:{...usage,...extra},autoCompactPct});
  const counts = b => Object.fromEntries(b.slices.map(s=>[s.key,s.tokens]));
  assert.deepEqual(counts(read()),{used:700,free:300});
  assert.deepEqual(counts(read({inputTokens:600,cachedInputTokens:200,outputTokens:100})),{new:400,cached:200,output:100,free:300});
  assert.deepEqual(counts(read({inputTokens:600,outputTokens:90})),{used:700,free:300});
  assert.deepEqual(counts(read({lastInputTokens:700,lastCachedInputTokens:500})),{new:200,cached:500,free:300});
  const split = counts(read({inputTokens:600,outputTokens:100,reasoningOutputTokens:25}));
  assert.deepEqual(split,{input:600,output:75,reasoning:25,free:300});
  assert.deepEqual(counts(read({inputTokens:600,outputTokens:100,reasoningOutputTokens:100})),{input:600,output:100,free:300});
  const full = read({contextBreakdown:{messages:500,skills:100,mcpDeferred:800}});
  assert.deepEqual(counts(full),{messages:500,skills:100,other:100,free:300});
  assert.equal(full.deferred[0].pct,null);
  assert.deepEqual(counts(read({contextBreakdown:{messages:809200}})),{used:700,free:300});
  assert.deepEqual(counts(read({autoCompactThreshold:900},80)),{used:700,reserve:200,free:100});
  assert.deepEqual(counts(read({autoCompactThreshold:750},80)),{used:700,reserve:250,free:50});
  assert.deepEqual(counts(read({usedTokens:950},80)),{used:950,reserve:50,free:0});
  assert.deepEqual(counts(read({maxTokens:null},80)),{used:700});
});

test("activity is scoped, deduplicated and excludes bodies and retired work", () => {
  const stats = {activeProviderThreadId:"p", turnItems:[
    {type:"command_execution",input:"cat CLAUDE.md"},
    {type:"compaction",status:"completed",completedAt:10},
    {id:"1",type:"command_execution",input:"cat AGENTS.md",output:"private body"},
    {id:"1",type:"command_execution",input:"cat AGENTS.md"},
    {type:"dynamic_tool",toolName:"read_skill",input:{path:"/skills/demo/SKILL.md"}},
    {type:"mcp_tool_call",toolName:"docs",input:"private body"},
    {type:"dynamic_tool",toolName:"mcp__docs"},
    {type:"subagent",prompt:"private body"},
    {type:"user_message",text:"private body"},
    {type:"assistant_message",text:"private body"},
    {type:"command_execution",providerThreadId:"old"},
    {type:"command_execution",runId:"back"},
  ],runs:[{id:"back",status:"rolled_back"}]};
  const b=ui.t3ContextBreakdownFrom({usage:{usedTokens:99,updatedAt:20},stats,includeActivity:true});
  assert.deepEqual(Object.fromEntries(b.groups.map(g=>[g.key,g.count])),{messages:2,rules:1,skills:1,mcp:2,subagents:1});
  assert.doesNotMatch(JSON.stringify(b.groups),/private body|CLAUDE.md|\/skills\//);
  assert.equal(ui.t3ContextBreakdownFrom({stats,usage:{modelId:"old",usedTokens:123,updatedAt:20},ringsCtx:{activeModel:"new"}}).usedTokens,null);
});

test("Workshop media stays isolated and starts disabled", async () => {
  assert.equal(ui.t3ExtraSettings("{}").island,"off");
  assert.equal(ui.t3ExtraSettings("{}").workshop,false);
  assert.equal(ui.t3ExtraSettings('{"island":"large"}').island,"large");
  assert.equal(ui.t3ExtraSettings('{"island":"unknown"}').island,"off");
  await assert.rejects(ui.t3ReadWorkshop([{name:"project.json",text:async()=>'{"type":"web","file":"https://example.invalid"}'}],{}));
  const file=Object.assign(new Blob(["sample"]),{name:"wall.mp4"});
  const d=await ui.t3ReadWorkshop([{name:"project.json",text:async()=>'{"file":"wall.mp4"}'},file],{});
  assert.equal(d.video,file);
});
test("PKGV boundaries and TEX BC1, compressed RGBA and invalid data", async () => {
  const ints=(...n)=>new Uint32Array(n);
  const make=(k,offset)=>new Blob([ints(8),"PKGV0001",ints(1,k.length),k,ints(offset,3),"abc"]);
  const entries=await ui.t3ScenePackage(make("scene.json",0));
  assert.equal(await entries.get("scene.json").text(),"abc");
  await assert.rejects(ui.t3ScenePackage(make("../hidden",0)));
  await assert.rejects(ui.t3ScenePackage(make("x",1)));
  const mip=async (format,w,data,compressed=0)=>ui.t3SceneTexture(await new Blob([
    "TEXV0005\0TEXI0001\0",ints(format,0,w,w,w,w,0),"TEXB0002\0",ints(1,1,w,w,compressed,4*w*w,data.length),Uint8Array.from(data)
  ]).arrayBuffer());
  assert.deepEqual([...(await mip(7,4,[0,248,0,0,0,0,0,0])).rgba.slice(0,4)],[255,0,0,255]);
  assert.deepEqual([...(await mip(0,1,[64,1,2,3,255],1)).rgba],[1,2,3,255]);
  await assert.rejects(mip(0,1,[0,0,0],1));
  await assert.rejects(mip(0,99999,[1,2,3,4]));
});
test("pixel stage rotates in depth, respects palette and working state",()=>{
  const render=(angle,dark,work)=>{
    const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:f=>{ctx.frame=f.data},fillRect:()=>{}};
    ui.t3PixelIsland(ctx,angle,0,dark,work);return ctx.frame;
  };
  const frame=render(.55,false,false);
  assert.ok(frame.some(x=>x));
  for(const args of [[.95,false,false],[.55,true,false],[.55,false,true]]) assert.ok(!Buffer.from(frame).equals(Buffer.from(render(...args))));
});

test("11 languages resolver, newly ported features default off, and hero extra-pool ring", async () => {
  assert.equal(ui.T3_LANG_LIST.length, 12);
  assert.equal(ui.t3ResolveLang("zh"), "zh-CN");
  assert.equal(ui.t3ResolveLang("auto", "zh-TW"), "zh-TW");
  assert.equal(ui.t3ResolveLang("auto", "ko-KR"), "ko");
  assert.equal(ui.t3ResolveLang("auto", "pt-BR"), "pt-BR");
  assert.equal(ui.t3Greeting("Alex", "ja", new Date(2027, 0, 1, 9)), "おはようございます, Alex");
  const d = ui.t3ExtraSettings("{}");
  assert.deepEqual(
    [d.thoughtTranslate, d.annotate, d.convReorder, d.projectPartitions, d.inlineDiffEnhance, d.largeFileViewer],
    ["off", false, false, false, false, false]
  );
  assert.deepEqual(ui.t3ComputeDiffStats(["addition", "deletion", "context"]), { add: 1, del: 1 });
  assert.deepEqual(ui.t3SliceLinesWindow("a\nb\nc", 1, 2), { total: 3, start: 1, lines: ["b", "c"] });
  assert.deepEqual(ui.t3FindMatches("One\ntwo\none", "one"), [0, 2]);
  const byAccount = await import("../src/usage-by-account-ui.mjs");
  const h = (type, props, key) => ({ type, props: props ?? {}, key });
  const rt = byAccount.createUsageByAccountRuntime({
    jsx: h, originalLimits: () => null, instanceLabel: p => p.displayName ?? p.instanceId, usageProviders: {}, React: null,
  });
  const tree = rt({
    now: Date.now(),
    presentations: new Map([["e1", {
      entry: { target: { label: "Local" } },
      serverConfig: {
        providers: [{
          instanceId: "p1", driver: "custom", enabled: true, displayName: "Pool Provider",
          usageLimits: { windows: [{ id: "daily", kind: "daily", label: "Daily credits", usedPercent: 25, budget: "75 / 100" }] },
        }],
        usageLimitSources: [],
      },
    }]]),
  });
  const flat = JSON.stringify(tree);
  assert.match(flat, /75%/);
  assert.match(flat, /t3e-limits-ring/);
});

test("Settings Prism nav guards synthetic Appearance click and filters store hint & empty boxes", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  assert.match(src, /let prismNavPendingUntil = 0, selfClickingApp = false;/);
  assert.match(src, /if \(onAppearance\) prismNavPendingUntil = 0;/);
  assert.match(src, /if \(selfClickingApp\) return;/);
  assert.match(src, /const storeHint = prev1\?\.tagName === "P" \? prev1 : null;/);
  assert.match(src, /const storeTitle = storeHint \? storeHint\.previousElementSibling : prev1;/);
  assert.match(src, /for \(const boxEl of sec\.querySelectorAll\("\.t3e-prefs-box"\)\)/);
  assert.match(src, /win\.addEventListener\("t3e-prism-prefs-filter",applySettingsFilter\);/);
  assert.match(src, /win\.dispatchEvent\(new win\.Event\("t3e-prism-prefs-filter"\)\);/);
  assert.match(src, /button:is\(\[aria-current="page"\],\[data-active="true"\]\):not\(\[data-t3e-prism-nav-btn\]\)::before\{opacity:0!important\}/);
  assert.match(src, /\[data-t3e-prism-sidebar-active\] button:is\(\[aria-current="page"\],\[data-active="true"\]\):not\(\[data-t3e-prism-nav-btn\]\)\{background:transparent!important;background-image:none!important;/);
  assert.match(src, /else if \(!anno\.hidden\) \{ closeAnnotate\(\);/);
  assert.match(src, /else if \(!lfv\.hidden\) \{ closeLfv\(\);/);
});

test("t3RoutePath supports HashRouter and BrowserRouter and language-independent Settings selectors", async () => {
  const fs = await import("node:fs");
  assert.equal(ui.t3RoutePath({ location: { pathname: "/settings/appearance", hash: "" } }), "/settings/appearance");
  assert.equal(ui.t3RoutePath({ location: { pathname: "/", hash: "#/settings/appearance" } }), "/settings/appearance");
  assert.equal(ui.t3RoutePath({ location: { pathname: "/", hash: "#/usage?tab=limits" } }), "/usage");
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  assert.match(src, /\[data-settings-section="\/settings\/appearance"\]/);
  assert.match(src, /\[data-workspace-area="settings"\]/);
  assert.match(src, /win\.addEventListener\("hashchange",tick\);/);
});

test("nativeMaxTokens locks ceiling, Obsidian Prism parity defaults off, fluff-free sticky scroll-spy settings, and theme-native stats card", async () => {
  const fs = await import("node:fs");
  const locked = ui.t3ContextBreakdownFrom({ usage: { usedTokens: 442958, maxTokens: 1048576, nativeMaxTokens: 512000 } });
  assert.equal(locked.maxTokens, 512000);
  const overflow = ui.t3ContextBreakdownFrom({ usage: { usedTokens: 600000, maxTokens: 1048576, nativeMaxTokens: 512000 } });
  assert.equal(overflow.maxTokens, 1048576);
  const d = ui.t3ExtraSettings("{}");
  assert.deepEqual(
    [d.auroraOrb, d.codexFlow, d.effortMemory, d.contextMenu, d.scrollButtons, d.batterySaver, d.terminalFont],
    ["off", false, false, false, false, false, "default"]
  );
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  assert.match(src, /data-thread-details-card/);
  assert.match(src, /rawSeg !== "draft" \? rawSeg : "\*"/);
  assert.match(src, /syncPrefsValues/);
  assert.match(src, /syncExtraValues/);
  assert.match(src, /data-t3e-prism-toolbar/);
  assert.match(src, /const updateScrollSpy = \(\) =>/);
  assert.match(src, /const scrollToCat = cid =>/);
  assert.match(src, /t3e-prism-open-ai/);
  assert.match(src, /\[data-diff-file-key\]/);
  assert.doesNotMatch(src, /el\("small"/);
  assert.doesNotMatch(src, /const langBlk =/);
  assert.match(src, /--card,var\(--popover,var\(--background\)\)/);
  assert.doesNotMatch(src, /\.t3e-landing\{[^}]*radial-gradient/);
});

test("popover non-blocking guard, dimRow data-cond-hidden, liquid glass toolbar & dock, CJK font stacks, rim/glyph ripple, and full parity defaults", async () => {
  const fs = await import("node:fs");
  const d = ui.t3ExtraSettings("{}");
  assert.equal(d.accentTone, "follow");
  assert.equal(d.ambientIntensity, 100);
  assert.equal(d.darkAura, "off");
  assert.equal(d.darkAuraStyle, "prism");
  assert.equal(d.convRipple, "off");
  assert.equal(d.thoughtView, "immersive");
  assert.equal(d.permissionIconTone, "off");
  assert.equal(d.placeholderStyle, "default");
  assert.equal(d.composerRestyle, false);
  assert.equal(d.sidebarRestyle, false);
  assert.equal(d.sidebarNavFold, false);
  assert.equal(d.sidePanelVerticalTabs, false);
  assert.equal(d.ignoreReducedMotion, false);
  assert.equal(d.contextGuard, false);
  assert.equal(d.prismDockPinned, false);
  assert.equal(d.aiEnhancePreset, "concise");
  assert.deepEqual([d.uiFontCustom, d.chatFontCustom, d.codeFontCustom, d.terminalFontCustom], ["", "", "", ""]);
  const bad = ui.t3ExtraSettings(JSON.stringify({ uiFontCustom: "Arial;background:red}" }));
  assert.equal(bad.uiFontCustom, "");
  const cssRounded = ui.t3ExtraCss({ ...d, uiFont: "rounded", codeFont: "monaco", accentTone: "iris", bubble: "prism" });
  assert.match(cssRounded, /Hiragino Maru Gothic ProN/);
  assert.match(cssRounded, /--font-sans:/);
  assert.match(cssRounded, /--font-mono:Monaco/);
  assert.match(cssRounded, /--primary:#8B5CF6/);
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  assert.match(src, /\[data-slot="popover-popup"\]/);
  assert.match(src, /data-cond-hidden="1"/);
  assert.match(src, /dimRow\.dataset\.condHidden/);
  assert.doesNotMatch(src, /dimRow\.hidden =/);
  assert.match(src, /t3e-search-wrap/);
  assert.match(src, /backdrop-filter:blur\(28px\) saturate\(190%\)/);
  assert.match(src, /\.t3e-dock::after/);
  assert.match(src, /Deep sea dark/);
  assert.match(src, /t3e-rim-canvas/);
  assert.match(src, /core\.createGlyphField\(/);
  assert.match(src, /core\.createWaveField\(/);
  assert.match(src, /Export Share Card \(PNG\)/);
  assert.match(src, /Side ask \(\/btw\)/);
});

test("14 vendored real Obsidian Prism engines wired with shaderWorld, neon aura, and empty default CSS", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const d = ui.t3ExtraSettings("{}");
  assert.equal(d.shaderWorld, "off");
  assert.equal(ui.t3ExtraSettings(JSON.stringify({ shaderWorld: "obsidian-caustics" })).shaderWorld, "obsidian-caustics");
  assert.equal(ui.t3ExtraSettings(JSON.stringify({ shaderWorld: "liquid-mica" })).shaderWorld, "liquid-mica");
  assert.equal(ui.t3ExtraSettings(JSON.stringify({ shaderWorld: "invalid-world" })).shaderWorld, "off");
  assert.equal(ui.t3ExtraSettings(JSON.stringify({ darkAuraStyle: "neon" })).darkAuraStyle, "neon");
  assert.equal(ui.t3ExtraCss(ui.T3_EXTRA_DEFAULTS), "");
  const vendorDir = new URL("../vendor/obsidian-prism", import.meta.url).pathname;
  const expectedFiles = [
    "dual-mascot-rig.js", "ripple-core.js", "smooth-caret.js", "middle-autoscroll.js", "strict-input-focus.js",
    "prism-rim-canvas.js", "motion-engine.js", "conv-aura.js", "crystal-prism-core.js",
    "tavern-atlas-data.js", "octopath-stage-webgl.js", "master-shaders.js", "wallpaper-procedural.js", "context-menu-share-card.js",
  ];
  for (const f of expectedFiles) {
    assert.ok(fs.existsSync(path.join(vendorDir, f)), `missing vendored module: ${f}`);
  }
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  for (const sym of [
    "t3PrismRim", "t3PrismMotion", "t3PrismConvAura", "t3PrismCrystal",
    "t3PrismStageWebGL", "t3PrismMasterShaders", "t3PrismProceduralWp", "t3PrismShareCard",
    "createPrismRimCanvasController", "mountCrystalPrismBar", "createMasterShaderRenderer",
    "renderBuiltinWorld", "openShareCardModal", "ag-cs-prism-rim-cv", "prefer2D: false", "if (rm) return;",
  ]) {
    assert.ok(src.includes(sym), `missing real engine wiring: ${sym}`);
  }
  const installer = fs.readFileSync(new URL("../scripts/install-overlay.mjs", import.meta.url), "utf8");
  for (const f of expectedFiles) {
    assert.ok(installer.includes(f), `missing installer vendor entry: ${f}`);
  }
  assert.ok(installer.includes("t3PrismTavernAtlas"));
});

test("31 vendored Obsidian Prism engines and deep local T3 theme fusion", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const d = ui.t3ExtraSettings("{}");
  assert.equal(d.singleTildeGuard, false);
  assert.equal(ui.t3ExtraSettings(JSON.stringify({ singleTildeGuard: true })).singleTildeGuard, true);
  assert.equal(ui.t3ExtraCss(ui.T3_EXTRA_DEFAULTS), "");
  const vendorDir = new URL("../vendor/obsidian-prism", import.meta.url).pathname;
  const expectedFiles = [
    "inline-diff-syntax.js", "tool-step-verbs.js", "reduced-motion-guard.js",
    "mascot-winter-decor.js", "mascot-bond-i18n.js", "mascot-bond-core.js", "mascot-codex-ui.js",
    "mascot-hop-transition.js", "dual-mascot-rig.js", "ripple-core.js", "smooth-caret.js",
    "middle-autoscroll.js", "strict-input-focus.js", "optics-color.js", "prism-rim-canvas.js",
    "motion-engine.js", "conv-aura.js", "crystal-prism-core.js", "tavern-atlas-data.js",
    "octopath-stage-webgl.js", "master-shaders.js", "wallpaper-procedural.js",
    "context-menu-i18n.js", "context-menu-share-card.js",
    "markdown-single-tilde-guard.js", "battery-power-guard.js", "wallpaper-admire.js",
    "optics-dna.js", "home-plaque.js", "vial-core.js", "annotation-basket.js",
  ];
  for (const f of expectedFiles) {
    assert.ok(fs.existsSync(path.join(vendorDir, f)), `missing vendored module: ${f}`);
  }
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  for (const sym of [
    "t3PrismWinterDecor", "t3PrismBondI18n", "t3PrismBondCore", "t3PrismCodexUi",
    "t3PrismMascotHop", "t3PrismOpticsColor", "t3PrismCtxMenuI18n",
    "t3PrismTildeGuard", "t3PrismBatteryGuard", "t3PrismWpAdmire",
    "readThemeAccentRgb", "--app-theme-accent", ".t3e-tavern-wrap::after", ".t3e-keys-panel::after",
    "--ag-prism-bg-canvas", "--ag-wp-prism-0", "ag-prism-wp-vars-updated",
    "t3e-keys-veil", "t3e-prism-landing-sync", "t3e-thought-orig-hidden", "restoredEffortFor",
    "data-ag-wp-admire", "t3e-ink-0", "t3e-prism-open-codex",
    "t3PrismOpticsDna", "t3PrismHomePlaque", "t3PrismVialCore", "t3PrismAnnotationBasket",
    "data-chat-composer-main-surface", "data-composer-permissions-trigger", "pointer-events-none.select-none",
  ]) {
    assert.ok(src.includes(sym), `missing parity/fusion marker: ${sym}`);
  }
  const bad = ui.t3ExtraSettings(JSON.stringify({ compactThreshold: 999, perfMode: "invalid" }));
  assert.equal(bad.compactThreshold, 80);
  assert.equal(bad.perfMode, "balanced");
  const ok = ui.t3ExtraSettings(JSON.stringify({ vialMode: true, annotationBasket: true, homePlaque: true, compactThreshold: 70, perfMode: "eco" }));
  assert.deepEqual([ok.vialMode, ok.annotationBasket, ok.homePlaque, ok.compactThreshold, ok.perfMode], [true, true, true, 70, "eco"]);
  const composerCss = ui.t3ExtraCss({ ...d, corners: "round", composerRestyle: true, placeholderStyle: "studio", permissionIconTone: "duotone" });
  assert.match(composerCss, /\[data-chat-composer-main-surface\]/);
  assert.match(composerCss, /\[data-composer-permissions-trigger\]/);
  assert.match(composerCss, /\.pointer-events-none\.select-none/);
  const tsNow = Date.now();
  const splitRes = ui.t3ContextBreakdownFrom({
    usage: { threadId: "t1", providerThreadId: "pt1", usedTokens: 10000, maxTokens: 100000, updatedAt: tsNow },
    stats: { activeProviderThreadId: "pt1", providerTurns: [{ id: "u1", providerThreadId: "pt1", tokenUsage: { usedTokens: 10000, maxTokens: 100000, lastInputTokens: 10000, lastCachedInputTokens: 8000, updatedAt: tsNow - 5000 } }] },
  });
  assert.deepEqual(splitRes.slices.map(s => s.key), ["new", "cached", "free"]);
  const installer = fs.readFileSync(new URL("../scripts/install-overlay.mjs", import.meta.url), "utf8");
  for (const f of expectedFiles) {
    assert.ok(installer.includes(f), `missing installer vendor entry: ${f}`);
  }
  assert.ok(installer.indexOf("mascot-winter-decor.js") < installer.indexOf("dual-mascot-rig.js"));
  assert.ok(installer.indexOf("mascot-bond-core.js") < installer.indexOf("dual-mascot-rig.js"));
  assert.ok(installer.indexOf("mascot-hop-transition.js") < installer.indexOf("dual-mascot-rig.js"));
  assert.ok(installer.indexOf("optics-color.js") < installer.indexOf("prism-rim-canvas.js"));
  assert.ok(installer.indexOf("optics-color.js") < installer.indexOf("optics-dna.js"));
  assert.ok(installer.indexOf("optics-dna.js") < installer.indexOf("home-plaque.js"));
  assert.ok(installer.indexOf("context-menu-i18n.js") < installer.indexOf("context-menu-share-card.js"));
  // Runtime TDZ boot/stop smoke check for t3StartExtras
  const mkEl = (tag) => {
    const attrs = new Map();
    return {
      tagName: String(tag).toUpperCase(), style: { setProperty(){}, removeProperty(){} }, dataset: {},
      classList: { add(){}, remove(){}, contains:()=>false, toggle(){} },
      children: [], childElementCount: 0, textContent: "", hidden: false,
      setAttribute(k,v){ attrs.set(k,String(v)); }, getAttribute(k){ return attrs.get(k) ?? null; },
      removeAttribute(k){ attrs.delete(k); }, hasAttribute(k){ return attrs.has(k); },
      append(...ns){ this.children.push(...ns); this.childElementCount=this.children.length; }, appendChild(n){ this.append(n); return n; },
      prepend(){}, replaceChildren(...ns){ this.children=[...ns]; this.childElementCount=this.children.length; },
      remove(){}, addEventListener(){}, removeEventListener(){}, querySelector:()=>null, querySelectorAll:()=>[],
      closest:()=>null, contains:()=>false, getBoundingClientRect:()=>({left:0,top:0,right:0,bottom:0,width:0,height:0}),
      getContext:()=>null, focus(){}, click(){},
    };
  };
  const head = mkEl("head"), body = mkEl("body"), de = mkEl("html");
  const doc = { head, body, documentElement: de, hidden: false, activeElement: body, hasFocus:()=>true, createElement: mkEl, createTextNode: t=>({nodeType:3,textContent:t}), querySelector:()=>null, querySelectorAll:()=>[], getElementById:()=>null, addEventListener(){}, removeEventListener(){}, createRange:()=>({setStart(){},setEnd(){}}) };
  const ls = new Map([["t3e-prism-extras", JSON.stringify({ rim: true, ripple: true, singleTildeGuard: true, batterySaver: true, effortMemory: true })]]);
  const win = { document: doc, innerWidth: 1440, innerHeight: 900, devicePixelRatio: 2, location: { protocol: "http:", pathname: "/", hash: "" }, navigator: { language: "en" },
    localStorage: { getItem:k=>ls.get(k)??null, setItem:(k,v)=>ls.set(k,String(v)), removeItem:k=>ls.delete(k) },
    setInterval:()=>1, clearInterval(){}, setTimeout:()=>1, clearTimeout(){}, requestAnimationFrame:()=>1, cancelAnimationFrame(){},
    addEventListener(){}, removeEventListener(){}, dispatchEvent(){}, getComputedStyle:()=>({getPropertyValue:()=>""}), matchMedia:()=>({matches:false,addEventListener(){},removeEventListener(){}}),
    Event: class { constructor(t){ this.type=t; } }, CustomEvent: class { constructor(t,o){ this.type=t; this.detail=o?.detail; } } };
  const handle = ui.t3StartExtras(win);
  assert.ok(handle && typeof handle.stop === "function");
  handle.tick();
  assert.equal(de.getAttribute("data-ag-wp-tint"), "1");
  handle.stop();
  assert.equal(de.hasAttribute("data-ag-wp-tint"), false);
});

test("site ships every selectable theme, thumbnail and comparison asset", async () => {
  const {readFileSync} = await import("node:fs");
  const read = path => readFileSync(new URL("../docs/" + path, import.meta.url));
  const script = read("site.js").toString();
  const themes = [...script.split("const themes = [")[1].split("];")[0].matchAll(/\["([a-z0-9-]+)",/g)];
  assert.equal(new Set(themes.map(m=>m[1])).size,11);
  for (const [,name] of themes) {
    for (const suffix of ["", "-thumb"]) {
      assert.equal(read("assets/themes/" + name + suffix + ".webp").toString("ascii",8,12),"WEBP");
    }
  }
  const assets = [...script.matchAll(/(?:before|after): "(\.\/assets\/[^"]+)"/g)];
  assert.equal(assets.length,18);
  for (const [,path] of assets) assert.ok(read(path).length > 0);
  assert.doesNotMatch(read("index.html").toString(), /class="cmp-line" aria-hidden="true"/);
});

test("site ships optical motion elements and valid script", async () => {
  const { readFileSync } = await import("node:fs");
  const { execFileSync } = await import("node:child_process");
  const html = readFileSync(new URL("../docs/index.html", import.meta.url), "utf8");
  const script = readFileSync(new URL("../docs/site.js", import.meta.url), "utf8");
  for (const id of ["hero-prism-canvas", "theme-play", "cmp-gallery", "themes", "back-top", "lightbox-prev", "lightbox-next", "lightbox-count"]) {
    assert.ok(html.includes(`id="${id}"`), `missing site element: ${id}`);
  }
  assert.ok(!html.includes("read-progress"), "reading progress line stays removed per user request");
  assert.ok(!script.includes("read-progress") && !script.includes("readProgress"), "reading progress script stays removed");
  for (const marker of ['class="metrics"', 'data-count="11"', 'class="kicker"', 'data-i18n="kCmp"']) {
    assert.ok(html.includes(marker), `missing page polish marker: ${marker}`);
  }
  for (const key of ["kCmp", "kThemes", "kFeatures", "kGallery", "kDemos", "kInstall", "m1", "m4", "themeSub", "backTop", "lightboxNext"]) {
    const hits = script.split(`${key}:`).length - 1;
    assert.ok(hits >= 2, `i18n key ${key} must exist in both zh and en`);
  }
  const notFound = readFileSync(new URL("../docs/404.html", import.meta.url), "utf8");
  for (const [name, content] of [["docs/index.html", html], ["docs/site.js", script], ["docs/404.html", notFound]]) {
    assert.ok(!/[「」『』]/.test(content), `${name} must not contain corner brackets`);
  }
  const i18nKeys = new Set([
    ...[...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/data-i18n-aria="([^"]+)"/g)].map((m) => m[1]),
  ]);
  for (const key of i18nKeys) {
    const hits = script.split(`${key}:`).length - 1;
    assert.ok(hits >= 2, `HTML i18n key ${key} must exist in both zh and en`);
  }
  execFileSync(process.execPath, ["--check", new URL("../docs/site.js", import.meta.url).pathname]);
});

test("comparison cards use a flat plate instead of blurred letterbox clones", async () => {
  const { readFileSync } = await import("node:fs");
  const css = readFileSync(new URL("../docs/site.css", import.meta.url), "utf8");
  const script = readFileSync(new URL("../docs/site.js", import.meta.url), "utf8");
  // iOS Safari flickered on the blurred clone layers that used to fill the letterbox strips of each
  // comparison card; the strips must stay a plain plate and clip-path promotion must only happen while dragging.
  assert.ok(!css.includes("--cmp-before-bg") && !css.includes("--cmp-after-bg"), "blurred letterbox clones must stay removed from CSS");
  assert.ok(!script.includes("--cmp-before-bg") && !script.includes("--cmp-after-bg"), "blurred letterbox clones must stay removed from JS");
  assert.ok(!css.includes("cmp-card-stage::before"), "comparison cards must not paint a blurred backdrop layer");
  const baseRule = css.match(/(?:^|\n)\.cmp-before-wrap\s*\{[^}]*\}/)?.[0] || "";
  assert.ok(baseRule.length > 0, "missing base .cmp-before-wrap rule");
  assert.ok(!baseRule.includes("will-change"), "clip-path must not be promoted permanently");
  assert.ok(css.includes(".compare-stage.is-dragging .cmp-before-wrap"), "clip-path promotion should exist for active dragging");
  const stageRule = css.match(/(?:^|\n)\.cmp-card-stage\s*\{[^}]*\}/)?.[0] || "";
  assert.ok(stageRule.includes("background: #0b0c10"), "comparison card stage needs a solid dark plate");
  const imgRule = css.match(/(?:^|\n)\.cmp-card-stage \.cmp-img\s*\{[^}]*\}/)?.[0] || "";
  assert.ok(imgRule.includes("object-fit: contain"), "comparison card screenshots must stay uncropped");
  assert.ok(css.includes("aspect-ratio: var(--card-ratio, 3 / 2)"), "narrow screens should let each card hug its screenshot ratio");
  assert.ok(script.includes('"--card-ratio"'), "comparison cards must publish their own screenshot ratio");
});

test("site ships SEO metadata, share cards, sitemap/robots/llms and language URLs", async () => {
  const { readFileSync, existsSync } = await import("node:fs");
  const html = readFileSync(new URL("../docs/index.html", import.meta.url), "utf8");
  const script = readFileSync(new URL("../docs/site.js", import.meta.url), "utf8");
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  for (const needle of [
    'rel="canonical"',
    'property="og:title"',
    'property="og:description"',
    'property="og:image"',
    'property="og:image:width" content="1200"',
    'property="og:image:height" content="630"',
    'name="twitter:card" content="summary_large_image"',
    'application/ld+json',
    'hreflang="en"',
    'hreflang="x-default"',
    'data-share="x"',
    'data-share="copy"',
    `id="site-release-ver" class="brand-ver">v${pkg.version}`,
  ]) assert.ok(html.includes(needle), `missing site SEO/share marker: ${needle}`);
  assert.ok(html.includes(`"softwareVersion": "${pkg.version}"`), "JSON-LD softwareVersion must match package.json");
  assert.ok(script.includes('new URLSearchParams(location.search).get("lang")'), "site must honor ?lang=");
  assert.ok(script.includes("syncSiteMeta"), "site must sync Open Graph metadata on language change");
  assert.ok(script.includes("./assets/hero-dark.webp"), "showcase should use the compressed WebP hero");
  for (const file of [
    "docs/robots.txt",
    "docs/sitemap.xml",
    "docs/404.html",
    "docs/llms.txt",
    "docs/assets/og-cover.jpg",
    "docs/assets/og-cover-en.jpg",
    "docs/assets/hero-dark.webp",
    "docs/assets/hero-light.webp",
  ]) {
    assert.ok(existsSync(new URL("../" + file, import.meta.url)), `missing ${file}`);
  }
  const sitemap = readFileSync(new URL("../docs/sitemap.xml", import.meta.url), "utf8");
  assert.ok(sitemap.includes("https://alexliaopoly.github.io/t3code-prism-ui/?lang=en"));
  const robots = readFileSync(new URL("../docs/robots.txt", import.meta.url), "utf8");
  assert.ok(robots.includes("Sitemap: https://alexliaopoly.github.io/t3code-prism-ui/sitemap.xml"));
});

test("desk pet speech frequency is selectable and defaults to a lively cadence", () => {
  assert.equal(ui.T3_LANDING_DEFAULTS.petTalkRate, "normal");
  assert.deepEqual(Object.keys(ui.T3_PET_SPEECH), ["often", "normal", "quiet"]);
  for (const key of Object.keys(ui.T3_PET_SPEECH)) {
    const rate = ui.T3_PET_SPEECH[key];
    assert.ok(rate.visibleMs >= 4000 && rate.visibleMs <= 8000, key + " visibleMs");
    assert.ok(rate.everyMs >= 5000 && rate.everyMs + rate.jitterMs <= 50000, key + " cadence");
    assert.ok(rate.firstMs <= 5000, key + " firstMs");
  }
  assert.ok(ui.T3_PET_SPEECH.often.everyMs < ui.T3_PET_SPEECH.normal.everyMs);
  assert.ok(ui.T3_PET_SPEECH.normal.everyMs < ui.T3_PET_SPEECH.quiet.everyMs);
  assert.ok(ui.T3_PET_SPEECH.normal.everyMs + ui.T3_PET_SPEECH.normal.jitterMs <= 20000);
  const read = raw => ui.t3LandingSettings(JSON.stringify(raw));
  assert.equal(read({}).petTalkRate, "normal");
  assert.equal(read({ petTalkRate: "loud" }).petTalkRate, "normal");
  assert.equal(read({ petTalkRate: "often" }).petTalkRate, "often");
  assert.equal(read({ petTalkRate: "quiet" }).petTalkRate, "quiet");
});

test("desk pet chat stays fresh, bilingual and covers every moment", () => {
  const chat = ui.T3_PET_CHAT;
  assert.deepEqual(Object.keys(chat), ["poke", "busy", "done", "rate", "ambient"]);
  assert.deepEqual(Object.keys(chat.rate), ["often", "normal", "quiet"]);
  const slots = [chat.poke, chat.busy, chat.done, chat.ambient, ...Object.values(chat.rate)];
  const seen = new Set();
  for (const slot of slots) {
    assert.equal(slot.zh.length, slot.en.length);
    for (const lines of [slot.zh, slot.en]) {
      assert.ok(lines.length >= 3);
      for (const line of lines) {
        assert.ok(typeof line === "string" && line.trim().length > 1);
        assert.ok(/[A-Za-z\u4e00-\u9fff]/.test(line));
        assert.ok(!/[「」『』]/.test(line));
        assert.ok(!seen.has(line), "duplicate pet line: " + line);
        seen.add(line);
      }
    }
  }
  assert.ok(chat.poke.zh.length >= 12 && chat.ambient.zh.length >= 12);
  assert.ok(chat.done.zh.includes("搞定啦，辛苦啦！") && chat.done.en.includes("All done — nice work!"));
  assert.ok(chat.ambient.en.some(l => /Click me/.test(l)));
  assert.equal(ui.T3_TALK_FEEDBACK_KEY, "t3e-prism-talk-feedback");
  // Never repeats a recently spoken line until that pool runs dry, then reuses it.
  assert.equal(ui.t3PetPick(["a", "b", "c"], ["a", "b"], () => 0), "c");
  assert.equal(ui.t3PetPick(["a", "b"], ["a", "b"], () => 0), "a");
  assert.equal(ui.t3PetPick(["a", "b"], [], () => 0.99), "b");
  assert.equal(ui.t3PetPick(["a"], ["a"], () => 0.9), "a");
  assert.equal(ui.t3PetPick([], ["a"]), "");
  assert.equal(ui.t3PetPick(null), "");
});

test("release version, SemVer 2.0 comparison, updateCheck default and update UI markers", async () => {
  const fs = await import("node:fs");
  const pkg = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(ui.T3_PRISM_VERSION, pkg.version);
  assert.equal(ui.T3_PRISM_REPO, "AlexLIAOPOLY/t3code-prism-ui");
  assert.equal(ui.t3CompareSemver("1.0.1", "1.0.0"), 1);
  assert.equal(ui.t3CompareSemver("1.0.0", "1.0.0-beta.2"), 1);
  assert.equal(ui.t3CompareSemver("1.0.0-beta.10", "1.0.0-beta.2"), 1);
  assert.equal(ui.t3CompareSemver("v1.0.0", "1.0.0"), 0);
  assert.equal(ui.t3CompareSemver("0.9.9", "1.0.0"), -1);
  assert.equal(ui.t3CompareSemver("invalid", "1.0.0"), 0);
  assert.equal(ui.T3_EXTRA_DEFAULTS.updateCheck, true);
  assert.equal(ui.t3ExtraSettings("{}").updateCheck, true);
  assert.equal(ui.t3ExtraSettings(JSON.stringify({ updateCheck: false })).updateCheck, false);
  assert.equal(ui.t3ExtraSettings(JSON.stringify({ updateCheck: "yes" })).updateCheck, true);
  assert.equal(ui.t3ExtraCss(ui.T3_EXTRA_DEFAULTS), "");
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  for (const marker of ["data-t3e-update-row", "data-t3e-update-dot", "*update-status", "*update-check", "*update-restart", "updateCheck:"]) {
    assert.ok(src.includes(marker), "missing update UI marker: " + marker);
  }
  const server = fs.readFileSync(new URL("../server/prism_stats.py", import.meta.url), "utf8");
  assert.ok(server.includes('"*update-status"') && server.includes('"*update-check"'));
});

test("update-overlay enforces trusted HTTPS GitHub release URLs and SHA256SUMS parsing", async () => {
  const upd = await import("../scripts/update-overlay.mjs");
  assert.equal(upd.REPO, "AlexLIAOPOLY/t3code-prism-ui");
  assert.equal(upd.isTrustedReleaseUrl("https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/download/v1.0.0/t3code-prism-ui-v1.0.0.tar.gz"), true);
  assert.equal(upd.isTrustedReleaseUrl("https://release-assets.githubusercontent.com/abc/file.tar.gz"), true);
  assert.equal(upd.isTrustedReleaseUrl("https://objects.githubusercontent.com/abc/file.tar.gz"), true);
  assert.equal(upd.isTrustedReleaseUrl("http://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/download/v1.0.0/a.tar.gz"), false);
  assert.equal(upd.isTrustedReleaseUrl("https://github.com/other/repo/releases/download/v1.0.0/a.tar.gz"), false);
  assert.equal(upd.isTrustedReleaseUrl("https://evil.example/a.tar.gz"), false);
  assert.equal(upd.compareSemver("1.1.0", "1.0.0"), 1);
  assert.equal(upd.compareSemver("1.0.0-alpha.1", "1.0.0"), -1);
  const sums = upd.parseSha256Sums("AB".repeat(32) + "  ./t3code-prism-ui-v1.0.0.tar.gz\n" + "cd".repeat(32) + " *t3code-prism-ui-v1.0.0.zip\n");
  assert.equal(sums.get("t3code-prism-ui-v1.0.0.tar.gz"), "ab".repeat(32));
  assert.equal(sums.get("t3code-prism-ui-v1.0.0.zip"), "cd".repeat(32));
  const rel = {
    assets: [
      { name: "t3code-prism-ui-v1.0.0.tar.gz", browser_download_url: "https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/download/v1.0.0/t3code-prism-ui-v1.0.0.tar.gz", digest: "sha256:" + "EF".repeat(32) },
      { name: "t3code-prism-ui-v1.0.0.zip", browser_download_url: "https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/download/v1.0.0/t3code-prism-ui-v1.0.0.zip" },
      { name: "SHA256SUMS.txt", browser_download_url: "https://github.com/AlexLIAOPOLY/t3code-prism-ui/releases/download/v1.0.0/SHA256SUMS.txt" },
    ],
  };
  assert.equal(upd.selectReleaseAsset(rel, "darwin").asset.name, "t3code-prism-ui-v1.0.0.tar.gz");
  assert.equal(upd.selectReleaseAsset(rel, "win32").asset.name, "t3code-prism-ui-v1.0.0.zip");
  assert.equal(await upd.resolveExpectedSha256(rel, async () => { throw new Error("should not fetch"); }, "darwin"), "ef".repeat(32));
});

test("live TTFT wakeup, earlierRate fallback, live throughput deps, and fast prism_stats parity", async () => {
  const fs = await import("node:fs");
  const { execFileSync } = await import("node:child_process");
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  assert.match(src, /atomTtftState/);
  assert.match(src, /liveTtftMs/);
  assert.match(src, /const earlierRate = useMemo\(/);
  assert.match(src, /const displayRate = isLive \? liveRate : \(lastTurnRate \?\? earlierRate\);/);
  assert.match(src, /\[open, turns, items, activeId, rate, isLive\]/);
  const pyOut = execFileSync("/usr/bin/python3", ["-c", `
import sqlite3, json, sys
sys.path.insert(0, "server")
import prism_stats as ps
db = sqlite3.connect(":memory:")
db.executescript("""
  CREATE TABLE orchestration_v2_projection_threads(thread_id,active_provider_thread_id,deleted_at);
  INSERT INTO orchestration_v2_projection_threads VALUES ('t','p',NULL);
  CREATE TABLE orchestration_v2_projection_provider_threads(thread_id,provider_thread_id,payload_json);
  INSERT INTO orchestration_v2_projection_provider_threads VALUES ('t','p','{"contextUsage":{"usedTokens":70,"maxTokens":100}}');
  CREATE TABLE orchestration_v2_projection_runs(thread_id,run_id,status,payload_json);
  INSERT INTO orchestration_v2_projection_runs VALUES ('t','a','completed','{}'),('t','bad','rolled_back','{}');
  CREATE TABLE orchestration_v2_projection_messages(thread_id,run_id,role,message_id,payload_json);
  INSERT INTO orchestration_v2_projection_messages VALUES ('t','a','user',1,'{}'),('t','bad','user',2,'{}');
  CREATE TABLE orchestration_v2_projection_provider_turns(thread_id,provider_thread_id,provider_turn_id,ordinal,status,completed_at,payload_json);
  INSERT INTO orchestration_v2_projection_provider_turns VALUES ('t','p','old',1,'completed','1','{"promptDropped":true}');
  CREATE TABLE orchestration_v2_projection_turn_items(thread_id,provider_thread_id,run_id,provider_turn_id,turn_item_id,ordinal,type,status,updated_at,payload_json);
  INSERT INTO orchestration_v2_projection_turn_items VALUES
    ('t','p','a',NULL,1,1,'command_execution','completed','1','{}'),
    ('t','p','a',NULL,2,2,'compaction','completed','2','{}'),
    ('t','p','a','old',3,3,'mcp_tool_call','completed','3','{"toolName":"drop"}'),
    ('t','p','bad',NULL,4,4,'compaction','completed','4','{}'),
    ('t','p','a',NULL,5,5,'mcp_tool_call','completed','5','{"toolName":"keep"}');
""")
print(json.dumps({"counts": ps.counts(db, "t"), "report": ps.context_report(db, "t")}))
`], { cwd: new URL("..", import.meta.url).pathname }).toString();
  const parsed = JSON.parse(pyOut);
  assert.deepEqual(parsed.counts, { turns: 1, steps: 2 });
  assert.deepEqual(parsed.report.counts, [{ type: "mcp_tool_call", toolName: "keep", count: 1 }]);
});

test("quota popover removes full-usage footer and chat ripple has separate percentage control and calm zones", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  assert.doesNotMatch(src, /查看完整用量|View full usage/);
  const fnMatch = src.match(/function T3QuotaPopoverCard[\s\S]*?\n  \}/);
  assert.ok(fnMatch, "T3QuotaPopoverCard missing");
  assert.match(fnMatch[0], /to:\s*"\/usage"/);
  assert.equal(ui.T3_EXTRA_DEFAULTS.convRippleIntensity, 25);
  assert.equal(ui.t3ExtraCss(ui.T3_EXTRA_DEFAULTS), "");
  assert.equal(ui.t3ExtraSettings('{"convRippleIntensity":0}').convRippleIntensity, 0);
  assert.equal(ui.t3ExtraSettings('{"convRippleIntensity":100}').convRippleIntensity, 100);
  assert.equal(ui.t3ExtraSettings('{"convRippleIntensity":42}').convRippleIntensity, 42);
  for (const bad of [-1, 101, 25.5, "50", null]) {
    assert.equal(ui.t3ExtraSettings(JSON.stringify({ convRippleIntensity: bad })).convRippleIntensity, 25);
  }
  for (const marker of ["convRippleIntensity", "collectRippleCalmZones", "ripOverReading", "data-pref-val"]) {
    assert.ok(src.includes(marker), "missing ripple readability marker: " + marker);
  }
});

test("scroll/jump root-cause guards prevent Settings hijack, smooth-scroll LegendList fights, and spurious upward jumps", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  const pillFn = src.match(/const setActiveCatPill = cid => \{[\s\S]*?\n  \};/);
  assert.ok(pillFn);
  assert.doesNotMatch(pillFn[0], /scrollIntoView/);
  assert.match(pillFn[0], /catsEl\.scrollLeft/);
  assert.doesNotMatch(ui.t3ExtraCss({ ...ui.T3_EXTRA_DEFAULTS, scrollSmooth: true }), /\.messages-timeline-scroll/);
  assert.match(src, /\.messages-timeline-scroll\{scroll-behavior:auto!important\}/);
  assert.doesNotMatch(ui.t3ExtraCss({ ...ui.T3_EXTRA_DEFAULTS, streamFade: true, motion: "full" }), /translate:/);
  const drawSec = src.match(/const drawSection = \(mount,own,after\) => \{[\s\S]*?\n  \};/);
  assert.ok(drawSec);
  assert.match(drawSec[0], /prevScroll/);
  assert.match(drawSec[0], /focus\(\{ preventScroll: true \}\)/);
  const ownSrc = src.replace(/\/\/ ---- vendor:obsidian-prism begin[\s\S]*?\/\/ ---- vendor:obsidian-prism end ----\n?/g, "");
  assert.deepEqual([...ownSrc.matchAll(/\.focus\(\s*\)/g)].map(m => m[0]), []);
  assert.match(src, /t3e-prism-prefs-mounted/);
  assert.match(src, /overflow-anchor:none/);
  let nowMs = 10_000, working = true, findOpen = false;
  const listeners = new Map();
  const doc = {
    addEventListener(name, fn) { listeners.set(name, fn); },
    removeEventListener(name) { listeners.delete(name); },
    querySelector: () => (findOpen ? {} : null),
    querySelectorAll: () => [sc],
  };
  const calls = [];
  const origTo = function (arg) { calls.push(arg); };
  const origBy = function (arg) { calls.push({ by: arg }); };
  const sc = { isConnected: true, scrollTop: 1920, scrollHeight: 2800, clientHeight: 800, closest: () => null, scrollTo: origTo, scrollBy: origBy };
  const guard = ui.t3BindTimelineScrollGuard({}, doc, { isWorking: () => working, now: () => nowMs });
  sc.scrollTo({ top: 1990, behavior: "smooth" });
  assert.deepEqual(calls.at(-1), { top: 1990, behavior: "instant" });
  sc.scrollTo({ top: 0, behavior: "smooth" });
  assert.deepEqual(calls.at(-1), { top: 2000, behavior: "instant" });
  listeners.get("wheel")({ deltaY: -120 });
  sc.scrollTo({ top: 1200, behavior: "instant" });
  assert.deepEqual(calls.at(-1), { top: 1200, behavior: "instant" });
  nowMs += 2000;
  guard.allowIntentionalJump(900);
  sc.scrollTo({ top: 0, behavior: "smooth" });
  assert.deepEqual(calls.at(-1), { top: 0, behavior: "smooth" });
  guard.destroy();
  assert.equal(sc.scrollTo, origTo);
});

test("desk pet speech bubble hugs sprite head, stays bouncy, omits trailing periods, and wires rich interactions", async () => {
  const fs = await import("node:fs");
  assert.equal(ui.t3CleanPetLine("你好呀。"), "你好呀");
  assert.equal(ui.t3CleanPetLine("Hello world."), "Hello world");
  assert.equal(ui.t3CleanPetLine("太棒啦！"), "太棒啦！");
  assert.equal(ui.t3CleanPetLine("Wait..."), "Wait...");
  const checkNoPeriod = (line, label) => {
    assert.ok(typeof line === "string" && line.trim().length > 1, label);
    assert.ok(!/[「」『』]/.test(line), label);
    assert.ok(!/。$/.test(line) && !/(?<!\.)\.$/.test(line), "trailing period in " + label + ": " + line);
  };
  for (const slot of [ui.T3_PET_CHAT.poke, ui.T3_PET_CHAT.busy, ui.T3_PET_CHAT.done, ui.T3_PET_CHAT.ambient, ...Object.values(ui.T3_PET_CHAT.rate)]) {
    for (const line of [...slot.zh, ...slot.en]) checkNoPeriod(line, "T3_PET_CHAT");
  }
  for (const key of ["pokeCombo","doubleClick","rub","feedDonut","feedCoffee","toss","stack","mini","typingQ","typingBang","slashCmd","send","copied","modelShift","campSwitch","vialHigh","errorComfort","trickShow","doze","wakeUp","habitat"]) {
    assert.equal(ui.T3_PET_INTERACT[key].zh.length, ui.T3_PET_INTERACT[key].en.length);
    for (const line of [...ui.T3_PET_INTERACT[key].zh, ...ui.T3_PET_INTERACT[key].en]) checkNoPeriod(line, key);
  }
  for (const [cmd, slot] of Object.entries(ui.T3_PET_INTERACT.slashMap)) {
    assert.equal(slot.zh.length, slot.en.length, "slashMap." + cmd);
    for (const line of [...slot.zh, ...slot.en]) checkNoPeriod(line, "slashMap." + cmd);
  }
  for (const [pk, slot] of Object.entries(ui.T3_PET_INTERACT.persona)) {
    for (const line of [...slot.zh, ...slot.en]) checkNoPeriod(line, "persona." + pk);
  }
  for (const pair of [...ui.T3_PET_INTERACT.banter.zh, ...ui.T3_PET_INTERACT.banter.en]) {
    checkNoPeriod(pair[0], "banter[0]"); checkNoPeriod(pair[1], "banter[1]");
  }
  assert.equal(ui.T3_LANDING_DEFAULTS.petHabitat, "auto");
  assert.equal(ui.T3_LANDING_DEFAULTS.petWinter, "auto");
  assert.equal(ui.T3_LANDING_DEFAULTS.petDock, true);
  assert.equal(ui.t3LandingSettings(JSON.stringify({ petHabitat: "campfire", petWinter: "on", petDock: false })).petHabitat, "campfire");
  assert.equal(ui.t3LandingSettings(JSON.stringify({ petHabitat: "bad" })).petHabitat, "auto");
  assert.equal(ui.t3ResolvePetCamp("Claude Opus 4"), "claude");
  assert.equal(ui.t3ResolvePetCamp("Orchestrator (Neon)"), "gemini");
  assert.equal(ui.t3ResolvePetCamp("gpt-5-codex"), "gpt");
  assert.equal(ui.t3ResolvePetCamp("DeepSeek-R1"), "deepseek");
  assert.equal(ui.t3ExtractSlashCmd("/swarm team"), "teamwork");
  assert.equal(ui.t3ExtractSlashCmd("/plan now"), "plan");
  assert.equal(ui.t3StreamSpeedTier(131), 3);
  assert.equal(ui.t3FormatPetBondEvent({ hydrated: true, discoveredNew: true }, true), null);
  checkNoPeriod(ui.t3FormatPetBondEvent({ leveledUpSpecies: ["cat"], snapshot: { pets: { cat: { xp: 140 } } } }, true).text, "bondLevelUp");
  checkNoPeriod(ui.t3FormatPetBondEvent({ discoveredNew: true, grantedBySpecies: { dragon: 10 }, snapshot: { codex: { poke: { n: 1, p: ["dragon"] } } } }, false).text, "codexUnlock");
  assert.equal(ui.t3AvoidPetBarOverlap({ left: 1186, top: 617, width: 181, height: 34 }, { left: 882, top: 603, width: 476, height: 37 }, 10), 559);
  assert.equal(ui.t3AvoidPetBarOverlap({ left: 500, top: 617, width: 180, height: 34 }, { left: 882, top: 603, width: 476, height: 37 }, 10), 617);
  assert.equal(ui.t3AvoidPetBarOverlap({ left: 1186, top: 617, width: 181, height: 34 }, { left: 0, top: 0, width: 0, height: 0 }, 10), 617);
  const src = fs.readFileSync(new URL("../src/usage-rings-ui.mjs", import.meta.url), "utf8");
  assert.ok(src.includes(".t3e-pet-say{position:fixed;z-index:19;"));
  assert.ok(src.includes(".t3e-pet-fx{position:fixed;z-index:20;"));
  for (const marker of ["--t3e-tail-x", "t3e-bubble-pop", "t3e-bubble-float", "t3e-bubble-wiggle", "t3e-bubble-out", "feedDonut", "feedCoffee", "doubleClick", "banter", "t3e-pet-paw", "t3e-pet-bar", "t3e-pet-fx", "ag-prism:mascot-bond-updated", "setHabitatPreview", "setRimLight", "yieldMode", "roof-land", "vial-high", "files-changed", "effort-tier", "slash-cmd"]) {
    assert.ok(src.includes(marker), "missing marker: " + marker);
  }
});
