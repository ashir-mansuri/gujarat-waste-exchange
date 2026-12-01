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
   WASTE FACILITIES – Bharuch district (pilot). Other districts follow
   region by region. Company names are public facility operators taken
   from the official sources linked on each record.
   type: tsdf | cetp | fetp | ewaste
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
    place_en: "Magnad, Bharuch", place_gu: "મગણાદ, ભરૂચ",
    what_en: "Common hazardous waste treatment and disposal facility (named as a TSDF in GPCB records)",
    what_gu: "સામાન્ય જોખમી કચરા ટ્રીટમેન્ટ અને નિકાલ સુવિધા (GPCB રેકોર્ડમાં TSDF તરીકે ઉલ્લેખ)",
    wastes: ["etp-sludge", "dyeing-sludge"],
    src: "https://www.greentribunal.gov.in/sites/default/files/news_updates/Affidavit%20by%20GPCB%20in%20EA%20No.01-2024%20(page%20nos.624-663).pdf" },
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
    src: "https://www.greentribunal.gov.in/sites/default/files/news_updates/Status%20Report%20on%20behalf%20of%20Gujarat%20Pollution%20Control%20Board%20in%20EA%20No.%2004%20of%202024%20IN%20OA%20No.%20512%20of%202018%20WITH%20MA%20No.%2009%20of%202024%20IN%20OA%20No.%20512%20of%202018%20(Shailesh%20Singh%20Vs.%20State%20of%20U.P.).pdf" }
];
