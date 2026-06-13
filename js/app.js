// =====================================================
// APP.JS
// Entry point. Reads `data-page` on <body> to decide whether
// this is the search page (index.html) or the detail page
// (listing.html), then wires up that page's behavior.
// =====================================================

const DEFAULT_LOCATION = "New York";

document.addEventListener("DOMContentLoaded", () => {
  initProfileMenu();

  const page = document.body.dataset.page;
  if (page === "home") {
    initHomePage();
  } else if (page === "listing") {
    initListingPage();
    initSearchRedirect();
  }
});

// -----------------------------------------------------
// Shared navbar behavior
// -----------------------------------------------------

/** Toggles the profile dropdown and closes it on outside click. */
function initProfileMenu() {
  const toggle = qs("#profile-menu-toggle");
  const menu = qs("#profile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    menu.classList.toggle("is-open");
  });

  document.addEventListener("click", (event) => {
    if (menu.classList.contains("is-open") && !menu.contains(event.target) && event.target !== toggle) {
      menu.classList.remove("is-open");
    }
  });
}

/** On listing.html, the navbar search box just jumps back to the search page with that query. */
function initSearchRedirect() {
  const form = qs("#search-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = qs("#search-input", form)?.value.trim();
    window.location.href = value ? `index.html?location=${encodeURIComponent(value)}` : "index.html";
  });
}

// -----------------------------------------------------
// Home / search page (index.html)
// -----------------------------------------------------

function initHomePage() {
  const els = {
    form: qs("#search-form"),
    input: qs("#search-input"),
    grid: qs("#listings-grid"),
    heading: qs("#results-heading"),
    banner: qs("#status-banner"),
  };

  let userCoords = null;
  let currentListings = [];

  attachFavoriteToggle(els.grid);
  initMapToggle();

  const initialLocation = getQueryParam("location") || DEFAULT_LOCATION;
  if (els.input) els.input.value = initialLocation;

  performSearch(initialLocation, els, userCoords).then((listings) => {
    currentListings = listings;
    // Geolocation may have resolved while the search was in flight —
    // render the distance-aware cards immediately if so.
    if (userCoords && currentListings.length) {
      renderListingCards(els.grid, currentListings, userCoords);
    }
  });

  // Resolve the user's location in the background; once known, re-render
  // the current cards so each one shows "X km away".
  getUserLocation().then((coords) => {
    userCoords = coords;
    if (coords && currentListings.length) {
      renderListingCards(els.grid, currentListings, userCoords);
    }
  });

  els.form?.addEventListener("submit", (event) => {
    event.preventDefault();
    performSearch(els.input.value, els, userCoords).then((listings) => {
      currentListings = listings;
    });
  });
}

/** Mobile-only "Show map / Show list" toggle (the grid and map share one column below the tablet breakpoint). */
function initMapToggle() {
  const toggle = qs("#map-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const showingMap = document.body.classList.toggle("show-map");
    toggle.innerHTML = showingMap
      ? '<i class="fa-solid fa-list-ul"></i> Show list'
      : '<i class="fa-solid fa-map"></i> Show map';
  });
}

// -----------------------------------------------------
// Listing detail page (listing.html)
// -----------------------------------------------------

async function initListingPage() {
  initModal();

  const id = getQueryParam("id");
  const { listing } = await getListingDetails(id);

  renderListingDetail(listing);
  initListingMap("listing-map", listing);
  renderDistance(listing, null);

  qs("#reserve-btn")?.addEventListener("click", () => {
    showToast("This is a demo clone — booking isn't implemented.");
  });

  const userCoords = await getUserLocation();
  renderDistance(listing, userCoords);
}
