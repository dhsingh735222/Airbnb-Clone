// =====================================================
// MOCKDATA.JS
//
// Bundled sample listings in the same normalized shape that
// api.js produces from the live RapidAPI "Airbnb13" response
// (see normalizeListing / normalizeListingDetails in api.js).
//
// Used whenever CONFIG.RAPIDAPI_KEY is empty, the API request
// fails, or a search returns zero results — so the UI always
// has something real to render.
// =====================================================

const MOCK_LISTINGS = [
  {
    id: "1001",
    title: "Sunlit Loft in the Heart of Manhattan",
    propertyType: "Entire rental unit",
    roomType: "Entire home",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    ],
    location: {
      city: "New York, United States",
      address: "123 5th Avenue, New York, NY 10010, United States",
      lat: 40.741,
      lng: -73.9896,
    },
    beds: 2,
    bedrooms: 1,
    bathrooms: 1,
    personCapacity: 4,
    rating: 4.92,
    reviewsCount: 318,
    isSuperhost: true,
    rareFind: false,
    amenities: ["Wifi", "Kitchen", "Air conditioning", "Free parking", "Washer", "Dedicated workspace", "TV", "Elevator"],
    price: { rate: 152, currency: "USD", qualifier: "night" },
    priceBreakdown: { nights: 5, basePrice: 760, cleaningFee: 65, serviceFee: 98, taxes: 54, total: 977, currency: "USD" },
    host: {
      id: "host-1001",
      name: "Amara",
      thumbnail: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=128&h=128&q=80",
      isSuperhost: true,
    },
    reviews: [
      { author: "Liam", rating: 5, date: "March 2026", comment: "Amazing location and the loft was spotless. Amara was super responsive!" },
      { author: "Priya", rating: 5, date: "February 2026", comment: "Exactly as pictured, walkable to everything. Would book again." },
      { author: "Noah", rating: 4, date: "January 2026", comment: "Great stay, a little street noise at night but worth it for the location." },
    ],
  },
  {
    id: "1002",
    title: "Charming Haussmann Apartment near the Eiffel Tower",
    propertyType: "Entire apartment",
    roomType: "Entire home",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    ],
    location: {
      city: "Paris, France",
      address: "45 Avenue de Suffren, 75007 Paris, France",
      lat: 48.8566,
      lng: 2.3026,
    },
    beds: 2,
    bedrooms: 1,
    bathrooms: 1,
    personCapacity: 3,
    rating: 4.85,
    reviewsCount: 204,
    isSuperhost: true,
    rareFind: true,
    amenities: ["Wifi", "Eiffel Tower view", "Kitchen", "Heating", "Elevator", "Iron", "Hair dryer", "Hangers"],
    price: { rate: 189, currency: "USD", qualifier: "night" },
    priceBreakdown: { nights: 4, basePrice: 756, cleaningFee: 70, serviceFee: 89, taxes: 61, total: 976, currency: "USD" },
    host: {
      id: "host-1002",
      name: "Margaux",
      thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&h=128&q=80",
      isSuperhost: true,
    },
    reviews: [
      { author: "Sara", rating: 5, date: "April 2026", comment: "The view of the Eiffel Tower from the window is unreal. Margaux left us a lovely welcome note." },
      { author: "Diego", rating: 5, date: "March 2026", comment: "Beautiful, authentic Parisian apartment. Quiet building, great neighborhood." },
    ],
  },
  {
    id: "1003",
    title: "Modern Minimalist Apartment in Shibuya",
    propertyType: "Entire apartment",
    roomType: "Entire home",
    images: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
    ],
    location: {
      city: "Tokyo, Japan",
      address: "2-21 Jinnan, Shibuya City, Tokyo 150-0041, Japan",
      lat: 35.6618,
      lng: 139.704,
    },
    beds: 1,
    bedrooms: 1,
    bathrooms: 1,
    personCapacity: 2,
    rating: 4.78,
    reviewsCount: 142,
    isSuperhost: false,
    rareFind: false,
    amenities: ["Wifi", "Air conditioning", "Washer", "Kitchen", "Smart lock", "TV", "Refrigerator"],
    price: { rate: 98, currency: "USD", qualifier: "night" },
    priceBreakdown: { nights: 6, basePrice: 588, cleaningFee: 40, serviceFee: 62, taxes: 38, total: 728, currency: "USD" },
    host: {
      id: "host-1003",
      name: "Kenji",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&h=128&q=80",
      isSuperhost: false,
    },
    reviews: [
      { author: "Emily", rating: 5, date: "May 2026", comment: "Spotless, modern, and steps from Shibuya station. Kenji's check-in instructions were perfect." },
      { author: "Tom", rating: 4, date: "March 2026", comment: "Small but very well designed. Great for a solo trip or couple." },
    ],
  },
  {
    id: "1004",
    title: "Private Pool Villa Surrounded by Rice Terraces",
    propertyType: "Entire villa",
    roomType: "Entire home",
    images: [
      "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    ],
    location: {
      city: "Ubud, Bali, Indonesia",
      address: "Jl. Raya Tegallalang, Ubud, Gianyar, Bali, Indonesia",
      lat: -8.4314,
      lng: 115.2754,
    },
    beds: 3,
    bedrooms: 2,
    bathrooms: 2,
    personCapacity: 5,
    rating: 4.97,
    reviewsCount: 261,
    isSuperhost: true,
    rareFind: true,
    amenities: ["Private pool", "Wifi", "Rice field view", "Breakfast included", "Air conditioning", "Free parking", "Kitchen", "Outdoor shower"],
    price: { rate: 142, currency: "USD", qualifier: "night" },
    priceBreakdown: { nights: 7, basePrice: 994, cleaningFee: 55, serviceFee: 104, taxes: 47, total: 1200, currency: "USD" },
    host: {
      id: "host-1004",
      name: "Putu",
      thumbnail: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=128&h=128&q=80",
      isSuperhost: true,
    },
    reviews: [
      { author: "Hannah", rating: 5, date: "April 2026", comment: "Absolute paradise. Waking up to the rice terraces every morning was magical." },
      { author: "Marco", rating: 5, date: "February 2026", comment: "Putu and the staff went above and beyond. The pool and villa were immaculate." },
      { author: "Yui", rating: 5, date: "January 2026", comment: "Best stay of our entire trip. Incredibly peaceful and private." },
    ],
  },
  {
    id: "1005",
    title: "Designer Apartment with Table Mountain Views",
    propertyType: "Entire apartment",
    roomType: "Entire home",
    images: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    ],
    location: {
      city: "Cape Town, South Africa",
      address: "14 Kloof Street, Gardens, Cape Town, 8001, South Africa",
      lat: -33.9249,
      lng: 18.4241,
    },
    beds: 2,
    bedrooms: 1,
    bathrooms: 1,
    personCapacity: 4,
    rating: 4.89,
    reviewsCount: 176,
    isSuperhost: false,
    rareFind: false,
    amenities: ["Wifi", "Mountain view", "Air conditioning", "Free parking", "Pool", "Kitchen", "Gym access", "Balcony"],
    price: { rate: 87, currency: "USD", qualifier: "night" },
    priceBreakdown: { nights: 5, basePrice: 435, cleaningFee: 35, serviceFee: 56, taxes: 28, total: 554, currency: "USD" },
    host: {
      id: "host-1005",
      name: "Thandiwe",
      thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=128&h=128&q=80",
      isSuperhost: false,
    },
    reviews: [
      { author: "Oliver", rating: 5, date: "March 2026", comment: "Stunning views of Table Mountain and a 5 minute walk to everything on Kloof Street." },
      { author: "Aisha", rating: 4, date: "February 2026", comment: "Lovely apartment, very stylish. Parking was a huge plus." },
    ],
  },
  {
    id: "1006",
    title: "Cozy Cabin Under the Northern Lights",
    propertyType: "Entire cabin",
    roomType: "Entire home",
    images: [
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    ],
    location: {
      city: "Reykjavik, Iceland",
      address: "Skogarhlid 12, 105 Reykjavik, Iceland",
      lat: 64.1466,
      lng: -21.9426,
    },
    beds: 2,
    bedrooms: 1,
    bathrooms: 1,
    personCapacity: 3,
    rating: 4.95,
    reviewsCount: 97,
    isSuperhost: true,
    rareFind: false,
    amenities: ["Wifi", "Hot tub", "Fireplace", "Free parking", "Kitchen", "Heating", "Northern lights view", "Washer"],
    price: { rate: 165, currency: "USD", qualifier: "night" },
    priceBreakdown: { nights: 3, basePrice: 495, cleaningFee: 60, serviceFee: 72, taxes: 33, total: 660, currency: "USD" },
    host: {
      id: "host-1006",
      name: "Bjorn",
      thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=128&h=128&q=80",
      isSuperhost: true,
    },
    reviews: [
      { author: "Charlotte", rating: 5, date: "December 2025", comment: "We saw the northern lights from the hot tub! Bjorn even left a guide for the best viewing spots." },
      { author: "Mateo", rating: 5, date: "November 2025", comment: "Warm, cozy, and beautifully decorated. Perfect base for exploring the south coast." },
    ],
  },
];

// Returns listings whose city/address loosely match the search term.
// Returns the full list for an empty term, and an empty array when
// nothing matches (so the "no results" UI is reachable without an API key).
function filterMockByLocation(query) {
  const term = (query || "").trim().toLowerCase();
  if (!term) return MOCK_LISTINGS;

  return MOCK_LISTINGS.filter((listing) =>
    listing.location.city.toLowerCase().includes(term) ||
    listing.location.address.toLowerCase().includes(term)
  );
}
