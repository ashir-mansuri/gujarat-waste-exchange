/* =====================================================================
   KachoMaal – Gujarat Waste Exchange
   PLACES DATA: regions, districts, municipal corporations, clusters
   ---------------------------------------------------------------------
   HOW TO EDIT (no coding needed):
   - Each place is one block between { and }.
   - "en" = English name, "gu" = Gujarati name.
   - "status": "check" means "needs checking"; change it to "ok" once you
     have confirmed the details against an official source.
   - "wastes" lists waste ids from data-wastes.js.
   - "industries" lists industry ids from the INDUSTRIES list below.
   - lat / lng = map position (town or estate centre, never a factory gate).
   Last checked: 2026-12-01
   ===================================================================== */

window.GWX = window.GWX || {};

GWX.checkedOn = "2026-12-01";

GWX.sources = {
  districts: { en: "List of districts of Gujarat (34 districts, incl. Vav-Tharad)", url: "https://en.wikipedia.org/wiki/List_of_districts_of_Gujarat" },
  corporations: { en: "Gujarat cabinet decision on 9 new municipal corporations (1 Jan 2025)", url: "https://deshgujarat.com/2025/01/01/gujarat-cabinet-approves-9-new-municipal-corporations-operational-with-immediate-effect/" },
  clusters: { en: "GIDC industrial estates", url: "https://gidc.gujarat.gov.in/" }
};

GWX.regions = [
  { id: "north",      en: "North Gujarat",   gu: "ઉત્તર ગુજરાત" },
  { id: "central",    en: "Central Gujarat", gu: "મધ્ય ગુજરાત" },
  { id: "south",      en: "South Gujarat",   gu: "દક્ષિણ ગુજરાત" },
  { id: "saurashtra", en: "Saurashtra",      gu: "સૌરાષ્ટ્ર" },
  { id: "kutch",      en: "Kutch",           gu: "કચ્છ" }
];

GWX.industries = {
  chem:        { en: "Chemicals",                     gu: "કેમિકલ" },
  pharma:      { en: "Pharmaceuticals",               gu: "ફાર્મા" },
  dyes:        { en: "Dyes and pigments",             gu: "ડાઈ અને પિગમેન્ટ" },
  textiles:    { en: "Textiles",                      gu: "ટેક્સટાઇલ" },
  engineering: { en: "Engineering",                   gu: "એન્જિનિયરિંગ" },
  forging:     { en: "Forging and foundry",           gu: "ફોર્જિંગ અને ફાઉન્ડ્રી" },
  auto:        { en: "Automobiles",                   gu: "ઓટોમોબાઇલ" },
  ceramics:    { en: "Ceramics",                      gu: "સિરામિક" },
  dairy:       { en: "Dairy",                         gu: "ડેરી" },
  agro:        { en: "Agriculture",                   gu: "ખેતી" },
  cotton:      { en: "Cotton ginning",                gu: "કપાસ જિનિંગ" },
  food:        { en: "Food processing",               gu: "ફૂડ પ્રોસેસિંગ" },
  spices:      { en: "Spices",                        gu: "મસાલા" },
  ports:       { en: "Ports and logistics",           gu: "બંદર અને લોજિસ્ટિક્સ" },
  cement:      { en: "Cement",                        gu: "સિમેન્ટ" },
  salt:        { en: "Salt",                          gu: "મીઠું" },
  refinery:    { en: "Refinery and petrochemicals",   gu: "રિફાઇનરી અને પેટ્રોકેમિકલ" },
  steel:       { en: "Steel",                         gu: "સ્ટીલ" },
  paper:       { en: "Paper",                         gu: "કાગળ" },
  diamonds:    { en: "Diamonds",                      gu: "હીરા" },
  brass:       { en: "Brass parts",                   gu: "પિત્તળના પાર્ટ્સ" },
  ship:        { en: "Ship recycling",                gu: "શિપ રિસાયક્લિંગ" },
  timber:      { en: "Timber",                        gu: "ટિમ્બર (લાકડું)" },
  power:       { en: "Power plants",                  gu: "પાવર પ્લાન્ટ" },
  fisheries:   { en: "Fisheries",                     gu: "મત્સ્યોદ્યોગ" },
  minerals:    { en: "Stone and minerals",            gu: "પથ્થર અને ખનિજ" },
  sugar:       { en: "Sugar",                         gu: "ખાંડ" },
  services:    { en: "Offices and IT",                gu: "ઓફિસ અને IT" },
  soda:        { en: "Soda ash and marine chemicals", gu: "સોડા એશ અને મરીન કેમિકલ" },
  oilgas:      { en: "Oil and gas",                   gu: "તેલ અને ગેસ" },
  plastics:    { en: "Plastics",                      gu: "પ્લાસ્ટિક" }
};

/* ---------------------------------------------------------------------
   ALL 34 DISTRICTS
   --------------------------------------------------------------------- */
GWX.districts = [
  // NORTH GUJARAT
  { id: "banaskantha", en: "Banaskantha", gu: "બનાસકાંઠા", hq_en: "Palanpur", hq_gu: "પાલનપુર", region: "north", lat: 24.1725, lng: 72.4381,
    industries: ["dairy", "agro", "minerals"], wastes: ["cattle-dung", "whey", "marble-slurry", "crop-residue"], status: "check" },
  { id: "vav-tharad", en: "Vav-Tharad", gu: "વાવ-થરાદ", hq_en: "Tharad", hq_gu: "થરાદ", region: "north", lat: 24.3960, lng: 71.6270,
    industries: ["agro", "dairy"], wastes: ["cattle-dung", "crop-residue", "castor-husk"], status: "check", note_en: "Newest district, formed from Banaskantha.", note_gu: "બનાસકાંઠામાંથી બનેલો સૌથી નવો જિલ્લો." },
  { id: "patan", en: "Patan", gu: "પાટણ", hq_en: "Patan", hq_gu: "પાટણ", region: "north", lat: 23.8493, lng: 72.1266,
    industries: ["agro"], wastes: ["castor-husk", "crop-residue", "cattle-dung"], status: "check" },
  { id: "mehsana", en: "Mehsana", gu: "મહેસાણા", hq_en: "Mehsana", hq_gu: "મહેસાણા", region: "north", lat: 23.5880, lng: 72.3693,
    industries: ["dairy", "spices", "auto", "oilgas", "engineering"], wastes: ["whey", "spice-waste", "ferrous-scrap", "used-oil"], status: "check" },
  { id: "sabarkantha", en: "Sabarkantha", gu: "સાબરકાંઠા", hq_en: "Himmatnagar", hq_gu: "હિંમતનગર", region: "north", lat: 23.5980, lng: 72.9660,
    industries: ["dairy", "agro", "ceramics"], wastes: ["whey", "cattle-dung", "ceramic-waste"], status: "check" },
  { id: "aravalli", en: "Aravalli", gu: "અરવલ્લી", hq_en: "Modasa", hq_gu: "મોડાસા", region: "north", lat: 23.4625, lng: 73.2986,
    industries: ["agro", "dairy"], wastes: ["cattle-dung", "crop-residue"], status: "check" },
  { id: "gandhinagar", en: "Gandhinagar", gu: "ગાંધીનગર", hq_en: "Gandhinagar", hq_gu: "ગાંધીનગર", region: "north", lat: 23.2156, lng: 72.6369,
    industries: ["services", "engineering"], wastes: ["e-waste", "cd-waste", "msw-dry"], status: "check" },

  // CENTRAL GUJARAT
  { id: "ahmedabad", en: "Ahmedabad", gu: "અમદાવાદ", hq_en: "Ahmedabad", hq_gu: "અમદાવાદ", region: "central", lat: 23.0225, lng: 72.5714,
    industries: ["chem", "engineering", "textiles", "auto", "pharma"], wastes: ["spent-solvents", "etp-sludge", "textile-cuttings", "ferrous-scrap", "plastic-packaging", "cd-waste"], status: "check" },
  { id: "anand", en: "Anand", gu: "આણંદ", hq_en: "Anand", hq_gu: "આણંદ", region: "central", lat: 22.5645, lng: 72.9289,
    industries: ["dairy", "agro", "food", "engineering"], wastes: ["whey", "cattle-dung", "fruit-veg-waste"], status: "check" },
  { id: "kheda", en: "Kheda", gu: "ખેડા", hq_en: "Nadiad", hq_gu: "નડિયાદ", region: "central", lat: 22.6916, lng: 72.8634,
    industries: ["dairy", "agro", "engineering"], wastes: ["cattle-dung", "crop-residue", "whey"], status: "check" },
  { id: "vadodara", en: "Vadodara", gu: "વડોદરા", hq_en: "Vadodara", hq_gu: "વડોદરા", region: "central", lat: 22.3072, lng: 73.1812,
    industries: ["chem", "refinery", "engineering", "pharma"], wastes: ["spent-solvents", "etp-sludge", "gypsum", "spent-catalyst", "ferrous-scrap"], status: "check" },
  { id: "panchmahal", en: "Panchmahal", gu: "પંચમહાલ", hq_en: "Godhra", hq_gu: "ગોધરા", region: "central", lat: 22.7788, lng: 73.6143,
    industries: ["auto", "engineering", "agro"], wastes: ["ferrous-scrap", "used-oil", "plastic-packaging", "crop-residue"], status: "check" },
  { id: "dahod", en: "Dahod", gu: "દાહોદ", hq_en: "Dahod", hq_gu: "દાહોદ", region: "central", lat: 22.8350, lng: 74.2550,
    industries: ["agro"], wastes: ["crop-residue", "cattle-dung"], status: "check" },
  { id: "mahisagar", en: "Mahisagar", gu: "મહીસાગર", hq_en: "Lunawada", hq_gu: "લુણાવાડા", region: "central", lat: 23.1280, lng: 73.6100,
    industries: ["agro"], wastes: ["crop-residue", "cattle-dung"], status: "check" },
  { id: "chhota-udepur", en: "Chhota Udepur", gu: "છોટા ઉદેપુર", hq_en: "Chhota Udepur", hq_gu: "છોટા ઉદેપુર", region: "central", lat: 22.3046, lng: 74.0123,
    industries: ["agro", "minerals"], wastes: ["crop-residue", "cattle-dung"], status: "check" },

  // SOUTH GUJARAT
  { id: "bharuch", en: "Bharuch", gu: "ભરૂચ", hq_en: "Bharuch", hq_gu: "ભરૂચ", region: "south", lat: 21.7051, lng: 72.9959, pilot: true,
    industries: ["chem", "pharma", "dyes", "ports", "agro", "engineering"],
    wastes: ["spent-solvents", "spent-acids", "etp-sludge", "distillation-residue", "spent-catalyst", "chem-drums", "gypsum", "banana-stems", "cotton-stalks", "waste-heat", "treated-water"], status: "check" },
  { id: "narmada", en: "Narmada", gu: "નર્મદા", hq_en: "Rajpipla", hq_gu: "રાજપીપળા", region: "south", lat: 21.8700, lng: 73.5030,
    industries: ["agro", "sugar"], wastes: ["banana-stems", "bagasse", "crop-residue"], status: "check" },
  { id: "surat", en: "Surat", gu: "સુરત", hq_en: "Surat", hq_gu: "સુરત", region: "south", lat: 21.1702, lng: 72.8311,
    industries: ["textiles", "diamonds", "chem", "steel", "ports", "sugar"],
    wastes: ["textile-cuttings", "yarn-waste", "dyeing-sludge", "etp-sludge", "ferrous-scrap", "steel-slag", "bagasse", "plastic-packaging"], status: "check" },
  { id: "tapi", en: "Tapi", gu: "તાપી", hq_en: "Vyara", hq_gu: "વ્યારા", region: "south", lat: 21.1100, lng: 73.3930,
    industries: ["sugar", "paper", "power", "agro"], wastes: ["bagasse", "lime-sludge", "fly-ash", "crop-residue"], status: "check", note_en: "Ukai thermal power station is a large source of fly ash.", note_gu: "ઉકાઈ થર્મલ પાવર સ્ટેશન ફ્લાય એશનો મોટો સ્રોત છે." },
  { id: "navsari", en: "Navsari", gu: "નવસારી", hq_en: "Navsari", hq_gu: "નવસારી", region: "south", lat: 20.9467, lng: 72.9520,
    industries: ["agro", "sugar", "diamonds", "fisheries"], wastes: ["mango-waste", "bagasse", "fish-waste"], status: "check" },
  { id: "valsad", en: "Valsad", gu: "વલસાડ", hq_en: "Valsad", hq_gu: "વલસાડ", region: "south", lat: 20.5992, lng: 72.9342,
    industries: ["chem", "paper", "pharma", "agro"], wastes: ["spent-solvents", "etp-sludge", "plastic-packaging", "mango-waste"], status: "check" },
  { id: "dang", en: "Dang", gu: "ડાંગ", hq_en: "Ahwa", hq_gu: "આહવા", region: "south", lat: 20.7570, lng: 73.6860,
    industries: ["agro"], wastes: ["crop-residue", "cattle-dung"], status: "check" },

  // SAURASHTRA
  { id: "rajkot", en: "Rajkot", gu: "રાજકોટ", hq_en: "Rajkot", hq_gu: "રાજકોટ", region: "saurashtra", lat: 22.3039, lng: 70.8022,
    industries: ["engineering", "forging", "auto", "agro", "food"], wastes: ["ferrous-scrap", "foundry-sand", "used-oil", "groundnut-shells", "oil-cake"], status: "check" },
  { id: "morbi", en: "Morbi", gu: "મોરબી", hq_en: "Morbi", hq_gu: "મોરબી", region: "saurashtra", lat: 22.8173, lng: 70.8370,
    industries: ["ceramics", "paper", "plastics"], wastes: ["ceramic-waste", "cartons-pallets", "plastic-packaging"], status: "check" },
  { id: "jamnagar", en: "Jamnagar", gu: "જામનગર", hq_en: "Jamnagar", hq_gu: "જામનગર", region: "saurashtra", lat: 22.4707, lng: 70.0577,
    industries: ["refinery", "brass", "salt"], wastes: ["nonferrous-scrap", "spent-catalyst", "used-oil", "waste-heat"], status: "check" },
  { id: "devbhumi-dwarka", en: "Devbhumi Dwarka", gu: "દેવભૂમિ દ્વારકા", hq_en: "Khambhalia", hq_gu: "ખંભાળિયા", region: "saurashtra", lat: 22.2050, lng: 69.6550,
    industries: ["soda", "salt", "fisheries"], wastes: ["salt-bitterns", "fish-waste"], status: "check" },
  { id: "porbandar", en: "Porbandar", gu: "પોરબંદર", hq_en: "Porbandar", hq_gu: "પોરબંદર", region: "saurashtra", lat: 21.6417, lng: 69.6293,
    industries: ["cement", "soda", "fisheries"], wastes: ["fish-waste", "salt-bitterns"], status: "check" },
  { id: "junagadh", en: "Junagadh", gu: "જૂનાગઢ", hq_en: "Junagadh", hq_gu: "જૂનાગઢ", region: "saurashtra", lat: 21.5222, lng: 70.4579,
    industries: ["agro", "food"], wastes: ["groundnut-shells", "mango-waste", "oil-cake"], status: "check" },
  { id: "gir-somnath", en: "Gir Somnath", gu: "ગીર સોમનાથ", hq_en: "Veraval", hq_gu: "વેરાવળ", region: "saurashtra", lat: 20.9070, lng: 70.3670,
    industries: ["fisheries", "cement", "soda", "agro"], wastes: ["fish-waste", "mango-waste", "salt-bitterns"], status: "check" },
  { id: "amreli", en: "Amreli", gu: "અમરેલી", hq_en: "Amreli", hq_gu: "અમરેલી", region: "saurashtra", lat: 21.6032, lng: 71.2221,
    industries: ["agro", "cotton", "ports", "cement"], wastes: ["cotton-stalks", "groundnut-shells", "ginning-waste"], status: "check" },
  { id: "bhavnagar", en: "Bhavnagar", gu: "ભાવનગર", hq_en: "Bhavnagar", hq_gu: "ભાવનગર", region: "saurashtra", lat: 21.7645, lng: 72.1519,
    industries: ["ship", "salt", "plastics", "agro"], wastes: ["ferrous-scrap", "ship-items", "asbestos", "nonferrous-scrap", "salt-bitterns"], status: "check" },
  { id: "botad", en: "Botad", gu: "બોટાદ", hq_en: "Botad", hq_gu: "બોટાદ", region: "saurashtra", lat: 22.1693, lng: 71.6680,
    industries: ["cotton", "agro"], wastes: ["cotton-stalks", "ginning-waste"], status: "check" },
  { id: "surendranagar", en: "Surendranagar", gu: "સુરેન્દ્રનગર", hq_en: "Surendranagar", hq_gu: "સુરેન્દ્રનગર", region: "saurashtra", lat: 22.7271, lng: 71.6486,
    industries: ["ceramics", "cotton", "salt"], wastes: ["ceramic-waste", "ginning-waste", "cotton-stalks", "salt-bitterns"], status: "check" },

  // KUTCH
  { id: "kutch", en: "Kutch", gu: "કચ્છ", hq_en: "Bhuj", hq_gu: "ભુજ", region: "kutch", lat: 23.2420, lng: 69.6669,
    industries: ["ports", "salt", "cement", "power", "timber", "steel"], wastes: ["fly-ash", "salt-bitterns", "sawdust", "wood-offcuts", "ferrous-scrap"], status: "check" }
];

/* ---------------------------------------------------------------------
   ALL 17 MUNICIPAL CORPORATIONS
   "isNew": true = upgraded from municipality on 1 Jan 2025
   --------------------------------------------------------------------- */
GWX.corporations = [
  { id: "ahmedabad-city",     en: "Ahmedabad",     gu: "અમદાવાદ",     district: "ahmedabad",     lat: 23.0225, lng: 72.5714, status: "check" },
  { id: "surat-city",         en: "Surat",         gu: "સુરત",         district: "surat",         lat: 21.1702, lng: 72.8311, status: "check" },
  { id: "vadodara-city",      en: "Vadodara",      gu: "વડોદરા",       district: "vadodara",      lat: 22.3072, lng: 73.1812, status: "check" },
  { id: "rajkot-city",        en: "Rajkot",        gu: "રાજકોટ",       district: "rajkot",        lat: 22.3039, lng: 70.8022, status: "check" },
  { id: "bhavnagar-city",     en: "Bhavnagar",     gu: "ભાવનગર",       district: "bhavnagar",     lat: 21.7645, lng: 72.1519, status: "check" },
  { id: "jamnagar-city",      en: "Jamnagar",      gu: "જામનગર",       district: "jamnagar",      lat: 22.4707, lng: 70.0577, status: "check" },
  { id: "junagadh-city",      en: "Junagadh",      gu: "જૂનાગઢ",       district: "junagadh",      lat: 21.5222, lng: 70.4579, status: "check" },
  { id: "gandhinagar-city",   en: "Gandhinagar",   gu: "ગાંધીનગર",     district: "gandhinagar",   lat: 23.2156, lng: 72.6369, status: "check" },
  { id: "navsari-city",       en: "Navsari",       gu: "નવસારી",       district: "navsari",       lat: 20.9467, lng: 72.9520, status: "check", isNew: true },
  { id: "gandhidham-city",    en: "Gandhidham",    gu: "ગાંધીધામ",     district: "kutch",         lat: 23.0753, lng: 70.1337, status: "check", isNew: true },
  { id: "morbi-city",         en: "Morbi",         gu: "મોરબી",        district: "morbi",         lat: 22.8173, lng: 70.8370, status: "check", isNew: true },
  { id: "vapi-city",          en: "Vapi",          gu: "વાપી",         district: "valsad",        lat: 20.3893, lng: 72.9106, status: "check", isNew: true },
  { id: "anand-city",         en: "Anand",         gu: "આણંદ",         district: "anand",         lat: 22.5645, lng: 72.9289, status: "check", isNew: true },
  { id: "nadiad-city",        en: "Nadiad",        gu: "નડિયાદ",       district: "kheda",         lat: 22.6916, lng: 72.8634, status: "check", isNew: true },
  { id: "mehsana-city",       en: "Mehsana",       gu: "મહેસાણા",      district: "mehsana",       lat: 23.5880, lng: 72.3693, status: "check", isNew: true },
  { id: "porbandar-city",     en: "Porbandar",     gu: "પોરબંદર",      district: "porbandar",     lat: 21.6417, lng: 69.6293, status: "check", isNew: true },
  { id: "surendranagar-city", en: "Surendranagar", gu: "સુરેન્દ્રનગર", district: "surendranagar", lat: 22.7271, lng: 71.6486, status: "check", isNew: true }
];

/* Every city produces these urban waste streams */
GWX.cityWastes = ["msw-wet", "msw-dry", "cd-waste", "e-waste", "batteries", "waste-tyres", "biomedical", "treated-water"];

/* ---------------------------------------------------------------------
   KEY INDUSTRIAL CLUSTERS AND ZONES (starter list)
   type: gidc | zone | port | yard | market
   The full list of GIDC estates is added in Stage 3.
   --------------------------------------------------------------------- */
GWX.clusters = [
  // Bharuch district (pilot)
  { id: "ankleshwar", en: "Ankleshwar GIDC", gu: "અંકલેશ્વર GIDC", type: "gidc", district: "bharuch", lat: 21.6150, lng: 73.0200,
    industries: ["chem", "pharma", "dyes"], wastes: ["spent-solvents", "spent-acids", "etp-sludge", "distillation-residue", "chem-drums"], status: "check" },
  { id: "panoli", en: "Panoli GIDC", gu: "પાનોલી GIDC", type: "gidc", district: "bharuch", lat: 21.5450, lng: 73.0250,
    industries: ["chem", "pharma"], wastes: ["spent-solvents", "etp-sludge", "chem-drums"], status: "check" },
  { id: "jhagadia", en: "Jhagadia GIDC", gu: "ઝઘડિયા GIDC", type: "gidc", district: "bharuch", lat: 21.7000, lng: 73.1300,
    industries: ["chem", "engineering"], wastes: ["spent-acids", "etp-sludge", "waste-heat"], status: "check" },
  { id: "dahej", en: "Dahej PCPIR and SEZ", gu: "દહેજ PCPIR અને SEZ", type: "zone", district: "bharuch", lat: 21.7000, lng: 72.5700,
    industries: ["chem", "refinery", "ports"], wastes: ["spent-acids", "gypsum", "spent-catalyst", "waste-heat", "surplus-steam", "treated-water"], status: "check" },
  { id: "vilayat", en: "Vilayat GIDC", gu: "વિલાયત GIDC", type: "gidc", district: "bharuch", lat: 21.7900, lng: 72.8700,
    industries: ["chem"], wastes: ["spent-acids", "gypsum", "etp-sludge"], status: "check" },
  { id: "jambusar", en: "Jambusar Bulk Drug Park", gu: "જંબુસર બલ્ક ડ્રગ પાર્ક", type: "zone", district: "bharuch", lat: 22.0500, lng: 72.8000,
    industries: ["pharma"], wastes: ["spent-solvents", "distillation-residue", "chem-drums"], status: "check" },

  // South Gujarat
  { id: "vapi", en: "Vapi GIDC", gu: "વાપી GIDC", type: "gidc", district: "valsad", lat: 20.3750, lng: 72.9250,
    industries: ["chem", "paper", "pharma"], wastes: ["spent-solvents", "etp-sludge", "plastic-packaging", "lime-sludge"], status: "check" },
  { id: "sachin", en: "Sachin GIDC", gu: "સચિન GIDC", type: "gidc", district: "surat", lat: 21.0850, lng: 72.8700,
    industries: ["chem", "textiles"], wastes: ["dyeing-sludge", "etp-sludge", "spent-solvents"], status: "check" },
  { id: "hazira", en: "Hazira industrial area and port", gu: "હજીરા ઔદ્યોગિક વિસ્તાર અને બંદર", type: "zone", district: "surat", lat: 21.1150, lng: 72.6400,
    industries: ["steel", "refinery", "ports"], wastes: ["steel-slag", "ferrous-scrap", "waste-heat", "used-oil"], status: "check" },
  { id: "surat-textile", en: "Surat textile and diamond belt", gu: "સુરત ટેક્સટાઇલ અને હીરા વિસ્તાર", type: "zone", district: "surat", lat: 21.1900, lng: 72.8400,
    industries: ["textiles", "diamonds"], wastes: ["textile-cuttings", "yarn-waste", "dyeing-sludge", "cartons-pallets"], status: "check" },

  // Central Gujarat
  { id: "vatva", en: "Vatva GIDC", gu: "વટવા GIDC", type: "gidc", district: "ahmedabad", lat: 22.9600, lng: 72.6400,
    industries: ["chem", "engineering"], wastes: ["spent-solvents", "etp-sludge", "chem-drums", "ferrous-scrap"], status: "check" },
  { id: "naroda", en: "Naroda GIDC", gu: "નરોડા GIDC", type: "gidc", district: "ahmedabad", lat: 23.0850, lng: 72.6600,
    industries: ["chem", "engineering"], wastes: ["spent-solvents", "etp-sludge", "ferrous-scrap"], status: "check" },
  { id: "odhav", en: "Odhav GIDC", gu: "ઓઢવ GIDC", type: "gidc", district: "ahmedabad", lat: 23.0250, lng: 72.6650,
    industries: ["engineering"], wastes: ["ferrous-scrap", "used-oil", "cartons-pallets"], status: "check" },
  { id: "sanand", en: "Sanand GIDC", gu: "સાણંદ GIDC", type: "gidc", district: "ahmedabad", lat: 22.9900, lng: 72.3700,
    industries: ["auto", "engineering"], wastes: ["ferrous-scrap", "used-oil", "plastic-packaging", "cartons-pallets"], status: "check" },
  { id: "dholera", en: "Dholera SIR", gu: "ધોલેરા SIR", type: "zone", district: "ahmedabad", lat: 22.2500, lng: 72.1900,
    industries: ["engineering"], wastes: ["cd-waste"], status: "check" },
  { id: "nandesari", en: "Nandesari GIDC", gu: "નંદેસરી GIDC", type: "gidc", district: "vadodara", lat: 22.4100, lng: 73.1000,
    industries: ["chem"], wastes: ["spent-solvents", "spent-acids", "etp-sludge"], status: "check" },
  { id: "halol", en: "Halol GIDC", gu: "હાલોલ GIDC", type: "gidc", district: "panchmahal", lat: 22.5050, lng: 73.4700,
    industries: ["auto", "engineering"], wastes: ["ferrous-scrap", "used-oil", "plastic-packaging"], status: "check" },
  { id: "anand-dairy", en: "Anand dairy cluster", gu: "આણંદ ડેરી ક્લસ્ટર", type: "zone", district: "anand", lat: 22.5550, lng: 72.9550,
    industries: ["dairy", "food"], wastes: ["whey", "cattle-dung"], status: "check" },

  // North Gujarat
  { id: "becharaji", en: "Becharaji–Mandal auto cluster", gu: "બેચરાજી–માંડલ ઓટો ક્લસ્ટર", type: "zone", district: "mehsana", lat: 23.4500, lng: 72.0500,
    industries: ["auto"], wastes: ["ferrous-scrap", "used-oil", "plastic-packaging"], status: "check" },
  { id: "unjha", en: "Unjha APMC (spices)", gu: "ઊંઝા APMC (મસાલા)", type: "market", district: "mehsana", lat: 23.8050, lng: 72.3950,
    industries: ["spices", "agro"], wastes: ["spice-waste", "crop-residue"], status: "check" },
  { id: "palanpur-dairy", en: "Palanpur dairy cluster", gu: "પાલનપુર ડેરી ક્લસ્ટર", type: "zone", district: "banaskantha", lat: 24.1700, lng: 72.4300,
    industries: ["dairy"], wastes: ["whey", "cattle-dung"], status: "check" },

  // Saurashtra
  { id: "morbi-ceramic", en: "Morbi ceramic cluster", gu: "મોરબી સિરામિક ક્લસ્ટર", type: "zone", district: "morbi", lat: 22.8300, lng: 70.8500,
    industries: ["ceramics"], wastes: ["ceramic-waste", "cartons-pallets", "plastic-packaging"], status: "check" },
  { id: "thangadh", en: "Thangadh ceramic cluster", gu: "થાનગઢ સિરામિક ક્લસ્ટર", type: "zone", district: "surendranagar", lat: 22.5700, lng: 71.1900,
    industries: ["ceramics"], wastes: ["ceramic-waste"], status: "check" },
  { id: "rajkot-engineering", en: "Rajkot engineering belt (Aji, Metoda, Shapar)", gu: "રાજકોટ એન્જિનિયરિંગ વિસ્તાર (આજી, મેટોડા, શાપર)", type: "zone", district: "rajkot", lat: 22.2500, lng: 70.7800,
    industries: ["engineering", "forging", "auto"], wastes: ["ferrous-scrap", "foundry-sand", "used-oil"], status: "check" },
  { id: "jamnagar-brass", en: "Jamnagar brass cluster", gu: "જામનગર પિત્તળ ક્લસ્ટર", type: "zone", district: "jamnagar", lat: 22.4450, lng: 70.0300,
    industries: ["brass"], wastes: ["nonferrous-scrap", "used-oil"], status: "check" },
  { id: "jamnagar-refinery", en: "Jamnagar refinery area", gu: "જામનગર રિફાઇનરી વિસ્તાર", type: "zone", district: "jamnagar", lat: 22.3500, lng: 69.8600,
    industries: ["refinery", "ports"], wastes: ["spent-catalyst", "waste-heat", "surplus-steam"], status: "check" },
  { id: "alang", en: "Alang–Sosiya ship recycling yard", gu: "અલંગ–સોસિયા શિપ રિસાયક્લિંગ યાર્ડ", type: "yard", district: "bhavnagar", lat: 21.4050, lng: 72.1900,
    industries: ["ship"], wastes: ["ferrous-scrap", "ship-items", "nonferrous-scrap", "asbestos", "used-oil"], status: "check" },
  { id: "pipavav", en: "Pipavav port", gu: "પીપાવાવ બંદર", type: "port", district: "amreli", lat: 20.9200, lng: 71.5100,
    industries: ["ports"], wastes: ["cartons-pallets", "wood-offcuts"], status: "check" },

  // Kutch
  { id: "kandla", en: "Deendayal Port (Kandla) and Gandhidham", gu: "દીનદયાળ બંદર (કંડલા) અને ગાંધીધામ", type: "port", district: "kutch", lat: 23.0300, lng: 70.2150,
    industries: ["ports", "timber", "salt"], wastes: ["sawdust", "wood-offcuts", "cartons-pallets", "salt-bitterns"], status: "check" },
  { id: "mundra", en: "Mundra port and SEZ", gu: "મુંદ્રા બંદર અને SEZ", type: "port", district: "kutch", lat: 22.7450, lng: 69.7050,
    industries: ["ports", "power"], wastes: ["fly-ash", "cartons-pallets", "used-oil"], status: "check" }
];
