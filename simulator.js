/* =====================================================================
   KachoMaal – Gujarat Waste Exchange
   SYMBIOSIS SIMULATOR
   ---------------------------------------------------------------------
   HOW TO EDIT (no coding needed):
   - DEFAULTS: starting numbers used when a waste type is added to an
     exchange. They are illustrative, not quotes – change them freely.
   - PRESETS: the ready-made scenarios. Each exchange has:
       giver / receiver  – names in English (en) and Gujarati (gu)
       waste             – a waste id from data-wastes.js
       qty   – tonnes a month          dist  – km
       disp  – giver's current disposal cost (₹ per tonne)
       raw   – price of the raw material it replaces (₹ per tonne)
       ratio – tonnes of raw material replaced per tonne of waste
       price – price paid for the waste (₹ per tonne)
       proc  – processing cost (₹ per tonne)
       ef    – tonnes CO2 saved per tonne of raw material replaced
       share – % of transport paid by the giver
       setup – one-time set-up cost (₹)     mode – "truck" or "pipe"
   ===================================================================== */

window.GWX = window.GWX || {};

(function () {
  "use strict";

  /* ---------------- DEFAULTS (illustrative) ---------------- */
  var DEFAULTS = {
    "spent-solvents":       { disp: 18000, raw: 70000, ratio: 0.8,   price: 10000, proc: 15000, ef: 1.5 },
    "distillation-residue": { disp: 15000, raw: 9000,  ratio: 0.5,   price: 0,     proc: 2000,  ef: 1.9, share: 100 },
    "etp-sludge":           { disp: 4000,  raw: 9000,  ratio: 0.1,   price: 0,     proc: 1500,  ef: 1.9, share: 100 },
    "fly-ash":              { disp: 150,   raw: 2500,  ratio: 0.7,   price: 300,   proc: 100,   ef: 0.8 },
    "ferrous-scrap":        { disp: 0,     raw: 45000, ratio: 0.95,  price: 34000, proc: 1500,  ef: 1.6, share: 0 },
    "ceramic-waste":        { disp: 300,   raw: 1200,  ratio: 0.9,   price: 100,   proc: 250,   ef: 0.03 },
    "cotton-stalks":        { disp: 0,     raw: 8000,  ratio: 0.6,   price: 1500,  proc: 1800,  ef: 1.9, share: 0 },
    "whey":                 { disp: 400,   raw: 60000, ratio: 0.012, price: 0,     proc: 150,   ef: 2.75 },
    "cattle-dung":          { disp: 0,     raw: 75000, ratio: 0.025, price: 1000,  proc: 600,   ef: 2.7 },
    "surplus-steam":        { disp: 0,     raw: 2200,  ratio: 1,     price: 1200,  proc: 100,   ef: 0.25, mode: "pipe", setup: 15000000, dist: 2, share: 0 },
    "waste-heat":           { disp: 0,     raw: 1500,  ratio: 1,     price: 500,   proc: 200,   ef: 0.25, mode: "pipe", setup: 10000000, dist: 1, share: 0 },
    "cartons-pallets":      { disp: 0,     raw: 18000, ratio: 0.9,   price: 9000,  proc: 500,   ef: 0.9,  share: 0 }
  };

  /* ---------------- PRESETS (illustrative example organisations) ---------------- */
  var PRESETS = [
    { id: "bharuch", en: "Bharuch chemical cluster", gu: "ભરૂચ કેમિકલ ક્લસ્ટર", district: "bharuch", links: [
      { giver: { en: "Pharma unit, Ankleshwar", gu: "ફાર્મા એકમ, અંકલેશ્વર" }, receiver: { en: "Authorised solvent recovery unit, Panoli", gu: "અધિકૃત સોલ્વન્ટ રિકવરી એકમ, પાનોલી" },
        waste: "spent-solvents", qty: 20, dist: 15, disp: 18000, raw: 70000, ratio: 0.8, price: 10000, proc: 15000, ef: 1.5, share: 50, setup: 0, mode: "truck" },
      { giver: { en: "Chemical plant, Dahej", gu: "કેમિકલ પ્લાન્ટ, દહેજ" }, receiver: { en: "Cement plant (co-processing)", gu: "સિમેન્ટ પ્લાન્ટ (કો-પ્રોસેસિંગ)" },
        waste: "distillation-residue", qty: 50, dist: 300, disp: 15000, raw: 9000, ratio: 0.5, price: 0, proc: 2000, ef: 1.9, share: 100, setup: 0, mode: "truck" },
      { giver: { en: "Plant with surplus steam, Dahej", gu: "વધારાની વરાળવાળો પ્લાન્ટ, દહેજ" }, receiver: { en: "Neighbouring chemical unit, Dahej", gu: "પડોશી કેમિકલ એકમ, દહેજ" },
        waste: "surplus-steam", qty: 3000, dist: 2, disp: 0, raw: 2200, ratio: 1, price: 1200, proc: 100, ef: 0.25, share: 0, setup: 15000000, mode: "pipe" },
      { giver: { en: "Cotton farmers' group, Jambusar", gu: "કપાસ ખેડૂત જૂથ, જંબુસર" }, receiver: { en: "Biomass pellet supplier, Ankleshwar", gu: "બાયોમાસ પેલેટ સપ્લાયર, અંકલેશ્વર" },
        waste: "cotton-stalks", qty: 300, dist: 40, disp: 0, raw: 8000, ratio: 0.6, price: 1500, proc: 1800, ef: 1.9, share: 0, setup: 0, mode: "truck" }
    ] },
    { id: "morbi", en: "Morbi ceramic waste", gu: "મોરબી સિરામિક કચરો", district: "morbi", links: [
      { giver: { en: "Tile factory A, Morbi", gu: "ટાઇલ ફેક્ટરી A, મોરબી" }, receiver: { en: "Tile factory B, Morbi", gu: "ટાઇલ ફેક્ટરી B, મોરબી" },
        waste: "ceramic-waste", qty: 1500, dist: 8, disp: 300, raw: 1200, ratio: 0.9, price: 100, proc: 250, ef: 0.03, share: 50, setup: 0, mode: "truck" },
      { giver: { en: "Tile factory A, Morbi", gu: "ટાઇલ ફેક્ટરી A, મોરબી" }, receiver: { en: "Road contractor", gu: "રસ્તા કોન્ટ્રાક્ટર" },
        waste: "ceramic-waste", qty: 1000, dist: 25, disp: 300, raw: 900, ratio: 1, price: 0, proc: 150, ef: 0.01, share: 50, setup: 0, mode: "truck" },
      { giver: { en: "Tile factory A, Morbi", gu: "ટાઇલ ફેક્ટરી A, મોરબી" }, receiver: { en: "Paper mill, Morbi", gu: "પેપર મિલ, મોરબી" },
        waste: "cartons-pallets", qty: 30, dist: 10, disp: 0, raw: 18000, ratio: 0.9, price: 9000, proc: 500, ef: 0.9, share: 0, setup: 0, mode: "truck" }
    ] },
    { id: "alang", en: "Alang steel", gu: "અલંગ સ્ટીલ", district: "bhavnagar", links: [
      { giver: { en: "Ship recycler, Alang", gu: "શિપ રિસાયક્લર, અલંગ" }, receiver: { en: "Re-rolling mill, Bhavnagar", gu: "રી-રોલિંગ મિલ, ભાવનગર" },
        waste: "ferrous-scrap", qty: 4000, dist: 50, disp: 0, raw: 45000, ratio: 0.95, price: 34000, proc: 1500, ef: 1.6, share: 0, setup: 0, mode: "truck" },
      { giver: { en: "Ship recycler, Alang", gu: "શિપ રિસાયક્લર, અલંગ" }, receiver: { en: "Second-hand goods trader", gu: "જૂના માલના વેપારી" },
        waste: "ship-items", qty: 100, dist: 5, disp: 0, raw: 60000, ratio: 1, price: 25000, proc: 2000, ef: 2.0, share: 0, setup: 0, mode: "truck" },
      { giver: { en: "Ship recycler, Alang", gu: "શિપ રિસાયક્લર, અલંગ" }, receiver: { en: "Authorised TSDF, Alang", gu: "અધિકૃત TSDF, અલંગ" },
        waste: "asbestos", qty: 20, dist: 5, disp: 0, raw: 0, ratio: 0, price: 0, proc: 0, ef: 0, share: 100, setup: 0, mode: "truck" }
    ] },
    { id: "dairy", en: "North Gujarat dairy whey", gu: "ઉત્તર ગુજરાત ડેરી વ્હે", district: "mehsana", links: [
      { giver: { en: "Cheese plant", gu: "ચીઝ પ્લાન્ટ" }, receiver: { en: "Biogas plant", gu: "બાયોગેસ પ્લાન્ટ" },
        waste: "whey", qty: 3000, dist: 15, disp: 400, raw: 60000, ratio: 0.012, price: 0, proc: 150, ef: 2.75, share: 50, setup: 0, mode: "truck" },
      { giver: { en: "Cheese plant", gu: "ચીઝ પ્લાન્ટ" }, receiver: { en: "Cattle farm co-operative", gu: "પશુપાલન સહકારી મંડળી" },
        waste: "whey", qty: 1000, dist: 10, disp: 400, raw: 1500, ratio: 1, price: 100, proc: 50, ef: 0.05, share: 50, setup: 0, mode: "truck" },
      { giver: { en: "Dairy farmers", gu: "ડેરી ખેડૂતો" }, receiver: { en: "Bio-CNG plant", gu: "બાયો-CNG પ્લાન્ટ" },
        waste: "cattle-dung", qty: 2000, dist: 8, disp: 0, raw: 75000, ratio: 0.025, price: 1000, proc: 600, ef: 2.7, share: 50, setup: 0, mode: "truck" }
    ] },
    { id: "gujarat2030", en: "Gujarat 2030: more fly ash and crop residue reused", gu: "ગુજરાત 2030: વધુ ફ્લાય એશ અને પાક અવશેષનો ફરી ઉપયોગ", district: "", links: [
      { giver: { en: "Thermal power stations (statewide)", gu: "થર્મલ પાવર સ્ટેશન (આખું રાજ્ય)" }, receiver: { en: "Cement and brick makers (statewide)", gu: "સિમેન્ટ અને ઈંટ ઉત્પાદકો (આખું રાજ્ય)" },
        waste: "fly-ash", qty: 100000, dist: 100, disp: 150, raw: 2500, ratio: 0.7, price: 300, proc: 100, ef: 0.8, share: 50, setup: 0, mode: "truck" },
      { giver: { en: "Cotton farmers (statewide)", gu: "કપાસ ખેડૂતો (આખું રાજ્ય)" }, receiver: { en: "Industrial boilers (statewide)", gu: "ઔદ્યોગિક બોઇલર (આખું રાજ્ય)" },
        waste: "cotton-stalks", qty: 50000, dist: 50, disp: 0, raw: 8000, ratio: 0.6, price: 1500, proc: 1800, ef: 1.9, share: 0, setup: 0, mode: "truck" }
    ] }
  ];

  var GLOBAL_DEFAULTS = { tCost: 4, truck: 20, tEF: 0.08, growth: 5 };
  var KEY_CURRENT = "gwx-sim-current", KEY_SAVED = "gwx-sim-saved";
  var FIELDS = ["qty", "dist", "disp", "raw", "ratio", "price", "proc", "ef", "share", "setup"];

  var U = null;            // UI helpers from app.js (t, tr, esc, lang, wasteById, districtById ...)
  var state = null;
  var classroom = false;
  var compareIds = [];
  var openMore = {};       // which exchanges have "more numbers" opened
  var nextId = 1;

  /* ---------------- storage (wrapped: may be blocked) ---------------- */
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  /* ---------------- helpers ---------------- */
  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
  function blankState() { return { name: "", district: "", global: copy(GLOBAL_DEFAULTS), links: [] }; }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function exampleName(str) { return str + " " + U.t("sim_example"); }

  function defaultsFor(wasteId) {
    var w = U.wasteById[wasteId] || {};
    var d = DEFAULTS[wasteId] || {};
    var raw = { sold: 15000, varies: 3000, low: 1000, cost: 500 }[w.value] || 1000;
    return {
      qty: d.qty != null ? d.qty : 50,
      dist: d.dist != null ? d.dist : 30,
      disp: d.disp != null ? d.disp : (w.badge === "amber" ? 6000 : 300),
      raw: d.raw != null ? d.raw : raw,
      ratio: d.ratio != null ? d.ratio : 1,
      price: d.price != null ? d.price : (w.value === "sold" ? Math.round(raw * 0.5) : 0),
      proc: d.proc != null ? d.proc : (w.badge === "amber" ? 3000 : 300),
      ef: d.ef != null ? d.ef : 0.3,
      share: d.share != null ? d.share : 50,
      setup: d.setup != null ? d.setup : 0,
      mode: d.mode || "truck"
    };
  }
  function newLink(wasteId, giver, receiver) {
    var l = defaultsFor(wasteId);
    l.id = nextId++;
    l.waste = wasteId;
    l.giver = giver || "";
    l.receiver = receiver || "";
    return l;
  }
  function presetState(p) {
    var s = blankState();
    s.name = U.tr(p);
    s.preset = p.id;
    s.district = p.district;
    s.links = p.links.map(function (x) {
      var l = copy(x);
      l.id = nextId++;
      l.giver = exampleName(U.tr(x.giver));
      l.receiver = exampleName(U.tr(x.receiver));
      return l;
    });
    return s;
  }
  function suggestState(districtId) {
    var d = U.districtById[districtId];
    var s = blankState();
    if (!d) return s;
    s.name = U.t("sim_suggested", { d: U.tr(d) });
    s.district = districtId;
    d.wastes.forEach(function (id) {
      var w = U.wasteById[id];
      if (!w || w.badge === "red") return;
      var src = U.tr(w, "src").split(/[,;]/)[0].trim();
      var user = U.tr(w, "users").split(/[,;]/)[0].trim();
      s.links.push(newLink(id, exampleName(src + ", " + U.tr(d)), exampleName(user)));
    });
    return s;
  }
  function fixIds(s) {
    (s.links || []).forEach(function (l) { l.id = nextId++; });
    s.global = s.global || copy(GLOBAL_DEFAULTS);
    return s;
  }

  /* ---------------- calculations ---------------- */
  function calcLink(l, g) {
    var w = U.wasteById[l.waste];
    var red = !w || w.badge === "red";
    var Q = num(l.qty) * 12;
    var pipe = l.mode === "pipe";
    var transport = pipe ? 0 : Q * num(l.dist) * num(g.tCost);
    var share = Math.min(100, Math.max(0, num(l.share))) / 100;
    var giver = (num(l.disp) + num(l.price)) * Q - transport * share;
    var receiver = (num(l.raw) * num(l.ratio) - num(l.price) - num(l.proc)) * Q - transport * (1 - share);
    var co2 = Q * num(l.ratio) * num(l.ef) - (pipe ? 0 : Q * num(l.dist) * num(g.tEF) / 1000);
    var trips = pipe || Q <= 0 ? 0 : Math.ceil(Q / Math.max(1, num(g.truck)));
    if (red) return { red: true, Q: 0, transport: 0, giver: 0, receiver: 0, total: 0, co2: 0, trips: 0, setup: 0 };
    return { red: false, Q: Q, transport: transport, giver: giver, receiver: receiver, total: giver + receiver, co2: co2, trips: trips, setup: num(l.setup) };
  }
  function calcAll(s) {
    var g = s.global;
    var rows = s.links.map(function (l) { return calcLink(l, g); });
    var sum = function (k) { return rows.reduce(function (a, r) { return a + r[k]; }, 0); };
    var tot = { total: sum("total"), giver: sum("giver"), receiver: sum("receiver"), Q: sum("Q"), co2: sum("co2"), trips: sum("trips"), setup: sum("setup") };
    var growth = num(g.growth) / 100, cum = -tot.setup, years = [];
    for (var y = 1; y <= 5; y++) { cum += tot.total * Math.pow(1 + growth, y - 1); years.push(cum); }
    tot.years = years;
    tot.payback = tot.setup <= 0 ? null : (tot.total > 0 ? tot.setup / tot.total : Infinity);
    return { rows: rows, tot: tot };
  }

  /* ---------------- formatting ---------------- */
  function money(v) {
    var neg = v < 0, a = Math.abs(v), s;
    var two = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
    if (a >= 1e7) s = (a / 1e7).toLocaleString("en-IN", two) + " " + U.t("unit_crore");
    else if (a >= 1e5) s = (a / 1e5).toLocaleString("en-IN", two) + " " + U.t("unit_lakh");
    else s = Math.round(a).toLocaleString("en-IN");
    return (neg ? "−₹" : "₹") + s;
  }
  function qty(v) { return Math.round(v).toLocaleString("en-IN"); }
  function payback(p) {
    if (p === null) return U.t("sim_payback_none");
    if (!isFinite(p)) return U.t("sim_payback_never");
    if (p < 1) return U.t("sim_months", { n: Math.max(1, Math.round(p * 12)) });
    return U.t("sim_years", { n: p.toFixed(1) });
  }

  /* ---------------- views ---------------- */
  function view(query) {
    U = GWX.ui;
    classroom = false;
    compareIds = [];
    // choose starting state
    if (query.preset) {
      var p = PRESETS.filter(function (x) { return x.id === query.preset; })[0];
      state = p ? presetState(p) : fixIds(load(KEY_CURRENT, blankState()));
    } else if (query.district) {
      state = suggestState(query.district);
    } else if (query.waste && U.wasteById[query.waste]) {
      state = fixIds(load(KEY_CURRENT, blankState()));
      var w = U.wasteById[query.waste];
      state.links.push(newLink(query.waste, exampleName(U.tr(w, "src").split(/[,;]/)[0].trim()), exampleName(U.tr(w, "users").split(/[,;]/)[0].trim())));
    } else {
      state = fixIds(load(KEY_CURRENT, null) || presetState(PRESETS[0]));
    }
    store(KEY_CURRENT, state);
    if (query.preset || query.district || query.waste) {
      try { history.replaceState(null, "", "#/simulator"); } catch (err) {}
    }

    var e = U.esc, t = U.t;
    var presetOpts = PRESETS.map(function (p) { return '<option value="' + p.id + '"' + (p.id === state.preset ? " selected" : "") + ">" + e(U.tr(p)) + "</option>"; }).join("");
    var distOpts = '<option value="">' + e(t("sim_choose_district")) + "</option>" + U.districts.map(function (d) {
      return '<option value="' + d.id + '">' + e(U.tr(d)) + "</option>";
    }).join("");

    return '<div class="wrap page sim" id="simRoot">' +
      '<div class="page-head"><h1>' + e(t("sim_title")) + "</h1><p>" + e(t("sim_intro")) + "</p>" +
      '<p class="note-box note-amber" style="margin:8px 0 0">' + e(t("sim_estimate")) + "</p></div>" +

      '<div class="sim-toolbar card no-print">' +
      '<label>' + e(t("sim_presets")) + '<span class="row"><select id="simPreset">' + presetOpts + '</select><button class="btn btn-ghost" id="simLoadPreset" type="button">' + e(t("sim_load")) + "</button></span></label>" +
      '<label>' + e(t("sim_suggest")) + '<span class="row"><select id="simDistrict">' + distOpts + '</select><button class="btn btn-ghost" id="simSuggest" type="button">' + e(t("sim_load")) + "</button></span></label>" +
      '<div class="sim-tool-buttons"><button class="btn btn-ghost" id="simBlank" type="button">' + e(t("sim_blank")) + "</button>" +
      '<button class="btn btn-ghost" id="simPrint" type="button">' + e(t("sim_print")) + "</button>" +
      '<button class="btn btn-green" id="simClass" type="button">' + e(t("sim_classroom")) + "</button></div>" +
      "</div>" +

      '<p class="sim-class-hint note-box note-green">' + e(t("sim_classroom_hint")) + "</p>" +

      '<div class="sim-grid">' +
      '<div class="sim-editor">' +
      '<div class="card sim-name"><label>' + e(t("sim_name")) + '<input id="simName" type="text" value="' + e(state.name) + '"></label>' +
      '<div class="row"><button class="btn" id="simSave" type="button">' + e(t("sim_save")) + '</button><span id="simSaveMsg" class="muted small" aria-live="polite"></span></div></div>' +
      '<h2>' + e(t("sim_links")) + '</h2><div id="simLinks"></div>' +
      '<div class="card sim-add no-print"><label>' + e(t("sim_waste")) + '<select id="simAddWaste">' + wasteOptions("") + '</select></label>' +
      '<button class="btn btn-green" id="simAdd" type="button">+ ' + e(t("sim_add")) + "</button></div>" +
      '<h2>' + e(t("sim_global")) + '</h2><div class="card sim-global" id="simGlobal"></div>' +
      '<h2 class="no-print">' + e(t("sim_saved")) + '</h2><div class="card no-print" id="simSaved"></div>' +
      '<div id="simCompare"></div>' +
      "</div>" +

      '<div class="sim-results">' +
      '<h2>' + e(t("sim_results")) + '</h2><div id="simTotals"></div>' +
      '<h2>' + e(t("sim_deals")) + '</h2><div id="simDeals"></div>' +
      '<h2>' + e(t("sim_network")) + '</h2><p class="muted small">' + e(t("sim_network_note")) + '</p><div id="simNet" class="card sim-svg"></div>' +
      '<h2>' + e(t("sim_5yr")) + '</h2><div id="simChart" class="card sim-svg"></div>' +
      '<h2>' + e(t("sim_table")) + '</h2><div id="simTable"></div>' +
      "</div></div></div>";
  }

  function wasteOptions(selected) {
    var e = U.esc;
    return U.categories.map(function (c) {
      var ws = U.wastes.filter(function (w) { return w.cat === c.id; });
      return '<optgroup label="' + e(U.tr(c)) + '">' + ws.map(function (w) {
        return '<option value="' + w.id + '"' + (w.id === selected ? " selected" : "") + ">" + e(U.tr(w)) + (w.badge === "red" ? " ⛔" : "") + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
  }

  function field(l, key, labelKey, step) {
    return '<label class="f-' + key + '">' + U.esc(U.t(labelKey)) +
      '<input type="number" inputmode="decimal" step="' + (step || "any") + '" min="0" data-link="' + l.id + '" data-key="' + key + '" value="' + U.esc(l[key]) + '"></label>';
  }

  function renderLinks() {
    var e = U.esc, t = U.t;
    var box = document.getElementById("simLinks");
    if (!state.links.length) { box.innerHTML = '<p class="muted">' + e(t("sim_empty")) + "</p>"; return; }
    box.innerHTML = state.links.map(function (l, i) {
      var w = U.wasteById[l.waste] || {};
      var note = w.badge === "red" ? '<p class="note-box note-red">' + e(t("sim_red_block")) + "</p>"
        : (w.badge === "amber" ? '<p class="note-box note-amber">' + e(t("sim_amber_note")) + "</p>" : "");
      return '<div class="card sim-link b-' + (w.badge || "green") + '">' +
        '<div class="sim-link-head"><b>' + (i + 1) + ".</b> " + U.badge(w.badge || "green") +
        '<button class="linkish no-print" type="button" data-remove="' + l.id + '">' + e(t("sim_remove")) + "</button></div>" +
        '<div class="sim-fields">' +
        '<label class="wide">' + e(t("sim_giver")) + '<input type="text" data-link="' + l.id + '" data-key="giver" value="' + e(l.giver) + '"></label>' +
        '<label class="wide">' + e(t("sim_receiver")) + '<input type="text" data-link="' + l.id + '" data-key="receiver" value="' + e(l.receiver) + '"></label>' +
        '<label class="wide">' + e(t("sim_waste")) + '<select data-link="' + l.id + '" data-key="waste">' + wasteOptions(l.waste) + "</select></label>" +
        field(l, "qty", "sim_qty") +
        '<label>' + e(t("sim_mode")) + '<select data-link="' + l.id + '" data-key="mode"><option value="truck"' + (l.mode !== "pipe" ? " selected" : "") + ">" + e(t("sim_truck")) + '</option><option value="pipe"' + (l.mode === "pipe" ? " selected" : "") + ">" + e(t("sim_pipe")) + "</option></select></label>" +
        field(l, "dist", "sim_dist") +
        field(l, "price", "sim_price") +
        "</div>" +
        '<details class="sim-more" data-more="' + l.id + '"' + (openMore[l.id] ? " open" : "") + "><summary>" + e(t("sim_more")) + "</summary>" +
        '<div class="sim-fields">' +
        field(l, "disp", "sim_disp") +
        field(l, "raw", "sim_raw") +
        field(l, "ratio", "sim_ratio") +
        field(l, "proc", "sim_proc") +
        field(l, "ef", "sim_ef") +
        field(l, "share", "sim_share") +
        field(l, "setup", "sim_setup") +
        "</div></details>" + note + "</div>";
    }).join("");
  }

  function renderGlobal() {
    var g = state.global, e = U.esc, t = U.t;
    var f = function (key, labelKey) {
      return "<label>" + e(t(labelKey)) + '<input type="number" inputmode="decimal" step="any" min="0" data-global="' + key + '" value="' + e(g[key]) + '"></label>';
    };
    document.getElementById("simGlobal").innerHTML = '<div class="sim-fields">' +
      f("tCost", "sim_tcost") + f("truck", "sim_tcap") + f("tEF", "sim_tef") + f("growth", "sim_growth") + "</div>";
  }

  function renderTotals(r) {
    var tot = r.tot, e = U.esc, t = U.t;
    var card = function (label, value, cls) { return '<div class="stat ' + (cls || "") + '"><b>' + e(value) + "</b><span>" + e(label) + "</span></div>"; };
    document.getElementById("simTotals").innerHTML = '<div class="sim-stats">' +
      card(t("sim_total"), money(tot.total), tot.total >= 0 ? "pos" : "neg") +
      card(t("sim_giver_gain"), money(tot.giver)) +
      card(t("sim_receiver_gain"), money(tot.receiver)) +
      card(t("sim_tonnes"), qty(tot.Q)) +
      card(t("sim_co2"), qty(tot.co2)) +
      card(t("sim_trips"), qty(tot.trips)) +
      card(t("sim_payback"), payback(tot.payback)) +
      card(t("sim_5yr_short"), money(tot.years[4]), tot.years[4] >= 0 ? "pos" : "neg") +
      "</div>";
  }

  function dealHtml(l, row, i) {
    var e = U.esc, t = U.t, w = U.wasteById[l.waste] || {};
    var ok = !row.red && row.giver >= 0 && row.receiver >= 0;
    var status = row.red ? '<span class="deal-status bad">' + e(t("sim_red_block")) + "</span>"
      : '<span class="deal-status ' + (ok ? "ok" : "bad") + '" id="dealStatus' + l.id + '">' + e(t(ok ? "sim_deal_ok" : "sim_deal_bad")) + "</span>";
    var sliders = classroom && !row.red
      ? '<div class="deal-sliders">' +
        '<label>' + e(t("sim_price")) + ' <b id="dealPriceV' + l.id + '">₹' + e(Math.round(num(l.price)).toLocaleString("en-IN")) + "</b>" +
        '<input type="range" min="0" max="' + Math.max(1000, Math.round(num(l.raw) * Math.max(num(l.ratio), 0.01) * 1.2)) + '" step="50" value="' + e(l.price) + '" data-slider="price" data-link="' + l.id + '"></label>' +
        '<label>' + e(t("sim_share")) + ' <b id="dealShareV' + l.id + '">' + e(Math.round(num(l.share))) + "%</b>" +
        '<input type="range" min="0" max="100" step="5" value="' + e(l.share) + '" data-slider="share" data-link="' + l.id + '"></label></div>'
      : "";
    return '<div class="card deal" id="deal' + l.id + '">' +
      '<div class="deal-title"><b>' + (i + 1) + ".</b> " + e(l.giver || "—") + " → " + e(l.receiver || "—") + ' <span class="muted small">· ' + e(U.tr(w)) + "</span></div>" +
      '<div class="deal-sides"><div><small>' + e(t("sim_giver")) + '</small><b id="dealG' + l.id + '" class="' + (row.giver >= 0 ? "pos" : "neg") + '">' + e(money(row.giver)) + "</b></div>" +
      '<div><small>' + e(t("sim_receiver")) + '</small><b id="dealR' + l.id + '" class="' + (row.receiver >= 0 ? "pos" : "neg") + '">' + e(money(row.receiver)) + "</b></div></div>" +
      status + sliders + "</div>";
  }
  function renderDeals(r) {
    document.getElementById("simDeals").innerHTML = state.links.length
      ? '<div class="grid grid-2">' + state.links.map(function (l, i) { return dealHtml(l, r.rows[i], i); }).join("") + "</div>"
      : '<p class="muted">' + U.esc(U.t("sim_empty")) + "</p>";
  }
  function updateDealNumbers(r) {
    var t = U.t;
    state.links.forEach(function (l, i) {
      var row = r.rows[i];
      var g = document.getElementById("dealG" + l.id), rc = document.getElementById("dealR" + l.id), st = document.getElementById("dealStatus" + l.id);
      if (g) { g.textContent = money(row.giver); g.className = row.giver >= 0 ? "pos" : "neg"; }
      if (rc) { rc.textContent = money(row.receiver); rc.className = row.receiver >= 0 ? "pos" : "neg"; }
      if (st) {
        var ok = row.giver >= 0 && row.receiver >= 0;
        st.textContent = t(ok ? "sim_deal_ok" : "sim_deal_bad");
        st.className = "deal-status " + (ok ? "ok" : "bad");
      }
      var pv = document.getElementById("dealPriceV" + l.id), sv = document.getElementById("dealShareV" + l.id);
      if (pv) pv.textContent = "₹" + Math.round(num(l.price)).toLocaleString("en-IN");
      if (sv) sv.textContent = Math.round(num(l.share)) + "%";
    });
  }

  function renderTable(r) {
    var e = U.esc, t = U.t;
    if (!state.links.length) { document.getElementById("simTable").innerHTML = ""; return; }
    var head = ["#", t("sim_waste"), t("sim_tonnes"), t("sim_giver_gain"), t("sim_receiver_gain"), t("sim_total"), t("sim_co2"), t("sim_trips")];
    var body = state.links.map(function (l, i) {
      var row = r.rows[i], w = U.wasteById[l.waste] || {};
      return "<tr" + (row.red ? ' class="red-row"' : "") + "><td>" + (i + 1) + "</td><td>" + e(U.tr(w)) + "</td><td>" + qty(row.Q) + "</td><td>" + e(money(row.giver)) +
        "</td><td>" + e(money(row.receiver)) + "</td><td><b>" + e(money(row.total)) + "</b></td><td>" + qty(row.co2) + "</td><td>" + qty(row.trips) + "</td></tr>";
    }).join("");
    document.getElementById("simTable").innerHTML = '<div class="table-wrap"><table class="sim-table"><thead><tr>' +
      head.map(function (h) { return "<th>" + e(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + body + "</tbody></table></div>";
  }

  /* ---------------- network diagram (SVG) ---------------- */
  var BADGE_COL = { green: "#2e7d4f", amber: "#c98a1b", red: "#b3261e" };
  function short(s, n) { s = String(s || "—"); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
  function renderNet(r) {
    var e = U.esc, box = document.getElementById("simNet");
    if (!state.links.length) { box.innerHTML = '<p class="muted">' + e(U.t("sim_empty")) + "</p>"; return; }
    var givers = [], users = [];
    state.links.forEach(function (l) {
      if (givers.indexOf(l.giver) < 0) givers.push(l.giver);
      if (users.indexOf(l.receiver) < 0) users.push(l.receiver);
    });
    var W = 600, nodeW = 196, nodeH = 46, gap = 24, top = 50;
    var rows = Math.max(givers.length, users.length);
    var H = top + rows * (nodeH + gap) + 10;
    var yOf = function (list, i) { var offset = (rows - list.length) * (nodeH + gap) / 2; return top + offset + i * (nodeH + gap); };
    var xL = 16, xR = W - 16 - nodeW;
    var maxQ = Math.max.apply(null, r.rows.map(function (x, i) { return num(state.links[i].qty); }).concat([1]));
    var paths = state.links.map(function (l, i) {
      var w = U.wasteById[l.waste] || {}, col = BADGE_COL[w.badge] || BADGE_COL.green;
      var y1 = yOf(givers, givers.indexOf(l.giver)) + nodeH / 2, y2 = yOf(users, users.indexOf(l.receiver)) + nodeH / 2;
      var x1 = xL + nodeW, x2 = xR, mx = (x1 + x2) / 2;
      var sw = 2 + 12 * Math.sqrt(num(l.qty) / maxQ);
      var label = short(U.tr(w), 16) + " · " + qty(num(l.qty)) + " t";
      var bx = mx, ly = (y1 + y2) / 2 - 7;   // label sits on the middle of its line
      return '<path d="M' + x1 + " " + y1 + " C" + mx + " " + y1 + " " + mx + " " + y2 + " " + x2 + " " + y2 + '" fill="none" stroke="' + col + '" stroke-opacity="0.55" stroke-width="' + sw.toFixed(1) + '"' + (w.badge === "red" ? ' stroke-dasharray="6 5"' : "") + "/>" +
        '<text x="' + bx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="12" fill="#1b2620" paint-order="stroke" stroke="#ffffff" stroke-width="4">' + e(label) + "</text>";
    }).join("");
    var node = function (name, x, y) {
      return '<g><rect x="' + x + '" y="' + y + '" width="' + nodeW + '" height="' + nodeH + '" rx="8" fill="#ffffff" stroke="#9fb5a7" stroke-width="1.25"/>' +
        '<text x="' + (x + nodeW / 2) + '" y="' + (y + nodeH / 2 + 4.5) + '" text-anchor="middle" font-size="12.5" fill="#1b2620">' + e(short(name, 28)) + "<title>" + e(name) + "</title></text></g>";
    };
    var nodes = givers.map(function (g, i) { return node(g, xL, yOf(givers, i)); }).join("") +
      users.map(function (u, i) { return node(u, xR, yOf(users, i)); }).join("");
    var heads = '<text x="' + (xL + nodeW / 2) + '" y="30" text-anchor="middle" font-size="13.5" font-weight="600" fill="#14432f">' + e(U.t("sim_giver")) + "</text>" +
      '<text x="' + (xR + nodeW / 2) + '" y="30" text-anchor="middle" font-size="13.5" font-weight="600" fill="#14432f">' + e(U.t("sim_receiver")) + "</text>";
    box.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + e(U.t("sim_network")) + '" style="width:100%;height:auto;font-family:inherit">' + heads + paths + nodes + "</svg>";
  }

  /* ---------------- 5-year chart (SVG) ---------------- */
  function renderChart(r) {
    var e = U.esc, box = document.getElementById("simChart");
    var ys = r.tot.years;
    if (!state.links.length) { box.innerHTML = ""; return; }
    var W = 640, H = 280, padL = 20, padR = 20, padT = 30, padB = 40;
    var maxV = Math.max.apply(null, ys.concat([0])), minV = Math.min.apply(null, ys.concat([0]));
    if (maxV === minV) maxV = minV + 1;
    var Y = function (v) { return padT + (maxV - v) / (maxV - minV) * (H - padT - padB); };
    var bw = (W - padL - padR) / 5 * 0.56;
    var bars = ys.map(function (v, i) {
      var cx = padL + (W - padL - padR) / 5 * (i + 0.5), y0 = Y(0), y1 = Y(v);
      var top = Math.min(y0, y1), h = Math.max(1, Math.abs(y1 - y0));
      var col = v >= 0 ? "#2e7d4f" : "#b3261e";
      var ly = v >= 0 ? top - 8 : top + h + 16;
      return '<rect x="' + (cx - bw / 2) + '" y="' + top + '" width="' + bw + '" height="' + h + '" rx="4" fill="' + col + '" fill-opacity="0.85"/>' +
        '<text x="' + cx + '" y="' + ly + '" text-anchor="middle" font-size="12" font-weight="600" fill="#1b2620">' + e(money(v)) + "</text>" +
        '<text x="' + cx + '" y="' + (H - 14) + '" text-anchor="middle" font-size="12" fill="#56655c">' + e(U.t("sim_year", { n: i + 1 })) + "</text>";
    }).join("");
    var zero = '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="#9fb5a7" stroke-width="1.25"/>';
    box.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + e(U.t("sim_5yr")) + '" style="width:100%;height:auto;font-family:inherit">' + zero + bars + "</svg>";
  }

  /* ---------------- saved scenarios & compare ---------------- */
  function renderSaved() {
    var e = U.esc, t = U.t, list = load(KEY_SAVED, []);
    var box = document.getElementById("simSaved");
    if (!list.length) { box.innerHTML = '<p class="muted" style="margin:0">' + e(t("sim_none_saved")) + "</p>"; renderCompare(); return; }
    box.innerHTML = '<ul class="saved-list">' + list.map(function (s) {
      return '<li><label class="row"><input type="checkbox" data-compare="' + s.id + '"' + (compareIds.indexOf(s.id) >= 0 ? " checked" : "") + "> <b>" + e(s.name || "—") + "</b></label>" +
        '<span class="row"><button class="linkish" type="button" data-open="' + s.id + '">' + e(t("sim_load")) + '</button><button class="linkish" type="button" data-del="' + s.id + '">' + e(t("sim_delete")) + "</button></span></li>";
    }).join("") + '</ul><p class="muted small" style="margin:8px 0 0">' + e(t("sim_compare_hint")) + "</p>";
    renderCompare();
  }
  function renderCompare() {
    var e = U.esc, t = U.t, list = load(KEY_SAVED, []);
    var chosen = list.filter(function (s) { return compareIds.indexOf(s.id) >= 0; });
    var box = document.getElementById("simCompare");
    if (chosen.length < 2) { box.innerHTML = ""; return; }
    var results = chosen.map(function (s) { return calcAll(s.state).tot; });
    var rowsDef = [
      [t("sim_total"), function (x) { return money(x.total); }],
      [t("sim_giver_gain"), function (x) { return money(x.giver); }],
      [t("sim_receiver_gain"), function (x) { return money(x.receiver); }],
      [t("sim_tonnes"), function (x) { return qty(x.Q); }],
      [t("sim_co2"), function (x) { return qty(x.co2); }],
      [t("sim_trips"), function (x) { return qty(x.trips); }],
      [t("sim_payback"), function (x) { return payback(x.payback); }],
      [t("sim_5yr_short"), function (x) { return money(x.years[4]); }]
    ];
    box.innerHTML = "<h2>" + e(t("sim_compare")) + '</h2><div class="table-wrap"><table class="sim-table"><thead><tr><th>' + e(t("sim_metric")) + "</th>" +
      chosen.map(function (s) { return "<th>" + e(s.name || "—") + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rowsDef.map(function (d) { return "<tr><td>" + e(d[0]) + "</td>" + results.map(function (x) { return "<td>" + e(d[1](x)) + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div>";
  }

  /* ---------------- refresh ---------------- */
  function refreshResults(rebuildDeals) {
    var r = calcAll(state);
    renderTotals(r);
    if (rebuildDeals) renderDeals(r); else updateDealNumbers(r);
    renderNet(r);
    renderChart(r);
    renderTable(r);
    store(KEY_CURRENT, state);
  }
  function refreshAll() {
    document.getElementById("simName").value = state.name || "";
    renderLinks();
    renderGlobal();
    refreshResults(true);
  }
  function findLink(id) { return state.links.filter(function (l) { return String(l.id) === String(id); })[0]; }

  /* ---------------- events ---------------- */
  function after() {
    var root = document.getElementById("simRoot");
    if (!root) return;
    renderSaved();
    refreshAll();

    root.addEventListener("toggle", function (ev) {
      var d = ev.target;
      if (d.dataset && d.dataset.more) openMore[d.dataset.more] = d.open;
    }, true);

    root.addEventListener("input", function (ev) {
      var el = ev.target;
      if (el.id === "simName") { state.name = el.value; store(KEY_CURRENT, state); return; }
      if (el.dataset.global) { state.global[el.dataset.global] = num(el.value); refreshResults(false); return; }
      if (el.dataset.slider) {
        var ls = findLink(el.dataset.link); if (!ls) return;
        ls[el.dataset.slider] = num(el.value);
        var input = root.querySelector('input[data-link="' + ls.id + '"][data-key="' + el.dataset.slider + '"]');
        if (input) input.value = ls[el.dataset.slider];
        refreshResults(false);
        return;
      }
      if (el.dataset.link && el.dataset.key) {
        var l = findLink(el.dataset.link); if (!l) return;
        var k = el.dataset.key;
        if (k === "giver" || k === "receiver") { l[k] = el.value; refreshResults(true); return; }
        if (FIELDS.indexOf(k) >= 0) { l[k] = num(el.value); refreshResults(false); }
      }
    });
    root.addEventListener("change", function (ev) {
      var el = ev.target;
      if (el.dataset.link && el.dataset.key === "waste") {
        var l = findLink(el.dataset.link); if (!l) return;
        var d = defaultsFor(el.value);
        Object.keys(d).forEach(function (k) { if (k !== "qty" && k !== "dist") l[k] = d[k]; });
        l.waste = el.value;
        renderLinks(); refreshResults(true); return;
      }
      if (el.dataset.link && el.dataset.key === "mode") {
        var lm = findLink(el.dataset.link); if (!lm) return;
        lm.mode = el.value; refreshResults(false); return;
      }
      if (el.dataset.compare) {
        var id = el.dataset.compare;
        if (el.checked) { if (compareIds.indexOf(id) < 0) compareIds.push(id); }
        else compareIds = compareIds.filter(function (x) { return x !== id; });
        renderCompare();
      }
    });
    root.addEventListener("click", function (ev) {
      var el = ev.target.closest("button");
      if (!el) return;
      var t = U.t;
      if (el.id === "simAdd") {
        var wid = document.getElementById("simAddWaste").value;
        var w = U.wasteById[wid];
        state.links.push(newLink(wid, exampleName(U.tr(w, "src").split(/[,;]/)[0].trim()), exampleName(U.tr(w, "users").split(/[,;]/)[0].trim())));
        renderLinks(); refreshResults(true); return;
      }
      if (el.dataset.remove) {
        state.links = state.links.filter(function (l) { return String(l.id) !== el.dataset.remove; });
        renderLinks(); refreshResults(true); return;
      }
      if (el.id === "simLoadPreset") {
        var p = PRESETS.filter(function (x) { return x.id === document.getElementById("simPreset").value; })[0];
        if (p) { state = presetState(p); refreshAll(); }
        return;
      }
      if (el.id === "simSuggest") {
        var did = document.getElementById("simDistrict").value;
        if (did) { state = suggestState(did); refreshAll(); }
        return;
      }
      if (el.id === "simBlank") { state = blankState(); refreshAll(); return; }
      if (el.id === "simPrint") { window.print(); return; }
      if (el.id === "simClass") {
        classroom = !classroom;
        root.classList.toggle("classroom", classroom);
        el.textContent = t(classroom ? "sim_classroom_off" : "sim_classroom");
        refreshResults(true);
        return;
      }
      if (el.id === "simSave") {
        var list = load(KEY_SAVED, []);
        var entry = { id: "s" + Date.now(), name: state.name || t("sim_scenario"), state: copy(state) };
        list.unshift(entry);
        var ok = store(KEY_SAVED, list.slice(0, 30));
        document.getElementById("simSaveMsg").textContent = t(ok ? "sim_saved_ok" : "sim_storage_off");
        renderSaved();
        return;
      }
      if (el.dataset.open) {
        var s = load(KEY_SAVED, []).filter(function (x) { return x.id === el.dataset.open; })[0];
        if (s) { state = fixIds(copy(s.state)); refreshAll(); window.scrollTo(0, 0); }
        return;
      }
      if (el.dataset.del) {
        var rest = load(KEY_SAVED, []).filter(function (x) { return x.id !== el.dataset.del; });
        store(KEY_SAVED, rest);
        compareIds = compareIds.filter(function (x) { return x !== el.dataset.del; });
        renderSaved();
      }
    });
  }

  GWX.sim = { view: view, after: after, presets: PRESETS, calcAll: calcAll };
})();
