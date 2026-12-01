/* =====================================================================
   KachoMaal – Gujarat Waste Exchange
   ADMIN DATA: talukas, municipalities, GIDC estates, waste facilities
   ---------------------------------------------------------------------
   HOW TO EDIT (no coding needed):
   - Talukas and municipalities: "English|ગુજરાતી" inside quotes.
   - GIDC estates: names exactly as GIDC lists them (shown in English
     in both languages, because these are official estate names).
   - Facilities: one block per facility. "wastes" lists waste ids from
     data-wastes.js that the facility accepts or produces.
   Last checked: 2026-12-01
   ===================================================================== */

window.GWX = window.GWX || {};

GWX.adminSources = {
  talukas: [
    { en: "List of talukas of Gujarat", url: "https://en.wikipedia.org/wiki/List_of_talukas_of_Gujarat" },
    { en: "17 new talukas, notified September 2025 (in force from 2 Oct 2025)", url: "https://deshgujarat.com/2025/09/24/gujarat-set-to-get-17-new-talukas-bringing-total-to-269/" }
  ],
  municipalities: [
    { en: "List of urban local bodies in Gujarat", url: "https://en.wikipedia.org/wiki/List_of_urban_local_bodies_in_Gujarat" }
  ],
  estates: [
    { en: "GIDC allotment price list, FY 2026-27 (official estate names)", url: "https://gidc.gujarat.gov.in/allotmentprice" },
    { en: "Chemical estates: Gujarat Infrastructure Development Board", url: "https://gidb.org/industrial-parks-current-scenario" }
  ]
};

/* Official counts, for comparison with the lists below */
GWX.officialCounts = { talukas: 265, municipalities: 149, gidcEstates: 239 };

/* ---------------------------------------------------------------------
   TALUKAS (268 names on the public list; the state's official count
   after the September 2025 notification is 265 – needs reconciling)
   --------------------------------------------------------------------- */
GWX.talukas = {
  "ahmedabad": ["Ahmedabad City|અમદાવાદ શહેર", "Bavla|બાવળા", "Daskroi|દસક્રોઈ", "Detroj-Rampura|દેત્રોજ-રામપુરા", "Dhandhuka|ધંધુકા", "Dholera|ધોલેરા", "Dholka|ધોળકા", "Mandal|માંડલ", "Sanand|સાણંદ", "Viramgam|વિરમગામ"],
  "amreli": ["Amreli|અમરેલી", "Babra|બાબરા", "Bagasara|બગસરા", "Dhari|ધારી", "Jafrabad|જાફરાબાદ", "Khambha|ખાંભા", "Kunkavav Vadia|કુંકાવાવ વડિયા", "Lathi|લાઠી", "Lilia|લીલીયા", "Rajula|રાજુલા", "Savarkundla|સાવરકુંડલા"],
  "anand": ["Anand|આણંદ", "Anklav|આંકલાવ", "Borsad|બોરસદ", "Khambhat|ખંભાત", "Petlad|પેટલાદ", "Sojitra|સોજિત્રા", "Tarapur|તારાપુર", "Umreth|ઉમરેઠ"],
  "aravalli": ["Bayad|બાયડ", "Bhiloda|ભિલોડા", "Dhansura|ધનસુરા", "Malpur|માલપુર", "Meghraj|મેઘરજ", "Modasa|મોડાસા", "Shamlaji|શામળાજી", "Sathamba|સાઠંબા"],
  "banaskantha": ["Amirgadh|અમીરગઢ", "Danta|દાંતા", "Dantiwada|દાંતીવાડા", "Deesa|ડીસા", "Dhanera|ધાનેરા", "Kankrej (Shihori)|કાંકરેજ (શિહોરી)", "Palanpur|પાલનપુર", "Vadgam|વડગામ", "Hadad|હડાદ", "Ogad (Thara)|ઓગડ (થરા)"],
  "bharuch": ["Bharuch|ભરૂચ", "Amod|આમોદ", "Ankleshwar|અંકલેશ્વર", "Hansot|હાંસોટ", "Jambusar|જંબુસર", "Jhagadia|ઝઘડિયા", "Netrang|નેત્રંગ", "Vagra|વાગરા", "Valia|વાલિયા"],
  "bhavnagar": ["Bhavnagar|ભાવનગર", "Gariadhar|ગારીયાધાર", "Ghogha|ઘોઘા", "Jesar|જેસર", "Mahuva|મહુવા", "Palitana|પાલીતાણા", "Sihor|સિહોર", "Talaja|તળાજા", "Umrala|ઉમરાળા", "Vallabhipur|વલ્લભીપુર"],
  "botad": ["Botad|બોટાદ", "Barwala|બરવાળા", "Gadhada|ગઢડા", "Ranpur|રાણપુર"],
  "chhota-udepur": ["Chhota Udepur|છોટા ઉદેપુર", "Bodeli|બોડેલી", "Jetpur Pavi|જેતપુર પાવી", "Kavant|કવાંટ", "Nasvadi|નસવાડી", "Sankheda|સંખેડા", "Kadval|કદવાલ"],
  "dahod": ["Dahod|દાહોદ", "Devgadh Baria|દેવગઢ બારીયા", "Dhanpur|ધાનપુર", "Fatepura|ફતેપુરા", "Garbada|ગરબાડા", "Limkheda|લીમખેડા", "Sanjeli|સંજેલી", "Jhalod|ઝાલોદ", "Singvad|સીંગવડ", "Sukhsar|સુખસર", "Guru Govind Limdi|ગુરુ ગોવિંદ લીમડી"],
  "dang": ["Ahwa|આહવા", "Subir|સુબીર", "Waghai|વઘઈ"],
  "devbhumi-dwarka": ["Bhanvad|ભાણવડ", "Kalyanpur|કલ્યાણપુર", "Khambhalia|ખંભાળિયા", "Okhamandal|ઓખામંડળ"],
  "gandhinagar": ["Gandhinagar|ગાંધીનગર", "Dehgam|દહેગામ", "Kalol|કલોલ", "Mansa|માણસા"],
  "gir-somnath": ["Gir Gadhada|ગીર ગઢડા", "Kodinar|કોડીનાર", "Sutrapada|સૂત્રાપાડા", "Talala|તાલાલા", "Una|ઉના", "Veraval|વેરાવળ"],
  "jamnagar": ["Jamnagar|જામનગર", "Dhrol|ધ્રોલ", "Jamjodhpur|જામજોધપુર", "Jodiya|જોડિયા", "Kalavad|કાલાવડ", "Lalpur|લાલપુર"],
  "junagadh": ["Junagadh City|જૂનાગઢ શહેર", "Junagadh Rural|જૂનાગઢ ગ્રામ્ય", "Bhesan|ભેસાણ", "Keshod|કેશોદ", "Malia Hatina|માળીયા હાટીના", "Manavadar|માણાવદર", "Mangrol|માંગરોળ", "Mendarda|મેંદરડા", "Vanthali|વંથલી", "Visavadar|વિસાવદર"],
  "kutch": ["Abdasa|અબડાસા", "Anjar|અંજાર", "Bhachau|ભચાઉ", "Bhuj|ભુજ", "Gandhidham|ગાંધીધામ", "Lakhpat|લખપત", "Mandvi|માંડવી", "Mundra|મુન્દ્રા", "Nakhatrana|નખત્રાણા", "Rapar|રાપર"],
  "kheda": ["Kheda|ખેડા", "Galteshwar|ગળતેશ્વર", "Kapadvanj|કપડવંજ", "Kathlal|કઠલાલ", "Mahudha|મહુધા", "Matar|માતર", "Mehmedabad|મહેમદાવાદ", "Nadiad|નડિયાદ", "Thasra|ઠાસરા", "Vaso|વસો", "Fagvel|ફાગવેલ"],
  "mahisagar": ["Balasinor|બાલાસિનોર", "Kadana|કડાણા", "Khanpur|ખાનપુર", "Lunawada|લુણાવાડા", "Santrampur|સંતરામપુર", "Virpur|વીરપુર", "Kothamba|કોઠંબા", "Godhar|ગોધર"],
  "mehsana": ["Mehsana|મહેસાણા", "Becharaji|બેચરાજી", "Jotana|જોટાણા", "Kadi|કડી", "Kheralu|ખેરાલુ", "Satlasana|સતલાસણા", "Unjha|ઊંઝા", "Vadnagar|વડનગર", "Vijapur|વિજાપુર", "Visnagar|વિસનગર"],
  "morbi": ["Halvad|હળવદ", "Maliya|માળીયા", "Morbi|મોરબી", "Tankara|ટંકારા", "Wankaner|વાંકાનેર"],
  "narmada": ["Dediapada|ડેડીયાપાડા", "Garudeshwar|ગરુડેશ્વર", "Nandod|નાંદોદ", "Sagbara|સાગબારા", "Tilakwada|તિલકવાડા", "Chikda|ચીકદા"],
  "navsari": ["Navsari|નવસારી", "Vansda|વાંસદા", "Chikhli|ચીખલી", "Gandevi|ગણદેવી", "Jalalpore|જલાલપોર", "Khergam|ખેરગામ"],
  "panchmahal": ["Ghoghamba|ઘોઘંબા", "Godhra|ગોધરા", "Halol|હાલોલ", "Jambughoda|જાંબુઘોડા", "Kalol|કાલોલ", "Morwa Hadaf|મોરવા હડફ", "Shehera|શહેરા"],
  "patan": ["Patan|પાટણ", "Chanasma|ચાણસ્મા", "Harij|હારીજ", "Radhanpur|રાધનપુર", "Sami|સમી", "Shankheshwar|શંખેશ્વર", "Santalpur|સાંતલપુર", "Sarasvati|સરસ્વતી", "Sidhpur|સિદ્ધપુર"],
  "porbandar": ["Porbandar|પોરબંદર", "Kutiyana|કુતિયાણા", "Ranavav|રાણાવાવ"],
  "rajkot": ["Rajkot|રાજકોટ", "Dhoraji|ધોરાજી", "Gondal|ગોંડલ", "Jamkandorna|જામકંડોરણા", "Jasdan|જસદણ", "Jetpur|જેતપુર", "Kotda Sangani|કોટડા સાંગાણી", "Lodhika|લોધિકા", "Paddhari|પડધરી", "Upleta|ઉપલેટા", "Vinchhiya|વીંછિયા"],
  "sabarkantha": ["Himatnagar|હિંમતનગર", "Idar|ઈડર", "Khedbrahma|ખેડબ્રહ્મા", "Poshina|પોશીના", "Prantij|પ્રાંતિજ", "Talod|તલોદ", "Vadali|વડાલી", "Vijaynagar|વિજયનગર"],
  "surat": ["Surat City|સુરત શહેર", "Bardoli|બારડોલી", "Choryasi|ચોર્યાસી", "Kamrej|કામરેજ", "Mahuva|મહુવા", "Mandvi|માંડવી", "Mangrol|માંગરોળ", "Olpad|ઓલપાડ", "Palsana|પલસાણા", "Umarpada|ઉમરપાડા", "Areth|અરેઠ", "Ambika|અંબિકા"],
  "surendranagar": ["Chotila|ચોટીલા", "Chuda|ચુડા", "Dasada|દસાડા", "Dhrangadhra|ધ્રાંગધ્રા", "Lakhtar|લખતર", "Limbdi|લીંબડી", "Muli|મૂળી", "Sayla|સાયલા", "Thangadh|થાનગઢ", "Wadhwan|વઢવાણ"],
  "tapi": ["Nizar|નિઝર", "Songadh|સોનગઢ", "Uchchhal|ઉચ્છલ", "Valod|વાલોડ", "Vyara|વ્યારા", "Kukarmunda|કુકરમુંડા", "Dolvan|ડોલવણ", "Ukai|ઉકાઈ"],
  "vadodara": ["Vadodara|વડોદરા", "Dabhoi|ડભોઈ", "Desar|ડેસર", "Karjan|કરજણ", "Padra|પાદરા", "Savli|સાવલી", "Sinor|શિનોર", "Waghodia|વાઘોડિયા"],
  "valsad": ["Valsad|વલસાડ", "Dharampur|ધરમપુર", "Kaprada|કપરાડા", "Pardi|પારડી", "Umbergaon|ઉમરગામ", "Vapi|વાપી", "Nana Pondha|નાના પોંઢા"],
  "vav-tharad": ["Bhabhar|ભાભર", "Deodar|દિયોદર", "Dharnidhar|ધરણીધર", "Rah|રાહ", "Lakhani|લાખણી", "Suigam|સુઈગામ", "Tharad|થરાદ", "Vav|વાવ"]
};

/* ---------------------------------------------------------------------
   MUNICIPALITIES (nagarpalikas) – 151 names on the public list; the
   official count is 149. Dhanera and Thara are placed in Banaskantha
   because their talukas stayed there in Sept 2025 – needs checking.
   Karamsad and Vallabh Vidyanagar may now be part of the Anand
   municipal corporation – needs checking.
   --------------------------------------------------------------------- */
GWX.municipalities = {
  "ahmedabad": ["Dholka|ધોળકા", "Viramgam|વિરમગામ", "Bavla|બાવળા", "Dhandhuka|ધંધુકા", "Sanand|સાણંદ", "Bareja|બારેજા"],
  "botad": ["Botad|બોટાદ", "Gadhada|ગઢડા", "Barwala|બરવાળા"],
  "kheda": ["Kapadvanj|કપડવંજ", "Kheda|ખેડા", "Mehmedabad|મહેમદાવાદ", "Chaklasi|ચકલાસી", "Dakor|ડાકોર", "Kathlal|કઠલાલ", "Mahudha|મહુધા", "Thasra|ઠાસરા", "Kanjari|કણજરી"],
  "surendranagar": ["Dhrangadhra|ધ્રાંગધ્રા", "Limbdi|લીંબડી", "Thangadh|થાનગઢ", "Chotila|ચોટીલા", "Patdi|પાટડી"],
  "bhavnagar": ["Mahuva|મહુવા", "Palitana|પાલીતાણા", "Sihor|સિહોર", "Gariadhar|ગારીયાધાર", "Talaja|તળાજા", "Vallabhipur|વલ્લભીપુર"],
  "amreli": ["Amreli|અમરેલી", "Savarkundla|સાવરકુંડલા", "Babra|બાબરા", "Bagasara|બગસરા", "Jafrabad|જાફરાબાદ", "Rajula|રાજુલા", "Lathi|લાઠી", "Chalala|ચલાલા", "Damnagar|દામનગર"],
  "gir-somnath": ["Veraval|વેરાવળ", "Una|ઉના", "Kodinar|કોડીનાર", "Sutrapada|સૂત્રાપાડા", "Talala|તાલાલા"],
  "junagadh": ["Keshod|કેશોદ", "Mangrol|માંગરોળ", "Manavadar|માણાવદર", "Vanthali|વંથલી", "Visavadar|વિસાવદર", "Bantwa|બાંટવા", "Chorwad|ચોરવાડ"],
  "gandhinagar": ["Kalol|કલોલ", "Dehgam|દહેગામ", "Mansa|માણસા"],
  "aravalli": ["Modasa|મોડાસા", "Bayad|બાયડ"],
  "banaskantha": ["Palanpur|પાલનપુર", "Deesa|ડીસા", "Dhanera|ધાનેરા", "Thara|થરા"],
  "mehsana": ["Kadi|કડી", "Unjha|ઊંઝા", "Vadnagar|વડનગર", "Visnagar|વિસનગર", "Vijapur|વિજાપુર", "Kheralu|ખેરાલુ", "Becharaji|બેચરાજી"],
  "patan": ["Patan|પાટણ", "Sidhpur|સિદ્ધપુર", "Radhanpur|રાધનપુર", "Chanasma|ચાણસ્મા", "Harij|હારીજ"],
  "sabarkantha": ["Himatnagar|હિંમતનગર", "Idar|ઈડર", "Khedbrahma|ખેડબ્રહ્મા", "Prantij|પ્રાંતિજ", "Talod|તલોદ", "Vadali|વડાલી"],
  "vav-tharad": ["Tharad|થરાદ", "Bhabhar|ભાભર"],
  "rajkot": ["Gondal|ગોંડલ", "Jetpur|જેતપુર", "Dhoraji|ધોરાજી", "Upleta|ઉપલેટા", "Jasdan|જસદણ", "Bhayavadar|ભાયાવદર"],
  "devbhumi-dwarka": ["Okha|ઓખા", "Khambhalia|ખંભાળિયા", "Dwarka|દ્વારકા", "Salaya|સલાયા", "Bhanvad|ભાણવડ", "Jamraval|જામરાવલ"],
  "jamnagar": ["Dhrol|ધ્રોલ", "Jamjodhpur|જામજોધપુર", "Kalavad|કાલાવડ", "Sikka|સિક્કા"],
  "kutch": ["Bhuj|ભુજ", "Anjar|અંજાર", "Mandvi|માંડવી", "Bhachau|ભચાઉ", "Nakhatrana|નખત્રાણા", "Rapar|રાપર", "Mundra-Baroi|મુન્દ્રા-બારોઈ"],
  "morbi": ["Halvad|હળવદ", "Wankaner|વાંકાનેર", "Maliya-Miyana|માળીયા-મિયાણા", "Tankara|ટંકારા"],
  "porbandar": ["Ranavav|રાણાવાવ", "Kutiyana|કુતિયાણા"],
  "surat": ["Bardoli|બારડોલી", "Kadodara|કડોદરા", "Tarsadi|તરસાડી", "Mandvi|માંડવી"],
  "bharuch": ["Bharuch|ભરૂચ", "Ankleshwar|અંકલેશ્વર", "Jambusar|જંબુસર", "Amod|આમોદ"],
  "narmada": ["Rajpipla|રાજપીપળા"],
  "navsari": ["Bilimora|બીલીમોરા", "Gandevi|ગણદેવી"],
  "tapi": ["Vyara|વ્યારા", "Songadh|સોનગઢ"],
  "valsad": ["Valsad|વલસાડ", "Pardi|પારડી", "Umbergaon|ઉમરગામ", "Dharampur|ધરમપુર"],
  "vadodara": ["Dabhoi|ડભોઈ", "Karjan|કરજણ", "Padra|પાદરા", "Savli|સાવલી", "Waghodia|વાઘોડિયા"],
  "anand": ["Borsad|બોરસદ", "Khambhat|ખંભાત", "Petlad|પેટલાદ", "Umreth|ઉમરેઠ", "Karamsad|કરમસદ", "Anklav|આંકલાવ", "Sojitra|સોજિત્રા", "Boriavi|બોરીઆવી", "Od|ઓડ", "Vallabh Vidyanagar|વલ્લભ વિદ્યાનગર"],
  "chhota-udepur": ["Chhota Udepur|છોટા ઉદેપુર"],
  "dahod": ["Dahod|દાહોદ", "Jhalod|ઝાલોદ", "Devgadh Baria|દેવગઢ બારીયા"],
  "mahisagar": ["Lunawada|લુણાવાડા", "Balasinor|બાલાસિનોર", "Santrampur|સંતરામપુર"],
  "panchmahal": ["Godhra|ગોધરા", "Halol|હાલોલ", "Kalol|કાલોલ", "Shehera|શહેરા"]
};

/* ---------------------------------------------------------------------
   GIDC INDUSTRIAL ESTATES – 216 estates from GIDC's official FY 2026-27
   allotment price list (phases and MSME/women parks merged into their
   estate). GIDC states 239 functional estates; the rest are being added.
   District for each estate is assigned from GIDC's regional grouping
   and location – needs checking.
   --------------------------------------------------------------------- */
GWX.estates = {
  "ahmedabad": ["Apparel Park (Ambica Mill)", "Behrampura", "Bhagapura", "Chharodi", "Dhandhuka", "Dholka", "Kathwada", "Kerala", "Khoraj", "Mandal (Japanese Industrial Zone)", "Naroda", "Odhav", "Sanand (RIDC)", "Sanand-II (Bol)", "Vatva", "Viramgam"],
  "amreli": ["Amreli", "Babra", "Damnagar", "Jafrabad (RIDC)", "Liliya (RIDC)", "Rajula"],
  "anand": ["Borsad", "Indranaj", "Khambhat", "Ode", "Petlad", "Sojitra", "Umreth", "V.U. Nagar"],
  "banaskantha": ["Ambaji", "Amirgadh", "Chandisar", "Deesa", "Mudetha", "Palanpur", "Sihori (RIDC)"],
  "vav-tharad": ["Deodar"],
  "bharuch": ["Ankleshwar", "Bharuch", "Dahej-I", "Dahej-II", "Dahej-III", "Dodwada", "Jambusar (RIDC)", "Jhagadia", "Kharchi (Jhagadia Phase-II)", "Palej", "Panoli", "Saykha", "Vagra (RIDC)", "Valia", "Vilayat"],
  "narmada": ["Dediyapada (RIDC)", "Rajpipla", "Sagbara", "Tilakwada"],
  "bhavnagar": ["Chitra", "Mahuva", "Narigam", "Palitana", "Sihor-I", "Sihor-II", "Vallabhipur (RIDC)", "Vartej", "Vithalwadi"],
  "botad": ["Botad", "Dhasa (RIDC)", "Kaniyad"],
  "dahod": ["Dahod-I", "Dahod-II", "Devgadh Baria (Asaydi)"],
  "gandhinagar": ["Bhat", "Chhatral", "Dehgam", "Gandhinagar (Electronics)", "Gandhinagar (Engineering)", "Gandhinagar (IT SEZ)", "Gandhinagar (SEZ)", "Kalol (N.G.)", "Mansa"],
  "jamnagar": ["Anandpar", "Dhrol (RIDC)", "Jamnagar-I (Shanker Tekri)", "Jamnagar-II", "Jamnagar-III", "Kalavad", "Shekhpat"],
  "devbhumi-dwarka": ["Arambhada", "Bhanvad", "Bhatia (RIDC)", "Jam Khambhalia"],
  "junagadh": ["Junagadh-I", "Junagadh-II", "Shil", "Visavadar (RIDC)"],
  "gir-somnath": ["Veraval"],
  "kheda": ["Kapadvanj", "Matar", "Nadiad Phase-I", "Nadiad Phase-II (Kamla)", "Nadiad (Bansaw Mill)", "Thasra"],
  "mahisagar": ["Balasinor"],
  "kutch": ["Anjar", "Bhadreshwar", "Bhuj", "Dhrub", "Gandhidham", "Madhapur", "Makhel", "Mandvi", "Mandvi-New", "Mithi-Rohar", "Mundra (RIDC)", "Nagor (New Bhuj)", "Nakhatrana"],
  "mehsana": ["Aithor", "Gozaria", "Kadi", "Kheralu", "Kukarwada", "Mehsana-I", "Mehsana-II", "Ranasan", "Visnagar"],
  "patan": ["Balisana", "Chanasma", "Charup", "Lanva", "Lunva (RIDC)", "Patan", "Radhanpur", "Sidhpur"],
  "navsari": ["Bilimora", "Navsari", "Unai"],
  "panchmahal": ["Godhra", "Halol", "Halol (New)", "Jambughoda (RIDC)", "Kalol (Panchmahal)", "Shehera"],
  "porbandar": ["Miyani", "Porbandar", "Vanana"],
  "rajkot": ["Aji", "Bhaktinagar", "Chhapara", "Dhoraji", "Gondal-I", "Gondal-II", "Jasdan", "Jetpur", "Khirasara", "Kuvadva", "Lodhika", "Medical Device Park (Nagalpar)", "Padadhari (RIDC)", "Piparadi", "Upleta"],
  "morbi": ["Ceramic Park (Jambudiya–Paneli)", "Chhatar–Mitana", "Halvad", "Morbi", "Rafaleshwar", "Vaghasiya", "Wankaner"],
  "sabarkantha": ["Himatnagar", "Idar", "Talod"],
  "aravalli": ["Bhiloda", "Malpur (RIDC)", "Modasa", "Modasa-II", "Shinawada"],
  "surat": ["Apparel Park Sachin (SEZ)", "Bardoli", "Hazira", "Ichchhapore", "Katargam", "Khatodara", "Miyawadi (Bardoli-II)", "Olpad", "Pandesara", "Sachin"],
  "tapi": ["Doswada", "Nizar", "Valod"],
  "surendranagar": ["Bamanbore", "Chotila (RIDC)", "Dhrangadhra", "Lakhtar", "Limbdi", "Sayla (RIDC)", "Surendranagar", "Thangadh", "Vanod"],
  "vadodara": ["Dabhoi", "Makarpura", "Nandesari", "PCC (Petrochemical Complex)", "Por-Ramangamdi", "Ranoli", "Savli (EPIP)", "Savli (General)", "Savli Biotech Park (SEZ)", "Vaghodia"],
  "chhota-udepur": ["Pavi Jetpur (RIDC)", "Sankheda"],
  "valsad": ["Dungra", "Pardi", "Sarigam", "Umbergaon", "Valsad", "Vapi"]
};

/* Estates that have their own cluster page */
GWX.estateClusters = {
  "Ankleshwar": "ankleshwar", "Panoli": "panoli", "Jhagadia": "jhagadia", "Vilayat": "vilayat",
  "Dahej-I": "dahej", "Dahej-II": "dahej", "Dahej-III": "dahej",
  "Vapi": "vapi", "Sachin": "sachin", "Hazira": "hazira",
  "Vatva": "vatva", "Naroda": "naroda", "Odhav": "odhav", "Sanand-II (Bol)": "sanand", "Sanand (RIDC)": "sanand",
  "Mandal (Japanese Industrial Zone)": "becharaji", "Nandesari": "nandesari", "Halol": "halol", "Halol (New)": "halol",
  "Aji": "rajkot-engineering", "Lodhika": "rajkot-engineering", "Jamnagar-I (Shanker Tekri)": "jamnagar-brass",
  "Morbi": "morbi-ceramic", "Ceramic Park (Jambudiya–Paneli)": "morbi-ceramic", "Thangadh": "thangadh"
};

/* Chemical estates (Gujarat Infrastructure Development Board list) */
GWX.chemicalEstates = ["Vapi", "Panoli", "Ankleshwar", "Dahej-I", "Dahej-II", "Dahej-III", "Jhagadia", "Vilayat", "Sachin", "Pandesara", "Umbergaon", "Vatva", "PCC (Petrochemical Complex)"];

/* ---------------------------------------------------------------------
   WASTE FACILITIES – Bharuch (pilot) and South Gujarat in full, plus
   every common hazardous waste TSDF and incinerator in Gujarat (CPCB
   list). Other facility types follow region by region. Company names are
   public facility operators taken from the sources linked on each record.
   type: tsdf | incin | cetp | fetp | ewaste | cbwtf
   --------------------------------------------------------------------- */
GWX.facilities = [
  { id: "beil-ankleshwar", district: "bharuch", type: "tsdf", status: "check",
    name: "Bharuch Enviro Infrastructure Ltd (BEIL), Ankleshwar",
    place_en: "Ankleshwar GIDC", place_gu: "અંકલેશ્વર GIDC",
    what_en: "Integrated common facility: secured landfill and incinerator for hazardous waste",
    what_gu: "સંકલિત સામાન્ય સુવિધા: જોખમી કચરા માટે સુરક્ષિત લેન્ડફિલ અને ઇન્સિનરેટર",
    wastes: ["etp-sludge", "distillation-residue", "dyeing-sludge", "asbestos"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "beil-dahej", district: "bharuch", type: "tsdf", status: "check",
    name: "Bharuch Enviro Infrastructure Ltd (BEIL), Dahej",
    place_en: "Dahej GIDC", place_gu: "દહેજ GIDC",
    what_en: "Common secured landfill for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય સુરક્ષિત લેન્ડફિલ",
    wastes: ["etp-sludge", "dyeing-sludge", "asbestos"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "sepl-magnad", district: "bharuch", type: "tsdf", status: "check",
    name: "Safe Enviro Pvt Ltd (SEPL), Magnad",
    place_en: "Ankhi and Magnad villages, Jambusar taluka", place_gu: "આંખી અને મગણાદ ગામ, જંબુસર તાલુકો",
    what_en: "Common secured landfill for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય સુરક્ષિત લેન્ડફિલ",
    wastes: ["etp-sludge", "dyeing-sludge"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "gidc-saykha-tsdf", district: "bharuch", type: "tsdf", status: "check",
    name: "GIDC common hazardous waste TSDF, Saykha",
    place_en: "Saykha GIDC, Vagra", place_gu: "સાયખા GIDC, વાગરા",
    what_en: "Environmental clearance granted in May 2023 – check whether it is operating",
    what_gu: "મે 2023માં પર્યાવરણ મંજૂરી મળી – ચાલુ છે કે નહીં તે તપાસો",
    wastes: ["etp-sludge"],
    src: "https://gidc.gujarat.gov.in/Document/LinkManagment/Advertisement/eng30052023053136.pdf" },
  { id: "etl-ankleshwar", district: "bharuch", type: "cetp", status: "check",
    name: "Enviro Technology Ltd (ETL), Ankleshwar",
    place_en: "Ankleshwar GIDC", place_gu: "અંકલેશ્વર GIDC",
    what_en: "Common effluent treatment plant for member units",
    what_gu: "સભ્ય એકમો માટે સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://www.greentribunal.gov.in/sites/default/files/news_updates/Affidavit%20in%20Reply%20by%20R-1%20in%20OA%20No.139-2025%20(page%20nos.175-190).pdf" },
  { id: "awma-cetp", district: "bharuch", type: "cetp", status: "check",
    name: "Ankleshwar Waste Management Association – 10 MLD CETP",
    place_en: "Near Walia Chowkdi, Ankleshwar", place_gu: "વાલિયા ચોકડી પાસે, અંકલેશ્વર",
    what_en: "CETP for MSME units with high-strength effluent; GPCB consent in April 2026",
    what_gu: "ઊંચી તીવ્રતાના એફ્લુઅન્ટવાળા MSME એકમો માટે CETP; એપ્રિલ 2026માં GPCB સંમતિ",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://deshgujarat.com/2026/04/09/10-mld-cetp-in-ankleshwar-gets-gpcb-nod" },
  { id: "petl-panoli", district: "bharuch", type: "cetp", status: "check",
    name: "Panoli Enviro Technology Ltd, Panoli",
    place_en: "Panoli GIDC", place_gu: "પાનોલી GIDC",
    what_en: "Common effluent treatment plant",
    what_gu: "સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://ic.gujarat.gov.in/documents/commondoc/2019/CETP_FY_17_18.pdf" },
  { id: "nct-fetp", district: "bharuch", type: "fetp", status: "check",
    name: "Narmada Clean Tech – Final Effluent Treatment Plant",
    place_en: "Ankleshwar", place_gu: "અંકલેશ્વર",
    what_en: "Final treatment and conveyance of effluent from Ankleshwar, Panoli and Jhagadia estates",
    what_gu: "અંકલેશ્વર, પાનોલી અને ઝઘડિયા વસાહતોના એફ્લુઅન્ટની અંતિમ ટ્રીટમેન્ટ અને વહન",
    wastes: ["treated-water"],
    src: "https://gidc.gujarat.gov.in/Pages/Contents/useful_links" },
  { id: "gidc-dahej-cetp", district: "bharuch", type: "cetp", status: "check",
    name: "GIDC CETP, Dahej-II (40 MLD)",
    place_en: "Dahej-II GIDC", place_gu: "દહેજ-II GIDC",
    what_en: "Common effluent treatment plant for the Dahej industrial area",
    what_gu: "દહેજ ઔદ્યોગિક વિસ્તાર માટે સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://www.greentribunal.gov.in/sites/default/files/news_updates/Minutes%20of%20Meeting%20held%20by%20Chief%20Secy.%20Govt.%20of%20Gujarat%20%26%20Detailed%20Note%20Submitted%20by%20GIDC%20in%20O.A.No_.%2060-2021%20(page%20nos.852-878).pdf" },
  { id: "gidc-saykha-cetp", district: "bharuch", type: "cetp", status: "check",
    name: "GIDC CETP, Saykha (40 MLD)",
    place_en: "Saykha GIDC", place_gu: "સાયખા GIDC",
    what_en: "Common effluent treatment plant for Saykha estate – check current status",
    what_gu: "સાયખા વસાહત માટે સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ – હાલની સ્થિતિ તપાસો",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://www.greentribunal.gov.in/sites/default/files/news_updates/Minutes%20of%20Meeting%20held%20by%20Chief%20Secy.%20Govt.%20of%20Gujarat%20%26%20Detailed%20Note%20Submitted%20by%20GIDC%20in%20O.A.No_.%2060-2021%20(page%20nos.852-878).pdf" },
  { id: "egnus-ewaste", district: "bharuch", type: "ewaste", status: "check",
    name: "Egnus Ewaste Solution Pvt Ltd",
    place_en: "Motwan, Ankleshwar", place_gu: "મોટવણ, અંકલેશ્વર",
    what_en: "GPCB-authorised e-waste recycler (authorisation listed until 29 Dec 2027)",
    what_gu: "GPCB-અધિકૃત ઈ-વેસ્ટ રિસાયક્લર (અધિકૃતિ 29 ડિસે 2027 સુધી દર્શાવેલ)",
    wastes: ["e-waste"],
    src: "https://www.greentribunal.gov.in/sites/default/files/news_updates/Status%20Report%20on%20behalf%20of%20Gujarat%20Pollution%20Control%20Board%20in%20EA%20No.%2004%20of%202024%20IN%20OA%20No.%20512%20of%202018%20WITH%20MA%20No.%2009%20of%202024%20IN%20OA%20No.%20512%20of%202018%20(Shailesh%20Singh%20Vs.%20State%20of%20U.P.).pdf" },
  /* ----- Bharuch: added in Stage 3, part 2 ----- */
  { id: "detox-dahej", district: "bharuch", type: "incin", status: "check",
    name: "Detox India Pvt Ltd, Dahej-II",
    place_en: "Dahej-II GIDC, Vagra", place_gu: "દહેજ-II GIDC, વાગરા",
    what_en: "Common incinerator for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય ઇન્સિનરેટર",
    wastes: ["distillation-residue", "spent-solvents"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },

  /* ----- SURAT ----- */
  { id: "siel-sachin", district: "surat", type: "cetp", status: "check",
    name: "Sachin Infra Environment Ltd (SIEL)",
    place_en: "Sachin GIDC", place_gu: "સચિન GIDC",
    what_en: "Common effluent treatment plant for Sachin GIDC units",
    what_gu: "સચિન GIDC એકમો માટે સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://www.ceeindia.org/file/NGT-Report.pdf" },
  { id: "gecl-sachin", district: "surat", type: "cetp", status: "check",
    name: "Globe Enviro Care Ltd (GECL)",
    place_en: "Sachin GIDC", place_gu: "સચિન GIDC",
    what_en: "Small common effluent treatment plant for chemical units",
    what_gu: "કેમિકલ એકમો માટે નાનો સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://www.ceeindia.org/file/NGT-Report.pdf" },
  { id: "pil-pandesara", district: "surat", type: "cetp", status: "check",
    name: "Pandesara Infrastructure Ltd (PIL)",
    place_en: "Pandesara GIDC", place_gu: "પાંડેસરા GIDC",
    what_en: "Common effluent treatment plant, mainly for textile dyeing and processing units",
    what_gu: "સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ, મુખ્યત્વે ટેક્સટાઇલ ડાઇંગ અને પ્રોસેસિંગ એકમો માટે",
    wastes: ["dyeing-sludge", "etp-sludge", "treated-water"],
    src: "https://www.greentribunal.gov.in/sites/default/files/all_documents/OA%20NO.%20969-2018.pdf" },
  { id: "pepl-palsana", district: "surat", type: "cetp", status: "check",
    name: "Palsana Enviro Protection Ltd (PEPL)",
    place_en: "Umbhel village, Kamrej taluka", place_gu: "ઉંભેળ ગામ, કામરેજ તાલુકો",
    what_en: "Common effluent treatment plant for the Palsana textile processing cluster",
    what_gu: "પલસાણા ટેક્સટાઇલ પ્રોસેસિંગ ક્લસ્ટર માટે સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ",
    wastes: ["dyeing-sludge", "etp-sludge", "treated-water"],
    src: "https://ebrary.net/338213/engineering/cetp_palsana_enviro_protection_pepl" },
  { id: "fairdeal-cetp", district: "surat", type: "cetp", status: "check",
    name: "Fairdeal Eco Infra Pvt Ltd",
    place_en: "Surat", place_gu: "સુરત",
    what_en: "10 MLD CETP with recycling and zero discharge, approved for state assistance in 2017 – check whether it is operating",
    what_gu: "રિસાયક્લિંગ અને ઝીરો ડિસ્ચાર્જ સાથે 10 MLD CETP, 2017માં રાજ્ય સહાય મંજૂર – ચાલુ છે કે નહીં તે તપાસો",
    wastes: ["treated-water"],
    src: "https://ic.gujarat.gov.in/documents/commondoc/2019/CETP_FY_17_18.pdf" },
  { id: "envision-cbwtf", district: "surat", type: "cbwtf", status: "check", serves: ["bharuch", "navsari", "valsad", "dang"],
    name: "En-vision Environ Engineers Pvt Ltd",
    place_en: "Bhatar, Surat", place_gu: "ભટાર, સુરત",
    what_en: "Common biomedical waste treatment facility serving Surat, Bharuch, Navsari, Valsad and Dang (CPCB list of 2008 – check current coverage)",
    what_gu: "સુરત, ભરૂચ, નવસારી, વલસાડ અને ડાંગ માટે સામાન્ય બાયોમેડિકલ કચરા ટ્રીટમેન્ટ સુવિધા (CPCBની 2008ની યાદી – હાલનો વિસ્તાર તપાસો)",
    wastes: ["biomedical"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Bio-Medical-Waste/CBWTF_Status_2008.pdf" },
  { id: "earth-ewaste", district: "surat", type: "ewaste", status: "check",
    name: "Earth E-Waste Management Pvt Ltd",
    place_en: "Atlodara, Olpad", place_gu: "અટલોદરા, ઓલપાડ",
    what_en: "Authorised e-waste dismantler/recycler, capacity 6,000 tonnes a year (CPCB list, June 2023)",
    what_gu: "અધિકૃત ઈ-વેસ્ટ ડિસમેન્ટલર/રિસાયક્લર, ક્ષમતા વર્ષે 6,000 ટન (CPCB યાદી, જૂન 2023)",
    wastes: ["e-waste"],
    src: "https://www.ndmc.gov.in/pdf/cpcb_approved_list_of_e-waste_recyclers_dismantler.pdf" },
  { id: "recotech-ewaste", district: "surat", type: "ewaste", status: "check",
    name: "Recotech E-Waste Management",
    place_en: "Udhna–Sachin Road, Surat", place_gu: "ઉધના–સચિન રોડ, સુરત",
    what_en: "Authorised e-waste dismantler/recycler, capacity 307 tonnes a year (CPCB list, June 2023)",
    what_gu: "અધિકૃત ઈ-વેસ્ટ ડિસમેન્ટલર/રિસાયક્લર, ક્ષમતા વર્ષે 307 ટન (CPCB યાદી, જૂન 2023)",
    wastes: ["e-waste"],
    src: "https://www.ndmc.gov.in/pdf/cpcb_approved_list_of_e-waste_recyclers_dismantler.pdf" },
  { id: "msb-ewaste", district: "surat", type: "ewaste", status: "check",
    name: "Mahammad Salim & Brothers",
    place_en: "Sachin GIDC", place_gu: "સચિન GIDC",
    what_en: "Authorised e-waste dismantler/recycler, capacity 600 tonnes a year (CPCB list, June 2023)",
    what_gu: "અધિકૃત ઈ-વેસ્ટ ડિસમેન્ટલર/રિસાયક્લર, ક્ષમતા વર્ષે 600 ટન (CPCB યાદી, જૂન 2023)",
    wastes: ["e-waste"],
    src: "https://www.ndmc.gov.in/pdf/cpcb_approved_list_of_e-waste_recyclers_dismantler.pdf" },

  /* ----- VALSAD ----- */
  { id: "vgel-cetp", district: "valsad", type: "cetp", status: "check",
    name: "Vapi Green Enviro Ltd (VGEL) – CETP",
    place_en: "Vapi GIDC", place_gu: "વાપી GIDC",
    what_en: "55 MLD common effluent treatment plant for the Vapi industrial area",
    what_gu: "વાપી ઔદ્યોગિક વિસ્તાર માટે 55 MLD સામાન્ય એફ્લુઅન્ટ ટ્રીટમેન્ટ પ્લાન્ટ",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://www.cpcb.nic.in/NGT/joint_vapi_10.05.2019.pdf" },
  { id: "vgel-tsdf", district: "valsad", type: "tsdf", status: "check",
    name: "Vapi Green Enviro Ltd (VGEL) – TSDF",
    place_en: "Phase IV, Vapi GIDC", place_gu: "ફેઝ IV, વાપી GIDC",
    what_en: "Common secured landfill for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય સુરક્ષિત લેન્ડફિલ",
    wastes: ["etp-sludge", "dyeing-sludge", "asbestos"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "sarigam-cetp", district: "valsad", type: "cetp", status: "check",
    name: "CETP, Sarigam GIDC",
    place_en: "Sarigam GIDC", place_gu: "સરીગામ GIDC",
    what_en: "GIDC lists a CETP for the Sarigam estate; operator named in 2010 as Sarigam Waste & Effluent Management Co. Ltd – check current operator",
    what_gu: "GIDC મુજબ સરીગામ વસાહત માટે CETP છે; 2010માં સંચાલક સરીગામ વેસ્ટ એન્ડ એફ્લુઅન્ટ મેનેજમેન્ટ કંપની લિ. – હાલનો સંચાલક તપાસો",
    wastes: ["etp-sludge", "treated-water"],
    src: "https://gidc.gujarat.gov.in/Document/LinkManagment/Images/etp_gidc-infrastructure-services-and-facilities16092025050617092025030848.pdf" },
  { id: "eprocess-vapi", district: "valsad", type: "ewaste", status: "check",
    name: "E-Process House",
    place_en: "2nd Phase, Vapi GIDC", place_gu: "બીજો ફેઝ, વાપી GIDC",
    what_en: "Authorised e-waste dismantler/recycler, capacity 277 tonnes a year (CPCB list, June 2023)",
    what_gu: "અધિકૃત ઈ-વેસ્ટ ડિસમેન્ટલર/રિસાયક્લર, ક્ષમતા વર્ષે 277 ટન (CPCB યાદી, જૂન 2023)",
    wastes: ["e-waste"],
    src: "https://www.ndmc.gov.in/pdf/cpcb_approved_list_of_e-waste_recyclers_dismantler.pdf" },

  /* ----- Other common hazardous waste TSDFs and incinerators in Gujarat (CPCB list) ----- */
  { id: "sepl-bhachau", district: "kutch", type: "incin", status: "check",
    name: "Saurashtra Enviro Projects Pvt Ltd",
    place_en: "Juna Katariya, Bhachau", place_gu: "જૂના કટારિયા, ભચાઉ",
    what_en: "Common incinerator for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય ઇન્સિનરેટર",
    wastes: ["distillation-residue", "spent-solvents"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "detox-bhachau", district: "kutch", type: "tsdf", status: "check",
    name: "Detox India Pvt Ltd, Bhachau",
    place_en: "Juna Katariya, Bhachau", place_gu: "જૂના કટારિયા, ભચાઉ",
    what_en: "Common secured landfill for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય સુરક્ષિત લેન્ડફિલ",
    wastes: ["etp-sludge", "asbestos"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "gepil-alang", district: "bhavnagar", type: "tsdf", status: "check",
    name: "Gujarat Maritime Board (GEPIL unit, Alang)",
    place_en: "Manar, Alang", place_gu: "મણાર, અલંગ",
    what_en: "Integrated common facility (secured landfill and incinerator) serving the ship recycling yard",
    what_gu: "શિપ રિસાયક્લિંગ યાર્ડ માટે સંકલિત સામાન્ય સુવિધા (સુરક્ષિત લેન્ડફિલ અને ઇન્સિનરેટર)",
    wastes: ["asbestos", "used-oil"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "ecocare-dasada", district: "surendranagar", type: "tsdf", status: "check",
    name: "Eco Care Infrastructures Pvt Ltd",
    place_en: "Ghaspur, Dasada", place_gu: "ઘાસપુર, દસાડા",
    what_en: "Common secured landfill for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય સુરક્ષિત લેન્ડફિલ",
    wastes: ["etp-sludge"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "help-khambhat", district: "anand", type: "tsdf", status: "check",
    name: "Hindustan Enviro Life Protection Services Ltd",
    place_en: "Vadgam, Khambhat", place_gu: "વડગામ, ખંભાત",
    what_en: "Common secured landfill for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય સુરક્ષિત લેન્ડફિલ",
    wastes: ["etp-sludge"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" },
  { id: "maurya-vatva", district: "ahmedabad", type: "tsdf", status: "check",
    name: "Maurya Enviro Project Pvt Ltd",
    place_en: "Phase II, Vatva GIDC", place_gu: "ફેઝ II, વટવા GIDC",
    what_en: "Common secured landfill for hazardous waste",
    what_gu: "જોખમી કચરા માટે સામાન્ય સુરક્ષિત લેન્ડફિલ",
    wastes: ["etp-sludge"],
    src: "https://www.cpcb.nic.in/uploads/Projects/Hadzardous-Waste/Common_TSDF.pdf" }
];
