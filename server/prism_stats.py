"""Read whole-thread counts on demand without loading earlier messages into the UI."""
import json
import os
import re
import sqlite3
import time
import urllib.error
import urllib.request
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import NamedTemporaryFile

HOME = Path.home()
ORIGINS = {"t3code://app", "http://127.0.0.1:3773", "http://localhost:3773"}
PRISM_REPO = "AlexLIAOPOLY/t3code-prism-ui"
UPDATE_CACHE_PATH = HOME / ".t3/prism-update-cache.json"
UPDATE_TTL_S = 6 * 3600
UPDATE_MANUAL_COOLDOWN_S = 10


def _write_json_atomic(path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=str(path.parent), delete=False) as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
        fh.flush()
        os.fsync(fh.fileno())
    os.replace(fh.name, str(path))


def _read_update_cache():
    try:
        data = json.loads(UPDATE_CACHE_PATH.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (OSError, ValueError, TypeError):
        return {}


def check_prism_release(force=False):
    """Query the public GitHub latest release API with 6h TTL and 10s manual cooldown."""
    now = time.time()
    cache = _read_update_cache()
    last_check = float(cache.get("checkedAtEpoch") or 0)
    last_manual = float(cache.get("manualCheckedAtEpoch") or 0)
    cached_ok = cache.get("ok") is True and isinstance(cache.get("latestVersion"), str)
    if not force and cached_ok and now - last_check < UPDATE_TTL_S:
        return dict(cache, cached=True)
    if force and last_manual and now - last_manual < UPDATE_MANUAL_COOLDOWN_S and cache:
        return dict(cache, cached=True, throttled=True)
    url = f"https://api.github.com/repos/{PRISM_REPO}/releases/latest"
    req = urllib.request.Request(
        url,
        headers={
            "Accept": "application/vnd.github+json",
            "User-Agent": "t3code-prism-ui-updater",
        },
    )
    def _fallback_via_redirect():
        class _NoRedirect(urllib.request.HTTPRedirectHandler):
            def redirect_request(self, req, fp, code, msg, headers, newurl):
                return None

        opener = urllib.request.build_opener(_NoRedirect())
        hreq = urllib.request.Request(
            f"https://github.com/{PRISM_REPO}/releases/latest",
            method="HEAD",
            headers={"User-Agent": "t3code-prism-ui-updater"},
        )
        loc = ""
        try:
            with opener.open(hreq, timeout=8) as r:
                loc = str(r.headers.get("Location") or r.geturl() or "").strip()
        except urllib.error.HTTPError as h:
            if h.code in (301, 302, 303, 307, 308):
                loc = str(h.headers.get("Location") or "").strip()
            else:
                raise
        m = re.fullmatch(rf"https://github\.com/{re.escape(PRISM_REPO)}/releases/tag/(v\d+\.\d+\.\d+)", loc)
        if not m:
            raise ValueError("invalid_redirect_tag")
        rtag = m.group(1)
        return rtag, rtag[1:], loc, None

    try:
        try:
            with urllib.request.urlopen(req, timeout=8) as resp:
                if resp.status != 200:
                    raise ValueError(f"http_{resp.status}")
                payload = json.loads(resp.read(262144).decode("utf-8"))
            if not isinstance(payload, dict) or payload.get("draft") or payload.get("prerelease"):
                raise ValueError("no_stable_release")
            tag = str(payload.get("tag_name") or "").strip()
            ver = tag[1:] if tag.lower().startswith("v") else tag
            if not re.fullmatch(r"\d+\.\d+\.\d+", ver):
                raise ValueError("invalid_release_tag")
            html_url = str(payload.get("html_url") or "")
            if not html_url.startswith(f"https://github.com/{PRISM_REPO}/releases/"):
                html_url = f"https://github.com/{PRISM_REPO}/releases/latest"
            pub_at = payload.get("published_at")
        except urllib.error.HTTPError as he:
            if he.code not in (403, 429):
                raise
            tag, ver, html_url, pub_at = _fallback_via_redirect()
        out = {
            "ok": True,
            "latestTag": tag,
            "latestVersion": ver,
            "releaseUrl": html_url,
            "publishedAt": pub_at,
            "checkedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(now)),
            "checkedAtEpoch": now,
            "manualCheckedAtEpoch": now if force else last_manual,
            "error": None,
        }
        try:
            _write_json_atomic(UPDATE_CACHE_PATH, out)
        except OSError:
            pass
        return out
    except (OSError, ValueError, TypeError, urllib.error.URLError) as exc:
        err = str(exc)[:180]
        if cached_ok:
            return dict(cache, cached=True, error=err)
        return {
            "ok": False,
            "latestTag": None,
            "latestVersion": None,
            "releaseUrl": f"https://github.com/{PRISM_REPO}/releases/latest",
            "checkedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(now)),
            "error": err,
        }


def readonly(db):
    return closing(sqlite3.connect(db.as_uri() + "?mode=ro", uri=True, timeout=0.4))


class PrismHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


class Handler(BaseHTTPRequestHandler):
    """Loopback only, fixed Host and Origin, small JSON array bodies."""

    def log_message(self, *args):
        pass

    def setup(self):
        super().setup()
        self.connection.settimeout(4)

    def _origin(self):
        origin = self.headers.get("Origin", "t3code://app")
        if (self.path != self.endpoint or origin not in ORIGINS or
                self.headers.get("Host") != f"127.0.0.1:{self.port}"):
            self.send_error(403)
            return None
        return origin

    def do_OPTIONS(self):
        origin = self._origin()
        if not origin:
            return
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", origin)
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_POST(self):
        origin = self._origin()
        if not origin:
            return
        result = None
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if 0 < size <= 512:
                args = json.loads(self.rfile.read(size))
                if isinstance(args, list) and len(args) == 2 and all(isinstance(x, str) for x in args):
                    result = self.resolve(args)
        except (OSError, ValueError, TypeError, KeyError, AttributeError):
            pass
        data = json.dumps(result, allow_nan=False).encode()
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", origin)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        try:
            self.wfile.write(data)
        except OSError:
            pass

TOOLS = ("command_execution", "file_change", "file_search", "web_search", "mcp_tool_call",
         "dynamic_tool", "dynamic_tool_call", "collab_agent_tool_call", "image_view", "subagent")


def _excluded_and_retired(db, thread):
    excluded = {r[0] for r in db.execute("""
        SELECT run_id FROM orchestration_v2_projection_runs
        WHERE thread_id=? AND (status IN ('rolled_back','queued') OR
          (status='cancelled' AND json_extract(payload_json,'$.startedAt') IS NULL))
    """, (thread,)) if r[0] is not None}
    retired = {r[0] for r in db.execute("""
        SELECT provider_turn_id FROM orchestration_v2_projection_provider_turns
        WHERE thread_id=? AND json_extract(payload_json,'$.promptDropped')=1
    """, (thread,)) if r[0] is not None}
    return excluded, retired


def counts(db, thread):
    # A single SQLite snapshot covers all provider changes, even when T3 prunes
    # the first runs from its browser projection. Only two counts leave SQLite.
    excluded, retired = _excluded_and_retired(db, thread)
    msg_sql = """
        SELECT count(DISTINCT message_id) FROM orchestration_v2_projection_messages
        WHERE thread_id=? AND role='user'
          AND coalesce(json_extract(payload_json,'$.notification'),0)=0
          AND coalesce(json_extract(payload_json,'$.delegatedCompletion'),0)=0
          AND lower(substr(trim(coalesce(json_extract(payload_json,'$.text'),'')),1,9))
              NOT IN ('/compact','/compact ','/compact'||char(9),'/compact'||char(10),'/compact'||char(13))
    """
    msg_params = [thread]
    if excluded:
        if len(excluded) <= 500:
            ph = ",".join("?" * len(excluded))
            msg_sql += f" AND (run_id IS NULL OR run_id NOT IN ({ph}))"
            msg_params.extend(excluded)
        else:
            msg_sql += """ AND (run_id IS NULL OR run_id NOT IN (
                SELECT run_id FROM orchestration_v2_projection_runs
                WHERE thread_id=? AND (status IN ('rolled_back','queued') OR
                  (status='cancelled' AND json_extract(payload_json,'$.startedAt') IS NULL))))"""
            msg_params.append(thread)
    turns = db.execute(msg_sql, msg_params).fetchone()[0]

    tool_ph = ",".join("?" * len(TOOLS))
    item_sql = f"""
        SELECT count(DISTINCT turn_item_id) FROM orchestration_v2_projection_turn_items
        WHERE thread_id=? AND type IN ({tool_ph})
    """
    item_params = [thread, *TOOLS]
    if excluded:
        if len(excluded) <= 500:
            ph = ",".join("?" * len(excluded))
            item_sql += f" AND (run_id IS NULL OR run_id NOT IN ({ph}))"
            item_params.extend(excluded)
        else:
            item_sql += """ AND (run_id IS NULL OR run_id NOT IN (
                SELECT run_id FROM orchestration_v2_projection_runs
                WHERE thread_id=? AND (status IN ('rolled_back','queued') OR
                  (status='cancelled' AND json_extract(payload_json,'$.startedAt') IS NULL))))"""
            item_params.append(thread)
    if retired:
        if len(retired) <= 500:
            ph = ",".join("?" * len(retired))
            item_sql += f" AND (provider_turn_id IS NULL OR provider_turn_id NOT IN ({ph}))"
            item_params.extend(retired)
        else:
            item_sql += """ AND (provider_turn_id IS NULL OR provider_turn_id NOT IN (
                SELECT provider_turn_id FROM orchestration_v2_projection_provider_turns
                WHERE thread_id=? AND json_extract(payload_json,'$.promptDropped')=1))"""
            item_params.append(thread)
    steps = db.execute(item_sql, item_params).fetchone()[0]
    return dict(turns=turns, steps=steps)


def context_report(db, thread):
    """Use one active provider thread, even if the client has paged out its turns."""
    row = db.execute("""
        SELECT p.provider_thread_id, json_extract(p.payload_json,'$.contextUsage.usedTokens'),
               json_extract(p.payload_json,'$.contextUsage.maxTokens')
        FROM orchestration_v2_projection_threads t
        JOIN orchestration_v2_projection_provider_threads p
          ON p.thread_id=t.thread_id AND p.provider_thread_id=t.active_provider_thread_id
        WHERE t.thread_id=? AND t.deleted_at IS NULL
    """, (thread,)).fetchone()
    if not row:
        return {}
    provider, used, limit = row
    excluded, retired = _excluded_and_retired(db, thread)
    after = after_ord = after_id = None
    for c_ord, c_id, c_run, c_pt, c_stamp in db.execute("""
        SELECT ordinal, turn_item_id, run_id, provider_turn_id, updated_at
        FROM orchestration_v2_projection_turn_items
        WHERE thread_id=? AND provider_thread_id=? AND type='compaction' AND status='completed'
        ORDER BY ordinal DESC, turn_item_id DESC
    """, (thread, provider)):
        if c_run in excluded or c_pt in retired:
            continue
        after_ord, after_id, after = c_ord, c_id, c_stamp
        break
    # Per-category invocation counts only. Keep tool arguments and messages local.
    groups = {}
    all_types = TOOLS + ("user_message", "assistant_message")
    type_ph = ",".join("?" * len(all_types))
    item_sql = f"""
        SELECT run_id, provider_turn_id, type,
               CASE WHEN type IN ('mcp_tool_call','dynamic_tool','dynamic_tool_call')
                   THEN json_extract(payload_json,'$.toolName') END,
               CASE WHEN type IN ('command_execution','dynamic_tool','dynamic_tool_call')
                   THEN substr(coalesce(json_extract(payload_json,'$.input.path'),
                                        json_extract(payload_json,'$.input.file_path'),
                                        json_extract(payload_json,'$.input')),1,512) END
        FROM orchestration_v2_projection_turn_items
        WHERE thread_id=? AND provider_thread_id=? AND type IN ({type_ph})
    """
    params = [thread, provider, *all_types]
    if after_ord is not None:
        item_sql += " AND (ordinal > ? OR (ordinal = ? AND turn_item_id > ?))"
        params.extend((after_ord, after_ord, after_id))
    for run_id, pt_id, kind, name, source in db.execute(item_sql, params):
        if run_id in excluded or pt_id in retired:
            continue
        key = kind
        if isinstance(name, str) and re.fullmatch(r"[a-zA-Z][a-zA-Z0-9_.:-]{0,48}", name) and not re.search(
                r"sk[-_]|token|secret|bearer|[a-zA-Z0-9]{24}", name, re.I):
            key = name
        category = None
        if isinstance(source, str) and (re.match(r"^\s*(cat|head|tail|less|read)\s",source)
                                        or key in ("read","read_file","read_skill")):
            rule = re.search(r"(?:^|[\s/])(AGENTS?\.md|CLAUDE\.md|instructions\.md)(?:\s|$|[\"'])",source,re.I)
            skill = re.search(r"(?:^|[\s/])([a-zA-Z][\w.-]{0,40})/SKILL\.md(?:\s|$|[\"'])",source,re.I)
            if skill:
                category, key = "skills", "SKILL.md"
            elif rule:
                category, key = "rules", rule[1]
        pair = (kind, key, category)
        groups[pair] = groups.get(pair, 0) + 1
    result = {"providerThreadId": provider, "counts": [
        dict(type=kind, toolName=name, count=n, **({"category":category} if category else {}))
        for (kind,name,category),n in groups.items()]}
    # A projection can retain the total but lose the corresponding per-step split.
    # Only a matching completed measurement may supply those missing fields.
    if db.execute("""SELECT 1 FROM orchestration_v2_projection_runs
                     WHERE thread_id=? AND status='rolled_back' LIMIT 1""", (thread,)).fetchone():
        # Rollbacks invalidate previous context measurements. Do not reintroduce them.
        return result
    recent = []
    for (raw,) in db.execute("""
        SELECT json_extract(payload_json,'$.tokenUsage')
        FROM orchestration_v2_projection_provider_turns
        WHERE thread_id=? AND provider_thread_id=? AND status='completed'
          AND coalesce(json_extract(payload_json,'$.promptDropped'),0)=0
          AND (? IS NULL OR completed_at > ?)
        ORDER BY completed_at DESC, ordinal DESC LIMIT 5
    """, (thread,provider,after,after)):
        report = json.loads(raw) if raw else {}
        if not isinstance(report, dict) or not isinstance(report.get("updatedAt"),str):
            continue
        fields = ("usedTokens","maxTokens","inputTokens","cachedInputTokens","outputTokens","reasoningOutputTokens")
        safe = {k:report[k] for k in fields if type(report.get(k)) is int and 0 <= report[k] <= 2**53-1}
        if not safe.get("usedTokens"):
            continue
        recent.append(dict(usedTokens=safe["usedTokens"],updatedAt=report["updatedAt"]))
        if len(recent) == 1 and (not used or used == safe["usedTokens"]) and (not limit or limit == safe.get("maxTokens")):
            result["report"] = dict(safe, updatedAt=report["updatedAt"], providerThreadId=provider)
    result["recent"] = recent
    return result


STATS_CACHE = {}


def landing_stats(db):
    """Per-day counts for the new-chat card. No titles, text or ids leave SQLite."""
    days = {}

    def day(key):
        return days.setdefault(key, dict(sessions=0, messages=0, tokens=0, turns=0,
                                         reported=0, hours={}, models={}))

    live = """(SELECT thread_id FROM orchestration_v2_projection_threads WHERE deleted_at IS NULL
        AND coalesce(json_extract(payload_json,'$.lineage.relationshipToParent'),'')!='subagent')"""
    for key, n in db.execute(f"""SELECT date(created_at,'localtime'), count(*)
            FROM orchestration_v2_projection_threads WHERE thread_id IN {live} GROUP BY 1"""):
        if key:
            day(key)["sessions"] = n
    for key, hour, n in db.execute(f"""SELECT date(created_at,'localtime'),
            CAST(strftime('%H',created_at,'localtime') AS INTEGER), count(*)
            FROM orchestration_v2_projection_messages WHERE thread_id IN {live} GROUP BY 1,2"""):
        if key:
            day(key)["messages"] += n
            day(key)["hours"][str(hour)] = n
    # Subagent turns spend real tokens, so token totals cover every thread.
    for key, model, turns, reported, tokens in db.execute("""
            SELECT date(coalesce(v.started_at,v.completed_at),'localtime'),
              coalesce(json_extract(r.payload_json,'$.modelSelection.model'),
                       json_extract(v.payload_json,'$.model')),
              count(*),
              count(json_extract(v.payload_json,'$.turnTokenUsage.inputTokens')),
              sum(coalesce(json_extract(v.payload_json,'$.turnTokenUsage.inputTokens'),0)
                + coalesce(json_extract(v.payload_json,'$.turnTokenUsage.outputTokens'),0))
            FROM orchestration_v2_projection_provider_turns v
            LEFT JOIN orchestration_v2_projection_run_attempts a ON a.attempt_id=v.run_attempt_id
            LEFT JOIN orchestration_v2_projection_runs r ON r.run_id=a.run_id
            GROUP BY 1,2"""):
        if not key:
            continue
        entry = day(key)
        entry["turns"] += turns
        entry["reported"] += reported
        entry["tokens"] += int(tokens or 0)
        if isinstance(model, str) and model:
            entry["models"][model[:100]] = [turns, int(tokens or 0)]
    return dict(days=days)


class ActivityHandler(Handler):
    port = 18482
    endpoint = "/activity"

    def resolve(self, args):
        env, thread = args
        local_env = (HOME / ".t3/userdata/environment-id").read_text().strip()
        if thread == "*stats":
            if env not in (local_env, "", "draft", "*"):
                return None
            try:
                with readonly(HOME / ".t3/userdata/statev2.sqlite") as db:
                    db.execute("BEGIN")
                    cached = STATS_CACHE.get("value")
                    if not cached or time.monotonic() - cached[0] > 30:
                        cached = STATS_CACHE["value"] = (time.monotonic(), landing_stats(db))
                    return cached[1]
            except sqlite3.Error:
                return None
        if thread in ("*update-status", "*update-check"):
            if env not in (local_env, "", "draft", "*"):
                return None
            return check_prism_release(force=(thread == "*update-check"))
        if env != local_env:
            return None
        try:
            with readonly(HOME / ".t3/userdata/statev2.sqlite") as db:
                db.execute("BEGIN")
                data = counts(db, thread)
                try:
                    data.update(context_report(db, thread))
                except (sqlite3.Error, TypeError, ValueError):
                    pass  # Preserve whole-thread counts on an older schema.
                return data
        except sqlite3.Error:
            return None


if __name__ == "__main__":
    with PrismHTTPServer(("127.0.0.1", ActivityHandler.port), ActivityHandler) as server:
        server.serve_forever()
