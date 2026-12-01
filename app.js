/* =====================================================================
   KachoMaal – Gujarat Waste Exchange · app logic
   You normally don't need to edit this file. Text lives in i18n.js and
   data lives in data-locations.js and data-wastes.js.
   ===================================================================== */
(function () {
  "use strict";

  var G = window.GWX;
  var LANG_KEY = "gwx-lang";
  var app = document.getElementById("app");
  var lang = loadLang();
  var activeMaps = [];

  /* ---------- Indexes ---------- */
  var wasteById = {}, catById = {}, districtById = {}, corpById = {}, clusterById = {}, regionById = {};
  G.wastes.forEach(function (w) { wasteById[w.id] = w; });
  G.categories.forEach(function (c) { catById[c.id] = c; });
  G.districts.forEach(function (d) { districtById[d.id] = d; });
  G.corporations.forEach(function (c) { corpById[c.id] = c; });
  G.clusters.forEach(function (c) { clusterById[c.id] = c; });
  G.regions.forEach(function (r) { regionById[r.id] = r; });

  /* ---------- Language helpers ---------- */
  function loadLang() {
    try { var v = localStorage.getItem(LANG_KEY); if (v === "en" || v === "gu") return v; } catch (e) {}
    return (G.config && G.config.defaultLanguage) || "en";
  }
  function saveLang(v) { try { localStorage.setItem(LANG_KEY, v); } catch (e) {} }
  function brand() { return G.config.brand[lang]; }
  function t(key, vars) {
    var entry = G.text[key];
    var s = entry ? (entry[lang] || entry.en) : key;
    var all = { brand: brand() };
    for (var k in (vars || {})) all[k] = vars[k];
    return s.replace(/\{(\w+)\}/g, function (m, k) { return all[k] != null ? all[k] : m; });
  }
  function tr(obj, field) {
    if (!obj) return "";
    if (field) return obj[field + "_" + lang] || obj[field + "_en"] || "";
    return obj[lang] || obj.en || "";
  }
  function count(key, n) { return (n === 1 && G.text[key + "_one"]) ? t(key + "_one") : t(key, { n: n }); }
  function otherName(obj) { return lang === "en" ? (obj.gu || "") : (obj.en || ""); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var MONTHS = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    gu: ["જાન્યુ", "ફેબ્રુ", "માર્ચ", "એપ્રિલ", "મે", "જૂન", "જુલાઈ", "ઑગ", "સપ્ટે", "ઑક્ટો", "નવે", "ડિસે"]
  };
  function fmtDate(iso) {
    var p = String(iso).split("-");
    if (p.length !== 3) return iso;
    return Number(p[2]) + " " + MONTHS[lang][Number(p[1]) - 1] + " " + p[0];
  }

  /* ---------- Small building blocks ---------- */
  function badge(b) { return '<span class="badge badge-' + b + '">' + esc(t("badge_" + b)) + "</span>"; }
  function statusPill(s) {
    if (s === "ok") return '<span class="pill pill-ok">' + esc(t("status_ok")) + "</span>";
    return '<span class="pill pill-check" title="' + esc(t("status_check_tip")) + '">' + esc(t("status_check")) + "</span>";
  }
  function chips(ids) {
    return '<div class="chips">' + ids.map(function (i) {
      return '<span class="chip">' + esc(tr(G.industries[i])) + "</span>";
    }).join("") + "</div>";
  }
  function wasteCard(w) {
    return '<a class="card waste-card" href="#/waste/' + w.id + '">' +
      "<h3>" + esc(tr(w)) + "</h3>" +
      '<div class="row">' + badge(w.badge) + '<span class="cat">' + esc(tr(catById[w.cat])) + "</span></div>" +
      "<p>" + esc(tr(w, "reuse")) + "</p></a>";
  }
  function wasteGrid(ids) {
    var list = ids.map(function (id) { return wasteById[id]; }).filter(Boolean);
    return '<div class="grid grid-3">' + list.map(wasteCard).join("") + "</div>";
  }
  function typeLabel(type) { return t("type_" + type); }
  function placeItem(href, name, sub, extra) {
    return '<a class="place-item" href="' + href + '"><span>' + esc(name) +
      (sub ? '<span class="sub">' + esc(sub) + "</span>" : "") + "</span>" + (extra || "") + "</a>";
  }
  function sourceLine(src) {
    return '<p class="source-line">' + esc(t("source")) + ': <a href="' + esc(src.url) + '" target="_blank" rel="noopener">' +
      esc(src.en) + "</a> · " + esc(t("last_checked")) + ": " + esc(fmtDate(G.checkedOn)) + "</p>";
  }
  function crumbs(items) {
    return '<div class="crumbs">' + items.map(function (it) {
      return it.href ? '<a href="' + it.href + '">' + esc(it.label) + "</a>" : esc(it.label);
    }).join(" › ") + "</div>";
  }

  /* ---------- Talukas, municipalities, estates, facilities ---------- */
  function splitName(str) { var p = String(str).split("|"); return { en: p[0], gu: p[1] || p[0] }; }
  function nameList(arr) { return (arr || []).map(function (str) { return tr(splitName(str)); }); }
  function namesChips(names) {
    return '<div class="name-chips">' + names.map(function (n) { return '<span class="chip">' + esc(n) + "</span>"; }).join("") + "</div>";
  }
  function isChem(e) { return (G.chemicalEstates || []).indexOf(e) >= 0; }
  function estateChips(list) {
    return '<div class="name-chips">' + list.map(function (e) {
      var c = (G.estateClusters || {})[e];
      var chem = isChem(e) ? '<span class="tag">' + esc(t("chem_estate")) + "</span>" : "";
      return c ? '<a class="chip" href="#/zone/' + c + '">' + esc(e) + chem + "</a>" : '<span class="chip">' + esc(e) + chem + "</span>";
    }).join("") + "</div>";
  }
  var FAC_TYPES = { tsdf: "fac_tsdf", incin: "fac_incin", cetp: "fac_cetp", fetp: "fac_fetp", conv: "fac_conv", ewaste: "fac_ewaste", cbwtf: "fac_cbwtf" };
  var FAC_ORDER = ["tsdf", "incin", "cetp", "fetp", "conv", "cbwtf", "ewaste"];
  function facilityRow(f, showDistrict) {
    return "<li><b>" + esc(f.name) + '</b> <span class="muted small">· ' + esc(tr(f, "place")) +
      (showDistrict ? " · " + esc(tr(districtById[f.district])) : "") + "</span><br>" +
      '<span class="small">' + esc(tr(f, "what")) + '</span> <a class="small" href="' + esc(f.src) + '" target="_blank" rel="noopener">' + esc(t("source")) + " ↗</a></li>";
  }
  function facilityGroups(facs, showDistrict) {
    return FAC_ORDER.map(function (type) {
      var list = facs.filter(function (f) { return f.type === type; });
      if (!list.length) return "";
      var body = type === "ewaste"
        ? '<ul class="clean-list fac-rows">' + list.map(function (f) { return facilityRow(f, showDistrict); }).join("") + "</ul>"
        : '<div class="grid grid-2">' + list.map(function (f) { return facilityCard(f, showDistrict); }).join("") + "</div>";
      return '<div class="fac-group"><h3>' + esc(t(FAC_TYPES[type])) + ' <span class="sub-count">(' + list.length + ")</span></h3>" + body + "</div>";
    }).join("");
  }
  function facilityCard(f, showDistrict) {
    var wl = f.wastes.map(function (id) {
      var w = wasteById[id];
      return w ? '<a class="chip" href="#/waste/' + id + '">' + esc(tr(w)) + "</a>" : "";
    }).join("");
    return '<div class="card fac-card f-' + f.type + '">' +
      "<h3>" + esc(f.name) + "</h3><p>" + esc(tr(f, "what")) + "</p>" +
      '<div class="meta">' + esc(tr(f, "place")) + (showDistrict ? " · " + esc(tr(districtById[f.district])) : "") + " " + statusPill(f.status) + "</div>" +
      (f.serves ? '<div class="meta">' + esc(t("serves")) + ": " + esc([f.district].concat(f.serves).map(function (d) { return tr(districtById[d]); }).join(", ")) + "</div>" : "") +
      (wl ? '<div class="name-chips">' + wl + "</div>" : "") +
      '<div class="src"><a href="' + esc(f.src) + '" target="_blank" rel="noopener">' + esc(t("source")) + " ↗</a></div></div>";
  }
  function countAll(obj) { var n = 0; for (var k in (obj || {})) n += obj[k].length; return n; }
  function adminSourceLine(keys) {
    var links = [];
    keys.forEach(function (k) {
      (G.adminSources[k] || []).forEach(function (src) {
        links.push('<a href="' + esc(src.url) + '" target="_blank" rel="noopener">' + esc(src.en) + "</a>");
      });
    });
    return '<p class="source-line">' + esc(t("source")) + ": " + links.join(" · ") + " · " + esc(t("last_checked")) + ": " + esc(fmtDate(G.checkedOn)) + "</p>";
  }

  /* ---------- Header, menu and footer ---------- */
  function updateChrome() {
    document.documentElement.lang = lang;
    document.title = brand() + " – " + G.config.subtitle[lang];
    document.getElementById("brandName").textContent = brand();
    document.getElementById("brandSub").textContent = G.config.subtitle[lang];
    var btn = document.getElementById("langBtn");
    btn.textContent = t("lang_switch");
    btn.setAttribute("aria-label", t("lang_switch_label"));
    btn.setAttribute("lang", lang === "en" ? "gu" : "en");
    document.getElementById("skipLink").textContent = t("skip");
    Array.prototype.forEach.call(document.querySelectorAll("[data-key]"), function (a) {
      a.textContent = t(a.getAttribute("data-key"));
    });
    document.getElementById("footer").innerHTML =
      '<div class="wrap footer-grid"><div>' +
      '<div class="footer-brand">' + esc(brand()) + " · " + esc(G.config.subtitle[lang]) + "</div>" +
      "<p>" + esc(G.config.tagline.gu) + " · " + esc(G.config.tagline.en) + "</p>" +
      "<p>" + esc(t("created_by")) + ' <a href="' + esc(G.config.creatorLink) + '" target="_blank" rel="noopener">' + esc(G.config.creator) + "</a></p>" +
      "</div><div>" +
      '<p class="disclaimer">' + esc(t("disclaimer")) + "</p>" +
      "<p>" + esc(t("data_checked", { d: fmtDate(G.checkedOn) })) + "</p>" +
      "</div></div>";
  }
  function setNav(key) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (a) {
      if (a.getAttribute("data-nav") === key) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  /* ---------- Search ---------- */
  function norm(s) { return String(s || "").toLowerCase().trim(); }
  function searchAll(q) {
    var n = norm(q);
    if (!n) return { wastes: [], places: [] };
    var wastes = G.wastes.map(function (w) {
      var nameHit = norm(w.en).indexOf(n) >= 0 || norm(w.gu).indexOf(n) >= 0 || w.id.indexOf(n.replace(/\s+/g, "-")) >= 0;
      var textHit = [w.src_en, w.src_gu, w.reuse_en, w.reuse_gu, w.users_en, w.users_gu].some(function (f) { return norm(f).indexOf(n) >= 0; });
      return { w: w, score: nameHit ? 2 : (textHit ? 1 : 0) };
    }).filter(function (x) { return x.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (x) { return x.w; });
    var places = [];
    G.districts.forEach(function (d) {
      if ([d.en, d.gu, d.hq_en, d.hq_gu].some(function (f) { return norm(f).indexOf(n) >= 0; }))
        places.push({ href: "#/district/" + d.id, name: tr(d), sub: t("district") });
    });
    G.corporations.forEach(function (c) {
      if ([c.en, c.gu].some(function (f) { return norm(f).indexOf(n) >= 0; }))
        places.push({ href: "#/city/" + c.id, name: tr(c), sub: t("type_corp") });
    });
    G.clusters.forEach(function (c) {
      if ([c.en, c.gu].some(function (f) { return norm(f).indexOf(n) >= 0; }))
        places.push({ href: "#/zone/" + c.id, name: tr(c), sub: typeLabel(c.type) });
    });
    var hit = function (f) { return norm(f).indexOf(n) >= 0; };
    var addNames = function (obj, label) {
      Object.keys(obj || {}).forEach(function (did) {
        obj[did].forEach(function (str) {
          var nm = splitName(str);
          if (hit(nm.en) || hit(nm.gu)) places.push({ href: "#/district/" + did, name: tr(nm), sub: t(label) + " · " + tr(districtById[did]) });
        });
      });
    };
    addNames(G.talukas, "search_taluka");
    addNames(G.municipalities, "search_muni");
    Object.keys(G.estates || {}).forEach(function (did) {
      G.estates[did].forEach(function (e) {
        if (!hit(e)) return;
        var c = (G.estateClusters || {})[e];
        places.push({ href: c ? "#/zone/" + c : "#/district/" + did, name: e, sub: t("search_estate") + " · " + tr(districtById[did]) });
      });
    });
    return { wastes: wastes, places: places.slice(0, 80) };
  }
  function searchForm(value) {
    return '<form class="search-form" id="searchForm" role="search">' +
      '<label class="sr-only" for="q">' + esc(t("search_label")) + "</label>" +
      '<input id="q" name="q" type="search" value="' + esc(value || "") + '" placeholder="' + esc(t("search_ph")) + '" autocomplete="off">' +
      '<button class="btn" type="submit">' + esc(t("search_btn")) + "</button></form>";
  }
  function bindSearchForm() {
    var f = document.getElementById("searchForm");
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = document.getElementById("q").value.trim();
      if (q) location.hash = "#/search?q=" + encodeURIComponent(q);
    });
  }

  /* =====================================================================
     PAGES
     ===================================================================== */

  function viewHome() {
    var examples = ["fly-ash", "whey", "spent-solvents", "cotton-stalks", "ceramic-waste"].map(function (id) {
      return '<a href="#/waste/' + id + '">' + esc(tr(wasteById[id])) + "</a>";
    }).join("");

    var stats = [
      [G.districts.length, t("stat_districts")],
      [countAll(G.talukas), t("stat_talukas")],
      [G.corporations.length, t("stat_corps")],
      [countAll(G.municipalities), t("stat_munis")],
      [countAll(G.estates), t("stat_estates")],
      [G.wastes.length, t("stat_wastes")]
    ].map(function (s) { return '<div class="stat"><b>' + s[0] + "</b><span>" + esc(s[1]) + "</span></div>"; }).join("");

    var regions = G.regions.map(function (r) {
      var ds = G.districts.filter(function (d) { return d.region === r.id; });
      return '<a class="card region-card r-' + r.id + '" href="#/places?region=' + r.id + '">' +
        "<h3>" + esc(tr(r)) + "</h3><p>" + esc(ds.slice(0, 4).map(function (d) { return tr(d); }).join(", ")) + (ds.length > 4 ? "…" : "") + "</p>" +
        '<div class="meta">' + esc(count("n_districts", ds.length)) + "</div></a>";
    }).join("");

    var cats = G.categories.map(function (c) {
      var ws = G.wastes.filter(function (w) { return w.cat === c.id; });
      var badges = {};
      ws.forEach(function (w) { badges[w.badge] = true; });
      var dots = ["green", "amber", "red"].filter(function (b) { return badges[b]; })
        .map(function (b) { return '<i class="dot-' + b + '"></i>'; }).join("");
      return '<a class="card cat-card" href="#/library?cat=' + c.id + '"><h3>' + esc(tr(c)) + "</h3>" +
        '<span class="count">' + esc(count("n_types", ws.length)) + '</span><span class="cat-dots">' + dots + "</span></a>";
    }).join("");

    var pilot = districtById[G.config.pilotDistrict];

    return '<section class="hero"><div class="wrap">' +
      '<div class="hero-tagline"><span lang="gu">' + esc(G.config.tagline.gu) + '</span><span lang="en">' + esc(G.config.tagline.en) + "</span></div>" +
      "<h1>" + esc(t("hero_title")) + "</h1><p>" + esc(t("hero_text")) + "</p>" +
      searchForm("") + '<div class="quick">' + examples + "</div>" +
      "</div></section>" +
      '<div class="wrap">' +
      '<div class="stats">' + stats + "</div>" +
      '<section class="section"><div class="card pilot"><div>' +
      "<h3>" + esc(t("pilot_title")) + "</h3><p>" + esc(t("pilot_text")) + "</p></div>" +
      '<a class="btn btn-green" href="#/district/' + pilot.id + '">' + esc(t("pilot_btn")) + "</a></div>" +
      '<p class="soon" style="margin-top:14px">' + esc(t("listings_soon")) + "</p></section>" +
      '<section class="section"><div class="card sim-promo"><div><h3>' + esc(t("sim_title")) + "</h3><p>" + esc(t("sim_home_text")) + "</p>" +
      '<div class="chips" style="margin-top:10px">' + (GWX.sim ? GWX.sim.presets.map(function (p) {
        return '<a class="chip" href="#/simulator?preset=' + p.id + '">' + esc(tr(p)) + "</a>";
      }).join("") : "") + '</div></div><a class="btn btn-green" href="#/simulator">' + esc(t("sim_open")) + "</a></div></section>" +
      '<section class="section"><h2>' + esc(t("home_badges")) + "</h2>" + badgeLegend() + "</section>" +
      '<section class="section"><div class="section-head"><h2>' + esc(t("home_regions")) + '</h2><a href="#/places">' + esc(t("see_all")) + "</a></div>" +
      '<div class="grid grid-auto">' + regions + "</div></section>" +
      '<section class="section"><div class="section-head"><h2>' + esc(t("home_cats")) + '</h2><a href="#/library">' + esc(t("see_all")) + "</a></div>" +
      '<div class="grid grid-3">' + cats + "</div></section>" +
      "</div>";
  }

  function badgeLegend() {
    return '<div class="badge-legend">' + ["green", "amber", "red"].map(function (b) {
      return '<div class="card lg-' + b + '">' + badge(b) + '<p style="margin-top:8px">' + esc(t("badge_" + b + "_desc")) + "</p></div>";
    }).join("") + "</div>";
  }

  function viewSearch(query) {
    var q = query.q || "";
    var res = searchAll(q);
    var body;
    if (!res.wastes.length && !res.places.length) {
      body = '<p class="note-box note-amber">' + esc(t("search_none")) + "</p>";
    } else {
      body = (res.wastes.length ? '<section class="section"><h2>' + esc(t("search_wastes")) + " (" + res.wastes.length + ')</h2><div class="grid grid-3">' + res.wastes.map(wasteCard).join("") + "</div></section>" : "") +
        (res.places.length ? '<section class="section"><h2>' + esc(t("search_places")) + " (" + res.places.length + ')</h2><div class="place-list">' +
          res.places.map(function (p) { return placeItem(p.href, p.name, p.sub); }).join("") + "</div></section>" : "");
    }
    return '<div class="wrap page"><div class="page-head"><h1>' + esc(t("search_title")) + "</h1>" +
      (q ? "<p>" + esc(t("search_for")) + " <b>" + esc(q) + "</b></p>" : "") + searchForm(q) + "</div>" + body + "</div>";
  }

  function viewMap() {
    return '<div class="wrap page"><div class="page-head"><h1>' + esc(t("map_title")) + "</h1><p>" + esc(t("map_intro")) + "</p></div>" +
      '<div class="map-wrap"><div class="map-panel"><h3>' + esc(t("map_show")) + "</h3>" +
      '<label><input type="checkbox" id="lyrD" checked><span class="legend-dot ld-district"></span>' + esc(t("layer_districts")) + " (" + G.districts.length + ")</label>" +
      '<label><input type="checkbox" id="lyrC" checked><span class="legend-dot ld-corp"></span>' + esc(t("layer_corps")) + " (" + G.corporations.length + ")</label>" +
      '<label><input type="checkbox" id="lyrZ" checked><span class="legend-dot ld-cluster"></span>' + esc(t("layer_clusters")) + " (" + G.clusters.length + ")</label>" +
      '<p class="small muted" style="margin-top:10px">' + esc(t("map_note")) + "</p></div>" +
      '<div><div id="map" role="region" aria-label="' + esc(t("map_title")) + '"></div></div></div></div>';
  }

  function mapAvailable() { return typeof window.L !== "undefined" && window.L.map; }

  function baseMap(el, centre, zoom) {
    var map = L.map(el, { scrollWheelZoom: false }).setView(centre, zoom);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    activeMaps.push(map);
    return map;
  }
  function popupHtml(name, sub, href) {
    return "<b>" + esc(name) + "</b><br>" + esc(sub) + '<br><a href="' + href + '">' + esc(t("open")) + " →</a>";
  }
  function dot(lat, lng, colour, r) {
    return L.circleMarker([lat, lng], { radius: r, color: "#ffffff", weight: 2, fillColor: colour, fillOpacity: 1 });
  }
  var COLOURS = { district: "#1d5c41", pilot: "#c98a1b", corp: "#2f6f9f", cluster: "#9a5b2a" };

  function initMainMap() {
    var el = document.getElementById("map");
    if (!el) return;
    if (!mapAvailable()) { el.outerHTML = offlineList(); return; }
    var map = baseMap(el, G.config.mapCentre, G.config.mapZoom);
    var lD = L.layerGroup(), lC = L.layerGroup(), lZ = L.layerGroup();
    var bounds = [];
    G.districts.forEach(function (d) {
      var pilot = d.id === G.config.pilotDistrict;
      dot(d.lat, d.lng, pilot ? COLOURS.pilot : COLOURS.district, pilot ? 10 : 8)
        .bindPopup(popupHtml(tr(d), t("district") + " · " + tr(d, "hq"), "#/district/" + d.id)).addTo(lD);
      bounds.push([d.lat, d.lng]);
    });
    G.corporations.forEach(function (c) {
      dot(c.lat, c.lng, COLOURS.corp, 6).bindPopup(popupHtml(tr(c), t("type_corp"), "#/city/" + c.id)).addTo(lC);
    });
    G.clusters.forEach(function (c) {
      dot(c.lat, c.lng, COLOURS.cluster, 6).bindPopup(popupHtml(tr(c), typeLabel(c.type), "#/zone/" + c.id)).addTo(lZ);
      bounds.push([c.lat, c.lng]);
    });
    lD.addTo(map); lC.addTo(map); lZ.addTo(map);
    map.fitBounds(bounds, { padding: [24, 24] });
    [["lyrD", lD], ["lyrC", lC], ["lyrZ", lZ]].forEach(function (pair) {
      document.getElementById(pair[0]).addEventListener("change", function (e) {
        if (e.target.checked) pair[1].addTo(map); else map.removeLayer(pair[1]);
      });
    });
  }
  function offlineList() {
    return '<div class="card map-offline"><p>' + esc(t("map_offline")) + "</p>" + placesBody() + "</div>";
  }
  function initMiniMap(lat, lng, zoom, extra) {
    var el = document.getElementById("miniMap");
    if (!el) return;
    if (!mapAvailable()) { el.style.display = "none"; return; }
    var map = baseMap(el, [lat, lng], zoom);
    (extra || []).forEach(function (m) {
      dot(m.lat, m.lng, m.colour, m.r || 7).bindPopup(popupHtml(m.name, m.sub, m.href)).addTo(map);
    });
  }

  function placesBody() {
    var districts = G.regions.map(function (r) {
      var ds = G.districts.filter(function (d) { return d.region === r.id; });
      return '<div class="region-block" id="region-' + r.id + '"><h3>' + esc(tr(r)) + ' <span class="muted small">(' + ds.length + ')</span></h3><div class="place-list">' +
        ds.map(function (d) {
          return placeItem("#/district/" + d.id, tr(d), t("hq") + ": " + tr(d, "hq"), d.pilot ? '<span class="pill pill-pilot">' + esc(t("pilot_tag")) + "</span>" : "");
        }).join("") + "</div></div>";
    }).join("");
    var corps = '<div class="place-list">' + G.corporations.map(function (c) {
      return placeItem("#/city/" + c.id, tr(c), tr(districtById[c.district]), c.isNew ? '<span class="pill pill-new">' + esc(t("new_corp")) + "</span>" : "");
    }).join("") + "</div>";
    var clusters = '<div class="place-list">' + G.clusters.map(function (c) {
      return placeItem("#/zone/" + c.id, tr(c), typeLabel(c.type) + " · " + tr(districtById[c.district]));
    }).join("") + "</div>";
    var estates = G.regions.map(function (r) {
      return G.districts.filter(function (d) { return d.region === r.id && ((G.estates || {})[d.id] || []).length; }).map(function (d) {
        var list = G.estates[d.id];
        return '<details class="estates"><summary>' + esc(tr(d)) + ' <span class="sub-count">(' + list.length + ")</span></summary>" + estateChips(list) + "</details>";
      }).join("");
    }).join("");
    var oc = G.officialCounts || {};
    var countNote = '<p class="note-line">' + esc(t("count_note", { a: countAll(G.talukas), b: countAll(G.municipalities), c: oc.talukas, d: oc.municipalities })) + "</p>";
    var estatesSection = '<section class="section"><h2>' + esc(t("places_estates")) + " (" + countAll(G.estates) + ")</h2>" +
      '<p class="muted">' + esc(t("estates_note", { a: countAll(G.estates), b: oc.gidcEstates })) + " " + esc(t("estate_names_note")) + "</p>" + estates + "</section>";
    return '<section class="section"><h2>' + esc(t("places_districts")) + " (" + G.districts.length + ")</h2>" + districts + countNote + "</section>" +
      '<section class="section" id="corps"><h2>' + esc(t("places_corps")) + " (" + G.corporations.length + ")</h2>" + corps + "</section>" +
      '<section class="section"><h2>' + esc(t("places_clusters")) + " (" + G.clusters.length + ")</h2>" + clusters + "</section>" + estatesSection;
  }

  function viewPlaces() {
    return '<div class="wrap page"><div class="page-head"><h1>' + esc(t("places_title")) + "</h1><p>" + esc(t("places_intro")) + "</p></div>" +
      placesBody() + sourceLine(G.sources.districts) + adminSourceLine(["talukas", "municipalities", "estates"]) + "</div>";
  }

  function viewDistrict(id) {
    var d = districtById[id];
    if (!d) return viewNotFound();
    var region = regionById[d.region];
    var corps = G.corporations.filter(function (c) { return c.district === id; });
    var clusters = G.clusters.filter(function (c) { return c.district === id; });
    var tal = nameList(G.talukas[id]);
    var mun = nameList(G.municipalities[id]);
    var est = (G.estates || {})[id] || [];
    var facs = (G.facilities || []).filter(function (f) { return f.district === id || (f.serves || []).indexOf(id) >= 0; });
    var inside = corps.map(function (c) {
      return placeItem("#/city/" + c.id, tr(c), t("type_corp"), c.isNew ? '<span class="pill pill-new">' + esc(t("new_corp")) + "</span>" : "");
    }).concat(clusters.map(function (c) { return placeItem("#/zone/" + c.id, tr(c), typeLabel(c.type)); })).join("");

    return '<div class="wrap page">' +
      crumbs([{ label: t("nav_places"), href: "#/places" }, { label: tr(region), href: "#/places?region=" + region.id }, { label: tr(d) }]) +
      '<div class="detail-head"><div><h1>' + esc(tr(d)) + '</h1><div class="alt">' + esc(otherName(d)) + "</div></div>" +
      '<div class="chips">' + (d.pilot ? '<span class="pill pill-pilot">' + esc(t("pilot_tag")) + "</span>" : "") + statusPill(d.status) + "</div></div>" +
      (d.note_en ? '<p class="note-box note-green">' + esc(tr(d, "note")) + "</p>" : "") +
      '<div class="facts">' +
      '<div class="fact"><small>' + esc(t("hq")) + "</small><b>" + esc(tr(d, "hq")) + "</b></div>" +
      '<div class="fact"><small>' + esc(t("region")) + "</small><b>" + esc(tr(region)) + "</b></div>" +
      '<div class="fact"><small>' + esc(t("stat_talukas")) + "</small><b>" + tal.length + "</b></div>" +
      '<div class="fact"><small>' + esc(t("stat_munis")) + "</small><b>" + mun.length + "</b></div>" +
      '<div class="fact"><small>' + esc(t("estates_h")) + "</small><b>" + est.length + "</b></div>" +
      '<div class="fact"><small>' + esc(t("facilities_h")) + "</small><b>" + facs.length + "</b></div>" +
      "</div>" +
      '<section class="section"><h2>' + esc(t("industries")) + "</h2>" + chips(d.industries) + "</section>" +
      '<section class="section"><div class="section-head"><h2>' + esc(t("typical_waste")) + '</h2><a class="btn btn-ghost" href="#/simulator?district=' + d.id + '">' + esc(t("sim_simulate_district")) + "</a></div>" + wasteGrid(d.wastes) + "</section>" +
      '<section class="section"><h2>' + esc(t("facilities_h")) + (facs.length ? ' <span class="sub-count">(' + facs.length + ")</span>" : "") + "</h2>" +
      (facs.length ? facilityGroups(facs, false) : '<p class="muted">' + esc(t("facilities_soon")) + "</p>") + "</section>" +
      '<section class="section"><h2>' + esc(t("in_district")) + "</h2>" +
      (inside ? '<div class="place-list">' + inside + "</div>" : "") +
      '<div id="miniMap" class="mini-map" role="region" aria-label="' + esc(t("on_map")) + '"></div></section>' +
      '<section class="section"><h2>' + esc(t("talukas_h")) + ' <span class="sub-count">(' + tal.length + ")</span></h2>" + namesChips(tal) + "</section>" +
      '<section class="section"><h2>' + esc(t("munis_h")) + ' <span class="sub-count">(' + mun.length + ")</span></h2>" +
      (mun.length ? namesChips(mun) : '<p class="muted">' + esc(t("no_munis")) + "</p>") + "</section>" +
      '<section class="section"><h2>' + esc(t("estates_h")) + ' <span class="sub-count">(' + est.length + ")</span></h2>" +
      (est.length ? estateChips(est) + '<p class="note-line">' + esc(t("estate_names_note")) + "</p>" : '<p class="muted">' + esc(t("no_estates")) + "</p>") + "</section>" +
      sourceLine(G.sources.districts) + adminSourceLine(["talukas", "municipalities", "estates"]) + "</div>";
  }
  function afterDistrict(id) {
    var d = districtById[id];
    if (!d) return;
    var marks = [{ lat: d.lat, lng: d.lng, colour: d.pilot ? COLOURS.pilot : COLOURS.district, r: 10, name: tr(d), sub: t("hq") + ": " + tr(d, "hq"), href: "#/district/" + d.id }];
    G.corporations.filter(function (c) { return c.district === id && (c.lat !== d.lat || c.lng !== d.lng); }).forEach(function (c) {
      marks.push({ lat: c.lat, lng: c.lng, colour: COLOURS.corp, name: tr(c), sub: t("type_corp"), href: "#/city/" + c.id });
    });
    G.clusters.filter(function (c) { return c.district === id; }).forEach(function (c) {
      marks.push({ lat: c.lat, lng: c.lng, colour: COLOURS.cluster, name: tr(c), sub: typeLabel(c.type), href: "#/zone/" + c.id });
    });
    initMiniMap(d.lat, d.lng, 9, marks);
  }

  function viewCity(id) {
    var c = corpById[id];
    if (!c) return viewNotFound();
    var d = districtById[c.district];
    return '<div class="wrap page">' +
      crumbs([{ label: t("nav_places"), href: "#/places" }, { label: tr(d), href: "#/district/" + d.id }, { label: tr(c) }]) +
      '<div class="detail-head"><div><h1>' + esc(tr(c)) + '</h1><div class="alt">' + esc(otherName(c)) + "</div></div>" +
      '<div class="chips">' + (c.isNew ? '<span class="pill pill-new">' + esc(t("new_corp")) + "</span>" : "") + statusPill(c.status) + "</div></div>" +
      '<div class="facts">' +
      '<div class="fact"><small>' + esc(t("type")) + "</small><b>" + esc(t("type_corp")) + "</b></div>" +
      '<div class="fact"><small>' + esc(t("district")) + '</small><b><a href="#/district/' + d.id + '">' + esc(tr(d)) + "</a></b></div>" +
      "</div>" +
      '<section class="section"><h2>' + esc(t("city_waste")) + "</h2>" + wasteGrid(G.cityWastes) + "</section>" +
      '<section class="section"><h2>' + esc(t("district_waste")) + "</h2>" + chips(d.industries) + '<div style="margin-top:14px">' + wasteGrid(d.wastes) + "</div></section>" +
      '<div id="miniMap" class="mini-map" role="region" aria-label="' + esc(t("on_map")) + '"></div>' +
      sourceLine(G.sources.corporations) + "</div>";
  }
  function afterCity(id) {
    var c = corpById[id];
    if (c) initMiniMap(c.lat, c.lng, 11, [{ lat: c.lat, lng: c.lng, colour: COLOURS.corp, r: 9, name: tr(c), sub: t("type_corp"), href: "#/city/" + c.id }]);
  }

  function viewZone(id) {
    var z = clusterById[id];
    if (!z) return viewNotFound();
    var d = districtById[z.district];
    return '<div class="wrap page">' +
      crumbs([{ label: t("nav_places"), href: "#/places" }, { label: tr(d), href: "#/district/" + d.id }, { label: tr(z) }]) +
      '<div class="detail-head"><div><h1>' + esc(tr(z)) + '</h1><div class="alt">' + esc(otherName(z)) + "</div></div>" +
      '<div class="chips">' + statusPill(z.status) + "</div></div>" +
      '<div class="facts">' +
      '<div class="fact"><small>' + esc(t("type")) + "</small><b>" + esc(typeLabel(z.type)) + "</b></div>" +
      '<div class="fact"><small>' + esc(t("district")) + '</small><b><a href="#/district/' + d.id + '">' + esc(tr(d)) + "</a></b></div>" +
      "</div>" +
      '<section class="section"><h2>' + esc(t("industries")) + "</h2>" + chips(z.industries) + "</section>" +
      '<section class="section"><h2>' + esc(t("typical_waste")) + "</h2>" + wasteGrid(z.wastes) + "</section>" +
      '<div id="miniMap" class="mini-map" role="region" aria-label="' + esc(t("on_map")) + '"></div>' +
      sourceLine(G.sources.clusters) + "</div>";
  }
  function afterZone(id) {
    var z = clusterById[id];
    if (z) initMiniMap(z.lat, z.lng, 11, [{ lat: z.lat, lng: z.lng, colour: COLOURS.cluster, r: 9, name: tr(z), sub: typeLabel(z.type), href: "#/zone/" + z.id }]);
  }

  /* ---------- Library ---------- */
  var lib = { cat: "", badge: "", q: "" };

  function viewLibrary(query) {
    lib = { cat: catById[query.cat] ? query.cat : "", badge: ["green", "amber", "red"].indexOf(query.badge) >= 0 ? query.badge : "", q: query.q || "" };
    var catOpts = '<option value="">' + esc(t("all_cats")) + "</option>" + G.categories.map(function (c) {
      return '<option value="' + c.id + '"' + (lib.cat === c.id ? " selected" : "") + ">" + esc(tr(c)) + "</option>";
    }).join("");
    var badgeOpts = '<option value="">' + esc(t("all_badges")) + "</option>" + ["green", "amber", "red"].map(function (b) {
      return '<option value="' + b + '"' + (lib.badge === b ? " selected" : "") + ">" + esc(t("badge_" + b)) + "</option>";
    }).join("");
    return '<div class="wrap page"><div class="page-head"><h1>' + esc(t("library_title")) + "</h1><p>" + esc(t("library_intro")) + "</p></div>" +
      '<div class="filters">' +
      '<label>' + esc(t("filter_text")) + '<input id="libQ" type="search" value="' + esc(lib.q) + '" placeholder="' + esc(t("search_ph")) + '" autocomplete="off"></label>' +
      '<label>' + esc(t("filter_cat")) + '<select id="libCat">' + catOpts + "</select></label>" +
      '<label>' + esc(t("filter_badge")) + '<select id="libBadge">' + badgeOpts + "</select></label>" +
      "</div>" +
      '<p class="muted small" id="libCount" aria-live="polite"></p><div id="libList"></div></div>';
  }
  function renderLibList() {
    var n = norm(lib.q);
    var list = G.wastes.filter(function (w) {
      if (lib.cat && w.cat !== lib.cat) return false;
      if (lib.badge && w.badge !== lib.badge) return false;
      if (n) {
        return [w.en, w.gu, w.src_en, w.src_gu, w.reuse_en, w.reuse_gu, w.users_en, w.users_gu].some(function (f) { return norm(f).indexOf(n) >= 0; });
      }
      return true;
    });
    document.getElementById("libCount").textContent = t("showing", { n: list.length, t: G.wastes.length });
    var html = G.categories.map(function (c) {
      var ws = list.filter(function (w) { return w.cat === c.id; });
      if (!ws.length) return "";
      return '<div class="cat-group"><h2>' + esc(tr(c)) + ' <span class="muted small">(' + ws.length + ')</span></h2><div class="grid grid-3">' + ws.map(wasteCard).join("") + "</div></div>";
    }).join("");
    document.getElementById("libList").innerHTML = html || '<p class="note-box note-amber">' + esc(t("search_none")) + "</p>";
  }
  function afterLibrary() {
    renderLibList();
    function update() {
      lib.q = document.getElementById("libQ").value;
      lib.cat = document.getElementById("libCat").value;
      lib.badge = document.getElementById("libBadge").value;
      renderLibList();
      var params = [];
      if (lib.cat) params.push("cat=" + lib.cat);
      if (lib.badge) params.push("badge=" + lib.badge);
      if (lib.q) params.push("q=" + encodeURIComponent(lib.q));
      try { history.replaceState(null, "", "#/library" + (params.length ? "?" + params.join("&") : "")); } catch (e) {}
    }
    document.getElementById("libQ").addEventListener("input", update);
    document.getElementById("libCat").addEventListener("change", update);
    document.getElementById("libBadge").addEventListener("change", update);
  }

  function viewWaste(id) {
    var w = wasteById[id];
    if (!w) return viewNotFound();
    var cat = catById[w.cat];
    var rule = w.rule ? G.rules[w.rule] : null;
    var ruleHtml = rule
      ? esc(tr(rule)) + (rule.url ? ' · <a href="' + esc(rule.url) + '" target="_blank" rel="noopener">' + esc(t("read_rule")) + "</a>" : "")
      : esc(t("w_no_rule"));
    var inDistricts = G.districts.filter(function (d) { return d.wastes.indexOf(id) >= 0; });
    var inClusters = G.clusters.filter(function (c) { return c.wastes.indexOf(id) >= 0; });
    var inCities = G.cityWastes.indexOf(id) >= 0;
    var found = inDistricts.map(function (d) { return placeItem("#/district/" + d.id, tr(d), t("district")); })
      .concat(inClusters.map(function (c) { return placeItem("#/zone/" + c.id, tr(c), typeLabel(c.type)); }));
    if (inCities) found.unshift(placeItem("#/places?region=corps", t("w_found_cities"), t("stat_corps")));
    var related = G.wastes.filter(function (x) { return x.cat === w.cat && x.id !== w.id; });
    var facs = (G.facilities || []).filter(function (f) { return f.wastes.indexOf(id) >= 0; });

    return '<div class="wrap page">' +
      crumbs([{ label: t("nav_library"), href: "#/library" }, { label: tr(cat), href: "#/library?cat=" + cat.id }, { label: tr(w) }]) +
      '<div class="detail-head"><div><h1>' + esc(tr(w)) + '</h1><div class="alt">' + esc(otherName(w)) + "</div></div>" + badge(w.badge) + "</div>" +
      '<p class="note-box note-' + w.badge + '">' + esc(t("badge_" + w.badge + "_desc")) + "</p>" +
      (w.badge !== "red" ? '<p><a class="btn btn-green" href="#/simulator?waste=' + w.id + '">' + esc(t("sim_try")) + "</a></p>" : "") +
      '<div class="dl">' +
      '<div class="k">' + esc(t("w_src")) + "</div><div>" + esc(tr(w, "src")) + "</div>" +
      '<div class="k">' + esc(t("w_reuse")) + "</div><div>" + esc(tr(w, "reuse")) + "</div>" +
      '<div class="k">' + esc(t("w_users")) + "</div><div>" + esc(tr(w, "users")) + "</div>" +
      '<div class="k">' + esc(t("w_handle")) + "</div><div>" + esc(tr(w, "handle")) + "</div>" +
      '<div class="k">' + esc(t("w_value")) + "</div><div>" + esc(tr(G.values[w.value])) + '<br><span class="muted small">' + esc(t("value_note")) + "</span></div>" +
      '<div class="k">' + esc(t("w_rule")) + "</div><div>" + ruleHtml + "</div>" +
      "</div>" +
      '<section class="section"><h2>' + esc(t("w_found")) + "</h2>" +
      (found.length ? '<div class="place-list">' + found.join("") + "</div>" : '<p class="muted">' + esc(t("w_found_none")) + "</p>") + "</section>" +
      (facs.length ? '<section class="section"><h2>' + esc(t("w_facilities")) + ' <span class="sub-count">(' + facs.length + ')</span></h2><p class="muted">' + esc(t("w_facilities_note")) + "</p>" +
        facilityGroups(facs, true) + "</section>" : "") +
      (related.length ? '<section class="section"><h2>' + esc(t("related")) + '</h2><div class="grid grid-3">' + related.map(wasteCard).join("") + "</div></section>" : "") +
      "</div>";
  }

  function viewRules() {
    var rules = Object.keys(G.rules).map(function (k) {
      var r = G.rules[k];
      return "<li>" + esc(tr(r)) + (r.url ? ' · <a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(t("read_rule")) + "</a>" : "") + "</li>";
    }).join("");
    return '<div class="wrap page"><div class="page-head"><h1>' + esc(t("rules_title")) + "</h1><p>" + esc(t("rules_intro")) + "</p></div>" +
      '<section class="section"><h2>' + esc(t("rules_badges")) + "</h2>" + badgeLegend() + "</section>" +
      '<section class="section"><h2>' + esc(t("rules_list")) + '</h2><ul class="clean-list">' + rules + '</ul><p class="muted small" style="margin-top:10px">' + esc(t("rules_checked")) + "</p></section>" +
      '<section class="section"><h2>' + esc(t("rules_links")) + '</h2><ul class="clean-list">' +
      '<li><a href="https://gpcb.gujarat.gov.in/Home/Industriescategorization" target="_blank" rel="noopener">' + esc(t("gpcb_lists")) + "</a></li>" +
      '<li><a href="https://gpcb.gujarat.gov.in/" target="_blank" rel="noopener">Gujarat Pollution Control Board (GPCB)</a></li>' +
      '<li><a href="https://cpcb.nic.in/" target="_blank" rel="noopener">Central Pollution Control Board (CPCB)</a></li>' +
      "</ul></section>" +
      '<section class="section"><h2>' + esc(t("privacy_title")) + '</h2><ul class="tick-list">' +
      ["privacy_1", "privacy_2", "privacy_3", "privacy_4"].map(function (k) { return "<li>" + esc(t(k)) + "</li>"; }).join("") +
      '</ul></section><p class="note-box note-amber">' + esc(t("disclaimer")) + "</p></div>";
  }

  function viewPlan() {
    var items = G.phases.map(function (p) {
      var target = p.goal_en ? t("goal") + ": " + tr(p, "goal") : t("gate") + ": " + tr(p, "gate");
      return '<li class="' + (p.current ? "current" : "") + '"><div class="card">' +
        '<div class="when">' + esc(tr(p, "dates")) + "</div>" +
        "<h3>" + (lang === "gu" ? "તબક્કો " : "Phase ") + p.n + " · " + esc(tr(p)) +
        (p.current ? '<span class="here">' + (lang === "gu" ? "હાલ અહીં" : "We are here") + "</span>" : "") + "</h3>" +
        "<p>" + esc(tr(p, "line")) + "</p>" +
        '<span class="gate">' + esc(target) + "</span></div></li>";
    }).join("");
    return '<div class="wrap page"><div class="page-head"><h1>' + esc(t("plan_title")) + "</h1></div>" +
      '<div class="card"><h2>' + esc(t("plan_vision_h")) + "</h2><p>" + esc(t("plan_vision")) + '</p><p style="margin:0"><b>' + esc(t("plan_free")) + "</b></p></div>" +
      '<section class="section"><h2>' + esc(t("plan_roadmap")) + '</h2><p class="muted">' + esc(t("plan_roadmap_note")) + '</p><ol class="timeline">' + items + "</ol></section>" +
      '<section class="section"><h2>' + esc(t("plan_next")) + '</h2><ul class="tick-list">' +
      ["plan_next_1", "plan_next_2", "plan_next_3"].map(function (k) { return "<li>" + esc(t(k)) + "</li>"; }).join("") +
      "</ul></section></div>";
  }

  function viewAbout() {
    var all = Object.keys(G.sources).map(function (k) { return G.sources[k]; });
    Object.keys(G.adminSources || {}).forEach(function (k) { all = all.concat(G.adminSources[k]); });
    var sources = all.map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.en) + "</a></li>";
    }).join("");
    return '<div class="wrap page"><div class="page-head"><h1>' + esc(t("about_title")) + "</h1></div>" +
      '<div class="card"><p>' + esc(t("about_1")) + "</p><p>" + esc(t("about_2")) + "</p>" +
      '<p style="margin:0"><b>' + esc(t("about_contact")) + ":</b> " + esc(t("created_by")) + ' <a href="' + esc(G.config.creatorLink) + '" target="_blank" rel="noopener">' + esc(G.config.creator) + "</a></p></div>" +
      '<section class="section"><h2>' + esc(t("source")) + '</h2><ul class="clean-list">' + sources + "</ul>" +
      '<p class="muted small" style="margin-top:10px">' + esc(t("data_checked", { d: fmtDate(G.checkedOn) })) + "</p></section>" +
      '<p class="note-box note-amber">' + esc(t("disclaimer")) + "</p></div>";
  }

  function viewNotFound() {
    return '<div class="wrap page"><h1>' + esc(t("not_found")) + '</h1><p><a class="btn btn-green" href="#/">' + esc(t("go_home")) + "</a></p></div>";
  }

  /* =====================================================================
     ROUTER
     ===================================================================== */
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, "");
    var qi = h.indexOf("?");
    var path = qi >= 0 ? h.slice(0, qi) : h;
    var qs = qi >= 0 ? h.slice(qi + 1) : "";
    var query = {};
    qs.split("&").forEach(function (pair) {
      if (!pair) return;
      var kv = pair.split("=");
      try { query[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || "").replace(/\+/g, " ")); } catch (e) {}
    });
    return { parts: path.split("/").filter(Boolean), query: query };
  }

  function cleanupMaps() {
    activeMaps.forEach(function (m) { try { m.remove(); } catch (e) {} });
    activeMaps = [];
  }

  function render() {
    cleanupMaps();
    var r = parseHash();
    var page = r.parts[0] || "home";
    var id = r.parts[1];
    var html, nav = page, after = null;
    switch (page) {
      case "home": html = viewHome(); after = bindSearchForm; break;
      case "search": html = viewSearch(r.query); nav = ""; after = bindSearchForm; break;
      case "map": html = viewMap(); after = initMainMap; break;
      case "places": html = viewPlaces(); break;
      case "district": html = viewDistrict(id); nav = "places"; after = function () { afterDistrict(id); }; break;
      case "city": html = viewCity(id); nav = "places"; after = function () { afterCity(id); }; break;
      case "zone": html = viewZone(id); nav = "places"; after = function () { afterZone(id); }; break;
      case "library": html = viewLibrary(r.query); after = afterLibrary; break;
      case "waste": html = viewWaste(id); nav = "library"; break;
      case "simulator":
        if (GWX.sim) { html = GWX.sim.view(r.query); after = GWX.sim.after; }
        else html = viewNotFound();
        break;
      case "rules": html = viewRules(); break;
      case "plan": html = viewPlan(); break;
      case "about": html = viewAbout(); break;
      default: html = viewNotFound(); nav = "";
    }
    app.innerHTML = html;
    setNav(nav);
    if (after) after();
    var target = page === "places" && r.query.region ? document.getElementById(r.query.region === "corps" ? "corps" : "region-" + r.query.region) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  /* ---------- Helpers shared with simulator.js ---------- */
  GWX.ui = {
    t: t, tr: tr, esc: esc, badge: badge,
    wasteById: wasteById, districtById: districtById,
    districts: G.districts, categories: G.categories, wastes: G.wastes
  };

  /* ---------- Start ---------- */
  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "en" ? "gu" : "en";
    saveLang(lang);
    updateChrome();
    render();
  });
  document.getElementById("skipLink").addEventListener("click", function (e) {
    e.preventDefault();
    app.focus();
  });
  window.addEventListener("hashchange", render);
  updateChrome();
  render();
})();
