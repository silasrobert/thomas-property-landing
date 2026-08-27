// Placeholder listing data for the Thomas Property landing page.
// Swap for a real API/CMS feed later.
const LISTINGS = [
  {
    price: "$685,000",
    title: "Sunlit Craftsman Bungalow",
    location: "Maple Heights, Springfield",
    beds: 3,
    baths: 2,
    sqft: 1840,
    tag: "New",
    gradient: "linear-gradient(135deg,#2c5364,#203a43)",
  },
  {
    price: "$1,250,000",
    title: "Modern Hillside Villa",
    location: "Ridgeview, Springfield",
    beds: 4,
    baths: 3,
    sqft: 2960,
    tag: "Featured",
    gradient: "linear-gradient(135deg,#c8a24a,#7a5c1e)",
  },
  {
    price: "$2,400 / mo",
    title: "Downtown Loft Apartment",
    location: "Market District, Springfield",
    beds: 2,
    baths: 1,
    sqft: 1100,
    tag: "For rent",
    gradient: "linear-gradient(135deg,#42556b,#12233b)",
  },
  {
    price: "$540,000",
    title: "Cozy Garden Cottage",
    location: "Willow Park, Springfield",
    beds: 2,
    baths: 2,
    sqft: 1320,
    tag: "New",
    gradient: "linear-gradient(135deg,#3a6073,#16222a)",
  },
  {
    price: "$975,000",
    title: "Waterfront Family Home",
    location: "Lakeside, Springfield",
    beds: 5,
    baths: 4,
    sqft: 3400,
    tag: "Featured",
    gradient: "linear-gradient(135deg,#b28e39,#12233b)",
  },
  {
    price: "$3,100 / mo",
    title: "Skyline Condo with Terrace",
    location: "Central Towers, Springfield",
    beds: 3,
    baths: 2,
    sqft: 1580,
    tag: "For rent",
    gradient: "linear-gradient(135deg,#1c3557,#0b1626)",
  },
];

// Validate a single contact-form field. Pure function so it can be unit tested.
// Returns an empty string when valid, otherwise an error message.
function validateField(name, value) {
  const v = (value || "").trim();
  switch (name) {
    case "name":
      return v.length >= 2 ? "" : "Please enter your name.";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email address.";
    case "message":
      return v.length >= 10 ? "" : "Please tell us a little more (at least 10 characters).";
    default:
      return "";
  }
}

// Export for Node-based tests while staying browser-safe.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { LISTINGS, validateField };
}
