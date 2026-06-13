# Airbnb Clone (HTML5 + CSS3 + Vanilla JS)

A front-end clone of the Airbnb home/search and listing detail pages, built
with **plain HTML5, CSS3, and vanilla ES6+ JavaScript** — no frameworks, no
build step, no npm install required.

It works fully out of the box with bundled sample data, and upgrades itself
automatically to live data once you add your own API keys.

---

## Quick Start

1. Open the `Airbnb-Clone` folder in **VS Code**.
2. Install the **Live Server** extension (if you don't have it).
3. Right-click `index.html` → **"Open with Live Server"**.
4. The site opens at `http://127.0.0.1:5500`.

That's it — no `npm install`, no build tools. The app runs immediately with
sample listings (see [How the fallback works](#how-the-fallback-works) below).

---

## Project Structure

```
Airbnb-Clone/
│
├── index.html          # Home / search results page
├── listing.html         # Listing detail page
│
├── styles/
│   ├── main.css         # variables, reset, layout, buttons, badges, footer
│   ├── navbar.css        # sticky navbar, search bar, profile menu
│   ├── cards.css         # listing cards + skeleton loaders
│   ├── modal.css          # price breakdown modal
│   ├── map.css            # map containers, fallback preview
│   └── responsive.css      # mobile / tablet / laptop breakpoints
│
├── js/
│   ├── config.js         # API keys live here (see API Setup)
│   ├── mockData.js         # bundled sample listings (fallback data)
│   ├── utils.js             # formatting, distance, stars, helpers
│   ├── api.js                # RapidAPI Airbnb13 client + normalization
│   ├── map.js                  # Google Maps + Geolocation
│   ├── modal.js                 # price breakdown modal logic
│   ├── listings.js               # card/detail rendering, search
│   └── app.js                     # entry point, wires pages together
│
├── assets/
│   ├── images/           # (reserved for any local images you add)
│   ├── icons/             # (reserved for any local icons you add)
│   └── logos/
│       └── airbnb-logo.svg
│
├── .env.example          # documents the two required keys
└── README.md
```

---

## API Setup

### 1. RapidAPI "Airbnb13"

1. Subscribe to the free tier at
   https://rapidapi.com/3b-data-3b-data-default/api/airbnb13
2. Copy your **X-RapidAPI-Key**.
3. Open [js/config.js](js/config.js) and paste it in:

   ```js
   const CONFIG = {
     RAPIDAPI_KEY: "YOUR_RAPIDAPI_KEY_HERE",
     RAPIDAPI_HOST: "airbnb13.p.rapidapi.com",
     GOOGLE_MAPS_API_KEY: "",
   };
   ```

This project is plain client-side HTML/CSS/JS with **no build step**, so it
can't read a `.env` file directly — `js/config.js` *is* the runtime config.
`.env.example` documents the same two variable names for reference.

### 2. Google Maps JavaScript API

1. Create a key in the [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
   and enable the **Maps JavaScript API**.
2. Paste it into `GOOGLE_MAPS_API_KEY` in `js/config.js`.

⚠️ **Never commit real API keys.** If you fill in real values, add
`js/config.js` to your `.gitignore` (it ships with empty placeholders so it's
safe to commit as-is).

---

## How the Fallback Works

Every API call degrades gracefully so the app **always renders something
real**:

| Situation | What happens |
| --- | --- |
| `RAPIDAPI_KEY` is empty | Search & listing pages use [js/mockData.js](js/mockData.js) (6 sample stays across NYC, Paris, Tokyo, Bali, Cape Town, Reykjavik) |
| RapidAPI key invalid (401/403) | Falls back to sample data + shows an error banner |
| Network error | Falls back to sample data + shows an error banner |
| Search returns 0 results | Shows a "No stays found — try another destination" message |
| Empty search query | Shows a validation message, no request is sent |
| `GOOGLE_MAPS_API_KEY` is empty | Map sections show a styled "Map preview unavailable" placeholder; **Get Directions** still works (it's a plain Google Maps URL) |
| Geolocation denied/unsupported | Distance ("2.4 km away") is hidden with a hint to enable location access |

---

## Features

- **Navbar** — logo, destination search, "Become a Host", language globe,
  profile dropdown menu.
- **Search** — searches RapidAPI Airbnb13 by location; renders skeleton
  loaders while loading.
- **Listing cards** — image, title, location, property type, beds/baths,
  rating, price, distance from you, amenities preview, Superhost / 🔥 Rare
  find badges, save (heart) toggle, hover animations.
- **Listing detail page** (`listing.html?id=...`) — photo gallery, full
  address, host card (avatar, ID, Superhost), full amenities list, reviews
  with star ratings, price summary, map, and **Get Directions**.
- **Booking cost breakdown modal** — "View price details" opens a modal with
  base rate, cleaning fee, service fee, taxes, and total (uses real API
  values when available, otherwise a clearly-labeled estimate).
- **Google Maps** — markers for every search result (price pins +
  info windows) on the home page, and an approximate-area circle on the
  listing page.
- **Geolocation + distance** — `navigator.geolocation` is used to show how
  far each listing is from you, and to power the directions link.
- **Responsive** — CSS Grid/Flexbox layout with breakpoints for mobile
  (≤600px / ≤380px), tablet (≤900px), and laptop (≤1200px); a "Show
  map / Show list" toggle replaces the side-by-side map below the laptop
  breakpoint.

---

## Tech Used

- **HTML5** — semantic elements (`nav`, `main`, `section`, `aside`, `footer`)
- **CSS3** — Grid, Flexbox, CSS variables, transitions, media queries
- **Vanilla JavaScript (ES6+)** — modules-by-file, `fetch`, `async/await`,
  Geolocation API, Google Maps JS API
- **Google Fonts** — Inter
- **Font Awesome 6** (CDN) — icons throughout

---

## Notes

- "Save" (heart) and "Reserve" buttons are interactive but intentionally do
  not persist data or process payments — this is a front-end clone with no
  backend.
- The price breakdown is read from the API response when present; otherwise
  it's estimated from the nightly rate (clearly marked in the modal).
