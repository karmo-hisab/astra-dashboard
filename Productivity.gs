/* ======================= Productivity (Meritto activity log, from 5 Dec 2026) =======================
   One row per counselor for the chosen dates: calls, talk time, notes, WhatsApp, follow-ups, leads engaged.
   "own" = the lead's current owner is that counselor. Only counts leave BigQuery (no lead IDs, no names of students).
   Who can open it: the CALLQ_PREVIEW list until PROD_LIVE is set to true (then everyone signed in).
   Router line (in doPost, next to the adherence line):
     if (req.what === "productivity" || req.what === "prodLeads") return json_(prodRoute_(user.email, req));          */
var PROD_LIVE = false;
var PROD_FROM = "2026-12-05";                      // first day of the activity history
var PROD_FIELDS = ["uid",
  "eng", "eng_o",        // leads engaged: any call / note / WhatsApp / follow-up by the counselor (distinct leads)
  "eng2", "eng2_o",      // leads engaged two-way: connected call by the counselor, or a WhatsApp reply on their own lead
  "out", "out_o",        // outbound calls (connected + not connected)
  "inb", "inb_o",        // inbound calls received
  "con", "con_o",        // connected calls (outbound connected + inbound received)
  "talk", "talk_o",      // talk time, seconds
  "notes", "notes_o",    // notes added
  "wa", "wa_o",          // WhatsApp sent by the counselor
  "fu", "fu_o",          // follow-ups scheduled
  "miss_o",              // inbound calls missed on own leads (Meritto does not say who missed them)
  "reply_o"];            // WhatsApp replies received on own leads

function prodRoute_(email, req){
  email = String(email || "").toLowerCase();
  if (!PROD_LIVE && CALLQ_PREVIEW.indexOf(email) < 0)
    return {ok: false, error: "noaccess", message: "The Productivity page is not open yet."};
  var day = function(v){ v = String(v || ""); return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : ""; };
  var today = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd");
  var f = day(req.from) || today, t = day(req.to) || f;
  if (f < PROD_FROM) f = PROD_FROM;
  if (t > today) t = today;
  if (t < f) t = f;
  if (req.what === "prodLeads") return prodLeads_(req, f, t);
  var key = "prod1_" + f + "_" + t, cache = CacheService.getScriptCache(), hit = cache.get(key);
  if (hit && !req.fresh) return JSON.parse(hit);
  var ds = HI_BQ.table;
  var sql =
    "WITH own AS (SELECT l.lead_key, ANY_VALUE(COALESCE(l.owner_uid, m.uid)) AS owner FROM `" + ds + ".leads` l " +
    "             LEFT JOIN `" + ds + ".owner_map` m ON m.owner_ref = l.owner_ref GROUP BY l.lead_key), " +
    "a AS (SELECT x.lead_key, x.code, x.uid, x.secs, o.owner FROM `" + ds + ".activities` x LEFT JOIN own o USING (lead_key) " +
    "      WHERE DATE(x.`at`, 'Asia/Kolkata') BETWEEN @f AND @t), " +
    "act AS (SELECT uid, lead_key, code, IFNULL(secs, 0) AS secs, IFNULL(owner = uid, FALSE) AS own FROM a " +
    "        WHERE uid IS NOT NULL AND code IN (10114, 10206, 10126, 10012, 50052, 10312, 10184, 10013, 50051)), " +
    "m1 AS (SELECT uid, COUNT(DISTINCT lead_key) AS eng, COUNT(DISTINCT IF(own, lead_key, NULL)) AS eng_o, " +
    "  COUNTIF(code IN (10114, 10206)) AS out_, COUNTIF(own AND code IN (10114, 10206)) AS out_o, " +
    "  COUNTIF(code = 10126) AS inb, COUNTIF(own AND code = 10126) AS inb_o, " +
    "  COUNTIF(code IN (10114, 10126)) AS con, COUNTIF(own AND code IN (10114, 10126)) AS con_o, " +
    "  SUM(IF(code IN (10114, 10126), secs, 0)) AS talk, SUM(IF(own AND code IN (10114, 10126), secs, 0)) AS talk_o, " +
    "  COUNTIF(code IN (10012, 50052)) AS notes, COUNTIF(own AND code IN (10012, 50052)) AS notes_o, " +
    "  COUNTIF(code IN (10312, 10184)) AS wa, COUNTIF(own AND code IN (10312, 10184)) AS wa_o, " +
    "  COUNTIF(code IN (10013, 50051)) AS fu, COUNTIF(own AND code IN (10013, 50051)) AS fu_o " +
    "  FROM act GROUP BY uid), " +
    "two AS (SELECT uid, lead_key, own FROM act WHERE code IN (10114, 10126) " +
    "        UNION DISTINCT SELECT owner AS uid, lead_key, TRUE AS own FROM a WHERE code = 10333 AND owner IS NOT NULL), " +
    "m2 AS (SELECT uid, COUNT(DISTINCT lead_key) AS eng2, COUNT(DISTINCT IF(own, lead_key, NULL)) AS eng2_o FROM two GROUP BY uid), " +
    "m3 AS (SELECT owner AS uid, COUNTIF(code = 10134) AS miss_o, COUNTIF(code = 10333) AS reply_o FROM a " +
    "       WHERE owner IS NOT NULL AND code IN (10134, 10333) GROUP BY owner), " +
    "u AS (SELECT uid FROM m1 UNION DISTINCT SELECT uid FROM m2 UNION DISTINCT SELECT uid FROM m3) " +
    "SELECT uid, IFNULL(eng, 0), IFNULL(eng_o, 0), IFNULL(eng2, 0), IFNULL(eng2_o, 0), IFNULL(out_, 0), IFNULL(out_o, 0), " +
    "  IFNULL(inb, 0), IFNULL(inb_o, 0), IFNULL(con, 0), IFNULL(con_o, 0), IFNULL(talk, 0), IFNULL(talk_o, 0), " +
    "  IFNULL(notes, 0), IFNULL(notes_o, 0), IFNULL(wa, 0), IFNULL(wa_o, 0), IFNULL(fu, 0), IFNULL(fu_o, 0), " +
    "  IFNULL(miss_o, 0), IFNULL(reply_o, 0) " +
    "FROM u LEFT JOIN m1 USING (uid) LEFT JOIN m2 USING (uid) LEFT JOIN m3 USING (uid) " +
    "WHERE uid IS NOT NULL AND uid != 'UNASSIGNED'";
  var p = function(n, v){ return {name: n, parameterType: {type: "DATE"}, parameterValue: {value: v}}; };
  var rows = bqRun_(sql, [p("f", f), p("t", t)]).map(function(r){
    return [String(r[0])].concat(r.slice(1).map(function(v){ return Number(v) || 0; }));
  });
  var upto = "";
  try {
    var s = bqRun_("SELECT FORMAT_TIMESTAMP('%d %b %Y, %H:%M', MAX(until), 'Asia/Kolkata') FROM `" + ds + ".activity_state`");
    upto = s.length && s[0][0] ? String(s[0][0]) : "";
  } catch (e) {}
  var out = {ok: true, from: f, to: t, first: PROD_FROM, fields: PROD_FIELDS, rows: rows, upto: upto,
             roster: readDuty_().map(function(r){ return [r[0], r[1], r[2], r[3], r[6], r[7], r[4] ? 1 : 0, r[5]]; })};
  try { var j = JSON.stringify(out); if (j.length < 95000) cache.put(key, j, 600); } catch (e) {}
  return out;
}

/* Leads behind "Inbound missed" / "WhatsApp replies" for some counselors (their own leads): Lead Id (decrypted here, in
   memory only), when it happened, and the first call on that lead afterwards (by anyone): when, by whom, connected or not. */
function prodLeads_(req, f, t){
  var code = req.kind === "reply" ? 10333 : 10134, ds = HI_BQ.table;
  var uids = (Array.isArray(req.uids) ? req.uids : []).map(String).filter(function(u){ return /^\d{3,7}$/.test(u); }).slice(0, 500);
  if (!uids.length) return {ok: true, rows: []};
  var sql =
    "WITH own AS (SELECT l.lead_key, ANY_VALUE(COALESCE(l.owner_uid, m.uid)) AS owner FROM `" + ds + ".leads` l " +
    "             LEFT JOIN `" + ds + ".owner_map` m ON m.owner_ref = l.owner_ref GROUP BY l.lead_key), " +
    "ev AS (SELECT a.lead_key, a.`at`, o.owner FROM `" + ds + ".activities` a JOIN own o USING (lead_key) " +
    "       WHERE a.code = @code AND o.owner IN UNNEST(@uids) AND DATE(a.`at`, 'Asia/Kolkata') BETWEEN @f AND @t), " +
    "cb AS (SELECT e.lead_key, e.`at`, e.owner, " +
    "         ARRAY_AGG(IF(x.`at` IS NULL, NULL, STRUCT(x.`at` AS t, x.uid AS uid, x.code IN (10114, 10126) AS con)) IGNORE NULLS ORDER BY x.`at` LIMIT 1) AS nx " +
    "       FROM ev e LEFT JOIN `" + ds + ".activities` x ON x.lead_key = e.lead_key AND x.code IN (10114, 10206, 10126) AND x.`at` > e.`at` " +
    "       GROUP BY e.lead_key, e.`at`, e.owner) " +
    "SELECT IF(i.lead_id_enc IS NULL, NULL, AEAD.DECRYPT_STRING(k.keyset, i.lead_id_enc, i.lead_key)), " +
    "  UNIX_MILLIS(cb.`at`), cb.owner, " +
    "  IF(ARRAY_LENGTH(cb.nx) > 0, UNIX_MILLIS(cb.nx[OFFSET(0)].t), NULL), IF(ARRAY_LENGTH(cb.nx) > 0, cb.nx[OFFSET(0)].uid, NULL), " +
    "  IF(ARRAY_LENGTH(cb.nx) > 0, cb.nx[OFFSET(0)].con, NULL) " +
    "FROM cb LEFT JOIN `" + ds + ".lead_ids` i USING (lead_key) " +
    "CROSS JOIN (SELECT keyset FROM `" + HI_BQ.keys + "` LIMIT 1) k " +
    "ORDER BY cb.`at` DESC LIMIT 5000";
  var p = function(n, v){ return {name: n, parameterType: {type: "DATE"}, parameterValue: {value: v}}; };
  var rows = bqRun_(sql, [p("f", f), p("t", t),
    {name: "code", parameterType: {type: "INT64"}, parameterValue: {value: String(code)}},
    {name: "uids", parameterType: {type: "ARRAY", arrayType: {type: "STRING"}}, parameterValue: {arrayValues: uids.map(function(u){ return {value: u}; })}}]);
  return {ok: true, kind: req.kind === "reply" ? "reply" : "miss", from: f, to: t,
          fields: ["leadId", "at", "owner", "nextAt", "nextBy", "nextConnected"],
          rows: rows.map(function(r){ return [r[0] || "", Number(r[1]) || 0, r[2] || "", r[3] === null ? 0 : Number(r[3]), r[4] || "", r[5] === "true" || r[5] === true]; })};
}
