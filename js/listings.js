// =====================================================
// LISTINGS.JS
//
// Rendering for both pages:
//  - index.html   -> skeletons, search result cards, banners
//  - listing.html -> full listing detail view
// =====================================================

// -----------------------------------------------------
// Search results (index.html)
// -----------------------------------------------------

/** Fills `container` with `count` shimmering placeholder cards. */
function renderSkeletonGrid(container, count = 8) {
  if (!container) return;
  container.innerHTML = Array.from({ length: count }, skeletonCardHTML).join("");
}

/** Builds the markup for one listing card, including an optional distance line. */
function cardHTML(listing, userCoords) {
  const distanceKm =
    userCoords && listing.location.lat !== null
      ? getDistanceKm(userCoords.lat, userCoords.lng, listing.location.lat, listing.location.lng)
      : null;
  const distanceLabel = formatDistance(distanceKm);

  const badges = `
    ${listing.isSuperhost ? '<span class="badge badge--superhost"><i class="fa-solid fa-medal"></i> Superhost</span>' : ""}
    ${listing.rareFind ? '<span class="badge badge--rarefind">🔥 Rare find</span>' : ""}
  `;

  const amenities = getPreviewAmenities(listing, 3)
    .map((a) => `<li><i class="${getAmenityIcon(a)}"></i> ${escapeHTML(a)}</li>`)
    .join("");

  const bedLabel = `${listing.beds} bed${listing.beds === 1 ? "" : "s"}`;
  const bathLabel = `${listing.bathrooms} bath${listing.bathrooms === 1 ? "" : "s"}`;

  return `
    <a class="card" href="listing.html?id=${encodeURIComponent(listing.id)}" data-id="${escapeHTML(listing.id)}">
      <div class="card__image-wrap">
        <img class="card__image" src="${escapeHTML(listing.images[0])}" alt="${escapeHTML(listing.title)}" loading="lazy" />
        <div class="card__badges">${badges}</div>
        <button class="card__favorite" type="button" aria-label="Save listing">
          <i class="fa-regular fa-heart"></i>
        </button>
      </div>
      <div class="card__body">
        <div class="card__top">
          <h3 class="card__title">${escapeHTML(listing.title)}</h3>
          <span class="card__rating"><i class="fa-solid fa-star"></i> ${listing.rating.toFixed(2)}</span>
        </div>
        <p class="card__location">${escapeHTML(listing.location.city)}</p>
        <p class="card__meta">${escapeHTML(listing.propertyType)} · ${bedLabel} · ${bathLabel}</p>
        ${distanceLabel ? `<p class="card__distance"><i class="fa-solid fa-location-arrow"></i> ${distanceLabel}</p>` : ""}
        ${amenities ? `<ul class="card__amenities">${amenities}</ul>` : ""}
        <p class="card__price"><strong>${formatCurrency(listing.price.rate, listing.price.currency)}</strong> night</p>
      </div>
    </a>
  `;
}

/** Renders the full grid of listing cards. */
function renderListingCards(container, listings, userCoords) {
  if (!container) return;
  container.innerHTML = listings.map((listing) => cardHTML(listing, userCoords)).join("");
}

/**
 * Delegated click handler for the heart "save" buttons — toggles a
 * filled/outline heart without navigating to the listing page.
 * Safe to call once; works for cards rendered after this call too.
 */
function attachFavoriteToggle(container) {
  if (!container) return;
  container.addEventListener("click", (event) => {
    const button = event.target.closest(".card__favorite");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    button.classList.toggle("is-saved");
    const icon = qs("i", button);
    icon.classList.toggle("fa-regular");
    icon.classList.toggle("fa-solid");
  });
}

/**
 * Runs a search and updates the grid, heading, banner, and map.
 * Handles every error-handling requirement: empty query, API failure,
 * invalid key, network error, and "no results".
 */
async function performSearch(location, els, userCoords) {
  clearBanner(els.banner);

  const trimmed = (location || "").trim();
  if (!trimmed) {
    showBanner(els.banner, "Please enter a destination to search.", "info");
    return [];
  }

  renderSkeletonGrid(els.grid, 8);
  if (els.heading) els.heading.textContent = `Searching stays in ${trimmed}…`;

  const { listings, source, reason } = await searchListings(trimmed);

  if (!listings.length) {
    els.grid.innerHTML = "";
    if (els.heading) els.heading.textContent = "0 stays found";
    showBanner(els.banner, `No stays found for "${trimmed}". Try another destination.`, "info");
    initSearchMap("map", []);
    return [];
  }

  renderListingCards(els.grid, listings, userCoords);
  if (els.heading) {
    els.heading.textContent = `${listings.length} stay${listings.length === 1 ? "" : "s"} in ${trimmed}`;
  }
  initSearchMap("map", listings);

  if (source === "mock") {
    const messages = {
      MISSING_API_KEY: "Showing sample listings — add your RapidAPI key in js/config.js for live results.",
      INVALID_API_KEY: "Your RapidAPI key was rejected — showing sample listings instead.",
      NETWORK_ERROR: "Couldn't reach the Airbnb API (network error) — showing sample listings.",
      API_ERROR: "The Airbnb API returned an error — showing sample listings.",
    };
    showBanner(els.banner, messages[reason] || "Showing sample listings.", reason === "MISSING_API_KEY" ? "info" : "error");
  }

  return listings;
}

// -----------------------------------------------------
// Listing detail page (listing.html)
// -----------------------------------------------------

/** Renders the photo gallery: one large hero image plus a thumbnail grid. */
function renderGallery(listing) {
  const gallery = qs("#gallery");
  if (!gallery) return;
  const images = listing.images.slice(0, 4);
  gallery.innerHTML = images
    .map(
      (src, i) => `
        <img
          src="${escapeHTML(src)}"
          alt="${escapeHTML(listing.title)} — photo ${i + 1}"
          class="gallery__img${i === 0 ? " gallery__img--main" : ""}"
          loading="lazy"
        />
      `
    )
    .join("");
}

/** Renders Superhost / Rare find badges. */
function renderBadges(container, listing) {
  if (!container) return;
  container.innerHTML = `
    ${listing.isSuperhost ? '<span class="badge badge--superhost"><i class="fa-solid fa-medal"></i> Superhost</span>' : ""}
    ${listing.rareFind ? '<span class="badge badge--rarefind">🔥 Rare find</span>' : ""}
  `;
}

/** Renders the full amenities list (not just the 3-item preview). */
function renderAmenities(listing) {
  const list = qs("#amenities-list");
  if (!list) return;
  const amenities = listing.amenities || [];
  list.innerHTML = amenities.length
    ? amenities.map((a) => `<li><i class="${getAmenityIcon(a)}"></i> ${escapeHTML(a)}</li>`).join("")
    : "<li>No amenities listed for this stay.</li>";
}

/** Renders the host card: thumbnail, name, user id, Superhost status. */
function renderHost(listing) {
  const { host } = listing;
  const thumb = qs("#host-thumbnail");
  if (thumb) {
    thumb.src = host.thumbnail;
    thumb.alt = host.name;
  }
  const name = qs("#host-name");
  if (name) name.textContent = `Hosted by ${host.name}`;

  const id = qs("#host-id");
  if (id) id.textContent = `Host ID: ${host.id || "—"}`;

  const superhost = qs("#host-superhost");
  if (superhost) superhost.hidden = !host.isSuperhost;
}

/** Renders the reviews list with star ratings. */
function renderReviews(listing) {
  const list = qs("#reviews-list");
  if (!list) return;
  const reviews = listing.reviews || [];
  list.innerHTML = reviews.length
    ? reviews
        .map(
          (review) => `
            <li class="review">
              <div class="review__header">
                <strong class="review__author">${escapeHTML(review.author)}</strong>
                <span class="review__date">${escapeHTML(review.date)}</span>
              </div>
              <div class="review__stars">${renderStars(review.rating)}</div>
              <p class="review__comment">${escapeHTML(review.comment)}</p>
            </li>
          `
        )
        .join("")
    : "<li>No reviews yet for this stay.</li>";
}

/** Renders the price summary card and wires up the "View Price Details" modal trigger. */
function renderPriceSummary(listing) {
  const { price, priceBreakdown } = listing;
  const rate = qs("#price-rate");
  if (rate) rate.textContent = formatCurrency(price.rate, price.currency);

  const nights = qs("#price-nights");
  if (nights) {
    nights.textContent = `${formatCurrency(price.rate, price.currency)} x ${priceBreakdown.nights} night${priceBreakdown.nights === 1 ? "" : "s"}`;
  }

  const total = qs("#price-total");
  if (total) total.textContent = formatCurrency(priceBreakdown.total, priceBreakdown.currency);

  const button = qs("#view-price-details");
  if (button) button.addEventListener("click", () => openPriceModal(listing));
}

/** Sets up the "Get Directions" link to open Google Maps directions for this listing. */
function renderDirections(listing) {
  const button = qs("#directions-btn");
  if (!button) return;
  const { lat, lng } = listing.location;
  if (lat === null || lng === null || lat === undefined || lng === undefined) {
    button.hidden = true;
    return;
  }
  button.href = getDirectionsUrl(lat, lng);
}

/** Shows distance from the user's current location, or a hint to enable it. */
function renderDistance(listing, userCoords) {
  const el = qs("#distance-info");
  if (!el) return;

  const { lat, lng } = listing.location;
  if (lat === null || lng === null || lat === undefined || lng === undefined) {
    el.innerHTML = '<i class="fa-solid fa-location-dot"></i> Location unavailable for this stay.';
    return;
  }
  if (!userCoords) {
    el.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> Enable location access in your browser to see how far this stay is from you.';
    return;
  }

  const km = getDistanceKm(userCoords.lat, userCoords.lng, lat, lng);
  el.innerHTML = `<i class="fa-solid fa-location-arrow"></i> ${formatDistance(km)} from your current location`;
}

/** Top-level renderer that fills in every section of listing.html for one listing. */
function renderListingDetail(listing) {
  document.title = `${listing.title} · Airbnb Clone`;

  renderGallery(listing);
  renderBadges(qs("#listing-badges"), listing);

  const title = qs("#listing-title");
  if (title) title.textContent = listing.title;

  const address = qs("#listing-address");
  if (address) address.textContent = listing.location.address;

  // Rating/review count appear in three places (header, reviews section,
  // price card) — they all share these classes so one pass updates all of them.
  qsa(".js-rating-stars").forEach((el) => (el.innerHTML = renderStars(listing.rating)));
  qsa(".js-rating-value").forEach((el) => (el.textContent = listing.rating.toFixed(2)));
  qsa(".js-reviews-count").forEach((el) => {
    el.textContent = `${listing.reviewsCount} review${listing.reviewsCount === 1 ? "" : "s"}`;
  });

  const meta = qs("#listing-meta");
  if (meta) {
    meta.textContent = [
      `${listing.propertyType} hosted by ${listing.host.name}`,
      `${listing.personCapacity} guest${listing.personCapacity === 1 ? "" : "s"}`,
      `${listing.bedrooms} bedroom${listing.bedrooms === 1 ? "" : "s"}`,
      `${listing.beds} bed${listing.beds === 1 ? "" : "s"}`,
      `${listing.bathrooms} bath${listing.bathrooms === 1 ? "" : "s"}`,
    ].join(" · ");
  }

  renderAmenities(listing);
  renderHost(listing);
  renderReviews(listing);
  renderPriceSummary(listing);
  renderDirections(listing);
}
