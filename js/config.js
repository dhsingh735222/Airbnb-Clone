// =====================================================
// CONFIG.JS
//
// Plain HTML/CSS/JS has no build step, so it can't read a
// .env file — these values are read by api.js and map.js
// at runtime instead. Fill them in with your own keys (see
// .env.example / README.md for where to get them).
//
// Leaving a key blank is safe: the app detects the missing
// key and automatically falls back to bundled sample data
// (js/mockData.js) and a static map preview, so it still
// runs perfectly on first load.
//
// If you add real keys, avoid committing them — add this
// file to .gitignore once it contains secrets.
// =====================================================

const CONFIG = {
  RAPIDAPI_KEY: "",
  RAPIDAPI_HOST: "airbnb13.p.rapidapi.com",
  GOOGLE_MAPS_API_KEY: "",
};
