/* =====================================================================
   KachoMaal – Gujarat Waste Exchange
   SETTINGS AND ALL WEBSITE TEXT (English + Gujarati)
   ---------------------------------------------------------------------
   HOW TO EDIT (no coding needed):
   - To change the brand name, edit CONFIG below. It updates everywhere.
   - Every text has an English line (en) and a Gujarati line (gu).
   - Keep the quotes " " around each text. {brand}, {n}, {t} and {d} are
     filled in automatically – leave them as they are.
   ===================================================================== */

window.GWX = window.GWX || {};

GWX.config = {
  brand:    { en: "KachoMaal", gu: "કાચોમાલ" },
  subtitle: { en: "Gujarat Waste Exchange", gu: "ગુજરાત વેસ્ટ એક્સચેન્જ" },
  tagline:  { en: "Not waste, raw material", gu: "કચરો નહીં, કાચો માલ" },
  creator:  "Ashir Mansuri",
  creatorLink: "https://github.com/ashir-mansuri",
  defaultLanguage: "en",
  pilotDistrict: "bharuch",
  mapCentre: [22.7, 71.4],
  mapZoom: 7
};

GWX.text = {
  /* ---------- Menu ---------- */
  nav_home:     { en: "Home",             gu: "હોમ" },
  nav_map:      { en: "Map",              gu: "નકશો" },
  nav_places:   { en: "Places",           gu: "સ્થળો" },
  nav_library:  { en: "Waste library",    gu: "કચરા લાઇબ્રેરી" },
  nav_rules:    { en: "Rules & safety",   gu: "નિયમો અને સલામતી" },
  nav_plan:     { en: "Our plan",         gu: "અમારી યોજના" },
  nav_about:    { en: "About",            gu: "અમારા વિશે" },
  lang_switch:  { en: "ગુજરાતી",          gu: "English" },
  lang_switch_label: { en: "Switch to Gujarati", gu: "અંગ્રેજીમાં જુઓ" },
  skip:         { en: "Skip to content",  gu: "સીધા સામગ્રી પર જાઓ" },

  /* ---------- Home ---------- */
  hero_title:   { en: "Waste is raw material in the wrong place.", gu: "કચરો એટલે ખોટી જગ્યાએ પડેલો કાચો માલ." },
  hero_text:    { en: "See what waste each district, city and industrial estate in Gujarat produces, who can use it, and whether the exchange is legal.",
                  gu: "ગુજરાતના દરેક જિલ્લા, શહેર અને ઔદ્યોગિક વસાહતમાં કયો કચરો નીકળે છે, તેને કોણ વાપરી શકે, અને તેની આપ-લે કાયદેસર છે કે નહીં – તે અહીં જુઓ." },
  search_ph:    { en: "What waste do you have? e.g. fly ash, whey, solvents", gu: "તમારી પાસે કયો કચરો છે? દા.ત. ફ્લાય એશ, વ્હે, સોલ્વન્ટ" },
  search_label: { en: "Search waste types and places", gu: "કચરાના પ્રકાર અને સ્થળો શોધો" },
  search_btn:   { en: "Search", gu: "શોધો" },
  search_title: { en: "Search results", gu: "શોધ પરિણામો" },
  search_for:   { en: "Results for", gu: "આ માટેનાં પરિણામો:" },
  search_none:  { en: "Nothing found. Try another word, in English or Gujarati.", gu: "કંઈ મળ્યું નહીં. અંગ્રેજી કે ગુજરાતીમાં બીજો શબ્દ અજમાવો." },
  search_wastes:{ en: "Waste types", gu: "કચરાના પ્રકાર" },
  search_places:{ en: "Places", gu: "સ્થળો" },
  stat_districts:{ en: "Districts", gu: "જિલ્લા" },
  stat_corps:   { en: "Municipal corporations", gu: "મહાનગરપાલિકા" },
  stat_clusters:{ en: "Industrial clusters mapped", gu: "નકશા પરનાં ઔદ્યોગિક ક્લસ્ટર" },
  stat_wastes:  { en: "Waste types in the library", gu: "લાઇબ્રેરીમાં કચરાના પ્રકાર" },
  pilot_title:  { en: "Pilot: Bharuch district", gu: "પાયલોટ: ભરૂચ જિલ્લો" },
  pilot_text:   { en: "Ankleshwar, Panoli, Jhagadia, Dahej, Vilayat and Jambusar. Listings open here first.",
                  gu: "અંકલેશ્વર, પાનોલી, ઝઘડિયા, દહેજ, વિલાયત અને જંબુસર. લિસ્ટિંગ સૌપ્રથમ અહીં શરૂ થશે." },
  pilot_btn:    { en: "Open Bharuch", gu: "ભરૂચ ખોલો" },
  listings_soon:{ en: "Coming soon: post the waste you have or the material you need, and get matched.",
                  gu: "ટૂંક સમયમાં: તમારી પાસેનો કચરો કે તમને જોઈતો કાચો માલ મૂકો, અને યોગ્ય ભાગીદાર મેળવો." },
  home_badges:  { en: "Every waste type carries a badge", gu: "દરેક કચરાના પ્રકારને એક બેજ છે" },
  home_regions: { en: "Explore by region", gu: "પ્રદેશ પ્રમાણે જુઓ" },
  home_cats:    { en: "Browse waste by category", gu: "શ્રેણી પ્રમાણે કચરો જુઓ" },
  n_districts:  { en: "{n} districts", gu: "{n} જિલ્લા" },
  n_types:      { en: "{n} types", gu: "{n} પ્રકાર" },
  n_districts_one: { en: "1 district", gu: "1 જિલ્લો" },
  n_types_one:  { en: "1 type", gu: "1 પ્રકાર" },
  see_all:      { en: "See all", gu: "બધું જુઓ" },

  /* ---------- Badges ---------- */
  badge_green:      { en: "Free to exchange", gu: "મુક્ત આપ-લે" },
  badge_amber:      { en: "Authorised users only", gu: "માત્ર અધિકૃત વપરાશકર્તા" },
  badge_red:        { en: "Not exchangeable", gu: "આપ-લે નહીં" },
  badge_green_desc: { en: "Non-hazardous. Anyone who can use it may take it.", gu: "બિન-જોખમી. જે વાપરી શકે તે લઈ શકે." },
  badge_amber_desc: { en: "Hazardous or under an EPR scheme. Only GPCB-authorised or registered users, with the official paperwork (XGN).",
                      gu: "જોખમી અથવા EPR હેઠળ. માત્ર GPCB-અધિકૃત કે નોંધાયેલા વપરાશકર્તા, સત્તાવાર કાગળો (XGN) સાથે." },
  badge_red_desc:   { en: "Must go to an authorised treatment or disposal facility. Shown for information only.",
                      gu: "અધિકૃત ટ્રીટમેન્ટ કે નિકાલ સુવિધામાં જ જવું જોઈએ. માત્ર માહિતી માટે બતાવ્યું છે." },

  /* ---------- Map ---------- */
  map_title:       { en: "Map of Gujarat", gu: "ગુજરાતનો નકશો" },
  map_intro:       { en: "District headquarters, municipal corporations and key industrial clusters. Tap a marker to open its page.",
                     gu: "જિલ્લા મુખ્ય મથક, મહાનગરપાલિકા અને મુખ્ય ઔદ્યોગિક ક્લસ્ટર. પાનું ખોલવા નિશાન પર ટેપ કરો." },
  map_show:        { en: "Show on map", gu: "નકશા પર બતાવો" },
  layer_districts: { en: "District headquarters", gu: "જિલ્લા મુખ્ય મથક" },
  layer_corps:     { en: "Municipal corporations", gu: "મહાનગરપાલિકા" },
  layer_clusters:  { en: "Industrial clusters and zones", gu: "ઔદ્યોગિક ક્લસ્ટર અને ઝોન" },
  map_offline:     { en: "The map needs an internet connection to load. Here is the list of places instead.",
                     gu: "નકશો લોડ કરવા ઇન્ટરનેટ જોઈએ. તેના બદલે સ્થળોની યાદી નીચે છે." },
  map_note:        { en: "Markers show town or estate centres, never a factory's exact location.",
                     gu: "નિશાન શહેર કે વસાહતનું કેન્દ્ર બતાવે છે, ક્યારેય ફેક્ટરીનું ચોક્કસ સ્થાન નહીં." },
  open:            { en: "Open", gu: "ખોલો" },

  /* ---------- Places ---------- */
  places_title:    { en: "All places", gu: "બધાં સ્થળો" },
  places_intro:    { en: "All 34 districts, all 17 municipal corporations and the first set of industrial clusters. Taluka, municipality and full GIDC estate lists are being added.",
                     gu: "બધા 34 જિલ્લા, બધી 17 મહાનગરપાલિકા અને ઔદ્યોગિક ક્લસ્ટરનો પહેલો સેટ. તાલુકા, નગરપાલિકા અને GIDC વસાહતોની પૂરી યાદી ઉમેરાઈ રહી છે." },
  places_districts:{ en: "Districts by region", gu: "પ્રદેશ પ્રમાણે જિલ્લા" },
  places_corps:    { en: "Municipal corporations", gu: "મહાનગરપાલિકા" },
  places_clusters: { en: "Industrial clusters and zones", gu: "ઔદ્યોગિક ક્લસ્ટર અને ઝોન" },
  new_corp:        { en: "New in 2025", gu: "2025માં નવી" },
  hq:              { en: "Headquarters", gu: "મુખ્ય મથક" },
  region:          { en: "Region", gu: "પ્રદેશ" },
  district:        { en: "District", gu: "જિલ્લો" },
  type:            { en: "Type", gu: "પ્રકાર" },
  industries:      { en: "Main industries", gu: "મુખ્ય ઉદ્યોગો" },
  typical_waste:   { en: "Typical waste", gu: "સામાન્ય રીતે નીકળતો કચરો" },
  in_district:     { en: "Cities, clusters and zones in this district", gu: "આ જિલ્લાનાં શહેરો, ક્લસ્ટર અને ઝોન" },
  talukas_soon:    { en: "Taluka and municipality details are being added.", gu: "તાલુકા અને નગરપાલિકાની વિગતો ઉમેરાઈ રહી છે." },
  pilot_tag:       { en: "Pilot district", gu: "પાયલોટ જિલ્લો" },
  type_corp:       { en: "Municipal corporation", gu: "મહાનગરપાલિકા" },
  type_gidc:       { en: "GIDC industrial estate", gu: "GIDC ઔદ્યોગિક વસાહત" },
  type_zone:       { en: "Industrial zone or cluster", gu: "ઔદ્યોગિક ઝોન કે ક્લસ્ટર" },
  type_port:       { en: "Port area", gu: "બંદર વિસ્તાર" },
  type_yard:       { en: "Ship recycling yard", gu: "શિપ રિસાયક્લિંગ યાર્ડ" },
  type_market:     { en: "Market (APMC)", gu: "બજાર (APMC)" },
  city_waste:      { en: "Urban waste streams", gu: "શહેરી કચરાના પ્રવાહ" },
  district_waste:  { en: "Waste from industries in the district", gu: "જિલ્લાના ઉદ્યોગોમાંથી નીકળતો કચરો" },
  on_map:          { en: "See on map", gu: "નકશા પર જુઓ" },

  /* ---------- Data quality ---------- */
  status_check:    { en: "Needs checking", gu: "ચકાસણી બાકી" },
  status_ok:       { en: "Verified", gu: "ચકાસાયેલ" },
  status_check_tip:{ en: "Not yet confirmed against an official source.", gu: "હજુ સત્તાવાર સ્રોત સાથે ચકાસાયું નથી." },
  last_checked:    { en: "Last checked", gu: "છેલ્લી ચકાસણી" },
  source:          { en: "Source", gu: "સ્રોત" },

  /* ---------- Waste library ---------- */
  library_title:   { en: "Waste library", gu: "કચરા લાઇબ્રેરી" },
  library_intro:   { en: "Every type of waste, what it can become, and who can legally use it.", gu: "દરેક પ્રકારનો કચરો, તેમાંથી શું બની શકે, અને કોણ તેને કાયદેસર વાપરી શકે." },
  filter_cat:      { en: "Category", gu: "શ્રેણી" },
  all_cats:        { en: "All categories", gu: "બધી શ્રેણીઓ" },
  filter_badge:    { en: "Badge", gu: "બેજ" },
  all_badges:      { en: "All badges", gu: "બધા બેજ" },
  filter_text:     { en: "Search the library", gu: "લાઇબ્રેરીમાં શોધો" },
  showing:         { en: "Showing {n} of {t}", gu: "{t}માંથી {n} બતાવ્યા" },
  w_src:           { en: "Where it comes from", gu: "ક્યાંથી નીકળે છે" },
  w_reuse:         { en: "What it can become", gu: "તેમાંથી શું બની શકે" },
  w_users:         { en: "Who can use it", gu: "કોણ વાપરી શકે" },
  w_handle:        { en: "Handling", gu: "સંભાળ" },
  w_value:         { en: "Value", gu: "કિંમત" },
  w_rule:          { en: "Rule", gu: "નિયમ" },
  w_found:         { en: "Found in", gu: "ક્યાં જોવા મળે છે" },
  w_found_none:    { en: "Found across Gujarat. Location details are being added.", gu: "સમગ્ર ગુજરાતમાં. સ્થળની વિગતો ઉમેરાઈ રહી છે." },
  w_found_cities:  { en: "Every city", gu: "દરેક શહેર" },
  w_no_rule:       { en: "No special rule beyond normal pollution consent conditions.", gu: "સામાન્ય પ્રદૂષણ સંમતિ શરતો સિવાય કોઈ ખાસ નિયમ નથી." },
  read_rule:       { en: "Read about this rule", gu: "આ નિયમ વિશે વાંચો" },
  related:         { en: "More in this category", gu: "આ શ્રેણીમાં વધુ" },
  value_note:      { en: "Estimate only – actual prices depend on quality, quantity and distance.", gu: "માત્ર અંદાજ – સાચી કિંમત ગુણવત્તા, જથ્થા અને અંતર પર આધાર રાખે છે." },

  /* ---------- Rules ---------- */
  rules_title:     { en: "Rules and safety", gu: "નિયમો અને સલામતી" },
  rules_intro:     { en: "{brand} informs and connects. It never authorises a transfer. Amber and red waste always go through the official route.",
                     gu: "{brand} માહિતી આપે છે અને જોડે છે. તે ક્યારેય ટ્રાન્સફરની મંજૂરી આપતું નથી. એમ્બર અને લાલ બેજવાળો કચરો હંમેશા સત્તાવાર રીતે જ જાય છે." },
  rules_badges:    { en: "The three badges", gu: "ત્રણ બેજ" },
  rules_list:      { en: "Rules this website follows", gu: "આ વેબસાઇટ જે નિયમો અનુસરે છે" },
  rules_checked:   { en: "Checked on 1 December 2026. Rules change – always confirm with GPCB.", gu: "1 ડિસેમ્બર 2026ના રોજ ચકાસ્યું. નિયમો બદલાય છે – હંમેશા GPCB સાથે ખાતરી કરો." },
  rules_links:     { en: "Official links", gu: "સત્તાવાર લિંક" },
  gpcb_lists:      { en: "GPCB: hazardous waste facilities and authorised actual users", gu: "GPCB: જોખમી કચરા સુવિધાઓ અને અધિકૃત વાસ્તવિક વપરાશકર્તા" },
  privacy_title:   { en: "Privacy", gu: "ગોપનીયતા" },
  privacy_1:       { en: "Every listing is checked before it appears.", gu: "દરેક લિસ્ટિંગ દેખાય તે પહેલાં ચકાસવામાં આવે છે." },
  privacy_2:       { en: "Business names and phone numbers are shown only with consent.", gu: "વ્યવસાયનું નામ અને ફોન નંબર માત્ર સંમતિથી જ બતાવાય છે." },
  privacy_3:       { en: "Amber listings show only waste type, quantity and taluka – never an exact address.", gu: "એમ્બર લિસ્ટિંગમાં માત્ર કચરાનો પ્રકાર, જથ્થો અને તાલુકો બતાવાય છે – ક્યારેય ચોક્કસ સરનામું નહીં." },
  privacy_4:       { en: "Any listing can be removed on request.", gu: "વિનંતી પર કોઈપણ લિસ્ટિંગ દૂર કરી શકાય છે." },

  /* ---------- Plan ---------- */
  plan_title:      { en: "Our plan", gu: "અમારી યોજના" },
  plan_vision_h:   { en: "Vision", gu: "દ્રષ્ટિ" },
  plan_vision:     { en: "By 2029, any factory owner in Gujarat can type their waste in Gujarati, see who nearby can use it, know at once whether the exchange is legal, and see what it would save.",
                     gu: "2029 સુધીમાં, ગુજરાતનો કોઈપણ ફેક્ટરી માલિક પોતાનો કચરો ગુજરાતીમાં લખી શકે, નજીકમાં કોણ તેને વાપરી શકે તે જોઈ શકે, આપ-લે કાયદેસર છે કે નહીં તે તરત જાણી શકે, અને કેટલી બચત થશે તે જોઈ શકે." },
  plan_free:       { en: "Free for MSMEs, always.", gu: "MSME માટે હંમેશા મફત." },
  plan_roadmap:    { en: "Roadmap", gu: "રોડમેપ" },
  plan_roadmap_note:{ en: "Each phase starts only when the gate before it is met.", gu: "દરેક તબક્કો તેના પહેલાંનો ગેટ પૂરો થાય પછી જ શરૂ થાય છે." },
  gate:            { en: "Gate", gu: "ગેટ" },
  goal:            { en: "Goal", gu: "લક્ષ્ય" },
  plan_next:       { en: "Coming next on this website", gu: "આ વેબસાઇટ પર હવે પછી" },
  plan_next_1:     { en: "Full lists of talukas, municipalities and GIDC estates", gu: "તાલુકા, નગરપાલિકા અને GIDC વસાહતોની પૂરી યાદી" },
  plan_next_2:     { en: "Symbiosis Simulator: money, tonnes and CO2 saved", gu: "સિમ્બાયોસિસ સિમ્યુલેટર: બચત થતા પૈસા, ટન અને CO2" },
  plan_next_3:     { en: "Listings and a matching engine", gu: "લિસ્ટિંગ અને મેચિંગ એન્જિન" },

  /* ---------- About ---------- */
  about_title:     { en: "About", gu: "અમારા વિશે" },
  about_1:         { en: "{brand} (Gujarat Waste Exchange) is a free, bilingual website that maps waste across Gujarat and helps one organisation's waste become another's raw material. It is inspired by industrial symbiosis in Kalundborg, Denmark, where neighbouring factories share steam, water and by-products.",
                     gu: "{brand} (ગુજરાત વેસ્ટ એક્સચેન્જ) એક મફત, બે ભાષાની વેબસાઇટ છે, જે ગુજરાતભરના કચરાનો નકશો બનાવે છે અને એક સંસ્થાના કચરાને બીજી સંસ્થાનો કાચો માલ બનાવવામાં મદદ કરે છે. તેની પ્રેરણા ડેનમાર્કના કાલુન્ડબોર્ગના ઔદ્યોગિક સહજીવનમાંથી મળી છે, જ્યાં પડોશી ફેક્ટરીઓ વરાળ, પાણી અને આડપેદાશો વહેંચે છે." },
  about_2:         { en: "All information comes from public sources and stays marked \"Needs checking\" until it is confirmed. Found a mistake or want your area added? Please get in touch.",
                     gu: "બધી માહિતી જાહેર સ્રોતોમાંથી છે અને પુષ્ટિ ન થાય ત્યાં સુધી \"ચકાસણી બાકી\" તરીકે દર્શાવેલી રહે છે. કોઈ ભૂલ દેખાય કે તમારો વિસ્તાર ઉમેરાવવો હોય? કૃપા કરીને સંપર્ક કરો." },
  about_contact:   { en: "Contact", gu: "સંપર્ક" },
  created_by:      { en: "Created by", gu: "નિર્માતા:" },

  /* ---------- Footer & misc ---------- */
  disclaimer:      { en: "For information only. Not legal or environmental advice. Always confirm with GPCB.",
                     gu: "માત્ર માહિતી માટે. કાનૂની કે પર્યાવરણીય સલાહ નથી. હંમેશા GPCB સાથે ખાતરી કરો." },
  data_checked:    { en: "Data last checked: {d}", gu: "ડેટાની છેલ્લી ચકાસણી: {d}" },
  not_found:       { en: "Page not found.", gu: "પાનું મળ્યું નથી." },
  go_home:         { en: "Go to the home page", gu: "હોમ પેજ પર જાઓ" },
  back:            { en: "Back", gu: "પાછા" }
};

/* Roadmap shown on the "Our plan" page */
GWX.phases = [
  { n: 0, en: "Research and validation", gu: "સંશોધન અને ચકાસણી", dates_en: "Dec 2026 – Feb 2027", dates_gu: "ડિસે 2026 – ફેબ્રુ 2027", current: true,
    line_en: "Interview 20 factories and 5 recyclers; meet GPCB and GCPC; choose the name", line_gu: "20 ફેક્ટરી અને 5 રિસાયક્લર સાથે મુલાકાત; GPCB અને GCPC સાથે બેઠક; નામ નક્કી કરવું",
    gate_en: "At least 10 of 20 factories willing to list", gate_gu: "20માંથી ઓછામાં ઓછી 10 ફેક્ટરી લિસ્ટ કરવા તૈયાર" },
  { n: 1, en: "Bharuch pilot", gu: "ભરૂચ પાયલોટ", dates_en: "Mar – Aug 2027", dates_gu: "માર્ચ – ઑગ 2027",
    line_en: "Site live statewide; listings, simulator and first workshop in Bharuch district", line_gu: "વેબસાઇટ આખા રાજ્ય માટે લાઇવ; ભરૂચ જિલ્લામાં લિસ્ટિંગ, સિમ્યુલેટર અને પહેલો વર્કશોપ",
    gate_en: "50 listings and 5 completed exchanges", gate_gu: "50 લિસ્ટિંગ અને 5 પૂર્ણ આપ-લે" },
  { n: 2, en: "South Gujarat corridor", gu: "દક્ષિણ ગુજરાત કોરિડોર", dates_en: "Sep 2027 – Jan 2028", dates_gu: "સપ્ટે 2027 – જાન્યુ 2028",
    line_en: "Vapi and Valsad through Surat to Vadodara and Ahmedabad", line_gu: "વાપી અને વલસાડથી સુરત થઈ વડોદરા અને અમદાવાદ સુધી",
    gate_en: "200 listings, 20 exchanges and 1 association partner", gate_gu: "200 લિસ્ટિંગ, 20 આપ-લે અને 1 એસોસિએશન ભાગીદાર" },
  { n: 3, en: "Saurashtra and Kutch", gu: "સૌરાષ્ટ્ર અને કચ્છ", dates_en: "Feb – Jun 2028", dates_gu: "ફેબ્રુ – જૂન 2028",
    line_en: "Morbi ceramics, Alang ship recycling, Jamnagar brass, Kandla and Mundra ports", line_gu: "મોરબી સિરામિક, અલંગ શિપ રિસાયક્લિંગ, જામનગર પિત્તળ, કંડલા અને મુંદ્રા બંદરો",
    gate_en: "400 listings, 50 exchanges and a research paper drafted", gate_gu: "400 લિસ્ટિંગ, 50 આપ-લે અને સંશોધન પેપર તૈયાર" },
  { n: 4, en: "North and Central Gujarat, agro and dairy", gu: "ઉત્તર અને મધ્ય ગુજરાત, ખેતી અને ડેરી", dates_en: "Jul – Oct 2028", dates_gu: "જુલાઈ – ઑક્ટો 2028",
    line_en: "Crop residue, whey, APMCs and FPOs; outreach in Gujarati on WhatsApp", line_gu: "પાક અવશેષ, વ્હે, APMC અને FPO; WhatsApp પર ગુજરાતીમાં સંપર્ક",
    gate_en: "600 listings; agro and dairy exchanges running", gate_gu: "600 લિસ્ટિંગ; ખેતી અને ડેરી આપ-લે ચાલુ" },
  { n: 5, en: "Statewide platform", gu: "સમગ્ર રાજ્ય માટે પ્લેટફોર્મ", dates_en: "Nov 2028 – Mar 2029", dates_gu: "નવે 2028 – માર્ચ 2029",
    line_en: "Real database with logins, a sponsor, a yearly Gujarat waste flows report", line_gu: "લોગિન સાથે ડેટાબેઝ, સ્પોન્સર, દર વર્ષે ગુજરાત વેસ્ટ ફ્લો રિપોર્ટ",
    goal_en: "1,000 listings, 100 exchanges, and a sponsor covering running costs", goal_gu: "1,000 લિસ્ટિંગ, 100 આપ-લે, અને ચાલુ ખર્ચ ઉપાડે તેવો સ્પોન્સર" }
];
