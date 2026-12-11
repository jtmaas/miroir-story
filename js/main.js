(function () {
  "use strict";
  var BRANDS = window.BRANDS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var money = function (n) { return "$" + Number(n).toFixed(2); };
  var arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ext = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  var paw = '<svg class="paw" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="21" rx="7" ry="6"/><circle cx="7" cy="13" r="3"/><circle cx="12.5" cy="7.5" r="3"/><circle cx="19.5" cy="7.5" r="3"/><circle cx="25" cy="13" r="3"/></svg>';
  /* dark = logo sits on a dark background */
  function logo(b, dark) {
    if (b.id === "louie") return '<span class="louie-mark">Louie' + paw + '</span>';
    var tone = dark ? (b.id === "telstar" ? "" : "logo--white") : (b.id === "miroir" ? "" : "logo--black");
    return '<img class="logo ' + tone + '" src="' + b.logo + '" alt="' + esc(b.name) + '">';
  }

  var total = BRANDS.reduce(function (n, b) { return n + b.products.length + (b.accessories ? b.accessories.length : 0); }, 0);
  $$("[data-count=products]").forEach(function (el) { el.textContent = total; });

  /* ---------- Tree brand nodes ---------- */
  $("#treeBrands").innerHTML = BRANDS.map(function (b) {
    var count = b.products.length + (b.accessories ? b.accessories.length : 0);
    return '<a href="#' + b.id + '" class="node node--brand b-' + b.id + '">' +
      '<span class="node__logo">' + logo(b) + '</span>' +
      '<span class="node__cat">' + esc(b.category) + '</span>' +
      '<span class="node__meta">' + esc(b.domain) + ' · ' + count + ' items</span>' +
      '<span class="node__go">' + arrow + '</span>' +
    '</a>';
  }).join("");

  /* ---------- Cheat sheet ---------- */
  $("#cheat").innerHTML =
    '<div class="cheat__head"><span>Brand</span><span>Makes</span><span>For</span><span>Price range</span><span>Shop</span></div>' +
    BRANDS.map(function (b) {
      var g = {}; b.glance.forEach(function (r) { g[r[0]] = r[1]; });
      return '<a class="cheat__row b-' + b.id + '" href="#' + b.id + '">' +
        '<span class="cheat__brand"><i class="dot"></i>' + esc(b.name) + '</span>' +
        '<span data-l="Makes">' + esc(g["Makes"]) + '</span>' +
        '<span data-l="For">' + esc(g["Made for"]) + '</span>' +
        '<span data-l="Price">' + esc(g["Price range"]) + '</span>' +
        '<span class="cheat__dom">' + esc(b.domain) + '</span>' +
      '</a>';
    }).join("");

  /* ---------- Brand chapters ---------- */
  $("#brands").innerHTML = BRANDS.map(function (b, i) {
    var cats = [];
    b.products.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    var chips = cats.length > 1
      ? '<div class="filters" role="group" aria-label="Filter ' + esc(b.name) + ' products">' +
          '<button type="button" class="is-on" data-cat="*">All <sup>' + b.products.length + '</sup></button>' +
          cats.map(function (c) {
            var n = b.products.filter(function (p) { return p.cat === c; }).length;
            return '<button type="button" data-cat="' + esc(c) + '">' + esc(c) + ' <sup>' + n + '</sup></button>';
          }).join("") +
        '</div>'
      : "";

    var cards = b.products.map(function (p) {
      return '<a class="card' + (p.hero ? " card--hero" : "") + '" data-cat="' + esc(p.cat) + '" href="' + p.url + '" target="_blank" rel="noopener">' +
        '<span class="card__media card__media--' + b.fit + '"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy"></span>' +
        '<span class="card__body">' +
          '<span class="card__meta"><span>' + esc(p.cat) + '</span><span>' + esc(p.model) + '</span></span>' +
          '<span class="card__name">' + esc(p.name) + '</span>' +
          '<span class="card__blurb">' + esc(p.blurb) + '</span>' +
          '<span class="card__foot"><span class="card__price">' + money(p.price) + ' <small>MSRP</small></span><span class="card__shop">Shop ' + ext + '</span></span>' +
        '</span>' +
      '</a>';
    }).join("");

    var acc = b.accessories
      ? '<details class="acc"><summary><span>Cables, chargers &amp; power</span><span class="acc__n">' + b.accessories.length + ' accessories</span><i aria-hidden="true"></i></summary>' +
          '<ul>' + b.accessories.map(function (a) {
            return '<li><a href="' + a.url + '" target="_blank" rel="noopener"><span>' + esc(a.name) + '</span><span>' + money(a.price) + ' ' + ext + '</span></a></li>';
          }).join("") + '</ul></details>'
      : "";

    return '<section class="brand b-' + b.id + (b.dark ? " brand--dark" : "") + '" id="' + b.id + '" aria-labelledby="h-' + b.id + '">' +
      '<div class="brand__band">' +
        '<img src="' + b.photo + '" alt="" loading="lazy" style="object-position:' + b.photoPos + '">' +
        '<div class="brand__band-inner wrap">' +
          '<p class="brand__index">0' + (i + 1) + ' / 0' + BRANDS.length + ' · A Telstar Brands brand</p>' +
          '<h2 class="brand__name" id="h-' + b.id + '">' + esc(b.name) + '</h2>' +
          '<p class="brand__tag">' + esc(b.tagline) + '</p>' +
          '<p class="brand__cat"><i class="dot"></i>' + esc(b.category) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="wrap brand__body">' +
        '<div class="brand__intro reveal">' +
          '<div class="brand__story">' + b.story.map(function (s, k) { return '<p' + (k === 0 ? ' class="lead"' : "") + '>' + esc(s) + '</p>'; }).join("") + '</div>' +
          '<aside class="glance">' +
            '<div class="glance__logo">' + logo(b, !!b.dark) + '</div>' +
            '<dl>' + b.glance.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join("") + '</dl>' +
            '<a class="btn btn--brand" href="' + b.url + '" target="_blank" rel="noopener">Shop ' + esc(b.domain) + ' ' + ext + '</a>' +
          '</aside>' +
        '</div>' +
        '<div class="brand__products">' +
          '<div class="brand__products-head"><h3>The ' + esc(b.name) + ' lineup</h3>' + chips + '</div>' +
          '<div class="grid">' + cards + '</div>' +
          acc +
        '</div>' +
      '</div>' +
    '</section>';
  }).join("");

  /* filters */
  $$(".brand").forEach(function (sec) {
    var btns = $$(".filters button", sec);
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (x) { x.classList.toggle("is-on", x === btn); });
        var c = btn.getAttribute("data-cat");
        $$(".card", sec).forEach(function (card) {
          card.hidden = !(c === "*" || card.getAttribute("data-cat") === c);
        });
      });
    });
  });

  /* ---------- Stores ---------- */
  $("#stores").innerHTML = BRANDS.map(function (b) {
    return '<a class="store b-' + b.id + '" href="' + b.url + '" target="_blank" rel="noopener">' +
      '<span class="store__logo">' + logo(b, true) + '</span>' +
      '<span class="store__cat">' + esc(b.category) + '</span>' +
      '<span class="store__dom">' + esc(b.domain) + ' ' + ext + '</span>' +
    '</a>';
  }).join("");

  /* ---------- Finder ---------- */
  var index = [];
  BRANDS.forEach(function (b) {
    b.products.forEach(function (p) {
      index.push({ b: b, text: (p.name + " " + p.model + " " + p.cat + " " + p.blurb).toLowerCase(), p: p });
    });
  });
  var input = $("#finderInput"), out = $("#finderResult");

  function find(q) {
    q = q.trim().toLowerCase();
    if (!q) { out.innerHTML = ""; out.className = "finder__result"; return; }
    var words = q.split(/\s+/).filter(Boolean);
    var scores = BRANDS.map(function (b) {
      var kw = (b.name + " " + b.category + " " + b.keywords + " " + b.domain).toLowerCase();
      var s = 0;
      words.forEach(function (w) {
        var stem = w.replace(/(es|s)$/, "");
        if (stem.length < 2) return;
        if (kw.indexOf(stem) > -1) s += 3;
      });
      var hits = index.filter(function (it) {
        return it.b === b && words.every(function (w) { return it.text.indexOf(w.replace(/(es|s)$/, "")) > -1; });
      });
      return { b: b, s: s + hits.length * 2, hits: hits };
    }).filter(function (r) { return r.s > 0; }).sort(function (a, z) { return z.s - a.s; });
    /* only offer a second brand when it's a close call */
    if (scores.length > 1 && scores[1].s < scores[0].s * 0.6) scores = scores.slice(0, 1);

    if (!scores.length) {
      out.className = "finder__result is-empty";
      out.innerHTML = "<p>No match in our four brands for “" + esc(q) + "”. Try a broader word like <em>light</em>, <em>speaker</em> or <em>projector</em>.</p>";
      return;
    }
    out.className = "finder__result is-on";
    out.innerHTML = scores.slice(0, 2).map(function (r, k) {
      var b = r.b;
      var items = r.hits.slice(0, 3).map(function (h) {
        return '<a href="' + h.p.url + '" target="_blank" rel="noopener"><img src="' + h.p.img + '" alt=""><span>' + esc(h.p.name) + '<small>' + money(h.p.price) + '</small></span></a>';
      }).join("");
      return '<div class="answer b-' + b.id + (k ? " answer--alt" : "") + '">' +
        '<div class="answer__main">' +
          '<p class="answer__kicker">' + (k ? "Also check" : "That's") + '</p>' +
          '<p class="answer__brand">' + esc(b.name) + '</p>' +
          '<p class="answer__cat">' + esc(b.category) + ' · <a href="' + b.url + '" target="_blank" rel="noopener">' + esc(b.domain) + '</a></p>' +
          '<a class="answer__jump" href="#' + b.id + '">See the ' + esc(b.name) + ' lineup ' + arrow + '</a>' +
        '</div>' +
        (items ? '<div class="answer__items">' + items + '</div>' : "") +
      '</div>';
    }).join("");
  }
  var t;
  input.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { find(input.value); }, 120); });
  $$("#finderChips button").forEach(function (btn) {
    btn.addEventListener("click", function () { input.value = btn.textContent; find(input.value); });
  });

  /* ---------- Nav: mobile toggle, progress, active link ---------- */
  var nav = $("#nav"), toggle = $(".nav__toggle");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$(".nav__links a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", false); });
  });

  var bar = $(".nav__progress span");
  function onScroll() {
    var h = document.documentElement;
    var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.transform = "scaleX(" + p + ")";
    nav.classList.toggle("is-scrolled", h.scrollTop > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* active brand accent on nav */
  if ("IntersectionObserver" in window) {
    var linkMap = {};
    $$(".nav__links a").forEach(function (a) { linkMap[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        var key = BRANDS.some(function (b) { return b.id === id; }) ? "brands" : id;
        $$(".nav__links a").forEach(function (a) { a.classList.remove("is-active"); });
        if (linkMap[key]) linkMap[key].classList.add("is-active");
        document.body.setAttribute("data-brand", key === "brands" ? id : "");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section[id], .brand").forEach(function (s) { spy.observe(s); });

    /* reveal on scroll */
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); rv.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(function (el) { rv.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
})();
