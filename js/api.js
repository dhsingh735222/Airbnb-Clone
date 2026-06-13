// =====================================================
// API.JS
//
// Talks to the RapidAPI "Airbnb13" API
// (https://rapidapi.com/3b-data-3b-data-default/api/airbnb13)
// and normalizes its response into the flat shape used
// throughout the app (the same shape as js/mockData.js).
//
// Every exported function degrades gracefully:
//  - no CONFIG.RAPIDAPI_KEY      -> bundled mock data
//  - network error / non-2xx     -> bundled mock data
//  - empty results                -> { listings: [] } so the UI
//                                     can show a "no results" state
// =====================================================

const API_BASE_URL = "https://airbnb13.p.rapidapi.com";

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80";
const PLACEHOLDER_AVATAR =
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=128&h=128&q=80";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Reads a dot-path ("price.rate") off an object, or returns undefined. */
function get(obj, path) {
  return path.split(".").reduce((acc, key) => (acc !== undefined && acc !== null ? acc[key] : undefined), obj);
}

/** Tries several dot-paths in order and returns the first defined value. */
function firstDefined(obj, paths, fallback) {
  for (const path of paths) {
    const value = get(obj, path);
    if (value !== undefined && value !== null) return value;
  }
  return fallback;
}

/**
 * Low-level fetch wrapper. Throws an Error with a `.code` so callers
 * can branch on MISSING_API_KEY / INVALID_API_KEY / NETWORK_ERROR / API_ERROR.
 */
async function apiRequest(endpoint, params = {}) {
  if (!CONFIG.RAPIDAPI_KEY) {
    const err = new Error("No RapidAPI key configured (js/config.js)");
    err.code = "MISSING_API_KEY";
    throw err;
  }

  const url = new URL(API_BASE_URL + endpoint);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  let response;
  try {
    response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": CONFIG.RAPIDAPI_KEY,
        "X-RapidAPI-Host": CONFIG.RAPIDAPI_HOST,
      },
    });
  } catch {
    const err = new Error("Network error while reaching the Airbnb API");
    err.code = "NETWORK_ERROR";
    throw err;
  }

  if (response.status === 401 || response.status === 403) {
    const err = new Error("RapidAPI key was rejected (401/403)");
    err.code = "INVALID_API_KEY";
    throw err;
  }
  if (!response.ok) {
    const err = new Error(`Airbnb API responded with ${response.status}`);
    err.code = "API_ERROR";
    throw err;
  }

  return response.json();
}

/** Builds an estimated cost breakdown from a nightly rate. */
function estimatePriceBreakdown(rate, currency, nights = 5) {
  const safeRate = Number(rate) || 0;
  const basePrice = Math.round(safeRate * nights);
  const cleaningFee = Math.round(safeRate * 0.4);
  const serviceFee = Math.round(basePrice * 0.13);
  const taxes = Math.round(basePrice * 0.07);
  const total = basePrice + cleaningFee + serviceFee + taxes;
  return { nights, basePrice, cleaningFee, serviceFee, taxes, total, currency, estimated: true };
}

/** Passes through an already-normalized breakdown (e.g. from mockData), else estimates one. */
function normalizePriceBreakdown(raw, rate, currency) {
  const existing = raw.priceBreakdown;
  if (existing && typeof existing.total === "number") {
    return { estimated: false, ...existing, currency: existing.currency || currency };
  }
  return estimatePriceBreakdown(rate, currency);
}

/** Converts one raw Airbnb13 listing (search result or detail) into the app's normalized shape. */
function normalizeListing(raw) {
  const rawImages = firstDefined(raw, ["images", "photos"], []);
  const images = (Array.isArray(rawImages) ? rawImages : [])
    .map((img) => (typeof img === "string" ? img : img.large || img.url || img.picture))
    .filter(Boolean);

  const rate = Number(firstDefined(raw, ["price.rate", "price.amount", "price"], 0)) || 0;
  const total = firstDefined(raw, ["price.total", "price.totalPrice"], null);
  const currency = firstDefined(raw, ["price.currency"], "USD");

  const lat = Number(firstDefined(raw, ["lat", "location.lat", "coordinate.latitude"], null));
  const lng = Number(firstDefined(raw, ["lng", "lon", "location.lng", "coordinate.longitude"], null));

  return {
    id: String(firstDefined(raw, ["id", "listingId"], "")),
    title: firstDefined(raw, ["name", "title"], "Untitled stay"),
    propertyType: firstDefined(raw, ["propertyType", "type"], "Stay"),
    roomType: firstDefined(raw, ["roomType"], "Entire home"),
    images: images.length ? images : [PLACEHOLDER_IMAGE],
    location: {
      city: firstDefined(raw, ["location.city", "city", "address"], "Unknown location"),
      address: firstDefined(raw, ["location.address", "address", "city"], "Address unavailable"),
      lat: Number.isFinite(lat) ? lat : null,
      lng: Number.isFinite(lng) ? lng : null,
    },
    beds: Number(firstDefined(raw, ["beds"], 0)) || 0,
    bedrooms: Number(firstDefined(raw, ["bedrooms"], 0)) || 0,
    bathrooms: Number(firstDefined(raw, ["bathrooms", "baths"], 0)) || 0,
    personCapacity: Number(firstDefined(raw, ["personCapacity", "persons", "guestLabel"], 0)) || 0,
    rating: Number(firstDefined(raw, ["rating", "avgRating", "star_rating"], 0)) || 0,
    reviewsCount: Number(firstDefined(raw, ["reviewsCount", "reviews_count"], 0)) || 0,
    isSuperhost: Boolean(firstDefined(raw, ["isSuperhost", "host.isSuperhost"], false)),
    rareFind: Boolean(firstDefined(raw, ["rareFind"], false)),
    amenities: firstDefined(raw, ["previewAmenities", "amenities"], []),
    price: {
      rate,
      total: total !== null ? Number(total) : null,
      currency,
      qualifier: firstDefined(raw, ["price.qualifier"], "night"),
    },
    priceBreakdown: normalizePriceBreakdown(raw, rate, currency),
    host: {
      id: String(firstDefined(raw, ["host.id", "user.id"], "")),
      name: firstDefined(raw, ["host.name", "user.firstName"], "Host"),
      thumbnail: firstDefined(raw, ["host.thumbnail", "user.thumbnailUrl", "user.pictureUrl"], PLACEHOLDER_AVATAR),
      isSuperhost: Boolean(firstDefined(raw, ["host.isSuperhost", "isSuperhost"], false)),
    },
    reviews: firstDefined(raw, ["reviews"], []),
  };
}

/** Detail responses sometimes nest the listing under data / pdp_listing_detail. */
function normalizeListingDetails(raw) {
  const detail = firstDefined(raw, ["data.pdp_listing_detail", "pdp_listing_detail", "data"], raw);
  return normalizeListing(detail);
}

/**
 * Searches listings by free-text location.
 * Returns { listings, source: "api" | "mock", reason? }.
 */
async function searchListings(location, page = 1) {
  if (!CONFIG.RAPIDAPI_KEY) {
    await delay(500); // keep skeleton loaders visible even on the sample-data path
    return { listings: filterMockByLocation(location), source: "mock", reason: "MISSING_API_KEY" };
  }

  try {
    const data = await apiRequest("/search-location", { location, page, currency: "USD" });
    const results = firstDefined(data, ["results", "data.results", "data.list"], []);
    if (!Array.isArray(results) || results.length === 0) {
      return { listings: [], source: "api", reason: "NO_RESULTS" };
    }
    return { listings: results.map(normalizeListing), source: "api" };
  } catch (err) {
    console.warn("[api] searchListings: falling back to sample data —", err.message);
    return { listings: filterMockByLocation(location), source: "mock", reason: err.code || "API_ERROR" };
  }
}

/**
 * Fetches a single listing's full details by id.
 * Returns { listing, source: "api" | "mock", reason? }.
 */
async function getListingDetails(id) {
  if (!CONFIG.RAPIDAPI_KEY) {
    await delay(400);
    const fallback = MOCK_LISTINGS.find((l) => l.id === String(id)) || MOCK_LISTINGS[0];
    return { listing: fallback, source: "mock", reason: "MISSING_API_KEY" };
  }

  try {
    const data = await apiRequest("/property", { id, currency: "USD" });
    return { listing: normalizeListingDetails(data), source: "api" };
  } catch (err) {
    console.warn("[api] getListingDetails: falling back to sample data —", err.message);
    const fallback = MOCK_LISTINGS.find((l) => l.id === String(id)) || MOCK_LISTINGS[0];
    return { listing: fallback, source: "mock", reason: err.code || "API_ERROR" };
  }
}
