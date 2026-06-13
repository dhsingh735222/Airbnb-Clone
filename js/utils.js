// =====================================================
// UTILS.JS
// Small, dependency-free helpers shared by every page.
// =====================================================

/** querySelector shorthand */
const qs = (selector, scope = document) => scope.querySelector(selector);

/** querySelectorAll shorthand, returned as a real array */
const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/** Reads a query-string parameter from the current URL. */
function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/** Escapes user/API text before it is dropped into innerHTML. */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

/** Formats a number as currency, e.g. formatCurrency(977, "USD") -> "$977". */
function formatCurrency(amount, currency = "USD") {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return "—";
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `$${Math.round(amount)}`;
  }
}

/**
 * Renders a 5-star rating as Font Awesome icons (full / half / empty).
 * Returns an HTML string — caller is responsible for inserting it.
 */
function renderStars(rating = 0) {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
  let html = "";
  for (let i = 1; i <= 5; i++) {
    if (safeRating >= i) {
      html += '<i class="fa-solid fa-star"></i>';
    } else if (safeRating >= i - 0.5) {
      html += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      html += '<i class="fa-regular fa-star"></i>';
    }
  }
  return html;
}

/** Maps amenity names to a Font Awesome icon class, with a sensible default. */
const AMENITY_ICONS = {
  wifi: "fa-solid fa-wifi",
  kitchen: "fa-solid fa-kitchen-set",
  "air conditioning": "fa-solid fa-snowflake",
  "free parking": "fa-solid fa-square-parking",
  washer: "fa-solid fa-suitcase-rolling",
  "dedicated workspace": "fa-solid fa-laptop",
  tv: "fa-solid fa-tv",
  elevator: "fa-solid fa-elevator",
  "eiffel tower view": "fa-solid fa-binoculars",
  heating: "fa-solid fa-fire-flame-simple",
  iron: "fa-solid fa-shirt",
  "hair dryer": "fa-solid fa-wind",
  hangers: "fa-solid fa-shirt",
  "smart lock": "fa-solid fa-lock",
  refrigerator: "fa-solid fa-box",
  "private pool": "fa-solid fa-person-swimming",
  "rice field view": "fa-solid fa-mountain-sun",
  "breakfast included": "fa-solid fa-mug-saucer",
  "outdoor shower": "fa-solid fa-shower",
  "mountain view": "fa-solid fa-mountain",
  pool: "fa-solid fa-person-swimming",
  "gym access": "fa-solid fa-dumbbell",
  balcony: "fa-solid fa-door-open",
  "hot tub": "fa-solid fa-hot-tub-person",
  fireplace: "fa-solid fa-fire",
  "northern lights view": "fa-solid fa-star",
};

function getAmenityIcon(name) {
  return AMENITY_ICONS[(name || "").toLowerCase()] || "fa-solid fa-circle-check";
}

/** Returns the first `count` amenities for the card "amenities preview". */
function getPreviewAmenities(listing, count = 3) {
  return (listing.amenities || []).slice(0, count);
}

const EARTH_RADIUS_KM = 6371;
const toRad = (deg) => (deg * Math.PI) / 180;

/** Haversine great-circle distance between two lat/lng points, in km. */
function getDistanceKm(lat1, lng1, lat2, lng2) {
  if ([lat1, lng1, lat2, lng2].some((v) => v === null || v === undefined || Number.isNaN(v))) {
    return null;
  }
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/** Formats a distance in km as "850 m away" or "2.4 km away". */
function formatDistance(km) {
  if (km === null || km === undefined) return null;
  if (km < 1) return `${Math.round(km * 1000)} m away`;
  return `${km.toFixed(1)} km away`;
}

/** Debounces rapid calls (used on the search input). */
function debounce(fn, wait = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/** Returns the markup for one shimmering skeleton listing card. */
function skeletonCardHTML() {
  return `
    <div class="card card--skeleton" aria-hidden="true">
      <div class="card__image skeleton"></div>
      <div class="card__body">
        <div class="skeleton skeleton-line skeleton-line--title"></div>
        <div class="skeleton skeleton-line skeleton-line--short"></div>
        <div class="skeleton skeleton-line skeleton-line--short"></div>
      </div>
    </div>
  `;
}

/**
 * Shows a dismissible status banner (info / error / empty) inside `container`.
 * Used for "no results", API failures, and offline/mock notices.
 */
function showBanner(container, message, type = "info") {
  if (!container) return;
  container.innerHTML = `
    <div class="banner banner--${type}" role="status">
      <i class="fa-solid ${type === "error" ? "fa-triangle-exclamation" : "fa-circle-info"}"></i>
      <span>${escapeHTML(message)}</span>
    </div>
  `;
}

function clearBanner(container) {
  if (container) container.innerHTML = "";
}

/** Shows a brief floating toast notification (auto-hides after 3s). */
function showToast(message) {
  let toast = qs("#toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
}
