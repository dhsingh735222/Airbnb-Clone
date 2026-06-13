// =====================================================
// MODAL.JS
// Booking cost breakdown modal (listing.html only).
// =====================================================

/** Wires up close button, backdrop click, and Escape key. Safe to call if the modal isn't on the page. */
function initModal() {
  const modal = qs("#price-modal");
  if (!modal) return;

  qs(".modal__close", modal)?.addEventListener("click", closePriceModal);
  qs(".modal__backdrop", modal)?.addEventListener("click", closePriceModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closePriceModal();
  });
}

/** Fills the modal with a listing's price breakdown and shows it. */
function openPriceModal(listing) {
  const modal = qs("#price-modal");
  if (!modal) return;

  const { price, priceBreakdown } = listing;
  const currency = priceBreakdown.currency || price.currency;
  const nights = priceBreakdown.nights || 1;

  qs("[data-field='nights-label']", modal).textContent =
    `${formatCurrency(price.rate, currency)} x ${nights} night${nights > 1 ? "s" : ""}`;
  qs("[data-field='base']", modal).textContent = formatCurrency(priceBreakdown.basePrice, currency);
  qs("[data-field='cleaning']", modal).textContent = formatCurrency(priceBreakdown.cleaningFee, currency);
  qs("[data-field='service']", modal).textContent = formatCurrency(priceBreakdown.serviceFee, currency);
  qs("[data-field='taxes']", modal).textContent = formatCurrency(priceBreakdown.taxes, currency);
  qs("[data-field='total']", modal).textContent = formatCurrency(priceBreakdown.total, currency);

  const note = qs("[data-field='estimate-note']", modal);
  if (note) note.hidden = !priceBreakdown.estimated;

  modal.hidden = false;
  document.body.classList.add("modal-open");
  qs(".modal__panel", modal)?.focus();
}

function closePriceModal() {
  const modal = qs("#price-modal");
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}
