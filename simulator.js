/* =====================================================================
   KachoMaal – Gujarat Waste Exchange
   SYMBIOSIS SIMULATOR (realistic version)
   ---------------------------------------------------------------------
   HOW TO EDIT (no coding needed):
   - SOURCES:  where the numbers come from (title, link, date).
   - DEFAULTS: starting numbers used when a waste type is added.
   - PRESETS:  the ready-made scenarios, each with notes saying which
               numbers are from a source, calculated, or estimated.
   Each exchange has:
     giver / receiver – names            waste – a waste id from data-wastes.js
     qty    – tonnes a month (in the months it is available)
     months – months a year it is available (crop residue: about 4)
     dist   – km                         mode  – "truck" or "pipe"
     disp   – giver's disposal cost today (₹ per tonne)
     cur    – giver's income from it today, if already sold (₹ per tonne)
     price  – price paid for the waste (₹ per tonne; minus = giver pays a fee)
     raw    – value of what it replaces or makes (₹ per tonne)
     ratio  – tonnes replaced or made per tonne of waste
     proc   – user's processing and handling cost (₹ per tonne)
     usable – usable share in % (the rest is rejected and disposed of)
     ef     – tonnes CO2 saved per tonne replaced
     share  – % of transport paid by the giver
     comp   – yearly paperwork and testing cost, paid by the user (₹)
     setup  – one-time set-up cost (₹), paid by the user
   ===================================================================== */

window.GWX = window.GWX || {};

(function () {
  "use strict";

  /* ---------------- SOURCES ---------------- */
  var SOURCES = {
    tsdf:         { label: "Legal Suvidha – TSDF disposal routes and rates", url: "https://legalsuvidha.com/service/tsdf-facility-services", date: "2025" },
    landfill:     { label: "SPANS – sludge disposal in India", url: "https://spans.co.in/knowledge/sludge-drying-disposal-india/", date: "2026" },
    methanol:     { label: "S&P Global – India methanol prices", url: "https://www.spglobal.com/energy/en/news-research/latest-news/chemicals/021926-india-methanol-prices-tumble-to-six-month-low-in-feb-amid-demand-slump-healthy-supply", date: "19 Feb 2026" },
    methanol2:    { label: "Polymerupdate – CFR India methanol, Apr–Jun 2026", url: "https://www.polymerupdate.com/Blogs/Details/1500548/All", date: "29 Jul 2026" },
    coal:         { label: "Argus – India coal auction prices", url: "https://www.argusmedia.com/en/news-and-insights/latest-market-news/2810303-india-coal-auction-prices-rise-on-seaborne-volatility", date: "2026" },
    steamcoal:    { label: "IndiaMART – steam coal listings (Gujarat)", url: "https://m.indiamart.com/impcat/steam-coal.html", date: "2026" },
    pellets:      { label: "PelletRates – cotton-stalk pellet price", url: "https://www.pelletrates.com/pricing", date: "2026" },
    pelletguide:  { label: "PelletRates – biomass pellet plant guide", url: "https://www.pelletrates.com/policies-and-schemes/news/how-to-start-biomass-pellet-plant-india-complete-guide", date: "2026" },
    circot:       { label: "ICAR-CIRCOT – cotton stalk supply chain model", url: "https://circot.icar.gov.in/en/cotton-stalks-supply-chain-model-for-preparation-of-briquettes-and-pellets/", date: "" },
    feldspar:     { label: "IndiaMART – soda feldspar, Rajkot and Morbi", url: "https://m.indiamart.com/city/rajkot/soda-feldspar.html", date: "2026" },
    occ:          { label: "ScrapRates.in – cardboard scrap rates", url: "https://scraprates.in/wai/cardboard-scrap-price", date: "20 May 2026" },
    smm:          { label: "SMM – India steel and scrap weekly review", url: "https://news.metal.com/newscontent/104162411-smm-india-domestic-market-weekly-review-india-steel-and-scrap-prices-decline-amid-weak-demand", date: "16 Oct 2026" },
    worldsteel:   { label: "worldsteel, via Recycling Today", url: "https://recyclingtoday.com/news/worldsteel-co2-report", date: "" },
    banasPrice:   { label: "DeshGujarat – Banas Bio-CNG plant", url: "https://deshgujarat.com/2026/01/18/re-1-payment-per-kg-cow-dung-guv-inaugurated-banas-suzuki-bio-cng-plant-in-banaskantha", date: "18 Jan 2026" },
    banasOutput:  { label: "IANS / Lokmat Times – Banas Bio-CNG plants", url: "https://www.lokmattimes.com/national/banas-bio-cng-plants-reduce-6750-tonnes-of-co2-annually-boost-farmer-incomes-in-gujarat/amp/", date: "26 Mar 2026" },
    banasCost:    { label: "DeshGujarat – Banas Bio-CNG project", url: "https://deshgujarat.com/2025/11/27/viral-video-reveals-gujarats-cheapest-cng-pump-maruti-suzuki-banas-dairy-project-draws-attention", date: "27 Nov 2025" },
    flyash:       { label: "IndiaMART – fly ash listings", url: "https://m.indiamart.com/impcat/fly-ash.html", date: "2026" },
    flyashRule:   { label: "CERC order 205/MP/2021 (MoEFCC fly ash rule)", url: "https://cercind.gov.in/2022/orders/205-MP-2021.pdf", date: "2022" },
    clinkerPrice: { label: "IndiaMART – cement clinker listings", url: "https://m.indiamart.com/impcat/cement-clinker.html", date: "2026" },
    clinkerCo2:   { label: "Prakasan, Palaniappan & Gettu – IIT Madras", url: "https://civil.iitm.ac.in/admin/civilcont//sanoop%20prakasan.pdf", date: "2020" },
    ncaer:        { label: "KPMG India, citing the NCAER logistics cost study", url: "https://kpmg.com/in/en/blogs/2026/04/rail-versus-roads-rebalancing-indias-freight-mix.html", date: "Apr 2026" },
    truckguru:    { label: "TruckGuru – truck fares and charges", url: "https://truckguru.co.in/blog/?p=2481", date: "checked Oct 2026" },
    glec:         { label: "GLEC v3.2, via Climatiq", url: "https://www.climatiq.io/data/emission-factor/55b88139-12d6-4fe6-9530-ee020f12cc4a", date: "2025" },
    ccts:         { label: "Business Standard – India's carbon trading programme", url: "https://www.business-standard.com/industry/news/india-kicks-off-carbon-trading-programme-but-key-polluters-left-out-126022401016_1.html", date: "Feb 2026" },
    ccts2:        { label: "OneStopESG – CCTS trading status", url: "https://onestopesg.com/esg-resources/article/what-is-india-carbon-credit-trading-scheme-ccts", date: "12 Nov 2026" }
  };

  /* Notes shown for every scenario (shared assumptions) */
  var GLOBAL_NOTES = [
    { kind: "src", src: ["ncaer"], en: "Road freight costs ₹3.78 per tonne-km on average in India.", gu: "ભારતમાં રસ્તા દ્વારા માલ પરિવહનનો સરેરાશ ખર્ચ ₹3.78 પ્રતિ ટન-કિમી છે." },
    { kind: "src", src: ["truckguru"], en: "An 18-tonne truck from Ahmedabad to Mumbai costs ₹45,100–48,200 a trip (about ₹5 per tonne-km); loading and unloading cost ₹500–2,500 a trip.", gu: "અમદાવાદથી મુંબઈ 18 ટનની ટ્રકનું ભાડું ₹45,100–48,200 પ્રતિ ફેરો (આશરે ₹5 પ્રતિ ટન-કિમી); ચઢાવવા-ઉતારવાનો ખર્ચ ₹500–2,500 પ્રતિ ફેરો." },
    { kind: "src", src: ["glec"], en: "Truck emissions: 0.082 kg CO2 per tonne-km for a 20–30 tonne diesel truck.", gu: "ટ્રક ઉત્સર્જન: 20–30 ટનની ડીઝલ ટ્રક માટે 0.082 કિગ્રા CO2 પ્રતિ ટન-કિમી." },
    { kind: "src", src: ["ccts", "ccts2"], en: "India's carbon market was designed around about $10 (₹900) per tonne CO2, but trading had not started by November 2026. Carbon value is therefore off (0) by default.", gu: "ભારતનું કાર્બન માર્કેટ આશરે $10 (₹900) પ્રતિ ટન CO2ની આસપાસ ઘડાયું છે, પણ નવેમ્બર 2026 સુધી ટ્રેડિંગ શરૂ થયું ન હતું. તેથી કાર્બન મૂલ્ય મૂળભૂત રીતે બંધ (0) છે." },
    { kind: "est", en: "Minimum ₹2,000 a trip, 11% discount rate (bank lending of about 8% plus risk), 4% price rise a year, 60% of full volume in year 1 and 3% growth after that.", gu: "ફેરાદીઠ લઘુતમ ₹2,000, 11% ડિસ્કાઉન્ટ રેટ (આશરે 8% બેંક વ્યાજ વત્તા જોખમ), વર્ષે 4% ભાવ વધારો, પહેલા વર્ષે પૂરા જથ્થાના 60% અને પછી 3% વૃદ્ધિ." },
    { kind: "rule", en: "Prices exclude GST. Registered businesses can usually claim it back.", gu: "ભાવમાં GST સામેલ નથી. નોંધાયેલા વ્યવસાયો સામાન્ય રીતે તે પાછો મેળવી શકે છે." }
  ];

  /* ---------------- DEFAULTS per waste type ---------------- */
  var DEFAULTS = {
    "spent-solvents":       { disp: 38000, price: -5000, raw: 40000, ratio: 0.8, proc: 12000, ef: 1.5, usable: 95, comp: 200000 },
    "distillation-residue": { disp: 38000, price: -8000, raw: 8000, ratio: 0.75, proc: 2000, ef: 1.6, share: 100, comp: 300000 },
    "etp-sludge":           { disp: 8000, price: -3000, raw: 8000, ratio: 0.2, proc: 1500, ef: 1.6, share: 100, comp: 200000 },
    "fly-ash":              { disp: 150, price: 400, raw: 3500, ratio: 1, proc: 200, ef: 0.85, share: 100 },
    "ferrous-scrap":        { cur: 36700, price: 37200, raw: 38200, ratio: 1, proc: 300, ef: 0, share: 0 },
    "ceramic-waste":        { disp: 300, price: 100, raw: 800, ratio: 0.9, proc: 300, ef: 0.02, usable: 90 },
    "cotton-stalks":        { price: 1800, raw: 7800, ratio: 0.8, proc: 3300, ef: 1.44, share: 0, months: 4 },
    "whey":                 { disp: 400, raw: 75000, ratio: 0.013, proc: 400, ef: 2.75 },
    "cattle-dung":          { price: 1000, raw: 3225, ratio: 1, proc: 1200, ef: 0.05, share: 0 },
    "surplus-steam":        { price: 1200, raw: 1600, ratio: 1, proc: 50, ef: 0.34, mode: "pipe", setup: 15000000, dist: 2, share: 0 },
    "waste-heat":           { price: 500, raw: 1600, ratio: 0.5, proc: 100, ef: 0.34, mode: "pipe", setup: 10000000, dist: 1, share: 0 },
    "cartons-pallets":      { cur: 6000, price: 7600, raw: 9000, ratio: 1, proc: 300, ef: 0, share: 0 }
  };

  /* ---------------- PRESETS ---------------- */
  function ex(en, gu) { return { en: en, gu: gu }; }
  var PRESETS = [
    { id: "bharuch", en: "Bharuch chemical cluster", gu: "ભરૂચ કેમિકલ ક્લસ્ટર", district: "bharuch",
      links: [
        { giver: ex("Pharma unit, Ankleshwar", "ફાર્મા એકમ, અંકલેશ્વર"), receiver: ex("Authorised solvent recovery unit, Panoli", "અધિકૃત સોલ્વન્ટ રિકવરી એકમ, પાનોલી"),
          waste: "spent-solvents", qty: 20, months: 12, dist: 15, mode: "truck", disp: 38000, cur: 0, price: -5000, raw: 40000, ratio: 0.8, proc: 12000, usable: 95, ef: 1.5, share: 50, comp: 200000, setup: 0 },
        { giver: ex("Chemical plant, Dahej", "કેમિકલ પ્લાન્ટ, દહેજ"), receiver: ex("Cement plant (co-processing)", "સિમેન્ટ પ્લાન્ટ (કો-પ્રોસેસિંગ)"),
          waste: "distillation-residue", qty: 50, months: 12, dist: 300, mode: "truck", disp: 38000, cur: 0, price: -8000, raw: 8000, ratio: 0.75, proc: 2000, usable: 100, ef: 1.6, share: 100, comp: 300000, setup: 0 },
        { giver: ex("Plant with surplus steam, Dahej", "વધારાની વરાળવાળો પ્લાન્ટ, દહેજ"), receiver: ex("Neighbouring chemical unit, Dahej", "પડોશી કેમિકલ એકમ, દહેજ"),
          waste: "surplus-steam", qty: 3000, months: 12, dist: 2, mode: "pipe", disp: 0, cur: 0, price: 1200, raw: 1600, ratio: 1, proc: 50, usable: 100, ef: 0.34, share: 0, comp: 0, setup: 15000000 },
        { giver: ex("Cotton farmers' group, Jambusar", "કપાસ ખેડૂત જૂથ, જંબુસર"), receiver: ex("Biomass pellet maker, Ankleshwar", "બાયોમાસ પેલેટ ઉત્પાદક, અંકલેશ્વર"),
          waste: "cotton-stalks", qty: 300, months: 4, dist: 40, mode: "truck", disp: 0, cur: 0, price: 1800, raw: 7800, ratio: 0.8, proc: 3300, usable: 100, ef: 1.44, share: 0, comp: 0, setup: 0 }
      ],
      notes: [
        { kind: "src", src: ["tsdf"], en: "Incinerating spent solvent at a Gujarat facility costs about ₹38 per kg (₹38,000 a tonne); co-processing in a cement kiln about ₹8 per kg.", gu: "ગુજરાતની સુવિધામાં વપરાયેલા સોલ્વન્ટનું ઇન્સિનરેશન આશરે ₹38 પ્રતિ કિગ્રા (₹38,000 પ્રતિ ટન); સિમેન્ટ ભઠ્ઠીમાં કો-પ્રોસેસિંગ આશરે ₹8 પ્રતિ કિગ્રા." },
        { kind: "est", src: ["methanol", "methanol2"], en: "Recovered solvent worth ₹40,000 a tonne, 80% recovered, ₹12,000 a tonne to distil, ₹5,000 fee from the giver: estimates. Methanol sold at ₹28.74 per kg in February 2026 and rose sharply in mid-2026.", gu: "રિકવર થયેલા સોલ્વન્ટનું મૂલ્ય ₹40,000 પ્રતિ ટન, 80% રિકવરી, ડિસ્ટિલેશન ખર્ચ ₹12,000 પ્રતિ ટન, આપનાર પાસેથી ₹5,000 ફી: અંદાજ. ફેબ્રુઆરી 2026માં મિથેનોલ ₹28.74 પ્રતિ કિગ્રા હતું અને 2026ના મધ્યમાં ઝડપથી વધ્યું." },
        { kind: "src", src: ["coal"], en: "Coal of 4,000 kcal/kg delivered to a cement plant costs about ₹8,000 a tonne. The residue replaces 0.75 t of coal per tonne by heat value (estimate); 1.6 t CO2 per tonne of such coal (calculated).", gu: "સિમેન્ટ પ્લાન્ટ સુધી પહોંચતો 4,000 kcal/kg કોલસો આશરે ₹8,000 પ્રતિ ટન. ઉષ્મા મૂલ્ય પ્રમાણે એક ટન અવશેષ 0.75 ટન કોલસો બદલે (અંદાજ); આવા એક ટન કોલસા પર 1.6 ટન CO2 (ગણતરી)." },
        { kind: "calc", src: ["steamcoal"], en: "Steam from a coal boiler costs about ₹1,600 a tonne: 0.17 t of ₹7,000 coal per tonne of steam plus ₹400 running cost; 0.34 t CO2 per tonne of steam.", gu: "કોલસાના બોઇલરની વરાળ આશરે ₹1,600 પ્રતિ ટન: એક ટન વરાળ માટે ₹7,000ના 0.17 ટન કોલસા વત્તા ₹400 ચલાવવાનો ખર્ચ; એક ટન વરાળ પર 0.34 ટન CO2." },
        { kind: "est", en: "Steam pipeline of 2 km: ₹1.5 crore.", gu: "2 કિમીની વરાળ પાઇપલાઇન: ₹1.5 કરોડ." },
        { kind: "src", src: ["pelletguide", "pellets", "circot"], en: "Farmers get ₹1,500–2,500 a tonne for crop residue; cotton-stalk pellets sell at about ₹7,800 a tonne; harvesting, collecting and chipping stalks costs about ₹800 a tonne.", gu: "ખેડૂતોને પાક અવશેષ માટે ₹1,500–2,500 પ્રતિ ટન મળે છે; કપાસની સાંઠીની પેલેટ આશરે ₹7,800 પ્રતિ ટન વેચાય છે; સાંઠી કાપવી, એકઠી કરવી અને ટુકડા કરવાનો ખર્ચ આશરે ₹800 પ્રતિ ટન." },
        { kind: "est", en: "Stalks available 4 months a year, 0.8 t of pellets per tonne, ₹2,500 a tonne to make pellets, 1.44 t CO2 saved per tonne of pellets replacing coal.", gu: "સાંઠી વર્ષમાં 4 મહિના મળે, એક ટનમાંથી 0.8 ટન પેલેટ, પેલેટ બનાવવાનો ખર્ચ ₹2,500 પ્રતિ ટન, કોલસાને બદલે એક ટન પેલેટથી 1.44 ટન CO2ની બચત." },
        { kind: "rule", en: "Solvent and residue are amber-badge waste: only to GPCB-authorised users, with an XGN manifest. Yearly paperwork and testing costs of ₹2–3 lakh are estimates.", gu: "સોલ્વન્ટ અને અવશેષ એમ્બર બેજવાળો કચરો છે: માત્ર GPCB-અધિકૃત વાપરનારને, XGN મેનિફેસ્ટ સાથે. ₹2–3 લાખનો વાર્ષિક કાગળકામ અને ટેસ્ટિંગ ખર્ચ અંદાજ છે." }
      ] },

    { id: "morbi", en: "Morbi ceramic waste", gu: "મોરબી સિરામિક કચરો", district: "morbi",
      links: [
        { giver: ex("Tile factory A, Morbi", "ટાઇલ ફેક્ટરી A, મોરબી"), receiver: ex("Tile factory B, Morbi", "ટાઇલ ફેક્ટરી B, મોરબી"),
          waste: "ceramic-waste", qty: 1500, months: 12, dist: 8, mode: "truck", disp: 300, cur: 0, price: 100, raw: 800, ratio: 0.9, proc: 300, usable: 90, ef: 0.02, share: 50, comp: 0, setup: 0 },
        { giver: ex("Tile factory A, Morbi", "ટાઇલ ફેક્ટરી A, મોરબી"), receiver: ex("Road contractor", "રસ્તા કોન્ટ્રાક્ટર"),
          waste: "ceramic-waste", qty: 1000, months: 12, dist: 25, mode: "truck", disp: 300, cur: 0, price: 0, raw: 700, ratio: 1, proc: 250, usable: 95, ef: 0.01, share: 50, comp: 0, setup: 0 },
        { giver: ex("Tile factory A, Morbi", "ટાઇલ ફેક્ટરી A, મોરબી"), receiver: ex("Paper mill, Morbi", "પેપર મિલ, મોરબી"),
          waste: "cartons-pallets", qty: 30, months: 12, dist: 10, mode: "truck", disp: 0, cur: 6000, price: 7600, raw: 9000, ratio: 1, proc: 300, usable: 100, ef: 0, share: 0, comp: 0, setup: 0 }
      ],
      notes: [
        { kind: "src", src: ["feldspar"], en: "Feldspar for tile bodies sells at ₹450–1,200 a tonne in Rajkot and Morbi; crushed tile waste worth ₹800 a tonne is used here.", gu: "ટાઇલના બોડી માટેનો ફેલ્ડસ્પાર રાજકોટ અને મોરબીમાં ₹450–1,200 પ્રતિ ટન વેચાય છે; અહીં પીસેલા ટાઇલ કચરાનું મૂલ્ય ₹800 પ્રતિ ટન લીધું છે." },
        { kind: "est", en: "Dumping costs ₹300 a tonne, crushing ₹250–300 a tonne, road aggregate worth ₹700 a tonne, 90–95% usable.", gu: "ડમ્પિંગ ખર્ચ ₹300 પ્રતિ ટન, પીસવાનો ખર્ચ ₹250–300 પ્રતિ ટન, રસ્તાના એગ્રીગેટનું મૂલ્ય ₹700 પ્રતિ ટન, 90–95% વાપરી શકાય." },
        { kind: "src", src: ["occ"], en: "Cardboard scrap trades at about ₹7.6–8.3 per kg wholesale; selling direct at ₹7,600 a tonne instead of ₹6,000 to a local dealer (estimate).", gu: "કાર્ડબોર્ડ ભંગાર હોલસેલમાં આશરે ₹7.6–8.3 પ્રતિ કિગ્રા વેચાય છે; સ્થાનિક વેપારીને ₹6,000ને બદલે સીધું ₹7,600 પ્રતિ ટને વેચાણ (અંદાજ)." },
        { kind: "calc", en: "Cardboard is recycled either way, so no new CO2 saving is counted for it.", gu: "કાર્ડબોર્ડ કોઈ પણ રીતે રિસાયકલ થાય છે, તેથી તેની કોઈ નવી CO2 બચત ગણી નથી." }
      ] },

    { id: "alang", en: "Alang steel", gu: "અલંગ સ્ટીલ", district: "bhavnagar",
      links: [
        { giver: ex("Ship recycler, Alang", "શિપ રિસાયક્લર, અલંગ"), receiver: ex("Steel mill, Bhavnagar", "સ્ટીલ મિલ, ભાવનગર"),
          waste: "ferrous-scrap", qty: 4000, months: 12, dist: 50, mode: "truck", disp: 0, cur: 36700, price: 37200, raw: 38200, ratio: 1, proc: 300, usable: 100, ef: 0, share: 0, comp: 0, setup: 0 },
        { giver: ex("Ship recycler, Alang", "શિપ રિસાયક્લર, અલંગ"), receiver: ex("Second-hand goods trader", "જૂના માલના વેપારી"),
          waste: "ship-items", qty: 100, months: 12, dist: 5, mode: "truck", disp: 0, cur: 22000, price: 25000, raw: 30000, ratio: 1, proc: 3000, usable: 90, ef: 0.5, share: 0, comp: 0, setup: 0 },
        { giver: ex("Ship recycler, Alang", "શિપ રિસાયક્લર, અલંગ"), receiver: ex("Authorised TSDF, Alang", "અધિકૃત TSDF, અલંગ"),
          waste: "asbestos", qty: 20, months: 12, dist: 5, mode: "truck", disp: 0, cur: 0, price: 0, raw: 0, ratio: 0, proc: 0, usable: 100, ef: 0, share: 100, comp: 0, setup: 0 }
      ],
      notes: [
        { kind: "src", src: ["smm"], en: "Alang ship-breaking melting scrap sold at ₹37,200 a tonne ex-yard on 16 October 2026.", gu: "16 ઑક્ટોબર 2026ના રોજ અલંગ શિપ-બ્રેકિંગ મેલ્ટિંગ સ્ક્રેપ યાર્ડ પર ₹37,200 પ્રતિ ટન વેચાયો." },
        { kind: "est", en: "Selling through a trader today earns ₹500 a tonne less; buying through a trader costs the mill ₹1,000 a tonne more. Second-hand goods figures are estimates.", gu: "આજે વેપારી મારફતે વેચવાથી ₹500 પ્રતિ ટન ઓછા મળે છે; મિલને વેપારી મારફતે ખરીદવામાં ₹1,000 પ્રતિ ટન વધુ ખર્ચ થાય છે. જૂના માલના આંકડા અંદાજ છે." },
        { kind: "calc", src: ["worldsteel"], en: "Scrap is already recycled today, so its CO2 benefit (1.5 t per tonne of scrap, worldsteel) is not counted as new.", gu: "સ્ક્રેપ આજે પણ રિસાયકલ થાય છે, તેથી તેની CO2 બચત (એક ટન સ્ક્રેપ પર 1.5 ટન, worldsteel) નવી તરીકે ગણી નથી." },
        { kind: "rule", en: "Asbestos is red-badge waste: it must go to an authorised facility and is left out of the results.", gu: "એસ્બેસ્ટોસ લાલ બેજવાળો કચરો છે: તે અધિકૃત સુવિધામાં જ જવો જોઈએ અને પરિણામમાં ગણાયો નથી." }
      ] },

    { id: "dairy", en: "North Gujarat dairy (Banas model)", gu: "ઉત્તર ગુજરાત ડેરી (બનાસ મોડલ)", district: "banaskantha",
      links: [
        { giver: ex("Dairy farmers within 20 km", "20 કિમીની અંદરના ડેરી ખેડૂતો"), receiver: ex("Bio-CNG plant", "બાયો-CNG પ્લાન્ટ"),
          waste: "cattle-dung", qty: 3000, months: 12, dist: 10, mode: "truck", disp: 0, cur: 0, price: 1000, raw: 3225, ratio: 1, proc: 1200, usable: 100, ef: 0.05, share: 0, comp: 0, setup: 450000000 },
        { giver: ex("Cheese plant", "ચીઝ પ્લાન્ટ"), receiver: ex("Bio-CNG plant", "બાયો-CNG પ્લાન્ટ"),
          waste: "whey", qty: 1500, months: 12, dist: 15, mode: "truck", disp: 400, cur: 0, price: 0, raw: 75000, ratio: 0.013, proc: 400, usable: 100, ef: 2.75, share: 50, comp: 0, setup: 0 },
        { giver: ex("Cheese plant", "ચીઝ પ્લાન્ટ"), receiver: ex("Cattle farm co-operative", "પશુપાલન સહકારી મંડળી"),
          waste: "whey", qty: 500, months: 12, dist: 10, mode: "truck", disp: 400, cur: 0, price: 100, raw: 1500, ratio: 1, proc: 50, usable: 100, ef: 0.05, share: 50, comp: 0, setup: 0 }
      ],
      notes: [
        { kind: "src", src: ["banasPrice"], en: "Banas Dairy pays farmers ₹1 per kg of dung and collects it itself.", gu: "બનાસ ડેરી ખેડૂતોને છાણના ₹1 પ્રતિ કિગ્રા ચૂકવે છે અને જાતે એકઠું કરે છે." },
        { kind: "calc", src: ["banasOutput"], en: "A plant taking 100 t of dung a day makes about 1.8 t of bio-CNG (₹75/kg), 25 t of solid manure (₹6/kg) and 75 t of liquid manure (₹0.50/kg): about ₹3,225 per tonne of dung.", gu: "રોજ 100 ટન છાણ લેતો પ્લાન્ટ આશરે 1.8 ટન બાયો-CNG (₹75/કિગ્રા), 25 ટન ઘન ખાતર (₹6/કિગ્રા) અને 75 ટન પ્રવાહી ખાતર (₹0.50/કિગ્રા) બનાવે છે: છાણના પ્રતિ ટન આશરે ₹3,225." },
        { kind: "src", src: ["banasCost"], en: "The Banas bio-CNG project cost about ₹45 crore.", gu: "બનાસ બાયો-CNG પ્રોજેક્ટનો ખર્ચ આશરે ₹45 કરોડ હતો." },
        { kind: "est", en: "Plant running cost ₹1,200 per tonne of dung; whey gives 13 kg of bio-CNG per tonne; whey treatment costs ₹400 a tonne today; whey as cattle feed worth ₹1,500 a tonne.", gu: "પ્લાન્ટ ચલાવવાનો ખર્ચ છાણના પ્રતિ ટન ₹1,200; એક ટન વ્હેમાંથી 13 કિગ્રા બાયો-CNG; આજે વ્હે ટ્રીટમેન્ટનો ખર્ચ ₹400 પ્રતિ ટન; પશુઆહાર તરીકે વ્હેનું મૂલ્ય ₹1,500 પ્રતિ ટન." },
        { kind: "calc", en: "Each kg of bio-CNG that replaces fossil CNG saves about 2.75 kg of CO2.", gu: "અશ્મિભૂત CNGને બદલતા દરેક કિગ્રા બાયો-CNGથી આશરે 2.75 કિગ્રા CO2 બચે છે." }
      ] },

    { id: "gujarat2030", en: "Gujarat 2030: more fly ash and crop residue reused", gu: "ગુજરાત 2030: વધુ ફ્લાય એશ અને પાક અવશેષનો ફરી ઉપયોગ", district: "",
      links: [
        { giver: ex("Thermal power stations (statewide)", "થર્મલ પાવર સ્ટેશન (આખું રાજ્ય)"), receiver: ex("Cement makers (statewide)", "સિમેન્ટ ઉત્પાદકો (આખું રાજ્ય)"),
          waste: "fly-ash", qty: 100000, months: 12, dist: 100, mode: "truck", disp: 150, cur: 0, price: 400, raw: 3500, ratio: 1, proc: 200, usable: 100, ef: 0.85, share: 100, comp: 0, setup: 0 },
        { giver: ex("Cotton farmers (statewide)", "કપાસ ખેડૂતો (આખું રાજ્ય)"), receiver: ex("Biomass pellet makers (statewide)", "બાયોમાસ પેલેટ ઉત્પાદકો (આખું રાજ્ય)"),
          waste: "cotton-stalks", qty: 50000, months: 4, dist: 50, mode: "truck", disp: 0, cur: 0, price: 1800, raw: 7800, ratio: 0.8, proc: 3300, usable: 100, ef: 1.44, share: 0, comp: 0, setup: 0 }
      ],
      notes: [
        { kind: "src", src: ["flyash"], en: "Dry fly ash sells for about ₹800–1,500 a tonne in market listings; ₹400 is used here for bulk supply from power stations.", gu: "બજારમાં સૂકી ફ્લાય એશ આશરે ₹800–1,500 પ્રતિ ટન વેચાય છે; પાવર સ્ટેશનથી જથ્થાબંધ પુરવઠા માટે અહીં ₹400 લીધા છે." },
        { kind: "rule", src: ["flyashRule"], en: "Power stations pay fly-ash transport within 100 km and share it 50:50 from 100 to 300 km.", gu: "100 કિમી સુધી ફ્લાય એશનું પરિવહન પાવર સ્ટેશન ભરે છે અને 100થી 300 કિમી વચ્ચે 50:50 વહેંચાય છે." },
        { kind: "src", src: ["clinkerPrice", "clinkerCo2"], en: "Clinker sells at ₹3,000–5,000 a tonne in listings (₹3,500 used); making a tonne of clinker emits 0.85 t of CO2.", gu: "ક્લિંકર ₹3,000–5,000 પ્રતિ ટન વેચાય છે (₹3,500 લીધા છે); એક ટન ક્લિંકર બનાવવામાં 0.85 ટન CO2 નીકળે છે." },
        { kind: "est", en: "Ash pond costs ₹150 a tonne; a tonne of fly ash replaces a tonne of clinker; crop residue figures as in the Bharuch scenario.", gu: "એશ પોન્ડ ખર્ચ ₹150 પ્રતિ ટન; એક ટન ફ્લાય એશ એક ટન ક્લિંકર બદલે; પાક અવશેષના આંકડા ભરૂચ દૃશ્ય પ્રમાણે." }
      ] }
  ];

  var GLOBAL_DEFAULTS = { tRate: 3.8, truck: 20, load: 1500, minTrip: 2000, tEF: 0.082, ramp: 60, growth: 3, escal: 4, disc: 11, carbon: 0, years: 10 };
  var GLOBAL_FIELDS = [["tRate", "sim_trate"], ["truck", "sim_tcap"], ["load", "sim_load_cost"], ["minTrip", "sim_mintrip"], ["tEF", "sim_tef"],
    ["ramp", "sim_ramp"], ["growth", "sim_growth"], ["escal", "sim_escal"], ["disc", "sim_disc"], ["carbon", "sim_carbon"], ["years", "sim_horizon"]];
  var LINK_BASE = { qty: 50, months: 12, dist: 30, disp: 0, cur: 0, price: 0, raw: 1000, ratio: 1, proc: 300, usable: 100, ef: 0.3, share: 50, comp: 0, setup: 0 };
  var NUM_FIELDS = Object.keys(LINK_BASE);
  var KEY_CURRENT = "gwx-sim-current", KEY_SAVED = "gwx-sim-saved";

  var U = null, state = null, classroom = false, compareIds = [], openMore = {}, nextId = 1;

  /* ---------------- storage (may be blocked) ---------------- */
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  /* ---------------- helpers ---------------- */
  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function blankState() { return { name: "", district: "", preset: "", global: copy(GLOBAL_DEFAULTS), links: [] }; }
  function exampleName(str) { return str + " " + U.t("sim_example"); }
  function firstPart(str) { return String(str || "").split(/[,;]/)[0].trim(); }

  function normLink(l) {
    NUM_FIELDS.forEach(function (k) { if (l[k] == null || !isFinite(parseFloat(l[k]))) l[k] = LINK_BASE[k]; else l[k] = parseFloat(l[k]); });
    if (l.mode !== "pipe") l.mode = "truck";
    return l;
  }
  function normState(s) {
    s = s || blankState();
    s.global = s.global || {};
    if (s.global.tCost != null && s.global.tRate == null) s.global.tRate = s.global.tCost;   // older saved scenarios
    delete s.global.tCost;
    Object.keys(GLOBAL_DEFAULTS).forEach(function (k) {
      if (s.global[k] == null || !isFinite(parseFloat(s.global[k]))) s.global[k] = GLOBAL_DEFAULTS[k];
    });
    s.links = (s.links || []).map(normLink);
    s.links.forEach(function (l) { l.id = nextId++; });
    return s;
  }

  function defaultsFor(wasteId) {
    var w = U.wasteById[wasteId] || {};
    var d = DEFAULTS[wasteId] || {};
    var rawGuess = { sold: 15000, varies: 3000, low: 1000, cost: 500 }[w.value] || 1000;
    var out = {
      disp: w.badge === "amber" ? 8000 : 300, cur: 0, raw: rawGuess, ratio: 1,
      price: w.value === "sold" ? Math.round(rawGuess * 0.5) : 0,
      proc: w.badge === "amber" ? 3000 : 300, usable: 100, ef: 0.3, share: 50,
      comp: w.badge === "amber" ? 150000 : 0, setup: 0, mode: "truck", months: 12
    };
    Object.keys(d).forEach(function (k) { out[k] = d[k]; });
    return out;
  }
  function newLink(wasteId, giver, receiver) {
    var l = defaultsFor(wasteId);
    l.qty = l.qty || 50; l.dist = l.dist || 30;
    l.id = nextId++; l.waste = wasteId; l.giver = giver || ""; l.receiver = receiver || "";
    return normLink(l);
  }
  function presetState(p) {
    var s = blankState();
    s.name = U.tr(p); s.preset = p.id; s.district = p.district;
    s.links = p.links.map(function (x) {
      var l = copy(x);
      l.giver = exampleName(U.tr(x.giver)); l.receiver = exampleName(U.tr(x.receiver));
      return l;
    });
    return normState(s);
  }
  function suggestState(districtId) {
    var d = U.districtById[districtId];
    var s = blankState();
    if (!d) return s;
    s.name = U.t("sim_suggested", { d: U.tr(d) }); s.district = districtId;
    d.wastes.forEach(function (id) {
      var w = U.wasteById[id];
      if (!w || w.badge === "red") return;
      s.links.push(newLink(id, exampleName(firstPart(U.tr(w, "src")) + ", " + U.tr(d)), exampleName(firstPart(U.tr(w, "users")))));
    });
    return s;
  }
  function presetById(id) { return PRESETS.filter(function (p) { return p.id === id; })[0]; }

  /* ---------------- calculations ---------------- */
  // One exchange for one year. volMul scales the monthly quantity (ramp-up, growth).
  function calcLink(l, g, volMul) {
    var w = U.wasteById[l.waste];
    if (!w || w.badge === "red") return { red: true, Q: 0, U: 0, T: 0, trips: 0, giver: 0, receiver: 0, co2: 0, setup: 0, pMin: null, pMax: null };
    var months = clamp(num(l.months), 0, 12);
    var qm = Math.max(0, num(l.qty)) * (volMul == null ? 1 : volMul);
    var Q = qm * months;                                   // tonnes a year
    var Uu = Q * clamp(num(l.usable), 0, 100) / 100;       // usable tonnes
    var pipe = l.mode === "pipe";
    var trips = 0, T = 0;
    if (!pipe && qm > 0 && months > 0) {
      var cap = Math.max(1, num(g.truck));
      trips = Math.ceil(qm / cap - 1e-9) * months;         // a part-load still needs a whole truck
      var tripCost = Math.max(num(g.minTrip), num(g.tRate) * cap * Math.max(0, num(l.dist))) + num(g.load);
      T = trips * tripCost;
    }
    var s = clamp(num(l.share), 0, 100) / 100;
    var comp = Q > 0 ? num(l.comp) : 0;
    // Giver: paid for usable tonnes, no longer pays disposal on them, loses today's income, pays its transport share
    var giver = (num(l.price) + num(l.disp)) * Uu - num(l.cur) * Q - T * s;
    // User: value of what it replaces, minus price, processing, paperwork and its transport share
    var receiver = (num(l.raw) * num(l.ratio) - num(l.price)) * Uu - num(l.proc) * Q - comp - T * (1 - s);
    var co2 = Uu * num(l.ratio) * num(l.ef) - (pipe ? 0 : Q * Math.max(0, num(l.dist)) * num(g.tEF) / 1000);
    var pMin = null, pMax = null;
    if (Uu > 0) {
      pMin = (num(l.cur) * Q + T * s - num(l.disp) * Uu) / Uu;                                   // lowest price the giver accepts
      pMax = (num(l.raw) * num(l.ratio) * Uu - num(l.proc) * Q - comp - T * (1 - s)) / Uu;     // highest price the user can pay
    }
    return { red: false, Q: Q, U: Uu, T: T, trips: trips, giver: giver, receiver: receiver, co2: co2, setup: num(l.setup), pMin: pMin, pMax: pMax };
  }
  function sumOf(arr, k) { return arr.reduce(function (a, r) { return a + r[k]; }, 0); }
  function calcAll(s) {
    var g = s.global;
    var rows = s.links.map(function (l) { return calcLink(l, g, 1); });
    var carbon = Math.max(0, num(g.carbon));
    var tot = { giver: sumOf(rows, "giver"), receiver: sumOf(rows, "receiver"), U: sumOf(rows, "U"), Q: sumOf(rows, "Q"),
      co2: sumOf(rows, "co2"), trips: sumOf(rows, "trips"), setup: sumOf(rows, "setup") };
    tot.carbonValue = tot.co2 * carbon;
    tot.total = tot.giver + tot.receiver + tot.carbonValue;
    var N = clamp(Math.round(num(g.years)) || 10, 1, 20);
    var ramp = clamp(num(g.ramp), 0, 100) / 100, gr = num(g.growth) / 100, esc = num(g.escal) / 100, d = num(g.disc) / 100;
    var cash = [], userCash = [];
    for (var y = 1; y <= N; y++) {
      var vol = y === 1 ? ramp : Math.pow(1 + gr, y - 2);
      var yr = s.links.map(function (l) { return calcLink(l, g, vol); });
      var f = Math.pow(1 + esc, y - 1);
      var userNet = sumOf(yr, "receiver") + sumOf(yr, "co2") * carbon;   // the user pays the set-up and earns any carbon credits
      cash.push((sumOf(yr, "giver") + userNet) * f);
      userCash.push(userNet * f);
    }
    var cum = [-tot.setup], run = -tot.setup;
    cash.forEach(function (v) { run += v; cum.push(run); });
    var npv = -tot.setup;
    cash.forEach(function (v, i) { npv += v / Math.pow(1 + d, i + 1); });
    // Payback and return are for the users, who pay the set-up cost
    var payback = null;
    if (tot.setup > 0) {
      payback = Infinity; run = -tot.setup;
      for (var i = 0; i < N; i++) {
        if (userCash[i] > 0 && run + userCash[i] >= 0) { payback = i + (-run) / userCash[i]; break; }
        run += userCash[i];
      }
    }
    tot.N = N; tot.cash = cash; tot.cum = cum; tot.npv = npv; tot.payback = payback; tot.irr = irr(tot.setup, userCash);
    return { rows: rows, tot: tot };
  }
  function irr(setup, cash) {
    if (setup <= 0) return null;
    var f = function (r) { var v = -setup; for (var i = 0; i < cash.length; i++) v += cash[i] / Math.pow(1 + r, i + 1); return v; };
    var lo = -0.9, hi = 5, flo = f(lo);
    if (flo * f(hi) > 0) return null;
    for (var k = 0; k < 80; k++) {
      var mid = (lo + hi) / 2, fm = f(mid);
      if (flo * fm <= 0) hi = mid; else { lo = mid; flo = fm; }
    }
    return (lo + hi) / 2;
  }

  /* What matters most: value today (NPV) with each driver 20% lower or higher */
  var DRIVERS = [
    { key: "sim_sens_raw", apply: function (s, m) { s.links.forEach(function (l) { l.raw = num(l.raw) * m; }); } },
    { key: "sim_sens_qty", apply: function (s, m) { s.links.forEach(function (l) { l.qty = num(l.qty) * m; }); } },
    { key: "sim_sens_freight", apply: function (s, m) { ["tRate", "minTrip", "load"].forEach(function (k) { s.global[k] = num(s.global[k]) * m; }); } },
    { key: "sim_sens_proc", apply: function (s, m) { s.links.forEach(function (l) { l.proc = num(l.proc) * m; }); } },
    { key: "sim_sens_disp", apply: function (s, m) { s.links.forEach(function (l) { l.disp = num(l.disp) * m; }); } },
    { key: "sim_sens_setup", apply: function (s, m) { s.links.forEach(function (l) { l.setup = num(l.setup) * m; }); } }
  ];
  function sensitivity(s) {
    return DRIVERS.map(function (d) {
      var lo = copy(s), hi = copy(s);
      d.apply(lo, 0.8); d.apply(hi, 1.2);
      var a = calcAll(lo).tot.npv, b = calcAll(hi).tot.npv;
      return { key: d.key, min: Math.min(a, b), max: Math.max(a, b) };
    }).filter(function (x) { return x.max - x.min > 1; })
      .sort(function (a, b) { return (b.max - b.min) - (a.max - a.min); });
  }
  function margin(s, base) {
    if (base.npv <= 0) return { kind: "none" };
    var f = function (m) { var c = copy(s); c.links.forEach(function (l) { l.raw = num(l.raw) * m; }); return calcAll(c).tot.npv; };
    if (f(0) > 0) return { kind: "all" };
    var lo = 0, hi = 1;
    for (var k = 0; k < 40; k++) { var mid = (lo + hi) / 2; if (f(mid) > 0) hi = mid; else lo = mid; }
    return { kind: "pct", n: Math.floor((1 - hi) * 100) };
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
  function payback(p, N) {
    if (p === null) return U.t("sim_payback_none");
    if (!isFinite(p)) return U.t("sim_payback_never", { n: N });
    if (p < 1) return U.t("sim_months", { n: Math.max(1, Math.round(p * 12)) });
    return U.t("sim_years", { n: p.toFixed(1) });
  }
  function zoneText(row) {
    if (row.red || row.pMin === null) return "";
    if (row.pMin <= row.pMax) return U.t("sim_zone", { a: money(row.pMin), b: money(row.pMax) });
    return U.t("sim_zone_none");
  }

  /* ---------------- view ---------------- */
  function view(query) {
    U = GWX.ui;
    classroom = false; compareIds = []; openMore = {};
    if (query.preset && presetById(query.preset)) {
      state = presetState(presetById(query.preset));
    } else if (query.district) {
      state = suggestState(query.district);
    } else if (query.waste && U.wasteById[query.waste]) {
      state = normState(load(KEY_CURRENT, null) || blankState());
      var w = U.wasteById[query.waste];
      state.links.push(newLink(query.waste, exampleName(firstPart(U.tr(w, "src"))), exampleName(firstPart(U.tr(w, "users")))));
    } else {
      var saved = load(KEY_CURRENT, null);
      state = saved ? normState(saved) : presetState(PRESETS[0]);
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
      "<label>" + e(t("sim_presets")) + '<span class="row"><select id="simPreset">' + presetOpts + '</select><button class="btn btn-ghost" id="simLoadPreset" type="button">' + e(t("sim_load")) + "</button></span></label>" +
      "<label>" + e(t("sim_suggest")) + '<span class="row"><select id="simDistrict">' + distOpts + '</select><button class="btn btn-ghost" id="simSuggest" type="button">' + e(t("sim_load")) + "</button></span></label>" +
      '<div class="sim-tool-buttons"><button class="btn btn-ghost" id="simBlank" type="button">' + e(t("sim_blank")) + "</button>" +
      '<button class="btn btn-ghost" id="simPrint" type="button">' + e(t("sim_print")) + "</button>" +
      '<button class="btn btn-green" id="simClass" type="button">' + e(t("sim_classroom")) + "</button></div>" +
      "</div>" +

      '<p class="sim-class-hint note-box note-green">' + e(t("sim_classroom_hint")) + "</p>" +

      '<div class="sim-grid">' +
      '<div class="sim-editor">' +
      '<div class="card sim-name"><label>' + e(t("sim_name")) + '<input id="simName" type="text" value="' + e(state.name) + '"></label>' +
      '<div class="row"><button class="btn" id="simSave" type="button">' + e(t("sim_save")) + '</button><span id="simSaveMsg" class="muted small" aria-live="polite"></span></div></div>' +
      "<h2>" + e(t("sim_links")) + '</h2><div id="simLinks"></div>' +
      '<div class="card sim-add no-print"><label>' + e(t("sim_waste")) + '<select id="simAddWaste">' + wasteOptions("") + "</select></label>" +
      '<button class="btn btn-green" id="simAdd" type="button">+ ' + e(t("sim_add")) + "</button></div>" +
      "<h2>" + e(t("sim_global")) + '</h2><div class="card sim-global" id="simGlobal"></div>' +
      '<h2 class="no-print">' + e(t("sim_saved")) + '</h2><div class="card no-print" id="simSaved"></div>' +
      '<div id="simCompare"></div>' +
      "</div>" +

      '<div class="sim-results">' +
      "<h2>" + e(t("sim_results")) + '</h2><div id="simTotals"></div>' +
      "<h2>" + e(t("sim_deals")) + '</h2><div id="simDeals"></div>' +
      '<h2 id="simCumHead"></h2><div id="simChart" class="card sim-svg"></div>' +
      "<h2>" + e(t("sim_sens")) + '</h2><p class="muted small">' + e(t("sim_sens_note")) + '</p><div id="simSens" class="card sim-svg"></div>' +
      "<h2>" + e(t("sim_network")) + '</h2><p class="muted small">' + e(t("sim_network_note")) + '</p><div id="simNet" class="card sim-svg"></div>' +
      "<h2>" + e(t("sim_table")) + '</h2><div id="simTable"></div>' +
      "<h2>" + e(t("sim_sources")) + '</h2><div id="simSources" class="card sim-sources"></div>' +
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

  function field(l, key, labelKey, opts) {
    opts = opts || {};
    return '<label class="f-' + key + '">' + U.esc(U.t(labelKey)) +
      '<input type="number" inputmode="decimal" step="any"' + (opts.neg ? "" : ' min="0"') + (opts.max != null ? ' max="' + opts.max + '"' : "") +
      ' data-link="' + l.id + '" data-key="' + key + '" value="' + U.esc(l[key]) + '"></label>';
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
        field(l, "months", "sim_avail", { max: 12 }) +
        "<label>" + e(t("sim_mode")) + '<select data-link="' + l.id + '" data-key="mode"><option value="truck"' + (l.mode !== "pipe" ? " selected" : "") + ">" + e(t("sim_truck")) + '</option><option value="pipe"' + (l.mode === "pipe" ? " selected" : "") + ">" + e(t("sim_pipe")) + "</option></select></label>" +
        field(l, "dist", "sim_dist") +
        field(l, "price", "sim_price", { neg: true }) +
        "</div>" +
        '<details class="sim-more" data-more="' + l.id + '"' + (openMore[l.id] ? " open" : "") + "><summary>" + e(t("sim_more")) + "</summary>" +
        '<div class="sim-fields">' +
        field(l, "disp", "sim_disp") +
        field(l, "cur", "sim_cur") +
        field(l, "raw", "sim_raw") +
        field(l, "ratio", "sim_ratio") +
        field(l, "proc", "sim_proc") +
        field(l, "usable", "sim_usable", { max: 100 }) +
        field(l, "ef", "sim_ef") +
        field(l, "share", "sim_share", { max: 100 }) +
        field(l, "comp", "sim_comp") +
        field(l, "setup", "sim_setup") +
        "</div></details>" + note + "</div>";
    }).join("");
  }

  function renderGlobal() {
    var g = state.global, e = U.esc, t = U.t;
    document.getElementById("simGlobal").innerHTML = '<div class="sim-fields">' + GLOBAL_FIELDS.map(function (f) {
      return "<label>" + e(t(f[1])) + '<input type="number" inputmode="decimal" step="any" min="0" data-global="' + f[0] + '" value="' + e(g[f[0]]) + '"></label>';
    }).join("") + "</div>";
  }

  function renderTotals(r) {
    var tot = r.tot, e = U.esc, t = U.t;
    var card = function (label, value, cls, sub) {
      return '<div class="stat ' + (cls || "") + '"><b>' + e(value) + "</b><span>" + e(label) + "</span>" + (sub ? "<small>" + e(sub) + "</small>" : "") + "</div>";
    };
    document.getElementById("simTotals").innerHTML = '<div class="sim-stats">' +
      card(t("sim_total"), money(tot.total), tot.total >= 0 ? "pos" : "neg", tot.carbonValue ? t("sim_carbon_incl", { v: money(tot.carbonValue) }) : "") +
      card(t("sim_giver_gain"), money(tot.giver), tot.giver >= 0 ? "" : "neg") +
      card(t("sim_receiver_gain"), money(tot.receiver), tot.receiver >= 0 ? "" : "neg") +
      card(t("sim_tonnes"), qty(tot.U)) +
      card(t("sim_co2"), qty(tot.co2)) +
      card(t("sim_trips"), qty(tot.trips)) +
      card(t("sim_payback"), payback(tot.payback, tot.N), "", tot.irr !== null ? t("sim_irr", { n: (tot.irr * 100).toFixed(1) }) : "") +
      card(t("sim_npv", { n: tot.N }), money(tot.npv), tot.npv >= 0 ? "pos" : "neg") +
      "</div>";
  }

  function dealHtml(l, row, i) {
    var e = U.esc, t = U.t, w = U.wasteById[l.waste] || {};
    var ok = !row.red && row.giver >= 0 && row.receiver >= 0;
    var status = row.red ? '<span class="deal-status bad">' + e(t("sim_red_block")) + "</span>"
      : '<span class="deal-status ' + (ok ? "ok" : "bad") + '" id="dealStatus' + l.id + '">' + e(t(ok ? "sim_deal_ok" : "sim_deal_bad")) + "</span>";
    var zone = row.red ? "" : '<p class="deal-zone small" id="dealZone' + l.id + '">' + e(zoneText(row)) + "</p>";
    var sliders = "";
    if (classroom && !row.red) {
      var lo = Math.min(row.pMin == null ? 0 : row.pMin, num(l.price)), hi = Math.max(row.pMax == null ? 0 : row.pMax, num(l.price));
      var span = Math.max(1000, hi - lo);
      var sMin = Math.floor((lo - span * 0.3) / 100) * 100, sMax = Math.ceil((hi + span * 0.3) / 100) * 100;
      sliders = '<div class="deal-sliders">' +
        "<label>" + e(t("sim_price")) + ' <b id="dealPriceV' + l.id + '">' + e(money(num(l.price))) + "</b>" +
        '<input type="range" min="' + sMin + '" max="' + sMax + '" step="50" value="' + e(l.price) + '" data-slider="price" data-link="' + l.id + '"></label>' +
        "<label>" + e(t("sim_share")) + ' <b id="dealShareV' + l.id + '">' + e(Math.round(num(l.share))) + "%</b>" +
        '<input type="range" min="0" max="100" step="5" value="' + e(l.share) + '" data-slider="share" data-link="' + l.id + '"></label></div>';
    }
    return '<div class="card deal" id="deal' + l.id + '">' +
      '<div class="deal-title"><b>' + (i + 1) + ".</b> " + e(l.giver || "—") + " → " + e(l.receiver || "—") + ' <span class="muted small">· ' + e(U.tr(w)) + "</span></div>" +
      '<div class="deal-sides"><div><small>' + e(t("sim_giver")) + '</small><b id="dealG' + l.id + '" class="' + (row.giver >= 0 ? "pos" : "neg") + '">' + e(money(row.giver)) + "</b></div>" +
      "<div><small>" + e(t("sim_receiver")) + '</small><b id="dealR' + l.id + '" class="' + (row.receiver >= 0 ? "pos" : "neg") + '">' + e(money(row.receiver)) + "</b></div></div>" +
      status + zone + sliders + "</div>";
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
      var g = document.getElementById("dealG" + l.id), rc = document.getElementById("dealR" + l.id);
      var st = document.getElementById("dealStatus" + l.id), z = document.getElementById("dealZone" + l.id);
      if (g) { g.textContent = money(row.giver); g.className = row.giver >= 0 ? "pos" : "neg"; }
      if (rc) { rc.textContent = money(row.receiver); rc.className = row.receiver >= 0 ? "pos" : "neg"; }
      if (st) {
        var ok = row.giver >= 0 && row.receiver >= 0;
        st.textContent = t(ok ? "sim_deal_ok" : "sim_deal_bad");
        st.className = "deal-status " + (ok ? "ok" : "bad");
      }
      if (z) z.textContent = zoneText(row);
      var pv = document.getElementById("dealPriceV" + l.id), sv = document.getElementById("dealShareV" + l.id);
      if (pv) pv.textContent = money(num(l.price));
      if (sv) sv.textContent = Math.round(num(l.share)) + "%";
    });
  }

  function renderTable(r) {
    var e = U.esc, t = U.t;
    if (!state.links.length) { document.getElementById("simTable").innerHTML = ""; return; }
    var head = ["#", t("sim_waste"), t("sim_tonnes"), t("sim_giver_gain"), t("sim_receiver_gain"), t("sim_co2"), t("sim_trips"), t("sim_range")];
    var body = state.links.map(function (l, i) {
      var row = r.rows[i], w = U.wasteById[l.waste] || {};
      var range = row.red || row.pMin === null ? "—" : (row.pMin <= row.pMax ? money(row.pMin) + " – " + money(row.pMax) : "✕");
      return "<tr" + (row.red ? ' class="red-row"' : "") + "><td>" + (i + 1) + "</td><td>" + e(U.tr(w)) + "</td><td>" + qty(row.U) + "</td><td>" + e(money(row.giver)) +
        "</td><td>" + e(money(row.receiver)) + "</td><td>" + qty(row.co2) + "</td><td>" + qty(row.trips) + "</td><td>" + e(range) + "</td></tr>";
    }).join("");
    document.getElementById("simTable").innerHTML = '<div class="table-wrap"><table class="sim-table"><thead><tr>' +
      head.map(function (h) { return "<th>" + e(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + body + "</tbody></table></div>";
  }

  /* ---------------- network diagram (SVG) ---------------- */
  var BADGE_COL = { green: "#2e7d4f", amber: "#c98a1b", red: "#b3261e" };
  function short(s, n) { s = String(s || "—"); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
  function renderNet() {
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
    var maxQ = Math.max.apply(null, state.links.map(function (l) { return num(l.qty); }).concat([1]));
    var paths = state.links.map(function (l) {
      var w = U.wasteById[l.waste] || {}, col = BADGE_COL[w.badge] || BADGE_COL.green;
      var y1 = yOf(givers, givers.indexOf(l.giver)) + nodeH / 2, y2 = yOf(users, users.indexOf(l.receiver)) + nodeH / 2;
      var x1 = xL + nodeW, x2 = xR, mx = (x1 + x2) / 2;
      var sw = 2 + 12 * Math.sqrt(num(l.qty) / maxQ);
      var label = short(U.tr(w), 16) + " · " + qty(num(l.qty)) + " t";
      return '<path d="M' + x1 + " " + y1 + " C" + mx + " " + y1 + " " + mx + " " + y2 + " " + x2 + " " + y2 + '" fill="none" stroke="' + col + '" stroke-opacity="0.55" stroke-width="' + sw.toFixed(1) + '"' + (w.badge === "red" ? ' stroke-dasharray="6 5"' : "") + "/>" +
        '<text x="' + mx + '" y="' + ((y1 + y2) / 2 - 7) + '" text-anchor="middle" font-size="12" fill="#1b2620" paint-order="stroke" stroke="#ffffff" stroke-width="4">' + e(label) + "</text>";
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

  /* ---------------- running total chart (SVG) ---------------- */
  function renderChart(r) {
    var e = U.esc, box = document.getElementById("simChart");
    document.getElementById("simCumHead").textContent = U.t("sim_cum", { n: r.tot.N });
    if (!state.links.length) { box.innerHTML = ""; return; }
    var vals = r.tot.cum.slice(), labels = vals.map(function (v, i) { return i === 0 ? U.t("sim_year0") : String(i); });
    if (r.tot.setup <= 0) { vals.shift(); labels.shift(); }
    var n = vals.length, W = 640, H = 290, padL = 16, padR = 16, padT = 34, padB = 40;
    var maxV = Math.max.apply(null, vals.concat([0])), minV = Math.min.apply(null, vals.concat([0]));
    if (maxV === minV) maxV = minV + 1;
    var Y = function (v) { return padT + (maxV - v) / (maxV - minV) * (H - padT - padB); };
    var slot = (W - padL - padR) / n, bw = slot * 0.62;
    var fs = n > 11 ? 9.5 : (n > 7 ? 10.5 : 12);
    var bars = vals.map(function (v, i) {
      var cx = padL + slot * (i + 0.5), y0 = Y(0), y1 = Y(v);
      var top = Math.min(y0, y1), h = Math.max(1, Math.abs(y1 - y0));
      var col = v >= 0 ? "#2e7d4f" : "#b3261e";
      var showLabel = n <= 8 || i === 0 || i === n - 1 || i % 2 === (n - 1) % 2;
      var ly = v >= 0 ? top - 7 : top + h + 14;
      return '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3" fill="' + col + '" fill-opacity="0.85"><title>' + e(labels[i] + ": " + money(v)) + "</title></rect>" +
        (showLabel ? '<text x="' + cx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="#1b2620">' + e(money(v)) + "</text>" : "") +
        '<text x="' + cx.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" font-size="11.5" fill="#56655c">' + e(labels[i]) + "</text>";
    }).join("");
    var zero = '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="#9fb5a7" stroke-width="1.25"/>';
    var axis = '<text x="' + (W - padR) + '" y="' + (H - 1) + '" text-anchor="end" font-size="10.5" fill="#56655c">' + e(U.t("sim_year", { n: "" }).trim()) + "</text>";
    box.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + e(U.t("sim_cum", { n: r.tot.N })) + '" style="width:100%;height:auto;font-family:inherit">' + zero + bars + axis + "</svg>";
  }

  /* ---------------- what matters most (SVG) ---------------- */
  function renderSens(r) {
    var e = U.esc, t = U.t, box = document.getElementById("simSens");
    if (!state.links.length) { box.innerHTML = ""; return; }
    var base = r.tot.npv, list = sensitivity(state), m = margin(state, r.tot);
    var mtxt = m.kind === "pct" ? t("sim_margin", { n: m.n, y: r.tot.N }) : (m.kind === "all" ? t("sim_margin_all") : t("sim_margin_none", { y: r.tot.N }));
    var svg = "";
    if (list.length) {
      var W = 640, rowH = 36, top = 34, labelW = 190, H = top + list.length * rowH + 8;
      var swing = Math.max.apply(null, list.map(function (x) { return Math.max(Math.abs(x.min - base), Math.abs(x.max - base)); }).concat([1]));
      var cx = labelW + (W - labelW) / 2, half = (W - labelW) / 2 - 70;
      var X = function (v) { return cx + (v - base) / swing * half; };
      var rows = list.map(function (x, i) {
        var y = top + i * rowH, h = 20, xa = X(x.min), xb = X(x.max);
        return '<text x="' + (labelW - 10) + '" y="' + (y + 14) + '" text-anchor="end" font-size="12.5" fill="#1b2620">' + e(t(x.key)) + "</text>" +
          '<rect x="' + Math.min(xa, cx).toFixed(1) + '" y="' + y + '" width="' + Math.max(1, cx - Math.min(xa, cx)).toFixed(1) + '" height="' + h + '" fill="#b3261e" fill-opacity="0.75" rx="2"/>' +
          '<rect x="' + cx.toFixed(1) + '" y="' + y + '" width="' + Math.max(1, Math.max(xb, cx) - cx).toFixed(1) + '" height="' + h + '" fill="#2e7d4f" fill-opacity="0.8" rx="2"/>' +
          '<text x="' + (Math.min(xa, cx) - 5).toFixed(1) + '" y="' + (y + 14) + '" text-anchor="end" font-size="10.5" fill="#56655c">' + e(money(x.min)) + "</text>" +
          '<text x="' + (Math.max(xb, cx) + 5).toFixed(1) + '" y="' + (y + 14) + '" font-size="10.5" fill="#56655c">' + e(money(x.max)) + "</text>";
      }).join("");
      var line = '<line x1="' + cx + '" x2="' + cx + '" y1="' + (top - 8) + '" y2="' + (H - 4) + '" stroke="#1b2620" stroke-width="1"/>' +
        '<text x="' + cx + '" y="' + (top - 14) + '" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1b2620">' + e(t("sim_now") + ": " + money(base)) + "</text>";
      svg = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + e(t("sim_sens")) + '" style="width:100%;height:auto;font-family:inherit">' + line + rows + "</svg>";
    }
    box.innerHTML = svg + '<p class="sim-margin ' + (m.kind === "none" ? "neg" : "pos") + '">' + e(mtxt) + "</p>";
  }

  /* ---------------- sources ---------------- */
  function noteHtml(n) {
    var e = U.esc, t = U.t;
    var kinds = { src: "sim_kind_src", calc: "sim_kind_calc", est: "sim_kind_est", rule: "sim_kind_rule" };
    var links = (n.src || []).map(function (id) {
      var s = SOURCES[id];
      return s ? '<a href="' + e(s.url) + '" target="_blank" rel="noopener">' + e(s.label) + "</a>" + (s.date ? ' <span class="muted">(' + e(s.date) + ")</span>" : "") : "";
    }).filter(Boolean).join(" · ");
    return '<li><span class="kind k-' + n.kind + '">' + e(t(kinds[n.kind])) + "</span><div>" + e(U.tr(n)) + (links ? '<div class="src-links">' + links + "</div>" : "") + "</div></li>";
  }
  function renderSources() {
    var e = U.esc, t = U.t, p = presetById(state.preset);
    var html = p
      ? "<h3>" + e(t("sim_sources_preset")) + ": " + e(U.tr(p)) + '</h3><ul class="note-list">' + p.notes.map(noteHtml).join("") + "</ul>"
      : '<p class="muted">' + e(t("sim_sources_own")) + "</p>";
    html += "<h3>" + e(t("sim_sources_global")) + '</h3><ul class="note-list">' + GLOBAL_NOTES.map(noteHtml).join("") + "</ul>";
    document.getElementById("simSources").innerHTML = html;
  }

  /* ---------------- saved scenarios & compare ---------------- */
  function renderSaved() {
    var e = U.esc, t = U.t, list = load(KEY_SAVED, []);
    var box = document.getElementById("simSaved");
    if (!list.length) { box.innerHTML = '<p class="muted" style="margin:0">' + e(t("sim_none_saved")) + "</p>"; renderCompare(); return; }
    box.innerHTML = '<ul class="saved-list">' + list.map(function (s) {
      return '<li><label class="row"><input type="checkbox" data-compare="' + e(s.id) + '"' + (compareIds.indexOf(s.id) >= 0 ? " checked" : "") + "> <b>" + e(s.name || "—") + "</b></label>" +
        '<span class="row"><button class="linkish" type="button" data-open="' + e(s.id) + '">' + e(t("sim_load")) + '</button><button class="linkish" type="button" data-del="' + e(s.id) + '">' + e(t("sim_delete")) + "</button></span></li>";
    }).join("") + '</ul><p class="muted small" style="margin:8px 0 0">' + e(t("sim_compare_hint")) + "</p>";
    renderCompare();
  }
  function renderCompare() {
    var e = U.esc, t = U.t, list = load(KEY_SAVED, []);
    var chosen = list.filter(function (s) { return compareIds.indexOf(s.id) >= 0; });
    var box = document.getElementById("simCompare");
    if (chosen.length < 2) { box.innerHTML = ""; return; }
    var results = chosen.map(function (s) { return calcAll(normState(copy(s.state))).tot; });
    var rowsDef = [
      [t("sim_total"), function (x) { return money(x.total); }],
      [t("sim_giver_gain"), function (x) { return money(x.giver); }],
      [t("sim_receiver_gain"), function (x) { return money(x.receiver); }],
      [t("sim_tonnes"), function (x) { return qty(x.U); }],
      [t("sim_co2"), function (x) { return qty(x.co2); }],
      [t("sim_trips"), function (x) { return qty(x.trips); }],
      [t("sim_payback"), function (x) { return payback(x.payback, x.N); }],
      [t("sim_npv_short"), function (x) { return money(x.npv) + " (" + x.N + ")"; }]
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
    renderChart(r);
    renderSens(r);
    renderNet();
    renderTable(r);
    store(KEY_CURRENT, state);
  }
  function refreshAll() {
    document.getElementById("simName").value = state.name || "";
    var sel = document.getElementById("simPreset");
    if (sel && state.preset) sel.value = state.preset;
    renderLinks();
    renderGlobal();
    renderSources();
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
        if (NUM_FIELDS.indexOf(k) >= 0) { l[k] = num(el.value); refreshResults(false); }
      }
    });
    root.addEventListener("change", function (ev) {
      var el = ev.target;
      if (el.dataset.link && el.dataset.key === "waste") {
        var l = findLink(el.dataset.link); if (!l) return;
        var d = defaultsFor(el.value);
        Object.keys(d).forEach(function (k) { if (k !== "qty" && k !== "dist") l[k] = d[k]; });
        l.waste = el.value; normLink(l);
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
        var wid = document.getElementById("simAddWaste").value, w = U.wasteById[wid];
        state.links.push(newLink(wid, exampleName(firstPart(U.tr(w, "src"))), exampleName(firstPart(U.tr(w, "users")))));
        renderLinks(); refreshResults(true); return;
      }
      if (el.dataset.remove) {
        state.links = state.links.filter(function (l) { return String(l.id) !== el.dataset.remove; });
        renderLinks(); refreshResults(true); return;
      }
      if (el.id === "simLoadPreset") {
        var p = presetById(document.getElementById("simPreset").value);
        if (p) { openMore = {}; state = presetState(p); refreshAll(); }
        return;
      }
      if (el.id === "simSuggest") {
        var did = document.getElementById("simDistrict").value;
        if (did) { openMore = {}; state = suggestState(did); refreshAll(); }
        return;
      }
      if (el.id === "simBlank") { openMore = {}; state = normState(blankState()); refreshAll(); return; }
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
        list.unshift({ id: "s" + Date.now(), name: state.name || t("sim_scenario"), state: copy(state) });
        var ok = store(KEY_SAVED, list.slice(0, 30));
        document.getElementById("simSaveMsg").textContent = t(ok ? "sim_saved_ok" : "sim_storage_off");
        renderSaved();
        return;
      }
      if (el.dataset.open) {
        var s = load(KEY_SAVED, []).filter(function (x) { return x.id === el.dataset.open; })[0];
        if (s) { openMore = {}; state = normState(copy(s.state)); refreshAll(); window.scrollTo(0, 0); }
        return;
      }
      if (el.dataset.del) {
        store(KEY_SAVED, load(KEY_SAVED, []).filter(function (x) { return x.id !== el.dataset.del; }));
        compareIds = compareIds.filter(function (x) { return x !== el.dataset.del; });
        renderSaved();
      }
    });
  }

  GWX.sim = { view: view, after: after, presets: PRESETS, calcAll: calcAll, calcLink: calcLink, normState: normState };
})();
