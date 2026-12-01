# KachoMaal – Gujarat Waste Exchange

**કચરો નહીં, કાચો માલ · Not waste, raw material**

A free, bilingual (Gujarati and English) website that maps waste across Gujarat: what each district, city and industrial estate produces, what it can become, who can legally use it, and whether the exchange needs authorisation.

Inspired by industrial symbiosis in Kalundborg, Denmark, where neighbouring factories share steam, water and by-products.

## What's inside

**Stage 4 (Symbiosis Simulator):** a new **Simulator** page. Connect one organisation's waste to another's need and see the yearly result: money saved by each side, tonnes reused, CO2 avoided, truck trips, payback on any set-up cost, and a 5-year projection.

- Five ready-made scenarios: Bharuch chemical cluster, Morbi ceramic waste, Alang steel, North Gujarat dairy whey and Gujarat 2030
- **Suggest a network** for any district from its typical wastes
- Edit every number; add or remove exchanges; red-badge waste is left out of the results and amber-badge waste shows the authorisation note
- A **network diagram**, a **5-year chart** and a table per exchange
- **Save** scenarios in the browser and **compare** two or more side by side; **Print** for handouts
- **Classroom mode** for the projector: big numbers and sliders for the price and the transport share, so groups can negotiate until both sides gain
- "Try it in the simulator" on every waste page and "Simulate this district" on every district page

All simulator numbers are illustrative estimates and the organisations are examples, marked "(example)".

**Stage 3 (data):** all 34 districts now list their **talukas (268)**, **municipalities (151)** and **GIDC industrial estates (216)**. **Waste facilities (88)**, each linked to its source and grouped by type on every district page: effluent treatment plants for South and Central Gujarat (incl. Vapi, Sachin, Pandesara, Palsana, Vatva, Naroda, Odhav, Narol and Nandesari), the Vadodara effluent channel, every common hazardous waste TSDF and incinerator in Gujarat (CPCB list), all 41 authorised e-waste recyclers (CPCB list, June 2023) and the 12 biomedical waste facilities on CPCB's 2008 list (to be re-checked).

**Stage 2 (app shell):**

- **Home**: search box, statewide numbers, the Bharuch pilot, the badge system, regions and waste categories
- **Map**: all 34 district headquarters, 17 municipal corporations and 30 key industrial clusters (Leaflet + OpenStreetMap)
- **Places**: every district by region, every municipal corporation, every mapped cluster, each with its own page
- **Waste library**: 52 waste types in 15 categories, with filters by category and badge
- **Waste pages**: where it comes from, what it can become, who can use it, handling, value, the rule that applies, and where it's found
- **Rules & safety**, **Our plan** (roadmap) and **About**
- Everything in **Gujarati and English**, with a language button at the top that the site remembers

### The three badges

| Badge | Meaning |
| --- | --- |
| 🟢 Free to exchange | Non-hazardous; anyone who can use it may take it |
| 🟠 Authorised users only | Hazardous or under an EPR scheme; only GPCB-authorised or registered users, with the XGN paperwork |
| 🔴 Not exchangeable | Must go to an authorised facility; shown for information only |

## Files

All files sit side by side – there are no folders.

| File | What it holds |
| --- | --- |
| `index.html` | The page itself |
| `style.css` | Colours, fonts and layout |
| `app.js` | How the pages work (normally no need to edit) |
| `i18n.js` | **Brand name and all website text**, in English and Gujarati |
| `data-locations.js` | **Districts, municipal corporations and industrial clusters** |
| `data-wastes.js` | **Waste categories, waste types, badges and rules** |
| `data-admin.js` | **Talukas, municipalities, GIDC estates and waste facilities** |
| `simulator.js` | **The Symbiosis Simulator**: starting numbers per waste type and the ready-made scenarios are at the top |

To change the name, edit `GWX.config` at the top of `i18n.js`. To fix or add data, edit the `data-` files: each place or waste type is one block between `{` and `}`. To change the simulator's starting numbers or scenarios, edit `DEFAULTS` and `PRESETS` at the top of `simulator.js`.

### How the simulator calculates (per exchange, per year)

- Tonnes a year = tonnes a month × 12
- Transport = tonnes × km × freight rate (zero for a pipeline), split between the two sides by the "share paid by the giver"
- Giver gains = (disposal cost avoided + price received) × tonnes − its share of transport
- User gains = (raw material price × tonnes replaced − price paid − processing) × tonnes − its share of transport
- CO2 avoided = tonnes × raw material replaced × CO2 per tonne − truck emissions
- Payback = set-up cost ÷ total yearly gain; the 5-year total grows each year by the growth rate and subtracts the set-up cost once

Where the waste is already sold today (scrap, for example), "gains" count the full sale and so look larger than the extra benefit of the exchange.

## Data status

- Data last checked: 1 December 2026.
- Every place is marked **"Needs checking"** until it has been confirmed against an official source. Change `status: "check"` to `status: "ok"` once confirmed.
- Map markers show town or estate centres only, never a factory's exact location.
- Talukas: 268 names on the public list (incl. the 17 new talukas from 2 Oct 2025); the official count is 265 – to be reconciled.
- Municipalities: 151 names on the public list; the official count is 149 – to be reconciled.
- GIDC estates: 216 estates from GIDC's official 2026-27 allotment price list; GIDC states 239 functional estates – the rest to be added. Estate names are shown in English, as GIDC lists them.
- Saved simulator scenarios stay in the visitor's own browser only; nothing is sent anywhere.
- Coming next: listings through a Google Form and Sheet, with matching (Stage 5); facilities for North Gujarat, Saurashtra and Kutch.

## Disclaimer

For information only. Not legal or environmental advice. Always confirm with the Gujarat Pollution Control Board (GPCB).

---

Created by [Ashir Mansuri](https://github.com/ashir-mansuri)
