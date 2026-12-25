/* Karmo cache: big page data (High Intent, Conversions, Applications, Lead Inflow, audits) is saved in the browser's
   IndexedDB, which has no 5 MB limit (the quick "sessionStorage" refused High Intent). Saved per signed-in person,
   read only when younger than the page asks for, and wiped on Sign out. */
window.hkCache = (function(){
  var dbp = null;
  function db(){
    if (!dbp) dbp = new Promise(function(ok, no){
      try{ var r = indexedDB.open("hk_cache", 1);
        r.onupgradeneeded = function(){ r.result.createObjectStore("kv"); };
        r.onsuccess = function(){ ok(r.result); }; r.onerror = function(){ no(r.error); };
      }catch(e){ no(e); } });
    return dbp;
  }
  function who(){
    try{ var t = localStorage.getItem("hk_token"); return JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))))).email || ""; }catch(e){ return ""; }
  }
  function run(mode, fn){
    return db().then(function(d){ return new Promise(function(ok, no){
      var t = d.transaction("kv", mode), r = fn(t.objectStore("kv"));
      t.oncomplete = function(){ ok(r && r.result); }; t.onerror = function(){ no(t.error); }; t.onabort = function(){ no(t.error); };
    }); });
  }
  return {
    /* the saved object (with its own .at) when it belongs to this person and is younger than maxMs; else null */
    get: function(k, maxMs){
      return run("readonly", function(s){ return s.get(k); }).then(function(v){
        if (!v || !v.who || v.who !== who() || !v.val || (maxMs && Date.now() - (v.val.at || 0) > maxMs)) return null;
        return v.val; }).catch(function(){ return null; });
    },
    set: function(k, val){ return run("readwrite", function(s){ return s.put({who: who(), val: val}, k); }).catch(function(){}); },
    clear: function(){ return run("readwrite", function(s){ return s.clear(); }).catch(function(){}); }
  };
})();
document.addEventListener("click", function(e){ if (e.target.closest && e.target.closest("#signOutBtn")) window.hkCache.clear(); }, true);

/* Karmo Ka HisabKitab: ONE menu for every page.
   To add or rename a page, edit ONLY the MENU list below and upload this file.
   Every page loads this file right after its menu, so a page uploaded with an older menu still shows the full one. */
(function(){
  var MENU = "    <a href=\"structure.html\" data-page=\"structure\" data-short=\"Structure\" title=\"Team Structure\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-tree\"/></svg><span>Team Structure</span></a>\n    <a href=\"claim.html\" data-page=\"claim\" data-short=\"Claim\" title=\"Submit a Claim\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-send\"/></svg><span>Submit a Claim</span></a>\n    <a href=\"./\" data-page=\"index\" data-short=\"Claims\" title=\"Astra Claim Status\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-table\"/></svg><span>Astra Claim Status</span></a>\n    <a href=\"teams.html\" data-page=\"teams\" data-short=\"Teams\" title=\"Team Performance\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-chart\"/></svg><span>Team Performance</span></a>\n    <a href=\"conv.html\" data-page=\"conv\" data-short=\"Targets\" title=\"Conversions & Targets\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-target\"/></svg><span class=\"two\">Conversions<small>Daily &amp; targets</small></span></a>\n    <a href=\"report.html\" data-page=\"report\" data-short=\"Report\" title=\"Verification Report\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-hit\"/></svg><span>Verification Report</span></a>\n    <a href=\"apps.html\" data-page=\"apps\" data-short=\"TL Stats\" title=\"Team Leaders Stats (Application Follow Up)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-app\"/></svg><span class=\"two\">Team Leaders Stats<small>Application Follow Up</small></span></a>\n    <a href=\"highintent.html\" data-page=\"highintent\" data-short=\"Intent\" title=\"High Intent Leads\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-fired\"/></svg><span>High Intent Leads</span></a>\n    <a href=\"calls.html\" data-page=\"calls\" data-short=\"Calls\" title=\"Calls Handling (Ameyo calls)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-headset\"/></svg><span class=\"two\">Calls Handling<small>Ameyo calls</small></span></a>\n    <a href=\"productivity.html\" data-page=\"productivity\" data-short=\"Productivity\" title=\"Productivity (Meritto activity)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-chart\"/></svg><span class=\"two\">Productivity<small>Meritto activity</small></span></a>\n    <a href=\"inflow.html\" data-page=\"inflow\" data-short=\"Inflow\" title=\"Lead Inflow (publisher × skill)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-inflow\"/></svg><span class=\"two\">Lead Inflow<small>Publisher × skill</small></span></a>\n    <a href=\"telephonic.html\" data-page=\"telephonic\" data-short=\"Telephonic\" title=\"Telephonic Report (2027 vs 2026 vs 2025)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-phone\"/></svg><span class=\"two\">Telephonic Report<small>2027 vs 2026 vs 2025</small></span></a>\n    <a href=\"lang.html\" data-page=\"lang\" data-short=\"Languages\" title=\"Language Follow-up\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-lang\"/></svg><span class=\"two\">Language Follow-up<small>Other-language cases</small></span></a>\n    <a href=\"qa.html\" data-page=\"qa\" data-short=\"QA\" title=\"QA Audits (upload auditors' feedback)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-qa\"/></svg><span class=\"two\">QA Audits<small>Upload audit feedback</small></span></a>\n    <a href=\"tasks.html\" data-page=\"tasks\" data-short=\"Tasks\" title=\"Daily Tasks (Backend Operations)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-check\"/></svg><span class=\"two\">Daily Tasks<small>Backend operations</small></span></a>\n    <a href=\"uploadcheck.html\" data-page=\"uploadcheck\" data-short=\"Upload\" title=\"Upload check (tried & connected after an Ameyo upload)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-check\"/></svg><span class=\"two\">Upload check<small>Tried &amp; connected</small></span></a>\n    <a href=\"jobs.html\" data-page=\"jobs\" data-short=\"Jobs\" title=\"Jobs (Google Cloud schedules)\"><svg class=\"ic lg\" aria-hidden=\"true\"><use href=\"#i-pending\"/></svg><span class=\"two\">Jobs<small>Schedules &amp; errors</small></span></a>\n";
  var ICONS = "<symbol id=\"i-qa\" viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V2.8h6V4\"/><path d=\"M8.5 12.5l2.4 2.4 4.6-4.8\"/></symbol><symbol id=\"i-panel\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M9 4v16\"/><path d=\"M15 10l-2 2 2 2\"/></symbol><symbol id=\"i-search\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/></symbol><symbol id=\"i-phone\" viewBox=\"0 0 24 24\"><path d=\"M5 3h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 7 7l1.4-2.3L21 15.5V19a2 2 0 0 1-2 2C10.7 21 3 13.3 3 5a2 2 0 0 1 2-2z\"/></symbol><symbol id=\"i-target\" viewBox=\"0 0 24 24\"><path d=\"M3 20h18\"/><path d=\"M6 20v-6M11 20V9M16 20v-9\"/><path d=\"M15 4h5v5\"/><path d=\"M20 4l-7 7\"/></symbol><symbol id=\"i-tree\" viewBox=\"0 0 24 24\"><rect x=\"9\" y=\"3\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"3\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"15\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 8v4M6 16v-2h12v2\"/></symbol><symbol id=\"i-send\" viewBox=\"0 0 24 24\"><path d=\"M22 2 11 13\"/><path d=\"M22 2 15 22l-4-9-9-4z\"/></symbol><symbol id=\"i-table\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"1.5\"/><path d=\"M3 9h18M3 14h18M9 9v11\"/></symbol><symbol id=\"i-chart\" viewBox=\"0 0 24 24\"><path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/></symbol><symbol id=\"i-hit\" viewBox=\"0 0 24 24\"><path d=\"M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.9-4.3-1.6-7.5-5.3-7.5-9.9V6z\"/><path d=\"M8.8 12.2l2.3 2.3 4.2-4.4\"/></symbol><symbol id=\"i-app\" viewBox=\"0 0 24 24\"><path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/></symbol><symbol id=\"i-fired\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.2\"/></symbol><symbol id=\"i-lang\" viewBox=\"0 0 24 24\"><path d=\"M4 5h9M8.5 3v2M6 5c.6 3.4 2.8 6 6 7.5M11 5c-.8 3.6-3.4 6.7-7 8.5\"/><path d=\"M12.5 21l4-10 4 10M14 17.5h5\"/></symbol><symbol id=\"i-inflow\" viewBox=\"0 0 24 24\"><path d=\"M12 3v11\"/><path d=\"M7.5 9.5 12 14l4.5-4.5\"/><path d=\"M3 14v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5\"/><path d=\"M3 14h5l1.5 2h5L16 14h5\"/></symbol><symbol id=\"i-check\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M8 12.5l2.8 2.8L16.5 9\"/></symbol>";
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
      {id: "claims", label: "Claims", icon: "i-table", pages: ["claim", "index"]},
      {id: "teams", label: "Telephonic Team", short: "Telephonic", icon: "i-chart", pages: ["structure", "teams", "apps", "conv", "highintent", "calls", "productivity", "lang"]},
      {id: "backend", label: "Backend Support Team", short: "Backend", icon: "i-check", pages: ["report", "telephonic", "inflow", "qa", "tasks", "uploadcheck", "jobs"]}
    ];
    /* Computer: point at a category to see its pages beside the menu (click also opens it, for touch screens).
       Phone: the bottom bar shows one tab per category; tapping it opens a small sheet with that category's pages.
       A category whose pages are all hidden for this person (rights) is not shown at all. */
    var here = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
    var links = Array.prototype.slice.call(nav.querySelectorAll("a[data-page]")), used = {};
    var frag = document.createDocumentFragment();
    GROUPS.concat([{id: "other", label: "More", icon: "i-check", pages: null}]).forEach(function(g){
      var mine = links.filter(function(a){ var pg = a.getAttribute("data-page"); return g.pages ? g.pages.indexOf(pg) >= 0 : !used[pg]; });
      if (!mine.length) return;
      mine.forEach(function(a){ used[a.getAttribute("data-page")] = 1; });
      var cur = mine.some(function(a){ return a.getAttribute("data-page") === here; });
      var box = document.createElement("div"); box.className = "ngrp" + (cur ? " cur" : ""); box.setAttribute("data-g", g.id);
      var saved = {}; try{ saved = JSON.parse(localStorage.getItem("hk_nav_groups") || "{}") || {}; }catch(_){}
      if (saved[g.id] === 1 || (cur && saved[g.id] !== 0)) box.classList.add("open");
      box.innerHTML = '<button type="button" class="nghead" aria-haspopup="true" aria-expanded="false" title="' + g.label + '" data-short="' + (g.short || g.label) + '">' +
        '<svg class="ic lg ngico" aria-hidden="true"><use href="#' + g.icon + '"/></svg><span class="nglab">' + g.label + '</span>' +
        '<svg class="ngarr" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>' +
        '<div class="ngitems"><div class="ngtitle">' + g.label + '</div></div>';
      mine.forEach(function(a){ box.lastChild.appendChild(a); });
      frag.appendChild(box);
    });
    var sbox = document.createElement("div"); sbox.className = "ngsearch";
    sbox.innerHTML = '<button type="button" class="ngsbtn" title="Search for menu (Ctrl+K)" aria-haspopup="true" aria-expanded="false"><svg class="ic lg" aria-hidden="true"><use href="#i-search"/></svg><span class="nglab">Search for menu</span><kbd>Ctrl K</kbd></button>' +
      '<div class="ngspop" hidden><input type="search" placeholder="Search for menu…" aria-label="Search for menu" autocomplete="off"><div class="ngslist" role="listbox"></div></div>';
    nav.innerHTML = "<!-- built by nav.js -->"; nav.appendChild(sbox); nav.appendChild(frag);
    /* Top of the panel: logo and name, and the button that makes the panel slim / wide (moved up from the bottom) */
    var side = document.getElementById("sidenav");
    if (side && !side.querySelector(".ngtop")){
      var top = document.createElement("div"); top.className = "ngtop";
      top.innerHTML = '<a class="ngbrand" href="./" title="Karmo Ka HisabKitab"><img src="icon-192.png" alt=""><span class="ngname"><small>Karmo Ka</small>HisabKitab</span></a>';
      var col = document.getElementById("navCollapse");
      if (col){ col.classList.add("ngtoggle"); col.innerHTML = '<svg class="ic lg" aria-hidden="true"><use href="#i-panel"/></svg>'; col.title = "Slim / wide menu"; top.appendChild(col); }
      side.insertBefore(top, side.firstChild);
    }
    /* Computer: the menu opens as a slim icon bar (as before, the arrow at the bottom widens it, and the choice is remembered) */
    try{ if (!localStorage.getItem("hk_nav")) document.documentElement.classList.add("nav-mini"); }catch(_){}
    // Find a page: type to filter every page this person can open, Enter opens the first
    (function(){
      var btn = sbox.firstChild, pop = sbox.lastChild, inp = pop.firstChild, list = pop.lastChild;
      var pages = function(){ return Array.prototype.slice.call(nav.querySelectorAll(".ngrp:not([hidden]) a[data-page]:not([hidden])")).map(function(a){
        var g = a.closest(".ngrp"), sp = a.querySelector("span"), sm = sp && sp.querySelector("small");
        var name = sp ? (sp.firstChild && sp.firstChild.nodeType === 3 ? sp.firstChild.textContent : sp.textContent).trim() : a.textContent.trim();
        return {href: a.getAttribute("href"), name: name, sub: sm ? sm.textContent.trim() : "", group: g ? g.querySelector(".ngtitle").textContent : "", key: (a.getAttribute("title") || "") + " " + a.textContent}; }); };
      var draw = function(){
        var q = inp.value.trim().toLowerCase(), hits = pages().filter(function(p){ return !q || (p.key + " " + p.group).toLowerCase().indexOf(q) >= 0; });
        list.innerHTML = hits.length ? hits.map(function(p, i){ var e = function(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
          return '<a href="' + p.href + '" class="ngsitem' + (i ? "" : " first") + '"><b>' + e(p.name) + '</b><small>' + e(p.group) + (p.sub ? " · " + e(p.sub) : "") + '</small></a>'; }).join("") : '<div class="ngsnone">No page matches</div>';
      };
      var show = function(on){
        pop.hidden = !on; btn.setAttribute("aria-expanded", on ? "true" : "false");
        if (on){ var r = btn.getBoundingClientRect(), side = document.getElementById("sidenav").getBoundingClientRect();
          if (mini()){ pop.style.left = (side.right + 6) + "px"; pop.style.top = Math.max(8, r.top - 4) + "px"; pop.style.width = ""; }
          else { pop.style.left = r.left + "px"; pop.style.top = r.top + "px"; pop.style.width = Math.max(r.width, 340) + "px"; }
          inp.value = ""; draw(); setTimeout(function(){ inp.focus(); }, 0); }
      };
      btn.addEventListener("click", function(e){ e.stopPropagation(); show(pop.hidden); });
      inp.addEventListener("input", draw);
      inp.addEventListener("keydown", function(e){ if (e.key === "Enter"){ var f = list.querySelector("a"); if (f) location.href = f.getAttribute("href"); } if (e.key === "Escape") show(false); });
      document.addEventListener("click", function(e){ if (!pop.hidden && !e.target.closest(".ngsearch")) show(false); });
      document.addEventListener("keydown", function(e){
        if (window.matchMedia("(max-width: 720px)").matches) return;
        if (((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) || (e.key === "/" && !/input|textarea|select/i.test((document.activeElement || {}).tagName || ""))){ e.preventDefault(); show(true); }
      });
    })();
    var phone = function(){ return window.matchMedia("(max-width: 720px)").matches; };
    var mini = function(){ return document.documentElement.classList.contains("nav-mini"); };
    var closeAll = function(except){ Array.prototype.forEach.call(nav.querySelectorAll(".ngrp.sheet,.ngrp.fly"), function(b){ if (b !== except){ b.classList.remove("sheet", "fly"); b.firstChild.setAttribute("aria-expanded", "false"); } }); };
    // computer: place the pop-out next to its category, inside the window
    var place = function(box){
      if (phone()) return;
      var h = box.firstChild.getBoundingClientRect(), side = document.getElementById("sidenav").getBoundingClientRect(), it = box.lastChild;
      it.style.left = (Math.min(h.right, side.right) - 2) + "px"; it.style.top = Math.max(8, h.top - 6) + "px";
      var r = it.getBoundingClientRect(); if (r.bottom > innerHeight - 8) it.style.top = Math.max(8, innerHeight - 8 - r.height) + "px";
    };
    Array.prototype.forEach.call(nav.querySelectorAll(".ngrp"), function(box){
      box.addEventListener("mouseenter", function(){ if (!phone() && mini()){ closeAll(box); box.classList.add("fly"); place(box); box.firstChild.setAttribute("aria-expanded", "true"); } });
      box.addEventListener("mouseleave", function(){ if (!phone() && mini()){ box.classList.remove("fly"); box.firstChild.setAttribute("aria-expanded", "false"); } });
      box.addEventListener("focusin", function(){ if (!phone() && mini()){ closeAll(box); box.classList.add("fly"); place(box); } });
      box.addEventListener("focusout", function(e){ if (!phone() && !box.contains(e.relatedTarget)) box.classList.remove("fly"); });
    });
    nav.addEventListener("click", function(e){
      var h = e.target.closest(".nghead"); if (!h) return;
      var box = h.parentNode, vis = box.querySelectorAll("a[data-page]:not([hidden])");
      if (vis.length === 1){ location.href = vis[0].getAttribute("href"); return; }   // one page in the category: go straight there
      if (!phone() && !mini()){                                                   // wide menu: open/close the category in place
        var op = box.classList.toggle("open"); h.setAttribute("aria-expanded", op ? "true" : "false");
        try{ var s = JSON.parse(localStorage.getItem("hk_nav_groups") || "{}") || {}; s[box.getAttribute("data-g")] = op ? 1 : 0; localStorage.setItem("hk_nav_groups", JSON.stringify(s)); }catch(_){}
        return;
      }
      var cls = phone() ? "sheet" : "fly", on = !box.classList.contains(cls) || !phone();
      closeAll(box); box.classList.toggle(cls, on); h.setAttribute("aria-expanded", on ? "true" : "false"); if (on) place(box);
    });
    document.addEventListener("click", function(e){ if (!e.target.closest("#sidenav nav")) closeAll(null); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeAll(null); });
    // hide a category when none of its pages is allowed for this person (menu items are hidden by the rights checks below)
    var tidy = function(){ Array.prototype.forEach.call(nav.querySelectorAll(".ngrp"), function(b){ var h = !b.querySelector("a[data-page]:not([hidden])"); if (b.hidden !== h) b.hidden = h; }); };   // change only when needed (no loop)
    tidy(); try{ new MutationObserver(tidy).observe(nav, {subtree: true, attributes: true, attributeFilter: ["hidden"]}); }catch(_){}
    var st = document.createElement("style");
    st.textContent =
      ".ngrp{position:relative}.ngrp[hidden]{display:none!important}" +
      ".nghead{display:flex;align-items:center;gap:12px;width:100%;min-height:44px;box-sizing:border-box;background:none;border:0;color:#D2D8E6;font:inherit;font-size:14px;font-weight:500;padding:10px 12px;cursor:pointer;text-align:left;border-radius:10px;white-space:nowrap;overflow:hidden}" +
      ".nghead .ngico{flex:none}.nghead .nglab{flex:1;overflow:hidden;text-overflow:ellipsis}" +
      ".ngarr{width:14px;height:14px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;opacity:.7}" +
      ".ngrp:hover .nghead,.ngrp.fly .nghead{background:rgba(255,255,255,.08);color:#fff}" +
      ".ngrp.cur .nghead{background:#fff;color:#0B1B3F;font-weight:600}" +
      ":root[data-theme=\"dark\"] .ngrp.cur .nghead{background:#1D2A4A;color:#fff}" +
      "@media (prefers-color-scheme: dark){ :root:not([data-theme=\"light\"]) .ngrp.cur .nghead{background:#1D2A4A;color:#fff} }" +
      ".ngitems{display:none;position:fixed;z-index:60;min-width:250px;flex-direction:column;gap:2px;padding:8px;background:#13234A;border:1px solid rgba(255,255,255,.12);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.35)}" +
      ".ngrp.fly .ngitems{display:flex}" +
      ".ngtitle{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#8C97B3;padding:6px 12px 6px}" +
      ".sidenav .ngitems a{white-space:nowrap}" +
      ".sidenav .ngitems a[aria-current=\"page\"]{background:#fff;color:#0B1B3F}" +
      "@media (min-width: 721px){" +
        ":root:not(.nav-mini){--navw:268px}html:not(.nav-mini) .ngsbtn .nglab{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
        "html:not(.nav-mini) .ngtitle{display:none}" +
        "html:not(.nav-mini) .ngrp .ngitems{position:static;display:none;min-width:0;background:none;border:0;box-shadow:none;padding:4px 0 8px 0;margin:2px 0 0 21px;border-left:1px solid rgba(255,255,255,.16);border-radius:0;flex-direction:column;gap:2px}" +
        "html:not(.nav-mini) .ngrp.open .ngitems{display:flex}" +
        "html:not(.nav-mini) .ngrp .ngarr{transform:rotate(90deg);transition:transform .15s}html:not(.nav-mini) .ngrp.open .ngarr{transform:rotate(-90deg)}" +
        "html:not(.nav-mini) .ngrp.cur .nghead,html:not(.nav-mini) .ngrp.open .nghead{background:rgba(255,255,255,.06)!important;color:#fff!important;font-weight:600}" +
        "html:not(.nav-mini) .ngrp.cur .nghead .ngico{color:#3B82F6}" +
        "html:not(.nav-mini) .ngrp:hover .nghead{background:rgba(255,255,255,.08)}" +
        "html:not(.nav-mini) .sidenav .ngitems a{margin-left:14px;padding:9px 12px!important;min-height:0!important;border-radius:8px!important;font-size:14px;font-weight:500;color:#C9D1E3;background:none}" +
        "html:not(.nav-mini) .sidenav .ngitems a .ic{display:none}" +
        "html:not(.nav-mini) .sidenav .ngitems a:hover{background:rgba(255,255,255,.07);color:#fff}" +
        "html:not(.nav-mini) .sidenav .ngitems a[aria-current=\"page\"]{background:rgba(59,130,246,.16)!important;color:#60A5FA!important;font-weight:600}" +
        "html:not(.nav-mini) .sidenav .ngitems a[aria-current=\"page\"] small{color:#93C5FD}" +
        ".ngsbtn{height:46px!important}html:not(.nav-mini) .ngsbtn{border:1.5px solid rgba(96,165,250,.55);background:rgba(255,255,255,.04)}" +
        "html:not(.nav-mini) .ngsbtn:focus-visible,html:not(.nav-mini) .ngsbtn[aria-expanded=\"true\"]{border-color:#60A5FA;box-shadow:0 0 0 3px rgba(59,130,246,.25)}" +
      "}" +
      ".ngtop{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 2px 14px;margin:0 0 12px;border-bottom:1px solid rgba(255,255,255,.08);position:relative}" +
      ".ngbrand{display:flex!important;align-items:center;gap:10px!important;padding:0!important;min-height:0!important;background:none!important;color:#fff!important;text-decoration:none;overflow:hidden}" +
      ".ngbrand img{width:36px;height:36px;border-radius:9px;flex:none;border:1px solid rgba(255,255,255,.15)}" +
      ".ngname{display:flex!important;flex-direction:column;font-family:'Source Serif 4',Georgia,serif;font-weight:700;font-size:18px;line-height:1.05;white-space:nowrap;letter-spacing:.2px}" +
      ".ngname small{font-family:Inter,system-ui,sans-serif;font-size:10.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#8C97B3}" +
      ".sidenav .ngtop .ngtoggle{display:flex!important;align-items:center;justify-content:center;width:34px;height:34px;padding:0!important;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#C3CBE0;flex:none;cursor:pointer}" +
      ".sidenav .ngtop .ngtoggle:hover{color:#fff;border-color:rgba(255,255,255,.35)}" +
      ".sidenav .ngtop .ngtoggle .ic{transform:none!important}" +
      "html.nav-mini .ngtop{justify-content:center;padding-bottom:14px}html.nav-mini .ngname{display:none!important}" +
      "html.nav-mini .ngtop{flex-direction:column;gap:10px}" +
      "html.nav-mini .sidenav .ngtop .ngtoggle{width:34px;height:30px}" +
      "html.nav-mini .sidenav .ngtop .ngtoggle .ic{transform:scaleX(-1)!important}" +
      "@media (min-width: 721px){ .sidenav{padding-top:16px!important;justify-content:flex-start!important} .topbar .brand > img{display:none} }" +
      "html.nav-mini{--navw:76px}" +
      "html.nav-mini .sidenav{padding-left:12px;padding-right:12px}" +
      "html.nav-mini .sidenav nav{gap:10px!important;align-items:center}" +
      "html.nav-mini .ngrp{width:48px}" +
      "html.nav-mini .nghead{justify-content:center;width:48px;height:48px;min-height:48px;padding:0;border-radius:12px;color:#C3CBE0;border:1px solid transparent}" +
      "html.nav-mini .nghead .ic{width:22px;height:22px}" +
      "html.nav-mini .nghead .nglab,html.nav-mini .nghead .ngarr{display:none}" +
      "html.nav-mini .ngrp.cur .nghead{background:rgba(59,130,246,.16)!important;color:#93C5FD!important;border-color:rgba(96,165,250,.55);box-shadow:0 0 14px rgba(59,130,246,.35)}" +
      "html.nav-mini .ngrp:hover .nghead,html.nav-mini .ngrp.fly .nghead{background:rgba(255,255,255,.08);color:#fff}" +
      ".ngsearch{margin-bottom:6px}" +
      ".ngsbtn{display:flex;align-items:center;gap:10px;width:100%;height:42px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#AEB8D0;font:inherit;font-size:13.5px;padding:0 12px;cursor:pointer;text-align:left}" +
      ".ngsbtn:hover{color:#fff;border-color:rgba(255,255,255,.3)}.ngsbtn .nglab{flex:1}" +
      ".ngsbtn kbd{font:inherit;font-size:11px;border:1px solid rgba(255,255,255,.2);border-radius:5px;padding:0 6px;opacity:.75}" +
      "html.nav-mini .ngsbtn{width:48px;height:48px;justify-content:center;padding:0;border-radius:12px}html.nav-mini .ngsbtn .nglab,html.nav-mini .ngsbtn kbd{display:none}" +
      ".ngspop{position:fixed;z-index:70;width:300px;background:#13234A;border:1px solid rgba(255,255,255,.14);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.35);padding:8px}" +
      ".ngspop[hidden]{display:none}" +
      ".ngspop input{width:100%;box-sizing:border-box;height:38px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;padding:0 10px;font:inherit;font-size:14px;outline:none}" +
      ".ngspop input:focus{border-color:#60A5FA}" +
      ".ngslist{display:flex;flex-direction:column;gap:2px;margin-top:6px;max-height:60vh;overflow:auto}" +
      ".ngsitem{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:1px!important;padding:8px 10px!important;border-radius:8px;color:#E3E8F3!important;text-decoration:none;min-height:0!important}" +
      ".sidenav .ngslist a.ngsitem{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:3px!important;height:auto!important;min-height:0!important;padding:9px 12px!important;line-height:1.25!important;white-space:normal!important;overflow:visible!important;border-radius:8px!important;background:none;color:#E3E8F3!important}" +
      ".sidenav .ngslist a.ngsitem::after{content:none!important}" +
      ".sidenav .ngslist a.ngsitem:hover,.sidenav .ngslist a.ngsitem.first{background:rgba(255,255,255,.08)!important}" +
      ".ngsitem b{display:block!important;font-weight:600;font-size:14px;line-height:1.25}.ngsitem small{display:block!important;font-size:11.5px;line-height:1.3;color:#8C97B3;font-weight:500}" +
      ".ngspop{width:320px}.ngslist{gap:1px!important}" +
      ".ngsnone{padding:10px;color:#8C97B3;font-size:13px}" +
      "html.nav-mini .sidenav .ngsitem span,html.nav-mini .sidenav .ngsitem b{display:inline}" +
      "html.nav-mini .sidenav .ngitems a{justify-content:flex-start;padding:10px 12px}" +
      "html.nav-mini .sidenav .ngitems span{display:inline}html.nav-mini .sidenav .ngitems span.two{display:flex}" +
      "@media (max-width: 720px){" +
        ".sidenav nav{display:flex!important;flex-direction:row!important;grid-template-columns:none!important;gap:0!important;width:100%}" +
        ".ngsearch{display:none!important}html.nav-mini{--navw:0px}.ngtop{display:none!important}" +
        ".ngrp{flex:1 1 0;min-width:0;position:static}" +
        ".nghead,.ngrp.cur .nghead,.ngrp:hover .nghead{flex-direction:column;justify-content:center;gap:2px;height:64px;padding:6px 2px;border-radius:0;background:none!important;color:var(--muted)!important;font-size:10.5px;font-weight:600;text-align:center}" +
        ".nghead .nglab,.nghead .ngarr{display:none}.nghead::after{content:attr(data-short);line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}" +
        ".ngrp.cur .nghead{color:var(--accent)!important}.ngrp.sheet .nghead{color:var(--ink)!important;background:var(--line-2)!important}" +
        ".ngitems,.ngrp.fly .ngitems{display:none;left:10px!important;right:10px;top:auto!important;bottom:calc(72px + env(safe-area-inset-bottom,0px));min-width:0;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 -6px 24px rgba(0,0,0,.25);z-index:40}" +
        ".ngrp.sheet .ngitems{display:flex!important}.ngtitle{color:var(--muted)}" +
        ".sidenav .ngitems a,.sidenav .ngitems a[aria-current=\"page\"]{flex-direction:row!important;justify-content:flex-start!important;gap:12px!important;min-height:48px!important;padding:8px 12px!important;border-radius:10px!important;font-size:14px!important;color:var(--ink)!important;background:none!important}" +
        ".sidenav .ngitems a[aria-current=\"page\"]{background:var(--line-2)!important;color:var(--accent)!important}" +
        ".sidenav .ngitems a > span{display:inline!important}.sidenav .ngitems a > span.two{display:flex!important}.sidenav .ngitems a::after{content:none!important}" +
      "}";
    document.head.appendChild(st);
  }catch(e){}
})();

/* Jobs menu item: only the dashboard owner (the page and its data service check this too) */
(function(){
  var a = document.querySelector('#sidenav a[data-page="jobs"]'); if (!a) return;
  a.hidden = true;
  try{
    var t = localStorage.getItem("hk_token"); if (!t) return;
    var p = JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))));
    a.hidden = String(p.email || "").toLowerCase().split("@")[0] !== "rahul.22280";
  }catch(e){}
})();

/* Upload check menu item: only the backend team members on the list (the page and its data service check this too) */
(function(){
  var a = document.querySelector('#sidenav a[data-page="uploadcheck"]'); if (!a) return;
  a.hidden = true;
  try{
    var t = localStorage.getItem("hk_token"); if (!t) return;
    var p = JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))));
    a.hidden = ["rahul.22280", "aman.27103", "vandana.sharma", "sunil.14189"].indexOf(String(p.email || "").toLowerCase().split("@")[0]) < 0;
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
    if ((c && Date.now() - (c.at || 0) < 30 * 60000) || p.exp * 1000 < Date.now()) return;   // re-check once a day, with a valid sign-in
    fetch(URL_, {method: "POST", body: JSON.stringify({token: t, what: "canSee"})}).then(function(r){ return r.json(); }).then(function(j){
      if (!j.ok) return; localStorage.setItem(k, JSON.stringify({d: day, ok: !!j.allowed})); a.hidden = !j.allowed;
    }).catch(function(){});
  }catch(e){}
})();

/* Conversions menu item: shown only to heads (admins), coordinators and coaches; Lead Inflow and Telephonic Report: heads (admins) only; QA Audits: auditors and admins (the data service decides; checked again every 30 minutes, so a new admin gets the links quickly) */
(function(){
  var URL_ = "https://script.google.com/macros/s/AKfycbwrIMxy6N874vreI4gv83OndtlEsfYKWwqIaWs4sdTwtxnTUObiv7BpEQNVTpeqd1Cc/exec";
  var a = document.querySelector('#sidenav a[data-page="conv"]'); if (!a) return;
  var lf = document.querySelector('#sidenav a[data-page="inflow"]') || {};   // Lead Inflow: heads (admins) only
  var tl = document.querySelector('#sidenav a[data-page="telephonic"]') || {};   // Telephonic Report: heads (admins) only, same check as Lead Inflow
  var qa = document.querySelector('#sidenav a[data-page="qa"]') || {};           // QA Audits: admins, coaches and auditors
  a.hidden = true; lf.hidden = true; tl.hidden = true; qa.hidden = true;
  try{
    var t = localStorage.getItem("hk_token"); if (!t) return;
    var p = JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))));
    var k = "hk_conv5_ok_" + p.email, c = JSON.parse(localStorage.getItem(k) || "null");
    if (c){ a.hidden = !c.ok; lf.hidden = !c.lf; tl.hidden = !c.lf; qa.hidden = !c.qa; }
    if ((c && Date.now() - (c.at || 0) < 30 * 60000) || p.exp * 1000 < Date.now()) return;   // re-check every 30 minutes
    fetch(URL_, {method: "POST", body: JSON.stringify({token: t, what: "convAccess"})}).then(function(r){ return r.json(); }).then(function(j){
      if (!j.ok) return; localStorage.setItem(k, JSON.stringify({at: Date.now(), ok: !!j.allowed, lf: !!j.inflow, qa: !!j.qa})); a.hidden = !j.allowed; lf.hidden = !j.inflow; tl.hidden = !j.inflow; qa.hidden = !j.qa;
    }).catch(function(){});
  }catch(e){}
})();

/* Calls Handling menu item: only the people in PREVIEW see it until it is approved for everyone (then set SHOW_ALL = true).
   The page itself also checks this on the data service, so hiding the link is only for tidiness. */
(function(){
  var SHOW_ALL = true, PREVIEW = ["rahul.22280@lpu.co.in"];
  var a = document.querySelector('#sidenav a[data-page="calls"]'); if (!a) return;
  a.hidden = !SHOW_ALL;
  if (SHOW_ALL) return;
  try{
    var t = localStorage.getItem("hk_token"); if (!t) return;
    var p = JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))));
    a.hidden = PREVIEW.indexOf(String(p.email || "").toLowerCase()) < 0;
  }catch(e){}
})();

/* Productivity menu item: open to everyone (23 Dec 2026). Set SHOW_ALL = false to show it only to the owner again.
   The data service checks this too, so hiding the link is only for tidiness. */
(function(){
  var SHOW_ALL = true;
  var a = document.querySelector('#sidenav a[data-page="productivity"]'); if (!a) return;
  a.hidden = !SHOW_ALL;
  if (SHOW_ALL) return;
  try{
    var t = localStorage.getItem("hk_token"); if (!t) return;
    var p = JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))));
    a.hidden = String(p.email || "").toLowerCase().split("@")[0] !== "rahul.22280";
  }catch(e){}
})();

/* Long menu on a computer: the page list scrolls inside the left menu (the bottom bar on phones is unchanged) */
(function(){
  try{
    var st = document.createElement("style");
    st.textContent = "@media (min-width: 721px){#sidenav{overflow:hidden}#sidenav > nav{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent;padding-bottom:8px}" +
      "#sidenav > nav::-webkit-scrollbar{width:6px}#sidenav > nav::-webkit-scrollbar-thumb{background:rgba(255,255,255,.25);border-radius:3px}}" +
      /* use the whole screen width, and keep big tables in their own scroll box: the header row stays in view and the sideways scrollbar is always visible */
      "@media (min-width: 721px){.wrap{max-width:2000px!important;padding-left:24px!important;padding-right:24px!important}" +
      ".tablebox,.cvwrap{max-height:calc(100vh - 110px);overflow:auto!important}" +
      ".tablebox thead th,.cvwrap thead th{position:sticky;top:0}" +
      ".tablebox::-webkit-scrollbar,.cvwrap::-webkit-scrollbar{height:12px;width:10px}.tablebox::-webkit-scrollbar-thumb,.cvwrap::-webkit-scrollbar-thumb{background:rgba(100,116,139,.45);border-radius:6px}}" +
      /* easier to read: a thin line between columns, light banding on every other row, filter-row labels wide enough for two words */
      ".tablebox th,.tablebox td{border-right:1px solid var(--line)}.tablebox th:last-child,.tablebox td:last-child{border-right:none}" +
      ".tablebox thead th{border-bottom:2px solid var(--line)}" +
      ".tablebox tbody tr:nth-child(even) td{background-image:linear-gradient(rgba(100,116,139,.05),rgba(100,116,139,.05))}" +
      ".tablebox tbody tr:hover td{background-image:linear-gradient(rgba(37,99,235,.07),rgba(37,99,235,.07))}" +
      ".flabel{width:104px!important;line-height:1.25}";
    document.head.appendChild(st);
    var cur = document.querySelector('#sidenav a[aria-current="page"]'); if (cur && cur.scrollIntoView) setTimeout(function(){ cur.scrollIntoView({block: "nearest"}); }, 50);
  }catch(e){}
})();
