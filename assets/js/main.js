/* =============================================================================
 * main.js — renders sections from SITE_CONFIG and runs the motion system.
 * Static site: no backend, no build step.
 * INTERNAL NOTE: all content rendered here is demonstration content from
 * site.config.js, pending organisational approval.
 * ========================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG;
  if (!C) { console.error("SITE_CONFIG missing"); return; }

  var page = document.body.getAttribute("data-page") || "home";
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HAS_GSAP = !!(window.gsap && window.ScrollTrigger) && !REDUCED;
  document.documentElement.classList.add("js");
  if (REDUCED) document.documentElement.classList.add("no-motion");

  /* ------------------------------------------------------------- helpers -- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  /** *word* → italic accent serif */
  function rich(s) { return esc(s).replace(/\*(.+?)\*/g, '<span class="it">$1</span>'); }
  function plain(s) { return String(s || "").replace(/\*/g, ""); }
  function img(k) { return C.images[k] || { src: "", alt: "" }; }
  function mailto(subj) { return "mailto:" + C.contact.email + (subj ? "?subject=" + encodeURIComponent(subj) : ""); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  /** Devanagari numerals: 1 → "०१" */
  function dnum(n) { return pad(n).replace(/\d/g, function (d) { return "०१२३४५६७८९"[d]; }); }

  /* Lungta: prayer flags strung on a sagging line (quadratic curve). */
  var LUNGTA_COLORS = ["#2E4A9E", "#FBF8F1", "#D2461E", "#2F7A57", "#E9A23B"];
  function lungta(cls, n, sag) {
    var W = 1440, H = 240, x0 = -20, y0 = 26, x1 = W + 20, y1 = 6, cx = W / 2, cy = sag || 150, out = "";
    function at(t) { var u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; }
    for (var i = 0; i < n; i++) {
      var t = (i + .5) / n, p = at(t), q = at(t + .001), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
      var c = LUNGTA_COLORS[i % 5], light = i % 5 === 1;
      out += '<g transform="translate(' + p[0].toFixed(1) + " " + p[1].toFixed(1) + ") rotate(" + ang.toFixed(1) + ')"><g class="lf" style="--d:' + (i % 7) * -.37 + 's">' +
        '<rect x="-17" y="0" width="34" height="40" rx="1.5" fill="' + c + '"' + (light ? ' stroke="#DDD2BE"' : "") + "/>" +
        '<circle cx="0" cy="15" r="6" fill="none" stroke="' + (light ? "#B7AC99" : "rgba(255,248,240,.55)") + '" stroke-width="1"/>' +
        '<path d="M-10 27h20M-10 31h14" stroke="' + (light ? "#B7AC99" : "rgba(255,248,240,.45)") + '" stroke-width="1"/></g></g>';
    }
    var d = "M" + x0 + " " + y0 + " Q" + cx + " " + cy + " " + x1 + " " + y1;
    return '<svg class="lungta ' + (cls || "") + '" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="' + d + '" fill="none" stroke="#8A8173" stroke-width="1.2"/>' + out + "</svg>";
  }

  var I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
  };

  // Brand mark: a diyo (oil lamp) — a symbol of light and learning.
  function brandWord() {
    var w = C.org.wordmark || [C.org.name];
    return '<span class="brand-word">' + esc(w[0]) + (w[1] ? ' <span class="it">' + esc(w[1]) + "</span>" : "") + "</span>";
  }
  function lamp(cls) {
    if (C.org.logoSrc) return '<img src="' + esc(C.org.logoSrc) + '" alt="" class="' + (cls || "") + '">';
    return '<svg class="' + (cls || "") + '" viewBox="0 0 32 32" aria-hidden="true">' +
      '<path d="M16 2.5c2.8 3.4 4.3 6 4.3 8.1a4.3 4.3 0 0 1-8.6 0c0-2.1 1.5-4.7 4.3-8.1z" fill="var(--sun)"/>' +
      '<path d="M16 7.2c1.2 1.6 1.8 2.8 1.8 3.7a1.8 1.8 0 0 1-3.6 0c0-.9.6-2.1 1.8-3.7z" fill="var(--accent)"/>' +
      '<path d="M2.5 17.5h27c-1 6.2-6.4 10.3-13.5 10.3S3.5 23.7 2.5 17.5z" fill="var(--accent)"/>' +
      '<path d="M8.5 17.5c1.7 2.7 4.3 4.1 7.5 4.1s5.8-1.4 7.5-4.1" fill="none" stroke="#FFF8F0" stroke-opacity=".55" stroke-width="1.3"/></svg>';
  }

  // Marigold brush stroke that sits behind the accent word.
  var SCRIBBLE = '<svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M6 14c40-7 96-9 150-6 52 3 98 2 138-3 4 6 3 14-2 20-48 6-102 7-152 5-46-2-90 1-130 6-6-6-8-15-4-22z"/></svg>';

  /* --------------------------------------------------------------- theme -- */
  (function () {
    var st = document.documentElement.style;
    Object.keys(C.theme.colors).forEach(function (k) {
      st.setProperty("--" + k.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); }), C.theme.colors[k]);
    });
  })();

  /* ---------------------------------------------------------- nav/footer -- */
  function renderNav() {
    var links = C.nav.map(function (n) {
      return '<a href="' + esc(n.href) + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>";
    }).join("");
    var host = $("#nav");
    host.className = "nav";
    host.setAttribute("aria-label", "Primary");
    host.innerHTML =
      '<div class="wrap nav-main">' +
        '<a class="brand" href="index.html" aria-label="' + esc(C.org.legalName) + ' home">' + lamp() + brandWord() + "</a>" +
        '<div class="nav-links">' + links + "</div>" +
        '<div class="nav-cta"><a class="nav-sg" href="about.html#safeguarding">' + I.shield + "Safeguarding</a>" +
        '<a class="btn btn--accent btn--sm" href="' + mailto() + '">' + esc(C.contact.ctaLabel) + "</a>" +
        '<button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Open menu"><span></span><span></span></button></div>' +
      "</div>";

    var drawer = document.createElement("div");
    drawer.className = "drawer"; drawer.id = "drawer";
    drawer.innerHTML = "<nav aria-label=\"Mobile\">" + C.nav.map(function (n) {
      return '<a class="big" href="' + esc(n.href) + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>";
    }).join("") + '<a class="big" href="about.html#safeguarding">Safeguarding</a></nav>' +
      '<div class="drawer-foot"><a class="btn btn--accent" href="' + mailto() + '">' + esc(C.contact.ctaLabel) + I.arrow + "</a>" +
      "<span>" + esc(C.contact.email) + " · " + esc(C.contact.phone) + "</span></div>";
    host.after(drawer);

    var burger = $(".burger", host);
    function set(open) {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      host.classList.toggle("is-open", open);
      drawer.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
    }
    burger.addEventListener("click", function () { set(burger.getAttribute("aria-expanded") !== "true"); });
    $$("a", drawer).forEach(function (l) { l.addEventListener("click", function () { set(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && host.classList.contains("is-open")) { set(false); burger.focus(); } });
  }

  function renderFooter() {
    var host = $("#footer");
    host.className = "footer";
    var wm = C.org.wordmark || [C.org.name];
    var word = wm[0].split("").map(function (ch) { return "<span>" + esc(ch) + "</span>"; }).join("") + (wm[1] ? '<span class="it">' + esc(wm[1]) + "</span>" : "");
    host.innerHTML =
      lungta("lungta--footer", 30, 120) +
      '<div class="wrap">' +
        '<div class="f-grid">' +
          '<div class="f-brand"><a class="brand" href="index.html">' + lamp() + '<span class="brand-word">' + esc(C.org.name.toLowerCase()) + "</span></a><p>" + esc(C.org.tagline) + "</p></div>" +
          '<div><p class="f-h">Explore</p><ul class="f-list">' + C.nav.map(function (n) { return '<li><a href="' + esc(n.href) + '">' + esc(n.label) + "</a></li>"; }).join("") + "</ul></div>" +
          '<div><p class="f-h">Contact</p><ul class="f-list"><li><a href="' + mailto() + '">' + esc(C.contact.email) + '</a></li><li><a href="tel:' + esc(C.contact.phone.replace(/\s/g, "")) + '">' + esc(C.contact.phone) + "</a></li><li>" + esc(C.org.location) + "</li><li>" + esc(C.contact.hours) + "</li></ul></div>" +
          '<div><p class="f-h">Follow</p><ul class="f-list">' + C.contact.social.map(function (s) { return '<li><a href="' + esc(s.href) + '">' + esc(s.label) + "</a></li>"; }).join("") + "</ul></div>" +
        "</div>" +
        '<div class="wordmark" aria-hidden="true"><div class="wordmark-big">' + word + '</div><div class="wordmark-deva">' + esc(C.org.nativeName) + "<small>" + esc(C.org.meaning) + "</small></div></div>" +
      "</div>" +
      '<div class="f-base"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem 2rem;padding:0 var(--gutter)">' +
        "<span>© " + new Date().getFullYear() + " " + esc(C.org.legalName) + "</span>" +
        (C.demo.showNotes ? "<span>" + esc(C.demo.footerNote) + "</span>" : "") +
      "</div></div>";
  }

  /* -------------------------------------------------------- shared bits --- */
  function note(key) { return C.demo.showNotes ? '<p class="note">' + esc(C.demo[key]) + "</p>" : ""; }
  function stats(light) {
    return '<div class="stats' + (light ? " stats--light" : "") + '">' + C.metrics.map(function (m, i) {
      return '<div class="stat" data-reveal style="--d:' + i * 90 + 'ms"><div class="stat-n"><span data-count="' + m.value + '">' + fmt(m.value) + "</span>" + (m.suffix ? "<em>" + esc(m.suffix) + "</em>" : "") + '</div><span class="stat-l">' + esc(m.label) + "</span></div>";
    }).join("") + "</div>";
  }
  function marquee() {
    var items = C.pages.home.marquee.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    return '<div class="marquee bunting" aria-hidden="true"><div class="marquee-track">' + items + items + "</div></div>";
  }

  /* ================================================================ HOME == */
  function renderHome(main) {
    var H = C.pages.home, h = H.hero;
    var title = rich(h.title).replace(/<span class="it">(.+?)<\/span>/, '<span class="scribble"><span class="it">$1</span>' + SCRIBBLE + "</span>");
    var fanPos = [[-2, -10, 46], [-1, -5, 12], [0, 0, 0], [1, 5, 12], [2, 10, 46]];

    main.innerHTML =
      /* HERO */
      '<section class="hero" aria-labelledby="hero-title">' + lungta("lungta--hero", 26, 112) + '<div class="wrap hero-grid">' +
        '<div class="hero-copy">' +
          '<a class="badge" href="about.html" data-intro><span class="deva" lang="ne">' + esc(C.org.nativeName) + "</span>" + esc(h.badge) + I.arrow + "</a>" +
          '<h1 class="h1" id="hero-title" data-split>' + title + "</h1>" +
          '<p class="lead" data-intro>' + esc(h.lead) + "</p>" +
          '<div class="hero-actions" data-intro><a class="btn btn--accent" href="' + esc(h.primaryCta.href) + '">' + esc(h.primaryCta.label) + I.arrow + '</a><a class="btn btn--ghost" href="' + esc(h.secondaryCta.href) + '">' + esc(h.secondaryCta.label) + "</a></div>" +
          '<ul class="checks" data-intro>' + h.checks.map(function (c) { return "<li>" + I.check + esc(c) + "</li>"; }).join("") + "</ul>" +
        "</div>" +
        '<div class="seal" data-intro aria-hidden="true"><svg class="seal-ring" viewBox="0 0 200 200"><defs><path id="sealc" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs>' +
          '<circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4"/>' +
          '<text><textPath href="#sealc" textLength="486">' + esc(C.org.name.toUpperCase()) + ' ✦ EVERY CHILD ✦ EVERY VILLAGE ✦ </textPath></text></svg>' +
          '<div class="seal-core">' + lamp() + "</div></div>" +
      "</div></section>" +

      /* CLIMB — fan of photos + rising mountain + climbing boy */
      '<section class="climb" aria-label="Every climb begins with a single step">' +
        '<div class="climb-sticky">' +
          '<div class="fan">' + h.cards.map(function (c, i) {
            var p = fanPos[i] || [0, 0, 0], im = img(c.image), colors = ["sun", "lapis", "accent", "malachite", "sun"];
            return '<div class="fan-slot" style="--x:' + p[0] + ";--r:" + p[1] + "deg;--y:" + p[2] + "px;z-index:" + (10 - Math.abs(p[0])) + '">' +
              '<figure class="fan-card"><img class="ph" src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" width="400" height="500"' + (i === 2 ? "" : ' loading="lazy"') + ">" +
              "<figcaption><span>" + esc(c.caption) + '</span><span class="chip chip--' + colors[i] + '">' + esc(c.tag) + "</span></figcaption></figure></div>";
          }).join("") + "</div>" +
          '<div class="mountain">' +
            '<img src="assets/photos/annapurna-cutout.webp" alt="" width="1960" height="1040" class="mountain-img">' +
            '<div class="climber" aria-hidden="true">' + boySVG() + "</div>" +
            '<div class="summit-flag" aria-hidden="true">' + flagSVG() + "</div>" +
          "</div>" +
          '<div class="climb-hud" aria-hidden="true"><span class="mono">ALT <b data-alt>2,140</b> m</span><span class="climb-line"><i></i></span><span class="mono">Annapurna South · 7,219 m</span></div>' +
          '<p class="climb-caption it" aria-hidden="true">Every climb begins with a <em>single step</em>.</p>' +
        "</div>" +
      "</section>" +

      marquee() +

      /* WHY */
      '<section class="sec" id="why" aria-labelledby="why-title"><div class="wrap why">' +
        '<div class="why-head"><span class="label label--accent" data-reveal>' + esc(H.why.label) + '</span><h2 class="h2" id="why-title" data-split>' + rich(H.why.title) + '</h2><p class="lead" data-reveal>' + esc(H.why.lead) + '</p><a class="btn btn--ink" href="#day" data-reveal>' + esc(H.why.cta) + I.down + "</a></div>" +
        '<ol class="why-list">' + H.why.items.map(function (it, i) {
          return '<li><span class="why-num" lang="ne">' + dnum(i + 1) + "</span><div><h3>" + esc(it.title) + "</h3><p>" + esc(it.text) + "</p></div></li>";
        }).join("") + "</ol>" +
      "</div></section>" +

      /* DAY */
      '<section class="day" id="day" aria-labelledby="day-title" style="--n:' + H.day.steps.length + '"><div class="day-sticky"><div class="wrap day-inner">' +
        '<div class="day-head"><span class="label label--accent">' + esc(H.day.label) + '</span><h2 class="h2" id="day-title">' + rich(H.day.title) + '</h2><p class="lead">' + esc(H.day.lead) + "</p>" +
          '<ol class="steps"><span class="steps-bar" aria-hidden="true"></span>' + H.day.steps.map(function (s, i) {
            var im = img(s.image);
            return '<li class="step' + (i === 0 ? " is-on" : "") + '" data-i="' + i + '"><div class="step-row"><span class="step-time">' + esc(s.time) + '</span><h3 class="step-title">' + rich(s.title) + "</h3></div>" +
              '<div class="step-body"><div><p>' + esc(s.text) + "</p></div></div>" +
              '<figure class="step-media"><img class="ph" src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy"></figure></li>';
          }).join("") + "</ol>" +
        "</div>" +
        '<div class="stage" aria-hidden="true">' + H.day.steps.map(function (s, i) {
          var im = img(s.image);
          return '<figure class="stage-card" style="--i:' + i + ";z-index:" + (20 - i) + '"><img class="ph" src="' + esc(im.src) + '" alt="" loading="lazy"><figcaption><span>' + esc(s.time) + " · " + esc(plain(s.title)) + '</span><span class="chip chip--accent"><span class="dot"></span>' + esc(s.chip) + "</span></figcaption></figure>";
        }).join("") + '<div class="sunpath"><svg viewBox="0 0 220 120"><path d="M10 110 A100 100 0 0 1 210 110" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5"/><line x1="0" y1="110" x2="220" y2="110" stroke="currentColor" stroke-width="1"/></svg><span class="sun"></span><span class="sun-t sun-t--a">07:30</span><span class="sun-t sun-t--b">16:30</span></div></div>' +
      "</div></div></section>" +

      /* CIRCLE OF CARE */
      '<section class="sec sec--deep" aria-labelledby="flow-title"><div class="wrap care">' +
        '<div class="care-rings" data-reveal>' + careSVG(H.flow) + "</div>" +
        '<div class="care-side"><span class="label label--accent" data-reveal>' + esc(H.flow.label) + '</span><h2 class="h2" id="flow-title" data-split>' + rich(H.flow.title) + '</h2><p class="lead" data-reveal>' + esc(H.flow.lead) + "</p>" +
          '<ol class="care-legend">' + H.flow.inputs.map(function (n, i) { return '<li data-ring="' + i + '" data-reveal style="--d:' + i * 80 + 'ms"><i class="r' + i + '"></i><b>' + esc(n.title) + "</b><span>" + esc(n.sub) + "</span></li>"; }).join("") + "</ol>" +
          '<div class="care-out" data-reveal><p>' + esc(H.flow.hub.title) + " · " + esc(H.flow.hub.sub) + '</p><div class="care-chips">' + H.flow.outputs.map(function (o) { return '<span class="chip chip--' + o.color + '">' + esc(o.title) + "</span>"; }).join("") + '</div><b>' + rich(H.flow.result.title) + "</b></div>" +
        "</div>" +
      "</div></section>" +

      /* IMPACT */
      '<section class="sec sec--night" aria-labelledby="impact-title"><div class="wrap">' +
        '<div class="impact-head"><div><span class="label label--accent" data-reveal>' + esc(H.impact.label) + '</span><h2 class="h2" id="impact-title" data-split>' + rich(H.impact.title) + "</h2></div></div>" +
        stats(false) + note("metricsNote") +
      "</div></section>" +

      /* PROGRAMMES */
      '<section class="sec" aria-labelledby="prog-title"><div class="wrap">' +
        '<div class="prog-head"><div><span class="label label--accent" data-reveal>' + esc(H.programmes.label) + '</span><h2 class="h2" id="prog-title" data-split>' + rich(H.programmes.title) + '</h2></div><a class="link" href="our-work.html" data-reveal>' + esc(H.programmes.link) + I.arrow + "</a></div>" +
        '<div class="prog-grid">' + C.programmes.map(function (p, i) {
          var im = img(p.image);
          return '<a class="pcard" href="our-work.html#' + esc(p.id) + '" data-reveal style="--d:' + (i % 3) * 90 + 'ms"><div class="pcard-img"><img class="ph" src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy"></div>' +
            '<span class="pcard-go">' + I.up + "</span>" +
            '<div class="pcard-body"><div class="pcard-meta"><span>' + esc(p.code) + '</span><span class="chip chip--' + p.color + '">' + esc(p.tag) + '</span></div><h3 class="h3">' + rich(p.title) + "</h3><p>" + esc(p.summary) + "</p></div></a>";
        }).join("") + "</div>" + note("programmesNote") +
      "</div></section>" +

      /* SAFEGUARD */
      '<section class="sec sec--tight" style="padding-top:0" aria-labelledby="guard-title"><div class="wrap"><div class="guard" data-reveal>' +
        '<div class="guard-icon">' + I.shield + '</div><div><h2 class="h3" id="guard-title">' + rich(H.safeguard.title) + "</h2><p>" + esc(H.safeguard.text) + '</p></div><a class="btn btn--ghost" href="about.html#safeguarding">' + esc(H.safeguard.link) + I.arrow + "</a>" +
      "</div></div></section>" +

      ctaBlock();
  }

  function ctaBlock() {
    var c = C.pages.home.cta;
    var pics = ["girls", "sisters", "reader", "trio"].map(function (k) { var im = img(k); return '<figure data-float><img class="ph" src="' + esc(im.src) + '" alt="" loading="lazy"></figure>'; }).join("");
    return '<section class="sec cta sec--deep" aria-labelledby="cta-title"><div class="cta-photos" aria-hidden="true">' + pics + '</div><div class="wrap" style="position:relative">' +
      '<span class="label label--accent label--center" data-reveal>' + esc(c.label) + '</span><h2 class="h2" id="cta-title" data-split>' + rich(c.title).replace(/<span class="it">(.+?)<\/span>/, '<span class="scribble"><span class="it">$1</span>' + SCRIBBLE + "</span>") + "</h2>" +
      '<p class="lead" data-reveal>' + esc(c.text) + '</p><div class="cta-actions" data-reveal><a class="btn btn--accent" href="' + mailto() + '">' + esc(c.primary) + I.arrow + '</a><a class="btn btn--ghost" href="our-work.html">' + esc(c.secondary) + "</a></div></div></section>";
  }

  /* The climber: a boy in a dhaka-style topi with a backpack and walking stick. */
  function boySVG() {
    return '<svg viewBox="0 0 64 84" overflow="visible">' +
      '<g class="b-legB"><path d="M30 50 L26 66 L27 79" fill="none" stroke="#A8331A" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 79.5h8.5a2 2 0 0 0 0-4H25z" fill="#15120E"/></g>' +
      '<path class="b-stick" d="M47 30 L51 82" stroke="#6B4A2B" stroke-width="2.2" stroke-linecap="round"/>' +
      '<g class="b-body">' +
        '<rect x="13" y="22" width="13" height="21" rx="4.5" fill="#A8331A"/>' +                 /* backpack */
        '<rect x="14.5" y="35" width="10" height="5" rx="2" fill="#8E2B15"/>' +
        '<path d="M23 21c5-1.5 10 1 10.5 6l1.4 18c.2 3-2 5.5-5 5.5h-4.8c-3 0-5-2.4-4.8-5.3z" fill="var(--accent)"/>' + /* torso */
        '<path d="M24.5 24 L26 36" stroke="#FFF2E6" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>' + /* strap */
        '<path class="b-arm" d="M32 26 L40 36 L48 33" fill="none" stroke="var(--accent)" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="32" cy="13" r="6.6" fill="#7A4A2E"/>' +                                       /* head */
        '<path d="M25.2 10.2 L26.4 4.6 C29 3 35 3 37.6 4.8 L39 10.2 C34.5 8.6 29.8 8.6 25.2 10.2z" fill="var(--sun)"/>' + /* topi */
        '<path d="M27.5 6.4 h9" stroke="#A8331A" stroke-width="1" stroke-dasharray="1.6 1.4"/>' +
        '<circle cx="35.4" cy="13.6" r=".9" fill="#15120E"/>' +
      "</g>" +
      '<g class="b-legA"><path d="M28 50 L33 65 L36 78" fill="none" stroke="#C03E1B" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 78.5h8.5a2 2 0 0 0 0-4H34z" fill="#15120E"/></g>' +
      "</svg>";
  }
  function flagSVG() {
    return '<svg viewBox="0 0 40 60"><path d="M4 2 V60" stroke="#15120E" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path class="flag-cloth" d="M5 3 L33 15 L15 15 L33 29 L5 29 Z" fill="#DC143C" stroke="#003893" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<circle cx="12" cy="11" r="2.3" fill="#FFF8F0"/><circle cx="12" cy="22.5" r="2.6" fill="#FFF8F0"/></svg>';
  }

  /* Concentric "circle of care": family, school, local government, partners around the child. */
  function careSVG(F) {
    var radii = [92, 146, 200, 254], cols = ["var(--accent)", "var(--sun)", "var(--malachite)", "var(--lapis)"], s = "";
    radii.slice().reverse().forEach(function (r, k) {
      var i = radii.length - 1 - k;
      s += '<g class="ring" data-ring="' + i + '" style="--c:' + cols[i] + ";--len:" + Math.round(2 * Math.PI * r) + '">' +
        '<circle class="ring-fill" cx="300" cy="300" r="' + r + '"/>' +
        '<circle class="ring-line" cx="300" cy="300" r="' + r + '" pathLength="100" transform="rotate(-90 300 300)"/>' +
        '<path id="rp' + i + '" d="M' + (300 - r + 14) + ' 300 A' + (r - 14) + " " + (r - 14) + " 0 0 1 " + (300 + r - 14) + ' 300" fill="none"/>' +
        '<text class="ring-t"><textPath href="#rp' + i + '" startOffset="50%" text-anchor="middle">' + esc(F.inputs[i].title) + "</textPath></text>" +
        '<g class="orbit" style="--s:' + (26 + i * 9) + "s;--dir:" + (i % 2 ? -1 : 1) + '"><circle cx="300" cy="' + (300 - r) + '" r="5.5" class="bead"/></g></g>';
    });
    return '<svg viewBox="0 0 600 600" aria-hidden="true">' + s +
      '<circle cx="300" cy="300" r="46" class="core"/><text x="300" y="296" class="core-t" text-anchor="middle">the</text><text x="300" y="318" class="core-t core-t--b" text-anchor="middle">child</text></svg>';
  }

  /* =============================================================== ABOUT == */
  function renderAbout(main) {
    var A = C.pages.about;
    var stackImgs = [["sisters", "After school"], ["booksDesk", "Reading hour"], ["hands", "Family session"]];
    main.innerHTML =
      '<section class="phero" aria-labelledby="page-title"><div class="wrap phero-grid">' +
        '<div><a class="badge" href="#story" data-intro><span class="deva" lang="ne">' + esc(C.org.nativeName) + "</span>" + esc(A.hero.badge) + I.arrow + '</a><h1 class="h1" id="page-title" data-split>' + rich(A.hero.title) + '</h1><p class="lead" data-intro>' + esc(A.hero.lead) + "</p></div>" +
        '<div class="stack">' + stackImgs.map(function (s, i) { var im = img(s[0]); return '<figure data-float data-intro><img class="ph" src="' + esc(im.src) + '" alt="' + esc(im.alt) + '"><figcaption><span>' + esc(s[1]) + '</span><span class="chip chip--' + ["sun", "lapis", "accent"][i] + '">' + pad(i + 1) + "</span></figcaption></figure>"; }).join("") + "</div>" +
      "</div></section>" +
      marquee() +
      '<section class="sec" id="story" aria-labelledby="story-label"><div class="wrap"><span class="label label--accent" id="story-label">' + esc(A.story.label) + '</span><p class="scrub-text" data-scrub>' + esc(A.story.text) + "</p></div></section>" +
      '<section class="sec" style="padding-top:0" aria-label="Mission and vision"><div class="wrap mv">' +
        '<article class="mv-card mv-card--ink" data-reveal>' + mandala() + '<span class="label">' + esc(A.mission.label) + "</span><p>" + rich(A.mission.text) + "</p></article>" +
        '<article class="mv-card mv-card--accent" data-reveal style="--d:120ms">' + mandala() + '<span class="label">' + esc(A.vision.label) + "</span><p>" + rich(A.vision.text) + "</p></article>" +
      "</div></section>" +
      '<section class="sec sec--deep" aria-labelledby="values-title"><div class="wrap"><span class="label label--accent" data-reveal>' + esc(A.values.label) + '</span><h2 class="h2" id="values-title" style="margin-top:1.2rem" data-split>' + rich(A.values.title) + '</h2><div class="values">' +
        C.values.map(function (v, i) { return '<div class="value" data-reveal><span class="value-n" lang="ne">' + dnum(i + 1) + "</span><h3>" + rich(v.title) + "</h3><p>" + esc(v.text) + "</p></div>"; }).join("") +
      "</div></div></section>" +
      '<section class="sec" aria-labelledby="lead-title"><div class="wrap"><div style="max-width:760px"><span class="label label--accent" data-reveal>' + esc(A.leadership.label) + '</span><h2 class="h2" id="lead-title" style="margin-top:1.2rem" data-split>' + rich(A.leadership.title) + '</h2><p class="lead" style="margin-top:1.4rem" data-reveal>' + esc(A.leadership.text) + "</p></div>" +
        '<div class="leaders">' + C.leadership.map(function (l, i) {
          return '<article class="leader" data-reveal style="--d:' + i * 80 + 'ms"><div class="leader-top"><span>' + esc(l.sub) + "</span><span>" + pad(i + 1) + '</span></div><div class="leader-av" aria-hidden="true"><span>' + esc(l.initials) + "</span></div><h3>" + esc(l.role) + "</h3><p>" + esc(l.text) + "</p></article>";
        }).join("") + "</div>" +
      "</div></section>" +
      '<section class="sec sec--deep" id="safeguarding" aria-labelledby="sg-title"><div class="wrap doc-grid">' +
        '<div><span class="label label--accent" data-reveal>' + esc(A.safeguarding.label) + '</span><h2 class="h2" id="sg-title" data-split>' + rich(A.safeguarding.title) + '</h2><p class="lead" data-reveal>' + esc(A.safeguarding.text) + "</p></div>" +
        '<div class="doc-wrap" data-reveal><div class="doc"><div class="doc-head"><span>DOC · CSF-01</span><span>' + esc(C.org.legalName) + '</span></div><p class="doc-title">' + esc(A.safeguarding.doc) + "</p>" +
          A.safeguarding.points.map(function (p) { return '<div class="doc-row"><span class="mono">' + esc(p.code) + "</span><div><b>" + esc(p.title) + "</b><span>" + esc(p.text) + '</span></div><span class="chip chip--malachite">' + I.check.replace('stroke-width="2.2"', 'stroke-width="3" width="10" height="10"') + "In force</span></div>"; }).join("") +
          '<div class="doc-foot"><span>Applies to all staff, volunteers & partners</span><span class="stamp">Child<br>first<br>✦</span></div></div></div>' +
      "</div></section>" +
      ctaBlock();
  }

  function mandala() {
    var petals = "";
    for (var i = 0; i < 16; i++) petals += '<ellipse cx="100" cy="46" rx="9" ry="30" transform="rotate(' + i * 22.5 + ' 100 100)"/>';
    return '<svg class="mandala" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="80"/><circle cx="100" cy="100" r="22"/>' + petals + "</svg>";
  }

  /* ================================================================ WORK == */
  function renderWork(main) {
    var W = C.pages.work, t = W.measure.table;
    main.innerHTML =
      '<section class="phero" aria-labelledby="page-title"><div class="wrap">' +
        '<div style="max-width:980px"><a class="badge" href="#programmes" data-intro><span class="deva" lang="ne">' + esc(C.org.nativeName) + "</span>" + esc(W.hero.badge) + I.arrow + '</a><h1 class="h1" id="page-title" data-split>' + rich(W.hero.title) + '</h1><p class="lead" data-intro>' + esc(W.hero.lead) + "</p>" +
        '<nav class="index" aria-label="Programme areas" data-intro>' + C.programmes.map(function (p) { return '<a href="#' + esc(p.id) + '"><span class="mono">' + esc(p.code) + "</span>" + esc(plain(p.title)) + "</a>"; }).join("") + "</nav></div>" +
        '<figure class="banner" data-reveal><img class="ph" data-parallax src="' + esc(img("classWide").src) + '" alt="' + esc(img("classWide").alt) + '"><div class="banner-tags"><span class="chip">Learning</span><span class="chip">Protection</span><span class="chip">Belonging</span></div></figure>' +
      "</div></section>" +
      '<section class="sec sec--deep" id="programmes" aria-labelledby="prog-title"><div class="wrap"><span class="label label--accent" data-reveal>' + esc(W.programmes.label) + '</span><h2 class="h2" id="prog-title" style="margin-top:1.2rem" data-split>' + rich(W.programmes.title) + "</h2>" +
        '<div class="dossiers">' + C.programmes.map(function (p) {
          var im = img(p.image);
          return '<article class="dossier" id="' + esc(p.id) + '" data-reveal><div class="dossier-media"><span class="chip chip--' + p.color + '">' + esc(p.tag) + '</span><img class="ph" data-parallax src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy"></div>' +
            '<div class="dossier-body"><div class="dossier-top"><span>' + esc(p.code) + "</span><span>Illustrative programme</span></div><h3>" + rich(p.title) + '</h3><p class="sum">' + esc(p.summary) + '</p><p class="body">' + esc(p.body) + '</p><ul class="ticklist">' + p.points.map(function (x) { return "<li>" + I.check + esc(x) + "</li>"; }).join("") + "</ul></div></article>";
        }).join("") + "</div>" + note("programmesNote") +
      "</div></section>" +
      '<section class="sec" aria-labelledby="measure-title"><div class="wrap"><div class="measure-head"><div><span class="label label--accent" data-reveal>' + esc(W.measure.label) + '</span><h2 class="h2" id="measure-title" data-split>' + rich(W.measure.title) + '</h2></div><p class="lead" data-reveal>' + esc(W.measure.text) + "</p></div>" +
        '<div class="table-card" data-reveal><table><thead><tr>' + t.columns.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          t.rows.map(function (r) { var v = parseFloat(r[4]) || 0; return "<tr>" + r.map(function (c, i) { return i === 0 ? '<th scope="row" style="text-align:left;font:600 .98rem var(--f-body);color:var(--ink);letter-spacing:0;text-transform:none;padding:1rem .8rem;border-bottom:1px solid var(--line)">' + esc(c) + "</th>" : "<td>" + esc(c) + (i === 4 ? '<span class="bar"><i style="--w:' + v + '%"></i></span>' : "") + "</td>"; }).join("") + "</tr>"; }).join("") +
        '</tbody></table><div class="table-foot"><span>' + esc(t.footnote) + "</span><span>Reviewed termly with partners</span></div></div>" +
        '<div style="margin-top:4rem">' + stats(true) + "</div>" + note("metricsNote") +
      "</div></section>" +
      '<section class="sec sec--deep" aria-labelledby="where-title"><div class="wrap where"><figure class="where-img" data-reveal><img class="ph" data-parallax src="' + esc(img("school").src) + '" alt="' + esc(img("school").alt) + '" loading="lazy"></figure>' +
        '<div><span class="label label--accent" data-reveal>' + esc(W.where.label) + '</span><h2 class="h2" id="where-title" data-split>' + rich(W.where.title) + '</h2><p class="lead" data-reveal>' + esc(W.where.text) + '</p><ul class="regions">' + W.where.regions.map(function (r, i) { return '<li data-reveal><span>' + esc(r) + '</span><span class="mono">R·' + pad(i + 1) + "</span></li>"; }).join("") + "</ul></div>" +
      "</div></section>" +
      '<section class="sec" aria-labelledby="inv-title"><div class="wrap"><span class="label label--accent" data-reveal>' + esc(W.involve.label) + '</span><h2 class="h2" id="inv-title" style="margin-top:1.2rem" data-split>' + rich(W.involve.title) + "</h2>" +
        '<div class="involve">' + W.involve.items.map(function (v, i) { return '<a class="inv" href="' + mailto(v.title) + '" data-reveal style="--d:' + i * 90 + 'ms"><span class="mono">' + esc(v.code) + "</span><h3>" + esc(v.title) + "</h3><p>" + esc(v.text) + '</p><span class="go">' + esc(C.contact.ctaLabel) + I.arrow + "</span></a>"; }).join("") + "</div>" +
      "</div></section>" +
      ctaBlock();
  }

  /* ============================================================== RENDER == */
  renderNav();
  var main = $("#main");
  if (page === "home") renderHome(main);
  else if (page === "about") renderAbout(main);
  else renderWork(main);
  renderFooter();

  var pg = C.pages[page];
  document.title = (page === "home" ? C.org.legalName + " | " + C.org.tagline : pg.title + " | " + C.org.legalName);
  var md = $('meta[name="description"]'); if (md && pg.hero) md.setAttribute("content", pg.hero.lead);

  /* ============================================================== MOTION == */
  // Split headings into words for staggered reveals.
  $$("[data-split]").forEach(function (el) {
    var out = [];
    Array.prototype.slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) out.push(document.createTextNode(" "));
          else { var w = document.createElement("span"); w.className = "w"; var s = document.createElement("span"); s.textContent = part; w.appendChild(s); out.push(w); }
        });
      } else {
        var w2 = document.createElement("span"); w2.className = "w"; var s2 = document.createElement("span"); s2.appendChild(n.cloneNode(true)); w2.appendChild(s2); out.push(w2);
      }
    });
    el.textContent = ""; out.forEach(function (n) { el.appendChild(n); });
  });

  // Smooth scroll
  var lenis = null;
  if (!REDUCED && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    if (HAS_GSAP) {
      lenis.on("scroll", window.ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href"); if (id.length < 2) return;
        var t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -120 });
      });
    });
  }

  // Intro
  if (HAS_GSAP) {
    gsap.registerPlugin(ScrollTrigger);
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    var heroH = $(".hero .h1, .phero .h1");
    if (heroH) tl.from($$(".w > span", heroH), { yPercent: 115, duration: 1.3, stagger: .06 }, .1);
    tl.from($$("[data-intro]"), { y: 24, opacity: 0, duration: 1.1, stagger: .08 }, .25);
    var hs = $(".hero .scribble svg"); if (hs) tl.from(hs, { scaleX: 0, transformOrigin: "0% 50%", duration: 1, ease: "power3.inOut" }, .85);
    var cs = $(".cta .scribble svg"); if (cs) gsap.from(cs, { scaleX: 0, transformOrigin: "0% 50%", duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: cs, start: "top 80%" } });
    tl.from(".lungta--hero .lf", { y: -60, opacity: 0, duration: 1.2, stagger: .025, ease: "back.out(1.6)" }, 0);
    var fans = $$(".fan-card"); if (fans.length) tl.from(fans, { y: 220, rotate: 0, opacity: 0, duration: 1.6, stagger: .07 }, .45);
    // section headings
    $$("[data-split]").forEach(function (h) {
      if (h === heroH) return;
      gsap.from($$(".w > span", h), { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: .05, scrollTrigger: { trigger: h, start: "top 85%" } });
    });
    // gentle parallax
    $$("[data-parallax]").forEach(function (el) {
      gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    $$(".cta-photos figure").forEach(function (f, i) {
      gsap.fromTo(f, { y: 60 * (i % 2 ? 1 : -1) }, { y: -60 * (i % 2 ? 1 : -1), ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });
    });
    // footer wordmark letters
    gsap.from(".wordmark-big span", { yPercent: 60, opacity: 0, duration: 1.2, ease: "expo.out", stagger: .05, scrollTrigger: { trigger: ".wordmark", start: "top 95%" } });
    // table bars
    $$(".bar i").forEach(function (b) { gsap.from(b, { scaleX: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 90%" } }); });
  }

  // Reveal on enter
  var revealEls = $$("[data-reveal]");
  if (REDUCED || !("IntersectionObserver" in window)) revealEls.forEach(function (e) { e.classList.add("is-in"); });
  else {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: .1 });
    revealEls.forEach(function (e) { ro.observe(e); });
  }

  // "Why" list lights up item by item
  var whyItems = $$(".why-list li");
  if (whyItems.length && "IntersectionObserver" in window && !REDUCED) {
    var wo = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("is-on"); }); }, { rootMargin: "-40% 0px -40% 0px" });
    whyItems.forEach(function (li) { wo.observe(li); });
  } else whyItems.forEach(function (li) { li.classList.add("is-on"); });

  // Counters
  var counters = $$("[data-count]");
  if (counters.length && !REDUCED && "IntersectionObserver" in window) {
    counters.forEach(function (el) { el.textContent = "0"; });
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; co.unobserve(e.target);
        var el = e.target, to = +el.getAttribute("data-count"), t0 = null;
        (function tick(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1600, 1); el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 4)))); if (p < 1) requestAnimationFrame(tick); })(performance.now());
      });
    }, { threshold: .5 });
    counters.forEach(function (c) { co.observe(c); });
  }

  /* --------------------------------------------------------- climb scene -- */
  var climb = $(".climb");
  var climbState = null;
  if (climb && window.CLIMB_PATH) {
    var P = window.CLIMB_PATH, pts = P.pts;
    // cumulative arc length in image-pixel space for even walking speed
    var acc = [0];
    for (var i = 1; i < pts.length; i++) {
      var dx = (pts[i][0] - pts[i - 1][0]) * P.w, dy = (pts[i][1] - pts[i - 1][1]) * P.h;
      acc.push(acc[i - 1] + Math.sqrt(dx * dx + dy * dy));
    }
    climbState = {
      el: climb, boy: $(".climber"), flag: $(".summit-flag"), mtn: $(".mountain"), fan: $(".fan"),
      alt: $("[data-alt]"), line: $(".climb-line i"), cap: $(".climb-caption"),
      legA: $(".b-legA"), legB: $(".b-legB"), arm: $(".b-arm"), stick: $(".b-stick"), body: $(".b-body"),
      total: acc[acc.length - 1], acc: acc, pts: pts, last: -1
    };
    var sp = pts[pts.length - 1];
    climbState.flag.style.left = (sp[0] * 100 + 1.2) + "%";
    climbState.flag.style.top = (sp[1] * 100) + "%";
  }
  function pointAt(d) {
    var s = climbState, a = s.acc, p = s.pts, k = 1;
    while (k < a.length - 1 && a[k] < d) k++;
    var t = (d - a[k - 1]) / ((a[k] - a[k - 1]) || 1);
    return { x: p[k - 1][0] + (p[k][0] - p[k - 1][0]) * t, y: p[k - 1][1] + (p[k][1] - p[k - 1][1]) * t,
      ang: Math.atan2((p[k][1] - p[k - 1][1]) * window.CLIMB_PATH.h, (p[k][0] - p[k - 1][0]) * window.CLIMB_PATH.w) * 180 / Math.PI };
  }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function updateClimb() {
    var s = climbState; if (!s) return;
    var vh = window.innerHeight;
    var range = s.el.offsetTop + s.el.offsetHeight - vh;
    var p = REDUCED ? 1 : clamp(window.scrollY / Math.max(range, 1), 0, 1);
    if (Math.abs(p - s.last) < .0005) return; s.last = p;

    var rise = ease(clamp(p / .42, 0, 1));
    s.mtn.style.transform = "translate(-54%, " + ((1 - rise) * 42).toFixed(2) + "%)";
    s.fan.style.setProperty("--k", (1 + p * .22).toFixed(3));
    s.fan.style.transform = "translateY(" + (-p * 30).toFixed(1) + "px) scale(" + (1 - p * .05).toFixed(3) + ")";

    var c = clamp((p - .2) / .72, 0, 1);
    var pt = pointAt(c * s.total);
    s.boy.style.left = (pt.x * 100) + "%";
    s.boy.style.top = (pt.y * 100) + "%";
    var lean = clamp(pt.ang, -32, 18) * .45;
    var phase = c * s.total / 26;             // one stride every ~26 image px
    var swing = c >= 1 ? 0 : Math.sin(phase) * 26;
    s.boy.style.transform = "translate(-50%, -96%) rotate(" + lean.toFixed(1) + "deg)";
    s.legA.setAttribute("transform", "rotate(" + swing.toFixed(1) + " 29 50)");
    s.legB.setAttribute("transform", "rotate(" + (-swing).toFixed(1) + " 29 50)");
    s.arm.setAttribute("transform", "rotate(" + (-swing * .35).toFixed(1) + " 32 26)");
    s.stick.setAttribute("transform", "rotate(" + (-swing * .35).toFixed(1) + " 47 30)");
    s.body.setAttribute("transform", "translate(0 " + (-Math.abs(Math.sin(phase)) * 1.6).toFixed(2) + ")");

    var top = c >= .995;
    s.el.classList.toggle("is-summit", top);
    s.alt.textContent = fmt(Math.round(2140 + (7219 - 2140) * c));
    s.line.style.transform = "scaleX(" + c.toFixed(3) + ")";
    s.el.style.setProperty("--cap", clamp((p - .05) / .2, 0, 1).toFixed(3));
  }

  /* ----------------------------------------------------------- day scene -- */
  var day = $(".day"), dayState = null;
  if (day) {
    dayState = { el: day, steps: $$(".step", day), cards: $$(".stage-card", day), sun: $(".sun", day), bar: $(".steps-bar", day), idx: -1 };
    dayState.steps.forEach(function (st, i) {
      st.addEventListener("click", function () {
        if (window.innerWidth < 1024) return;
        var n = dayState.steps.length, y = day.offsetTop + (i + .5) / n * (day.offsetHeight - window.innerHeight);
        lenis ? lenis.scrollTo(y) : window.scrollTo({ top: y, behavior: "smooth" });
      });
    });
  }
  // Mobile: no pinning. Each step lights up as it crosses the middle of the screen; photos drop in.
  if (dayState && "IntersectionObserver" in window && !REDUCED) {
    var mobOn = new IntersectionObserver(function (es) {
      if (window.innerWidth >= 1024) return;
      es.forEach(function (e) { if (e.isIntersecting) { var i = +e.target.getAttribute("data-i"); setDay(i, i / Math.max(dayState.steps.length - 1, 1)); } });
    }, { rootMargin: "-42% 0px -52% 0px" });
    var mobSeen = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-seen"); mobSeen.unobserve(e.target); } });
    }, { threshold: .2 });
    dayState.steps.forEach(function (st) { mobOn.observe(st); var m = $(".step-media", st); if (m) mobSeen.observe(m); });
  }
  function setDay(idx, p) {
    var s = dayState; if (!s) return;
    var n = s.steps.length;
    if (s.sun) { var a = Math.PI * (1 - p); s.sun.style.left = (50 + 45.45 * Math.cos(a)) + "%"; s.sun.style.top = (91.7 - 83.3 * Math.sin(a)) + "%"; }
    if (idx === s.idx) return; s.idx = idx;
    s.steps.forEach(function (st, i) { st.classList.toggle("is-on", i === idx); st.classList.toggle("is-past", i < idx); });
    s.cards.forEach(function (c, i) { c.classList.toggle("is-past", i < idx); c.style.setProperty("--i", Math.max(0, i - idx)); });
    var on = s.steps[idx];
    if (on && s.bar) s.bar.style.height = (on.offsetTop + 14) + "px";
  }
  function updateDay() {
    var s = dayState; if (!s || window.innerWidth < 1024) return;
    var r = s.el.getBoundingClientRect(), range = s.el.offsetHeight - window.innerHeight;
    var p = clamp(-r.top / Math.max(range, 1), 0, 1);
    setDay(Math.min(s.steps.length - 1, Math.floor(p * s.steps.length)), p);
  }

  /* --------------------------------------------------------- scrub text --- */
  var scrub = $("[data-scrub]"), scrubWords = [];
  if (scrub) {
    scrub.innerHTML = scrub.textContent.split(/\s+/).map(function (w) { return '<span class="sw">' + esc(w) + "</span>"; }).join(" ");
    scrubWords = $$(".sw", scrub);
  }
  function updateScrub() {
    if (!scrub || REDUCED) return;
    var r = scrub.getBoundingClientRect(), vh = window.innerHeight;
    var p = clamp((vh * .85 - r.top) / (r.height + vh * .45), 0, 1);
    var lit = Math.round(p * scrubWords.length);
    scrubWords.forEach(function (w, i) { w.style.opacity = i < lit ? 1 : .14; });
  }

  /* ------------------------------------------------------------ marquee --- */
  var tracks = $$(".marquee-track"), mx = 0, lastY = window.scrollY;
  function updateMarquee() {
    if (!tracks.length || REDUCED) return;
    var y = window.scrollY, v = y - lastY; lastY = y;
    mx -= .55 + Math.min(Math.abs(v) * .35, 14);
    tracks.forEach(function (t) { var half = t.scrollWidth / 2; if (-mx >= half) mx += half; t.style.transform = "translate3d(" + mx.toFixed(2) + "px,0,0)"; });
  }

  /* --------------------------------------------------------------- flow --- */
  var flow = $(".flow");
  function drawFlow() {
    if (!flow) return;
    var svg = $(".flow-svg", flow); if (getComputedStyle(svg).display === "none") return;
    var b = flow.getBoundingClientRect();
    function a(el, side) { var r = el.getBoundingClientRect(); return { x: (side === "r" ? r.right : r.left) - b.left, y: r.top + r.height / 2 - b.top }; }
    function curve(p, q) { var mx2 = (p.x + q.x) / 2; return "M" + p.x + " " + p.y + " C" + mx2 + " " + p.y + " " + mx2 + " " + q.y + " " + q.x + " " + q.y; }
    var hub = $('[data-node="hub"]', flow), res = $('[data-node="res"]', flow), paths = [];
    $$('[data-node="in"]', flow).forEach(function (n) { paths.push([curve(a(n, "r"), a(hub, "l")), false]); });
    $$('[data-node="out"]', flow).forEach(function (n) { paths.push([curve(a(hub, "r"), a(n, "l")), true]); paths.push([curve(a(n, "r"), a(res, "l")), true]); });
    svg.setAttribute("viewBox", "0 0 " + b.width + " " + b.height);
    svg.innerHTML = paths.map(function (p, i) {
      return '<path class="' + (p[1] ? "hot" : "") + '" d="' + p[0] + '"/>' + (REDUCED ? "" : '<circle r="3.2"><animateMotion dur="' + (2.6 + (i % 3) * .5) + 's" begin="' + (i * .35) + 's" repeatCount="indefinite" path="' + p[0] + '"/></circle>');
    }).join("");
  }

  /* ------------------------------------------------------ circle of care -- */
  $$(".care-legend li").forEach(function (li) {
    var ring = $('.ring[data-ring="' + li.getAttribute("data-ring") + '"]');
    if (!ring) return;
    li.addEventListener("mouseenter", function () { ring.classList.add("is-hot"); li.classList.add("is-hot"); });
    li.addEventListener("mouseleave", function () { ring.classList.remove("is-hot"); li.classList.remove("is-hot"); });
  });
  var careEl = $(".care-rings");
  if (careEl && "IntersectionObserver" in window && !REDUCED) {
    var cobs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { careEl.classList.add("is-drawn"); cobs.disconnect(); } }); }, { threshold: .3 });
    cobs.observe(careEl);
  } else if (careEl) careEl.classList.add("is-drawn");

  /* ----------------------------------------------------------- nav state -- */
  var nav = $("#nav");
  function updateNav() { nav.classList.toggle("is-scrolled", window.scrollY > 40); }

  /* ---------------------------------------------------------------- loop -- */
  function frame() {
    updateNav(); updateClimb(); updateDay(); updateScrub(); updateMarquee();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (REDUCED) { updateClimb(); setDay(0, 0); }
  else setDay(0, 0);

  window.addEventListener("resize", function () { drawFlow(); if (climbState) climbState.last = -1; });
  window.addEventListener("load", function () { drawFlow(); if (HAS_GSAP) ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { drawFlow(); if (HAS_GSAP) ScrollTrigger.refresh(); });
  drawFlow();
})();
