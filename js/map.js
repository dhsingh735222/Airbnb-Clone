// =====================================================
// MAP.JS
//
// Google Maps integration + Geolocation API helpers.
//
// Every function here is safe to call even when
// CONFIG.GOOGLE_MAPS_API_KEY is empty or the user denies
// the location prompt — both paths resolve to a graceful
// fallback instead of throwing, so the rest of the app
// keeps working.
// =====================================================

// Muted "Airbnb-ish" grey map theme.
const MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#9e9e9e" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road.arterial", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#dadada" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#c9e8f5" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#ebebeb" }] },
];

let googleMapsPromise = null;

/**
 * Injects the Google Maps JS SDK once and resolves `true` when ready.
 * Resolves `false` (never rejects) if no API key is configured or the
 * script fails to load, so callers can always fall back gracefully.
 */
function loadGoogleMapsScript() {
  if (!CONFIG.GOOGLE_MAPS_API_KEY) return Promise.resolve(false);
  if (window.google && window.google.maps) return Promise.resolve(true);
  if (googleMapsPromise) return googleMapsPromise;

  googleMapsPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(CONFIG.GOOGLE_MAPS_API_KEY)}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(Boolean(window.google && window.google.maps));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });

  return googleMapsPromise;
}

/** Renders a styled placeholder when the map can't be shown (no key / no coords). */
function renderMapFallback(container, listings = []) {
  const withCoords = listings.filter((l) => l.location?.lat && l.location?.lng);
  const countMsg = withCoords.length
    ? ` for ${withCoords.length} listing${withCoords.length > 1 ? "s" : ""}`
    : "";

  container.innerHTML = `
    <div class="map-fallback">
      <i class="fa-solid fa-map-location-dot map-fallback__icon"></i>
      <p class="map-fallback__title">Map preview unavailable</p>
      <p class="map-fallback__hint">
        Add a Google Maps API key to <code>js/config.js</code> to see an interactive map${countMsg}.
      </p>
    </div>
  `;
}

/**
 * Renders a search-results map: one marker per listing showing its
 * nightly price, with an info window on click.
 */
async function initSearchMap(containerId, listings) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const validListings = listings.filter((l) => l.location?.lat && l.location?.lng);
  const ready = await loadGoogleMapsScript();

  if (!ready || !validListings.length) {
    renderMapFallback(container, listings);
    return;
  }

  const map = new google.maps.Map(container, {
    zoom: 3,
    center: { lat: validListings[0].location.lat, lng: validListings[0].location.lng },
    styles: MAP_STYLE,
    disableDefaultUI: true,
    zoomControl: true,
    clickableIcons: false,
  });

  const bounds = new google.maps.LatLngBounds();
  const infoWindow = new google.maps.InfoWindow();

  validListings.forEach((listing) => {
    const position = { lat: listing.location.lat, lng: listing.location.lng };
    const marker = new google.maps.Marker({
      position,
      map,
      label: {
        text: formatCurrency(listing.price.rate, listing.price.currency),
        color: "#ffffff",
        fontSize: "11px",
        fontWeight: "700",
      },
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 22,
        fillColor: "#222222",
        fillOpacity: 1,
        strokeWeight: 0,
      },
    });

    marker.addListener("click", () => {
      infoWindow.setContent(`
        <div class="map-info">
          <img src="${escapeHTML(listing.images[0])}" alt="" class="map-info__img" />
          <div>
            <strong>${escapeHTML(listing.title)}</strong><br>
            ${renderStars(listing.rating)} (${listing.reviewsCount})<br>
            ${formatCurrency(listing.price.rate, listing.price.currency)} / night
          </div>
        </div>
      `);
      infoWindow.open(map, marker);
    });

    bounds.extend(position);
  });

  if (validListings.length > 1) {
    map.fitBounds(bounds, 48);
  } else {
    map.setZoom(12);
  }
}

/**
 * Renders a single-listing map. Real Airbnb only shows an approximate
 * area (not the exact address) for guest privacy, so this draws a
 * translucent circle around the listing instead of a precise pin.
 */
async function initListingMap(containerId, listing) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { lat, lng } = listing.location || {};
  const ready = await loadGoogleMapsScript();

  if (!ready || lat === null || lng === null || lat === undefined || lng === undefined) {
    renderMapFallback(container, [listing]);
    return;
  }

  const map = new google.maps.Map(container, {
    zoom: 13,
    center: { lat, lng },
    styles: MAP_STYLE,
    disableDefaultUI: true,
    zoomControl: true,
    clickableIcons: false,
  });

  new google.maps.Circle({
    map,
    center: { lat, lng },
    radius: 700,
    fillColor: "#FF385C",
    fillOpacity: 0.15,
    strokeColor: "#FF385C",
    strokeOpacity: 0.5,
    strokeWeight: 2,
  });
}

/**
 * Resolves the user's current { lat, lng } via the Geolocation API.
 * Resolves `null` (never rejects) if unsupported, denied, or timed out.
 */
function getUserLocation() {
  return new Promise((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve({ lat: position.coords.latitude, lng: position.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 5 * 60 * 1000 }
    );
  });
}

/** Builds a Google Maps "Get Directions" deep link to a lat/lng. */
function getDirectionsUrl(lat, lng) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
