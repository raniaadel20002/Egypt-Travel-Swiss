# Homepage Pricelist — Data Entry Requirements

Source file: [Homepage Pricelist 2.docx](file:///C:/Users/VIP/Desktop/work/Egypt-Travel-Swiss/dataEntery/Homepage%20Pricelist%202.docx)  
Currency: **EUR**  
Target Admin Routes: `/admin/destinations`, `/admin/trip-types`, `/admin/trips`, `/admin/diving-courses`, `/admin/transfer-service`

---

## 1. Required Master Data (Setup Before Entering Trips)

### Destinations (`/admin/destinations`)
1. **Hurghada** (also covers departures from El Gouna, Makadi Bay, Sahl Hasheesh & Soma Bay; note: *"Departures outside central Hurghada may cost extra."*)
2. **Marsa Alam** (covers Marsa Alam & Port Ghalib)
3. **Cairo** (covers Cairo & Giza departures; note: *"Prices generally require at least 2 travellers."*)
4. **Luxor** (note: *"Prices generally require at least 2 travellers."*)
5. **Aswan** (covers Aswan & Abu Simbel departures; note: *"Prices generally require at least 2 travellers."*)

### Suggested Trip Types (`/admin/trip-types`)
1. **Sea & Island Trips**
2. **Desert & Safari**
3. **Water Parks & Attractions**
4. **City & Sightseeing**
5. **Cultural & Historical**
6. **Wellness & SPA**
7. **Photo-Shooting**
8. **Diving** (or enter under `/admin/diving-courses`)

### App Data-Entry Rules
- **Languages**: Provide titles, descriptions, highlights, includes, and excludes across the 5 supported languages (`EN`, `FR`, `RU`, `RO`, `IT`). English (`EN`) is required.
- **Category**: Mark each trip as `Group` (normal) or `Private` where indicated below.
- **Child / Infant Pricing**: Enter `childPrice` wherever a Kids price is listed; confirm missing child/infant prices with the client.
- **Duration & Availability**: Not specified in the source document unless noted in the trip name — confirm `durationValue`, `durationType`, `timeFrom`, and `availableDays` for each trip before publishing.
- **Images**: Upload primary and gallery images for each trip/destination/trip type (missing images will show the `"No Image"` fallback).

---

## 2. Hurghada (incl. El Gouna, Makadi Bay, Sahl Hasheesh & Soma Bay)

> Note from source: *Departures outside central Hurghada may cost extra.*

### Sea & Island Trips
| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Orange Bay boat trip & snorkeling | 40 | TBD | Group | TBD | |
| Paradise Island boat trip | 40 | TBD | Group | TBD | |
| Hula Hula Island | 40 | TBD | Group | TBD | |
| Mahmya Island Speedboat | 70 | TBD | Group | TBD | |
| Mahmya Island only Transfers & Entry | 60 | 30 | Group | TBD | |
| Mahmya Island - Lunch | 80 | 40 | Group | TBD | |
| Mahmya Island - Lunch - Snorkeling | 105 | 60 | Group | TBD | Source typo: "Luch" |
| Private speedboat (up to 6 guests) | 190 | N/A | Private | 4 Hours | Priced per boat, not per person |
| Glass bottom boat (up to 6 guests) | 30 | 20 | Group | 2 Hours | |
| Parasailing | 45 | TBD | Group | TBD | |

### Diving (Incomplete in Source Document)
The source document contains **8 blank `Diving` rows** with `€` and no names or prices.  
**Action required**: Confirm diving course/trip names, descriptions, and prices with the client before entering under `/admin/diving-courses` or `/admin/trips`.

### Desert & Safari
| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Quad safari 2h group | 40 | TBD | Group | 2 Hours | |
| Quad safari 2h private | 50 | TBD | Private | 2 Hours | |
| Super Safari — quad, buggy, dinner & show | 70 | TBD | Group | TBD | |
| Stars Valley Trip | 70 | TBD | Group | TBD | |
| Horse riding — 2 hours | 40 | TBD | Group | 2 Hours | |
| Camel riding — 2 hours | 40 | TBD | Group | 2 Hours | |

### Water Parks, Shows & City Experiences
| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Makadi Water World | 65 | 25 | Group | TBD | |
| Hurghada Grand Aquarium | 60 | 30 | Group | TBD | |
| Sandcity | 20 | 10 | Group | TBD | |
| Ozirea Harbour | **MISSING** | **MISSING** | TBD | TBD | No price listed in source document — confirm with client |
| Dolphin World only Show | 35 | 20 | Group | TBD | |
| Dolphin World Show and swimming with a Dolphin | 90 | 80 | Group | TBD | Source typo: "Dolpin" |
| El Gouna visit | 50 | TBD | Group | TBD | |
| Hurghada Sightseeing | 30 | TBD | Group | TBD | |

### Wellness & SPA
| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| SPA Massage | 35 (from) | N/A | Group | TBD | Source says "€35 up" — confirm package tiers if needed |
| SPA Hamam | 50 | N/A | Group | TBD | |

### Photo-Shooting
| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Photo-Shooting | 100 | N/A | Private | TBD | Confirm if per session or per person |
| Photo-Shooting with flying dress | 130 | N/A | Private | TBD | Confirm if per session or per person |
| Photo-Shooting with flying dress and horse or camel | 200 | N/A | Private | TBD | Confirm if per session or per person |

### Transfers (From Hurghada — Limo / Bus)
> Note: The standalone public `/transfers` route is currently disabled (`notFound()`). Confirm whether these should be entered into `/admin/transfer-service` / `/admin/private-vehicles` for internal/trip-addon use, or if transfers should be re-enabled on the frontend.

| Route | Limo Price (EUR) | Bus Price (EUR) |
| :--- | ---: | ---: |
| Transfer Hurghada | 20 | 25 |
| Transfer Sahl Hasheesh | 30 | 35 |
| Transfer Makadi | 30 | 35 |
| Transfer Somabay | 40 | 45 |
| Transfer El Gouna | 30 | 35 |
| Transfer Safaga | 40 | 45 |
| Transfer Cairo | 160 | 200 |
| Transfer Luxor | 140 | 160 |
| Transfer Marsa Alam | 90 | 100 |

---

## 3. Cultural Trips from Hurghada

| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Cairo & Pyramids by bus | 60 | TBD | Group | TBD | |
| Cairo & Pyramids & Grand Egyptian Museum by bus | 80 | TBD | Group | TBD | |
| Cairo & Pyramids & Grand Egyptian Museum incl lunch | 160 | TBD | Group | TBD | Minimum 2 persons |
| Cairo by plane | 290 | TBD | Group | TBD | |
| Private Luxor day trip | 150 | TBD | Private | 1 Day | |
| Luxor — 2 days with balloon flight | 280 | TBD | Group | 2 Days | |

---

## 4. Marsa Alam & Port Ghalib

| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Abu Dabbab — turtle snorkeling | 45 | TBD | Group | TBD | |
| Sharm El Luli & El Qulaan Lagoon | 55 | TBD | Group | TBD | |
| Hamata / Qulaan Islands boat trip | 55 | TBD | Group | TBD | |
| Dolphin snorkeling day trip | 60 | TBD | Group | TBD | |
| Sataya Reef — overnight trip | 160 | TBD | Group | Overnight | |
| Quad safari | 45 | TBD | Group | TBD | |
| Super Safari | 60 | TBD | Group | TBD | |
| Luxor day trip | 100 | TBD | Group | 1 Day | |

---

## 5. Cairo & Giza (Departing Cairo)

> Note from source: *Prices generally require at least 2 travellers.*

| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Giza Pyramids — half day incl guide | 60 | TBD | Group | Half Day | |
| Pyramids & Grand Egyptian Museum incl guide | 110 | TBD | Group | TBD | |
| Grand Egyptian Museum excursion | 80 | TBD | Group | TBD | |
| Saqqara & Dahshur incl guide | 80 | TBD | Group | TBD | |
| Egyptian Museum & Old Cairo incl guide | 85 | TBD | Group | TBD | |
| National Museum of Egyptian Civilization & Old Cairo incl guide | 85 | TBD | Group | TBD | |
| Islamic Cairo walking tour | 45 | TBD | Group | TBD | |
| Khan El Khalili shopping excursion | 40 | TBD | Group | TBD | |
| Nile dinner cruise | 60 | TBD | Group | Evening | |
| Fayoum & Wadi El Rayan | 130 | TBD | Group | 1 Day | |

---

## 6. Luxor (Departing Luxor)

> Note from source: *Prices generally require at least 2 travellers.*

| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Full-day Luxor sightseeing (4 Temples excl. Tutankhamun) | 95 | TBD | Group | Full Day | |
| Karnak & Luxor temples | 60 | TBD | Group | TBD | |
| Valley of the Kings including Tutankhamun's tomb | 85 | TBD | Group | TBD | |
| Sunrise hot-air balloon | 90 | TBD | Group | Morning | |
| Dendera Temple — half day | 75 | TBD | Group | Half Day | |
| Dendera & Abydos | 135 | TBD | Group | 1 Day | |
| Sunset felucca sailing | 30 | TBD | Group | Evening | |
| Karnak Sound & Light Show | 45 | TBD | Group | Evening | |

---

## 7. Aswan & Abu Simbel (Departing Aswan)

> Note from source: *Prices generally require at least 2 travellers.*

| Trip Name | Adult Price (EUR) | Child Price (EUR) | Category | Duration | Notes |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Philae Temple excursion incl guide | 50 | TBD | Group | TBD | |
| Nubian village and National Park by boat (private) | 45 | TBD | Private | TBD | |
| Felucca sailing | 20 | TBD | Group | TBD | |
| Philae, High Dam & Unfinished Obelisk | 75 | TBD | Group | TBD | |
| Abu Simbel day trip (private) | 125 | TBD | Private | 1 Day | |
| Edfu & Kom Ombo day trip | 125 | TBD | Group | 1 Day | |
| Philae Sound & Light Show excursion incl guide (private) | 70 | TBD | Private | Evening | |

---

## 8. Items Requiring Client Clarification Before Data Entry

1. **Diving table (Page 1)**: Contains 8 blank rows with only `€` and no course/trip names or prices.
2. **Ozirea Harbour (Page 2)**: Listed with no price.
3. **Private Speedboat (Page 1)**: Priced **€190 per boat** (up to 6 guests) rather than per person — confirm how to represent this in trip pricing (`adultPrice` vs. `Price on Contact` + description).
4. **Photo-Shooting packages (Page 2)**: Confirm whether €100 / €130 / €200 are per session or per person.
5. **SPA Massage (Page 2)**: Listed as `€35 up` — confirm whether €35 is the base price or if add-on durations/tiers should be created as services.
6. **Child / Infant pricing**: Missing for most trips (only Mahmya variants, Glass bottom boat, Makadi Water World, Grand Aquarium, Sandcity, and Dolphin World variants specify Kids prices).
7. **Transfers table (Pages 2–3)**: 9 Limo/Bus routes are listed, while the public `/transfers` page is currently disabled. Confirm whether to add them to `/admin/transfer-service` / `/admin/private-vehicles` or ignore them.
8. **Missing metadata**: Descriptions, highlights, includes, excludes, pickup times (`timeFrom`), operating days (`availableDays`), durations, and photos for each item.
9. **Spelling corrections noted from source**: `Luch` -> `Lunch`, `Dolpin` -> `Dolphin`, `Nationalpark` -> `National Park`, `privat` -> `private`.
