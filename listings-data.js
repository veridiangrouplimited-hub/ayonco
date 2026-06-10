/* ═══════════════════════════════════════════════════════
   PROPERTY LISTINGS DATA — Ayo Ogundairo & Co.
   ─────────────────────────────────────────────────────────
   ⚠ ALL ENTRIES BELOW ARE PLACEHOLDERS / SAMPLE DATA.
   To update the Properties page, edit this file only:
     - title:    short property name
     - location: "Abuja" or "Lagos" (the filter builds itself)
     - type:     "Residential" or "Commercial"
     - status:   "For Sale" or "To Let"
     - price:    number in naira, no commas (annual rent if To Let)
     - beds:     number of bedrooms (omit or 0 for commercial)
     - size:     display text, e.g. "450 sqm"
     - summary:  one or two short sentences
     - image:    path to a photo (add new photos to the images/ folder)
   ═══════════════════════════════════════════════════════ */
window.AOC_LISTINGS = [
  {
    title: "4-Bedroom Terrace Duplex, Garki II",
    location: "Abuja", type: "Residential", status: "For Sale",
    price: 185000000, beds: 4, size: "320 sqm",
    summary: "Well-finished terrace duplex with BQ in a secured estate, minutes from the Central Business District. C of O available.",
    image: "images/listing-1.jpg"
  },
  {
    title: "5-Bedroom Detached Duplex, Maitama",
    location: "Abuja", type: "Residential", status: "For Sale",
    price: 650000000, beds: 5, size: "700 sqm",
    summary: "Premium detached residence on a corner plot with mature landscaping, swimming pool and 2-room BQ.",
    image: "images/listing-2.jpg"
  },
  {
    title: "3-Bedroom Apartment, Wuse 2",
    location: "Abuja", type: "Residential", status: "To Let",
    price: 7500000, beds: 3, size: "180 sqm",
    summary: "Spacious serviced apartment with dedicated parking and 24-hour power in a managed block.",
    image: "images/listing-3.jpg"
  },
  {
    title: "Office Floor, Central Business District",
    location: "Abuja", type: "Commercial", status: "To Let",
    price: 28000000, beds: 0, size: "480 sqm",
    summary: "Open-plan office floor in a Grade A building — raised floors, central cooling, ample parking and standby power.",
    image: "images/cta-bg.jpg"
  },
  {
    title: "4-Bedroom Semi-Detached, Lekki Phase 1",
    location: "Lagos", type: "Residential", status: "For Sale",
    price: 320000000, beds: 4, size: "350 sqm",
    summary: "Contemporary semi-detached duplex with BQ, fitted kitchen and smart-home wiring, in a gated estate off Admiralty Way.",
    image: "images/listing-4.jpg"
  },
  {
    title: "2-Bedroom Apartment, Ikeja GRA",
    location: "Lagos", type: "Residential", status: "To Let",
    price: 5500000, beds: 2, size: "120 sqm",
    summary: "Neat upper-floor apartment in a quiet, well-managed compound — ideal for young professionals.",
    image: "images/listing-6.jpg"
  }
];
