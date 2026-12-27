/* In-App (SIM) call sync - run inside the owner's signed-in Meritto tab, on the "In-App Call Logs" page
   (/communications/communications-log-mobile). Reads the page's own list for each day and saves ONE ROW PER CALL to the
   dashboard: [counselor UID, start time, in/out, answered, seconds]. Student names and phone numbers are never kept or sent.
   Saving needs a one-time ticket (30 min) that only the signed-in dashboard owner can get (api({what: "appTicket"})).
   Use:  HKAPP.run(["26/12/2026", "25/12/2026"], ticket or function returning the ticket).then(...)  ->  {"26/12/2026": {rows, saved, err}, ...}          */
(function(){
  var IN_APP = "/communications/communications-log-mobile";
  if (/nopaperforms\.(io|com)$/.test(location.hostname) && location.pathname.indexOf(IN_APP) < 0){
    if (confirm("HK sync works on Meritto's In-App Call Logs page. Open it now? (Click the HK sync bookmark again there.)")) location.href = location.origin + IN_APP + location.hash;
    return;
  }
  if (location.pathname.indexOf(IN_APP) < 0 || typeof jsVars === "undefined") { alert("Open Meritto's In-App Call Logs page (signed in), then click HK sync."); return; }
  if (window.HKAPP && window.HKAPP.busy) { alert("HK sync is already running in this tab."); return; }
  var API = "https://script.google.com/macros/s/AKfycbwrIMxy6N874vreI4gv83OndtlEsfYKWwqIaWs4sdTwtxnTUObiv7BpEQNVTpeqd1Cc/exec";
  var sleep = function(ms){ return new Promise(function(r){ setTimeout(r, ms); }); };

  async function page(p, date){                         // the same request the page makes for "Load More Logs"
    var fd = [["_csrfToken", jsVars.csrfToken], ["college_id", String(jsVars.college_id || $("#CollegeIdSelect").val() || "")],
              ["counsellorsList", ""], ["callType", ""], ["search_common", ""], ["commDate", date + ", " + date], ["page", String(p)]];
    for (var i = 0; i < 3; i++){
      try {
        var r = await fetch(jsVars.LoadMoreMobileCommunicationLogs, {method: "POST", credentials: "same-origin",
          headers: {"X-CSRF-TOKEN": jsVars.csrfToken, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest"},
          body: new URLSearchParams(fd).toString()});
        return await r.text();
      } catch (e) { if (i === 2) throw e; await sleep(5000); }
    }
  }
  function when(s){                                     // "26/12/2026, 04:08 PM" (IST) -> Unix seconds
    var m = /(\d{2})\/(\d{2})\/(\d{4}),\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(s || ""); if (!m) return 0;
    var h = (+m[4]) % 12 + (/PM/i.test(m[6]) ? 12 : 0);
    return Math.floor(Date.parse(m[3] + "-" + m[2] + "-" + m[1] + "T" + String(h).padStart(2, "0") + ":" + m[5] + ":00+05:30") / 1000);
  }
  function secs(s){ var m = /(\d+)\s*Mins?\s*(\d+)\s*Secs?/i.exec(s || ""); return m ? (+m[1]) * 60 + (+m[2]) : 0; }

  async function readDay(date, st){
    var rows = [];
    for (var p = 0; p < 5000; p++){
      var h = await page(p, date), t = (h || "").trim();
      if (!t || t === "error") break;                   // "error" = no more rows
      if (t === "session_logout") throw new Error("signed out of Meritto: sign in again in the built-in browser");
      var d = new DOMParser().parseFromString("<table>" + h.replace("<head/>", "") + "</table>", "text/html");
      var trs = Array.prototype.filter.call(d.querySelectorAll("tr"), function(r){ return r.querySelectorAll("td").length >= 9; });
      if (!trs.length) break;
      trs.forEach(function(r){
        var c = Array.prototype.map.call(r.querySelectorAll("td"), function(td){ return td.textContent.trim().replace(/\s+/g, " "); });
        var uid = (/(\d{4,6})\s*$/.exec(c[3]) || [])[1];   // "Sunaina-TL-31529" -> 31529
        if (!uid){ st.noUid = (st.noUid || 0) + 1; return; }
        rows.push([uid, when(c[6]), /out/i.test(c[2]) ? "o" : "i", /answer/i.test(c[4]) ? 1 : 0, secs(c[8])]);
      });
      st.pages = p + 1; st.rows = rows.length;
      await sleep(250);
    }
    return rows;
  }
  async function save(day, rows, ticket){
    var t = typeof ticket === "function" ? ticket() : ticket;      // a function lets a long run use a fresh ticket
    var r = await fetch(API, {method: "POST", body: JSON.stringify({what: "appCallsSave", ticket: t, day: day, rows: rows})});
    return r.json();
  }
  async function savedDays(ticket){
    var r = await fetch(API, {method: "POST", body: JSON.stringify({what: "appCallsDays", ticket: typeof ticket === "function" ? ticket() : ticket})});
    var j = await r.json(); if (!j.ok) throw new Error(j.message || j.error || "could not read saved days"); return j;
  }
  function ddmm(iso){ var p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  function isoDay(d){ return new Date(d.getTime() + 5.5 * 3600000).toISOString().slice(0, 10); }   // IST date
  function box(){
    var b = document.getElementById("hkSyncBox");
    if (!b){ b = document.createElement("div"); b.id = "hkSyncBox";
      b.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#0b1220;color:#e6edf7;font:13px/1.45 system-ui,sans-serif;" +
        "padding:12px 14px;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.35);max-width:340px;border:1px solid #f0b429";
      document.body.appendChild(b); }
    return b;
  }
  function paint(st, note){
    var h = "<b style='color:#f0b429'>HK sync · In-App (SIM) calls</b><br>";
    Object.keys(st).forEach(function(d){ var s = st[d];
      h += d + ": " + (s.err ? "<span style='color:#ff8a8a'>" + s.err + "</span>" : s.saved !== undefined ? "<span style='color:#7ee2a8'>" + s.saved.toLocaleString() + " calls saved ✓</span>" : s.rows ? "reading… " + s.rows.toLocaleString() + " calls" : "waiting") + "<br>"; });
    box().innerHTML = h + "<small style='color:#9fb0c8'>" + (note || "Keep this tab open until it says done.") + "</small>";
  }
  window.HKAPP = {
    status: {}, done: false, busy: false,
    /* days to read: yesterday (always, it may have been read early) + any day of the last 7 that has nothing saved */
    plan: async function(ticket){
      var j = await savedDays(ticket), out = [], t0 = new Date(j.today + "T12:00:00+05:30");
      for (var k = 1; k <= 7; k++){ var d = isoDay(new Date(t0.getTime() - k * 86400000)); if (k === 1 || !j.days[d]) out.push(ddmm(d)); }
      return out;
    },
    auto: async function(ticket, onlyMissing){
      var me = this; me.busy = true;
      try {
        paint({}, "Checking which days are missing…");
        var dates = await me.plan(ticket);
        var timer = setInterval(function(){ paint(me.status); }, 1500);
        await me.run(dates, ticket);
        clearInterval(timer); paint(me.status, "Done. You can close this box (refresh the page).");
      } catch (e) { paint(me.status || {}, "<span style='color:#ff8a8a'>" + String(e && e.message || e) + "</span>"); }
      me.busy = false; return me.status;
    },
    run: async function(dates, ticket){
      this.done = false; this.status = {};
      for (var i = 0; i < dates.length; i++){
        var dt = dates[i], st = this.status[dt] = {pages: 0, rows: 0};
        try {
          var rows = await readDay(dt, st), res = await save(dt.split("/").reverse().join("-"), rows, ticket);
          st.saved = res.ok ? res.saved : 0; if (!res.ok) st.err = res.message || res.error;
        } catch (e) { st.err = String(e && e.message || e).slice(0, 200); }
      }
      this.done = true; return this.status;
    }
  };
  var m = /[#&]hkt=([a-f0-9]{64})/.exec(location.hash || "");
  if (m){ var tk = m[1]; history.replaceState(null, "", location.pathname + location.search); window.HKAPP.auto(tk); }
  else if (!window.HKAPP_NO_AUTO) alert("HK sync: open it from the Jobs page (Sync app calls now) so it has an upload ticket.");
})();
