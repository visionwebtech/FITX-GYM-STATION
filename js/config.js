/**
 * ============================================================
 *  FITX GYM STATION — CENTRAL SITE CONFIGURATION
 * ============================================================
 *  ALL business information lives here in ONE place.
 *  Edit any value below and the entire website updates.
 *  ⚠️  Do NOT hardcode phone, address, or maps URLs anywhere
 *      else in the project — always read from SITE_CONFIG.
 * ============================================================
 */
window.SITE_CONFIG = {
  business: {
    name: "Fitx Gym Station",
    tagline: "Train. Improve. Repeat.",
    heroSubline: "Your fitness journey starts here in Kota.",
    audience: "Gym / Fitness Centre",
    description:
      "Fitx Gym Station is a fitness destination located on Station Main Road in Kota, Rajasthan. Our goal is to provide a motivating environment where people can work consistently towards their fitness goals.",
  },

  contact: {
    phoneDisplay: "+91 90795 52912",
    phoneTel:      "+919079552912",        // tel: link
    phoneWhatsApp: "919079552912",         // wa.me link (no +)
    whatsappEnabled: true,
  },

  address: {
    line1: "2nd Floor, Hari Om Banquet Hall",
    line2: "Infront of Bhimganjmandi Police Station",
    line3: "Station Main Road",
    city:  "Kota",
    state: "Rajasthan",
    pin:   "324002",
    country: "India",
    /* Single-line version used by Google Maps queries */
    singleLine:
      "Fitx Gym Station, 2nd Floor, Hari Om Banquet Hall, Station Main Road, Kota, Rajasthan 324002",
    /* The verified Google Business Profile link supplied by the owner.
       Every "GET DIRECTIONS" button points here. */
    mapsUrl:
      "https://www.google.com/maps/place/Fitx+gym+station+%7C%7C+best+gym+in+Kota+%7C%7C+gym+in+station/",
  },

  hours: {
    openTime:  "6:00 AM",
    closeTime: "10:00 PM",
    days:      "Monday – Sunday",
  },

  /* ----------------------------------------------------------------
   *  IMAGES
   *  Every URL is a local /images/ file so the site loads fast and
   *  works offline. There is an HTML comment beside each <img>
   *  saying "REPLACE WITH REAL FITX PHOTO". Upload the owner's
   *  actual photos into /images/ with the SAME filename and the
   *  site swaps automatically — no code changes needed.
   * ---------------------------------------------------------------- */
  images: {
    hero:      "images/hero.jpg",
    about:     "images/about.jpg",
    gallery:   [
      { src: "images/gallery-1.jpg", alt: "Strength training area — placeholder image" },
      { src: "images/gallery-2.jpg", alt: "Gym floor equipment — placeholder image" },
      { src: "images/gallery-3.jpg", alt: "Weightlifting zone — placeholder image" },
      { src: "images/gallery-4.jpg", alt: "Powerlifting setup — placeholder image" },
      { src: "images/about.jpg",    alt: "Training in progress — placeholder image" },
      { src: "images/hero.jpg",     alt: "Gym session — placeholder image" },
    ],
  },

  /* ----------------------------------------------------------------
   *  REVIEWS
   *  The owner can paste verified Google reviews here later.
   *  Until then the section shows nothing fake — just an invite
   *  to read the verified Google listing.
   * ---------------------------------------------------------------- */
  reviews: {
    googleProfileUrl:
      "https://www.google.com/maps/place/Fitx+gym+station+%7C%7C+best+gym+in+Kota+%7C%7C+gym+in+station/",
    /* Empty list = no fabricated testimonials. Owner can add
       { author: "Name", rating: 5, text: "..." } objects here later. */
    items: [],
  },

  /* Social links — leave null if not provided. We never invent URLs. */
  social: {
    facebook: null,
    instagram: null,
    youtube:   null,
    twitter:   null,
  },

  seo: {
    /* Primary keyword: "Gym in Kota" */
    title:
      "Fitx Gym Station | Gym in Station Road, Kota | Open 6 AM – 10 PM",
    description:
      "Visit Fitx Gym Station on Station Main Road, Kota. Open 6 AM – 10 PM. Call +91 90795 52912 for membership enquiries and directions.",
    keywords:
      "gym in kota, gym in station road kota, gym near Bhimganjmandi Police Station, fitness centre in kota, fitx gym station kota, best gym in kota, gym kota rajasthan",
    ogImage: "images/hero.jpg",
    canonical: "./",
  },
};
