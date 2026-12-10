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
    /* Pages grouped by category. Computer: each group folds open/closed (the group of the open page is always open; the rest
       are remembered). Phone: the bottom bar shows one tab per group; tapping it opens a small sheet with that group's pages.
       A group whose pages are all hidden for this person (rights) is not shown at all. */
    var GROUPS = [
      {id: "claims", label: "Claims", icon: "i-table", pages: ["claim", "index", "report"]},
      {id: "teams", label: "Teams", icon: "i-chart", pages: ["structure", "teams", "apps"]},
      {id: "leads", label: "Leads & Targets", short: "Leads", icon: "i-target", pages: ["conv", "highintent", "inflow", "telephonic"]},
      {id: "follow", label: "Follow-up", icon: "i-check", pages: ["lang", "tasks"]}
    ];
    var here = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
    var links = Array.prototype.slice.call(nav.querySelectorAll("a[data-page]")), used = {};
    var openSaved = {}; try{ openSaved = JSON.parse(localStorage.getItem("hk_nav_groups") || "{}") || {}; }catch(_){}
    var frag = document.createDocumentFragment();
    GROUPS.concat([{id: "other", label: "More", icon: "i-check", pages: null}]).forEach(function(g){
      var mine = links.filter(function(a){ var pg = a.getAttribute("data-page"); return g.pages ? g.pages.indexOf(pg) >= 0 : !used[pg]; });
      if (!mine.length) return;
      mine.forEach(function(a){ used[a.getAttribute("data-page")] = 1; });
      var cur = mine.some(function(a){ return a.getAttribute("data-page") === here; });
      var box = document.createElement("div"); box.className = "ngrp" + (cur ? " cur" : ""); box.setAttribute("data-g", g.id);
      var open = cur || openSaved[g.id] === 1;
      if (!open) box.classList.add("shut");
      box.innerHTML = '<button type="button" class="nghead" aria-expanded="' + (open ? "true" : "false") + '" data-short="' + (g.short || g.label) + '">' +
        '<svg class="ic lg ngico" aria-hidden="true"><use href="#' + g.icon + '"/></svg><span class="nglab">' + g.label + '</span>' +
        '<svg class="ngarr" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="ngitems"></div>';
      mine.forEach(function(a){ box.lastChild.appendChild(a); });
      frag.appendChild(box);
    });
    nav.innerHTML = "<!-- built by nav.js -->"; nav.appendChild(frag);
    var phone = function(){ return window.matchMedia("(max-width: 720px)").matches; };
    var closeSheets = function(except){ Array.prototype.forEach.call(nav.querySelectorAll(".ngrp.sheet"), function(b){ if (b !== except){ b.classList.remove("sheet"); b.firstChild.setAttribute("aria-expanded", "false"); } }); };
    nav.addEventListener("click", function(e){
      var h = e.target.closest(".nghead"); if (!h) return;
      var box = h.parentNode;
      if (phone()){
        var vis = box.querySelectorAll("a[data-page]:not([hidden])");
        if (vis.length === 1){ location.href = vis[0].getAttribute("href"); return; }   // one page in the group: go straight there
        var on = !box.classList.contains("sheet"); closeSheets(box); box.classList.toggle("sheet", on); h.setAttribute("aria-expanded", on ? "true" : "false");
        return;
      }
      if (document.documentElement.classList.contains("nav-mini")) return;   // icons-only menu: groups stay open
      var shut = box.classList.toggle("shut"); h.setAttribute("aria-expanded", shut ? "false" : "true");
      try{ var s = JSON.parse(localStorage.getItem("hk_nav_groups") || "{}") || {}; s[box.getAttribute("data-g")] = shut ? 0 : 1; localStorage.setItem("hk_nav_groups", JSON.stringify(s)); }catch(_){}
    });
    document.addEventListener("click", function(e){ if (phone() && !e.target.closest("#sidenav nav")) closeSheets(null); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeSheets(null); });
    // hide a group when none of its pages is allowed for this person (the menu items below are hidden by rights checks)
    var tidy = function(){ Array.prototype.forEach.call(nav.querySelectorAll(".ngrp"), function(b){ b.hidden = !b.querySelector("a[data-page]:not([hidden])"); }); };
    tidy(); try{ new MutationObserver(tidy).observe(nav, {subtree: true, attributes: true, attributeFilter: ["hidden"]}); }catch(_){}
    var st = document.createElement("style");
    st.textContent =
      ".sidenav nav{gap:2px!important}" +
      ".ngrp{display:flex;flex-direction:column;gap:2px}.ngrp[hidden]{display:none!important}" +
      ".nghead{display:flex;align-items:center;gap:10px;width:100%;background:none;border:0;color:#8C97B3;font:inherit;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:12px 12px 6px;cursor:pointer;text-align:left;border-radius:8px}" +
      ".nghead:hover{color:#fff}.nghead .ngico{display:none}.nghead .nglab{flex:1}" +
      ".ngarr{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}" +
      ".ngrp.shut .ngarr{transform:rotate(-90deg)}.ngrp.shut .ngitems{display:none}" +
      ".ngrp.cur.shut .nghead{color:#fff}" +
      ".ngitems{display:flex;flex-direction:column;gap:4px}" +
      "html.nav-mini .nghead{padding:6px 0;justify-content:center;pointer-events:none}html.nav-mini .nghead .nglab,html.nav-mini .nghead .ngarr{display:none}" +
      "html.nav-mini .nghead::before{content:'';display:block;width:60%;border-top:1px solid rgba(255,255,255,.15)}" +
      "html.nav-mini .ngrp.shut .ngitems{display:flex}" +
      "@media (max-width: 720px){" +
        ".sidenav nav{display:flex!important;flex-direction:row!important;grid-template-columns:none!important;gap:0!important;width:100%}" +
        ".ngrp{flex:1 1 0;min-width:0;position:static}" +
        ".nghead{flex-direction:column;justify-content:center;gap:2px;height:64px;padding:6px 2px;border-radius:0;color:var(--muted);text-transform:none;letter-spacing:0;font-size:10.5px;font-weight:600;text-align:center}" +
        ".nghead .ngico{display:block}.nghead .nglab,.nghead .ngarr{display:none}.nghead::after{content:attr(data-short);line-height:1.1}" +
        ".ngrp.cur .nghead{color:var(--accent)}.ngrp.sheet .nghead{color:var(--ink);background:var(--line-2)}" +
        ".ngrp .ngitems,.ngrp.shut .ngitems{display:none;position:fixed;left:10px;right:10px;bottom:calc(72px + env(safe-area-inset-bottom,0px));background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 -6px 24px rgba(0,0,0,.25);padding:8px;z-index:40;flex-direction:column;gap:2px}" +
        ".ngrp.sheet .ngitems{display:flex!important}" +
        ".sidenav .ngitems a,.sidenav .ngitems a[aria-current=\"page\"]{flex-direction:row!important;justify-content:flex-start!important;gap:12px!important;min-height:48px!important;padding:8px 12px!important;border-radius:10px!important;font-size:14px!important;color:var(--ink)!important}" +
        ".sidenav .ngitems a[aria-current=\"page\"]{background:var(--line-2)!important;color:var(--accent)!important}" +
        ".sidenav .ngitems a > span{display:inline!important}.sidenav .ngitems a > span.two{display:flex!important}.sidenav .ngitems a::after{content:none!important}" +
      "}";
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
