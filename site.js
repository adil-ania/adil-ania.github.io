/* Interactive features for Ania Adil's website */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- styles ---------- */
  var css = "\n  html[data-theme=\"dark\"]{--ink:#ececec;--muted:#a3a3a3;--line:#2b2b2b;--bg:#0a0a0a;--card:#161616;--accent:#e0b25c;--accent-soft:#2a2214}\n  html[data-theme=\"dark\"] nav{background:rgba(10,10,10,.92)}\n  html[data-theme=\"dark\"] .hero img{border-color:#161616}\n  html[data-theme=\"dark\"] .btn.primary{color:#111}html[data-theme=\"dark\"] .btn.primary:hover{background:#c9973f}\n  body,nav,.card{transition:background-color .3s,color .3s,border-color .3s}\n  .nav-tools{display:flex;align-items:center;gap:.4rem}\n  .icon-btn{background:none;border:1px solid var(--line);color:var(--ink);border-radius:999px;width:36px;height:36px;cursor:pointer;font-size:1rem;display:inline-flex;align-items:center;justify-content:center}\n  .icon-btn:hover{border-color:var(--accent);color:var(--accent)}\n  #menu-btn{display:none}\n  nav ul a.active{color:var(--accent);font-weight:600}\n  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;padding:2rem 1.5rem 0}\n  .stat{text-align:center;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:1.1rem .5rem}\n  .stat b{display:block;font-family:\"Source Serif 4\",Georgia,serif;font-size:2.2rem;color:var(--accent);line-height:1.1}\n  .stat span{font-size:.85rem;color:var(--muted)}\n  .card{cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s}\n  .card:hover,.card:focus{transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,.08);border-color:var(--accent);outline:none}\n  .card .more{display:inline-block;margin-top:.7rem;font-size:.85rem;color:var(--accent);font-weight:500}\n  .pub-tools{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin-bottom:1.6rem}\n  .pub-tools input{flex:1 1 240px;padding:.55rem .9rem;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);font:inherit;font-size:.92rem}\n  .pub-tools input:focus{outline:2px solid var(--accent);outline-offset:1px}\n  .chip{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:.35rem .8rem;font:inherit;font-size:.85rem;cursor:pointer}\n  .chip:hover{border-color:var(--accent)}\n  .chip.on{background:var(--accent);border-color:var(--accent);color:#fff}\n  html[data-theme=\"dark\"] .chip.on{color:#111}html[data-theme=\"dark\"] .pub-tools input::-webkit-search-cancel-button{filter:grayscale(1)}\n  .chip small{opacity:.75;margin-left:.2rem}\n  .topic-pill{display:none;align-items:center;gap:.4rem;background:var(--accent-soft);color:var(--accent);border-radius:999px;padding:.3rem .5rem .3rem .8rem;font-size:.85rem;font-weight:500}\n  .topic-pill.show{display:inline-flex}\n  .topic-pill button{background:none;border:0;color:inherit;cursor:pointer;font-size:1rem;line-height:1}\n  .pub-count{font-size:.85rem;color:var(--muted);width:100%}\n  .no-results{display:none;color:var(--muted);font-style:italic}\n  ol.pubs li{position:relative;transition:background-color .2s;border-radius:6px}\n  ol.pubs li:hover{background:var(--accent-soft)}\n  .cite-btn{margin-left:.4rem;font-size:.78rem;border:1px solid var(--line);background:var(--card);color:var(--muted);border-radius:4px;padding:.05rem .45rem;cursor:pointer;opacity:0;transition:opacity .2s}\n  ol.pubs li:hover .cite-btn,.cite-btn:focus{opacity:1}\n  .cite-btn.done{color:#1a7f4b;border-color:#1a7f4b;opacity:1}\n  mark{background:#ffe58a;color:inherit;border-radius:2px;padding:0 1px}\n  html[data-theme=\"dark\"] mark{background:#6b5a14}\n  #to-top{position:fixed;right:1.2rem;bottom:1.2rem;width:44px;height:44px;border-radius:50%;border:0;background:var(--accent);color:#fff;font-size:1.2rem;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18);opacity:0;pointer-events:none;transform:translateY(10px);transition:opacity .25s,transform .25s;z-index:20}\n  #to-top.show{opacity:1;pointer-events:auto;transform:none}\n  .reveal{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease}\n  .reveal.in{opacity:1;transform:none}\n  @media (max-width:720px){\n    #menu-btn{display:inline-flex}\n    nav ul{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;gap:0;background:var(--bg);border-bottom:1px solid var(--line);padding:.4rem 1.5rem 1rem}\n    nav ul.open{display:flex}\n    nav ul li a{display:block;padding:.55rem 0;font-size:1rem}\n    .stats{grid-template-columns:repeat(2,1fr)}\n    .cite-btn{opacity:1}\n  }";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- nav: theme toggle + mobile menu ---------- */
  var navWrap = $("nav .wrap"), navList = $("nav ul");
  var tools = document.createElement("div");
  tools.className = "nav-tools";
  tools.innerHTML = '<button class="icon-btn" id="theme-btn" aria-label="Switch dark/light mode"></button>' +
                    '<button class="icon-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>';
  navWrap.appendChild(tools);
  navWrap.style.position = "relative";

  var themeBtn = $("#theme-btn");
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    themeBtn.textContent = t === "dark" ? "☀" : "☾";
    themeBtn.title = t === "dark" ? "Light mode" : "Dark mode";
  }
  var saved = store.get("theme");
  setTheme(saved || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  themeBtn.addEventListener("click", function () {
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(t); store.set("theme", t);
  });

  var menuBtn = $("#menu-btn");
  menuBtn.addEventListener("click", function () {
    var open = navList.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "✕" : "☰";
  });
  $$("a", navList).forEach(function (a) {
    a.addEventListener("click", function () {
      navList.classList.remove("open"); menuBtn.textContent = "☰"; menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* active section highlight */
  var navLinks = $$("a[href^='#']", navList);
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { secObs.observe(s); });
  }

  /* ---------- stats with count-up ---------- */
  var pubItems = $$("#publications ol.pubs li");
  var students = {};
  $$("#teaching .two li").forEach(function (li) { students[li.textContent.split("(")[0].trim()] = 1; });
  var talks = $$("#talks ul.plain li").length;
  var stats = [
    [pubItems.length, "Publications"],
    [talks, "Talks"],
    [Object.keys(students).length, "Students supervised"],
    [4, "Countries of research visits"]
  ];
  var statsEl = document.createElement("div");
  statsEl.className = "wrap stats";
  statsEl.innerHTML = stats.map(function (s) {
    return '<div class="stat"><b data-to="' + s[0] + '">' + (reduceMotion ? s[0] : 0) + "</b><span>" + s[1] + "</span></div>";
  }).join("");
  var hero = $("header.hero");
  /* numbers section hidden: hero.parentNode.insertBefore(statsEl, hero.nextSibling); */

  function countUp(el) {
    var to = +el.getAttribute("data-to"), start = null, dur = 1200;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!reduceMotion && "IntersectionObserver" in window) {
    var statObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { $$("b[data-to]", statsEl).forEach(countUp); statObs.disconnect(); }
      });
    }, { threshold: 0.4 });
    statObs.observe(statsEl);
  } else {
    $$("b[data-to]", statsEl).forEach(function (b) { b.textContent = b.getAttribute("data-to"); });
  }

  /* ---------- publications: types, search, filters, topics ---------- */
  var pubSection = $("#publications .wrap");
  var groups = [];
  $$("h3.sub", pubSection).forEach(function (h) {
    var list = h.nextElementSibling;
    if (!list || !list.matches("ol.pubs")) return;
    var label = h.textContent.trim();
    var type = /journal/i.test(label) ? "Journal" : /conference/i.test(label) ? "Conference" :
               /book/i.test(label) ? "Book chapter" : "Preprint";
    $$("li", list).forEach(function (li) {
      li.setAttribute("data-type", type);
      li.setAttribute("data-html", li.innerHTML);
    });
    groups.push({ h: h, list: list });
  });

  var topics = [
    { name: "Nonlinear observer design", re: /observer|estimation/i },
    { name: "Autonomous traffic management", re: /traffic flow|intersection|autonomous agents/i },
    { name: "Air transportation & aircraft formations", re: /aircraft|airspace|air transport/i },
    { name: "Safety-aware planning for UAVs", re: /UAV|navigation among|trajectory planning/i }
  ];

  var types = ["All", "Journal", "Conference", "Book chapter", "Preprint"];
  var toolsEl = document.createElement("div");
  toolsEl.className = "pub-tools";
  toolsEl.innerHTML =
    '<input type="search" id="pub-search" placeholder="Search by title, co-author, venue or year…" aria-label="Search publications">' +
    types.map(function (t) {
      var n = t === "All" ? pubItems.length : pubItems.filter(function (li) { return li.getAttribute("data-type") === t; }).length;
      return '<button class="chip' + (t === "All" ? " on" : "") + '" data-type="' + t + '">' + t + "<small>" + n + "</small></button>";
    }).join("") +
    '<span class="topic-pill" id="topic-pill"><span></span><button aria-label="Clear topic">×</button></span>' +
    '<div class="pub-count" id="pub-count"></div>';
  var firstSub = $("h3.sub", pubSection);
  pubSection.insertBefore(toolsEl, firstSub);
  var noRes = document.createElement("p");
  noRes.className = "no-results";
  noRes.textContent = "No publications match your search.";
  pubSection.appendChild(noRes);

  var state = { q: "", type: "All", topic: null };
  function esc(s) { return s.replace(/[.*+?^$\{\}()|[\]\\]/g, "\\$&"); }
  function highlight(li, q) {
    li.innerHTML = li.getAttribute("data-html");
    if (!q) return;
    var re = new RegExp("(" + esc(q) + ")", "gi");
    var walker = document.createTreeWalker(li, NodeFilter.SHOW_TEXT, null, false), nodes = [], n;
    while ((n = walker.nextNode())) { if (!n.parentNode.closest("a,button")) nodes.push(n); }
    nodes.forEach(function (t) {
      if (!re.test(t.nodeValue)) return;
      re.lastIndex = 0;
      var span = document.createElement("span");
      span.innerHTML = t.nodeValue.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(re, "<mark>$1</mark>");
      t.parentNode.replaceChild(span, t);
    });
  }
  function apply() {
    var q = state.q.trim(), shown = 0;
    pubItems.forEach(function (li) {
      var text = li.textContent;
      var ok = (state.type === "All" || li.getAttribute("data-type") === state.type) &&
               (!q || text.toLowerCase().indexOf(q.toLowerCase()) !== -1) &&
               (!state.topic || state.topic.re.test(text));
      li.style.display = ok ? "" : "none";
      highlight(li, ok ? q : "");
      addCite(li);
      if (ok) shown++;
    });
    groups.forEach(function (g) {
      var any = $$("li", g.list).some(function (li) { return li.style.display !== "none"; });
      g.h.style.display = g.list.style.display = any ? "" : "none";
    });
    noRes.style.display = shown ? "none" : "block";
    $("#pub-count").textContent = (q || state.type !== "All" || state.topic)
      ? "Showing " + shown + " of " + pubItems.length + " publications" : "";
    var pill = $("#topic-pill");
    pill.classList.toggle("show", !!state.topic);
    $("span", pill).textContent = state.topic ? "Topic: " + state.topic.name : "";
  }

  $("#pub-search").addEventListener("input", function (e) { state.q = e.target.value; apply(); });
  $$(".chip", toolsEl).forEach(function (c) {
    c.addEventListener("click", function () {
      $$(".chip", toolsEl).forEach(function (x) { x.classList.remove("on"); });
      c.classList.add("on"); state.type = c.getAttribute("data-type"); apply();
    });
  });
  $("#topic-pill button").addEventListener("click", function () { state.topic = null; apply(); });

  /* research cards -> related papers */
  $$("#research .card").forEach(function (card) {
    var title = $("h3", card).textContent.trim();
    var topic = topics.filter(function (t) { return t.name.replace(/&amp;/g, "&") === title; })[0];
    if (!topic) return;
    var n = pubItems.filter(function (li) { return topic.re.test(li.textContent); }).length;
    var more = document.createElement("span");
    more.className = "more";
    more.textContent = "See " + n + " related paper" + (n === 1 ? "" : "s") + " →";
    card.appendChild(more);
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    function go() {
      state.topic = topic; state.q = ""; $("#pub-search").value = "";
      state.type = "All";
      $$(".chip", toolsEl).forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-type") === "All"); });
      apply();
      $("#publications").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
    card.addEventListener("click", go);
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });

  /* copy citation */
  function addCite(li) {
    if ($(".cite-btn", li)) return;
    var b = document.createElement("button");
    b.className = "cite-btn";
    b.type = "button";
    b.textContent = "Copy citation";
    b.addEventListener("click", function () {
      var clone = li.cloneNode(true);
      $$("a,button", clone).forEach(function (x) { x.remove(); });
      var text = clone.textContent.replace(/\s+/g, " ").trim();
      var link = $("a", li);
      if (link) text += " " + link.href;
      function ok() { b.textContent = "Copied ✓"; b.classList.add("done");
        setTimeout(function () { b.textContent = "Copy citation"; b.classList.remove("done"); }, 1800); }
      try {
        navigator.clipboard.writeText(text).then(ok, fallback);
      } catch (e) { fallback(); }
      function fallback() {
        var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); ok(); } catch (e) {} ta.remove();
      }
    });
    li.appendChild(b);
  }
  apply();

  /* ---------- back to top ---------- */
  var top = document.createElement("button");
  top.id = "to-top"; top.setAttribute("aria-label", "Back to top"); top.textContent = "↑";
  document.body.appendChild(top);
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
  window.addEventListener("scroll", function () { top.classList.toggle("show", window.scrollY > 600); }, { passive: true });

  /* ---------- reveal on scroll ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var els = $$("section h2, .card, .item, .stat, .two > div");
    els.forEach(function (el) { el.classList.add("reveal"); });
    var rObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rObs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (el) { rObs.observe(el); });
  }
})();
