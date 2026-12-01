# KachoMaal – Gujarat Waste Exchange

**કચરો નહીં, કાચો માલ · Not waste, raw material**

A free, bilingual (Gujarati and English) website that maps waste across Gujarat: what each district, city and industrial estate produces, what it can become, who can legally use it, and whether the exchange needs authorisation.

Inspired by industrial symbiosis in Kalundborg, Denmark, where neighbouring factories share steam, water and by-products.

## What's inside

**Stage 4 (Symbiosis Simulator), now with real numbers:** a **Simulator** page. Connect one organisation's waste to another's need and see what the exchange is worth for each side: money, tonnes reused, CO2 avoided, truck trips, the users' payback and return on any set-up cost, and the value today over up to 20 years.

- **Real starting numbers** from Indian sources, each labelled Source, Calculated, Estimate or Rule under "Where the numbers come from" (with links and dates): TSDF and co-processing rates, Alang scrap prices, coal, pellet and feldspar prices, Banas Dairy's bio-CNG figures, the fly-ash transport rule, freight rates and truck emissions
- **Real-world costs:** freight charged per truck trip (a half-full truck still costs a full trip, with a minimum charge and loading), seasonal supply (crop residue about 4 months a year), rejected loads, yearly paperwork for amber waste, and what the giver already earns from the waste today
- **Business checks:** the price range that works for both sides, payback and return (IRR) for the side paying the set-up cost, value today (NPV) with year-1 ramp-up, price rise and a discount rate, an optional carbon price, **What matters most** (each number 20% lower or higher) and a safety margin
- Five ready-made scenarios: Bharuch chemical cluster, Morbi ceramic waste, Alang steel, North Gujarat dairy (Banas model) and Gujarat 2030
- **Suggest a network** for any district; edit every number; red-badge waste is left out and amber-badge waste shows the authorisation note
- A network diagram, a running-total chart, a table per exchange; save, compare, print, and **Classroom mode** with price and transport-share sliders

The organisations are examples, marked "(example)". Get real quotes before any decision.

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

- Tonnes a year = tonnes a month × months available; usable tonnes = tonnes × usable share
- Truck trips = whole trucks needed each month × months; each trip costs the larger of (freight per tonne-km × truck load × km) and the minimum charge, plus loading and unloading. Pipelines have no trips; their cost is in the set-up and processing figures
- Giver gains = (price + disposal cost avoided) × usable tonnes − today's income from the waste × tonnes − its share of transport
- User gains = (value of what it replaces × tonnes replaced − price) × usable tonnes − processing × tonnes − yearly paperwork − its share of transport
- Price range that works: from the lowest price the giver accepts to the highest the user can pay
- CO2 avoided = usable tonnes × tonnes replaced × CO2 per tonne − truck emissions
- Over the years: year 1 runs at the ramp-up share, then grows each year; all money rises with the price-rise rate. Value today (NPV) discounts every year's gain for everyone and subtracts the set-up cost. Payback and return (IRR) are for the users, who pay the set-up cost
- What matters most: the value today is recalculated with each main number 20% lower and 20% higher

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
