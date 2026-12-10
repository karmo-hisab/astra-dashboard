/* Karmo Ka HisabKitab: ONE menu for every page.
   To add or rename a page, edit ONLY the MENU list below and upload this file.
   Every page loads this file right after its menu, so a page uploaded with an older menu still shows the full one. */
(function(){
  var MENU = "    <a href=\"structure.html\" data-page=\"structure\" data-short=\"Structure\" title=\"Team Structure\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-tree\"/></svg><span>Team Structure</span></a>\n    <a href=\"claim.html\" data-page=\"claim\" data-short=\"Claim\" title=\"Submit a Claim\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-send\"/></svg><span>Submit a Claim</span></a>\n    <a href=\"./\" data-page=\"index\" data-short=\"Claims\" title=\"Astra Claim Status\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-table\"/></svg><span>Astra Claim Status</span></a>\n    <a href=\"teams.html\" data-page=\"teams\" data-short=\"Teams\" title=\"Team Performance\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-chart\"/></svg><span>Team Performance</span></a>\n    <a href=\"conv.html\" data-page=\"conv\" data-short=\"Targets\" title=\"Conversions & Targets\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-target\"/></svg><span class=\"two\">Conversions<small>Daily &amp; targets</small></span></a>\n    <a href=\"report.html\" data-page=\"report\" data-short=\"Report\" title=\"Verification Report\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-hit\"/></svg><span>Verification Report</span></a>\n    <a href=\"apps.html\" data-page=\"apps\" data-short=\"TL Stats\" title=\"Team Leaders Stats (Application Follow Up)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-app\"/></svg><span class=\"two\">Team Leaders Stats<small>Application Follow Up</small></span></a>\n    <a href=\"highintent.html\" data-page=\"highintent\" data-short=\"Intent\" title=\"High Intent Leads\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-fired\"/></svg><span>High Intent Leads</span></a>\n    <a href=\"inflow.html\" data-page=\"inflow\" data-short=\"Inflow\" title=\"Lead Inflow (publisher × skill)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-inflow\"/></svg><span class=\"two\">Lead Inflow<small>Publisher × skill</small></span></a>\n    <a href=\"telephonic.html\" data-page=\"telephonic\" data-short=\"Telephonic\" title=\"Telephonic Report (2027 vs 2026 vs 2025)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-phone\"/></svg><span class=\"two\">Telephonic Report<small>2027 vs 2026 vs 2025</small></span></a>\n    <a href=\"lang.html\" data-page=\"lang\" data-short=\"Languages\" title=\"Language Follow-up\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-lang\"/></svg><span class=\"two\">Language Follow-up<small>Other-language cases</small></span></a>\n    <a href=\"tasks.html\" data-page=\"tasks\" data-short=\"Tasks\" title=\"Daily Tasks (Backend Operations)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-check\"/></svg><span class=\"two\">Daily Tasks<small>Backend operations</small></span></a>\n";
  var ICONS = "<symbol id=\"i-phone\" viewBox=\"0 0 24 24\"><path d=\"M5 3h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 7 7l1.4-2.3L21 15.5V19a2 2 0 0 1-2 2C10.7 21 3 13.3 3 5a2 2 0 0 1 2-2z\"/></symbol><symbol id=\"i-target\" viewBox=\"0 0 24 24\"><path d=\"M3 20h18\"/><path d=\"M6 20v-6M11 20V9M16 20v-9\"/><path d=\"M15 4h5v5\"/><path d=\"M20 4l-7 7\"/></symbol><symbol id=\"i-tree\" viewBox=\"0 0 24 24\"><rect x=\"9\" y=\"3\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"3\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"15\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 8v4M6 16v-2h12v2\"/></symbol><symbol id=\"i-send\" viewBox=\"0 0 24 24\"><path d=\"M22 2 11 13\"/><path d=\"M22 2 15 22l-4-9-9-4z\"/></symbol><symbol id=\"i-table\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"1.5\"/><path d=\"M3 9h18M3 14h18M9 9v11\"/></symbol><symbol id=\"i-chart\" viewBox=\"0 0 24 24\"><path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/></symbol><symbol id=\"i-hit\" viewBox=\"0 0 24 24\"><path d=\"M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.9-4.3-1.6-7.5-5.3-7.5-9.9V6z\"/><path d=\"M8.8 12.2l2.3 2.3 4.2-4.4\"/></symbol><symbol id=\"i-app\" viewBox=\"0 0 24 24\"><path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/></symbol><symbol id=\"i-fired\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.2\"/></symbol><symbol id=\"i-lang\" viewBox=\"0 0 24 24\"><path d=\"M4 5h9M8.5 3v2M6 5c.6 3.4 2.8 6 6 7.5M11 5c-.8 3.6-3.4 6.7-7 8.5\"/><path d=\"M12.5 21l4-10 4 10M14 17.5h5\"/></symbol><symbol id=\"i-inflow\" viewBox=\"0 0 24 24\"><path d=\"M12 3v11\"/><path d=\"M7.5 9.5 12 14l4.5-4.5\"/><path d=\"M3 14v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5\"/><path d=\"M3 14h5l1.5 2h5L16 14h5\"/></symbol><symbol id=\"i-check\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M8 12.5l2.8 2.8L16.5 9\"/></symbol>";
  var nav = document.querySelector("#sidenav nav");
  if (!nav) return;
  try{
    // icons the page may not have yet
    var need = ICONS.match(/<symbol id="[^"]+"[\s\S]*?<\/symbol>/g) || [], add = "";
    need.forEach(function(s){ var id = s.match(/id="([^"]+)"/)[1]; if (!document.getElementById(id)) add += s; });
    if (add){
      var box = document.createElement("div");
      box.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true"><defs>' + add + '</defs></svg>';
      document.body.insertBefore(box.firstChild, document.body.firstChild);
    }
    nav.innerHTML = "<!-- built by nav.js -->" + MENU;
    // phone bottom bar: one equal column per menu item, however many there are
    var st = document.createElement("style");
    st.textContent = "@media (max-width: 720px){ .sidenav nav{grid-template-columns:none!important;grid-auto-flow:column!important;grid-auto-columns:minmax(0,1fr)!important} }";
    document.head.appendChild(st);
  }catch(e){}
})();

/* Daily Tasks menu item: shown only to people on the Daily Tasks list (checked once a day) */
(function(){
  var URL_ = "https://script.google.com/macros/s/AKfycbykc1AABVhtOPqO224cI6ZDFXxC_qfowMt0Oi9Z_Wv43QNY4h-j_IM7dK1cwSvpt91N/exec";
  var a = document.querySelector('#sidenav a[data-page="tasks"]'); if (!a) return;
  a.hidden = true;
  try{
    var t = localStorage.getItem("hk_token"); if (!t || !/^https:\/\/script\.google\.com\//.test(URL_)) return;
    var p = JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))));
    var k = "hk_tasks_ok_" + p.email, day = new Date(Date.now() + 198e5).toISOString().slice(0, 10), c = JSON.parse(localStorage.getItem(k) || "null");
    if (c) a.hidden = !c.ok;                         // last known answer, shown straight away
    if ((c && c.d === day) || p.exp * 1000 < Date.now()) return;   // re-check once a day, with a valid sign-in
    fetch(URL_, {method: "POST", body: JSON.stringify({token: t, what: "canSee"})}).then(function(r){ return r.json(); }).then(function(j){
      if (!j.ok) return; localStorage.setItem(k, JSON.stringify({d: day, ok: !!j.allowed})); a.hidden = !j.allowed;
    }).catch(function(){});
  }catch(e){}
})();

/* Conversions menu item: shown only to heads (admins), coordinators and coaches; Lead Inflow and Telephonic Report: heads (admins) only (the data service decides; checked once a day) */
(function(){
  var URL_ = "https://script.google.com/macros/s/AKfycbwrIMxy6N874vreI4gv83OndtlEsfYKWwqIaWs4sdTwtxnTUObiv7BpEQNVTpeqd1Cc/exec";
  var a = document.querySelector('#sidenav a[data-page="conv"]'); if (!a) return;
  var lf = document.querySelector('#sidenav a[data-page="inflow"]') || {};   // Lead Inflow: heads (admins) only
  var tl = document.querySelector('#sidenav a[data-page="telephonic"]') || {};   // Telephonic Report: heads (admins) only, same check as Lead Inflow
  a.hidden = true; lf.hidden = true; tl.hidden = true;
  try{
    var t = localStorage.getItem("hk_token"); if (!t) return;
    var p = JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))));
    var k = "hk_conv2_ok_" + p.email, day = new Date(Date.now() + 198e5).toISOString().slice(0, 10), c = JSON.parse(localStorage.getItem(k) || "null");
    if (c){ a.hidden = !c.ok; lf.hidden = !c.lf; tl.hidden = !c.lf; }
    if ((c && c.d === day) || p.exp * 1000 < Date.now()) return;
    fetch(URL_, {method: "POST", body: JSON.stringify({token: t, what: "convAccess"})}).then(function(r){ return r.json(); }).then(function(j){
      if (!j.ok) return; localStorage.setItem(k, JSON.stringify({d: day, ok: !!j.allowed, lf: !!j.inflow})); a.hidden = !j.allowed; lf.hidden = !j.inflow; tl.hidden = !j.inflow;
    }).catch(function(){});
  }catch(e){}
})();
