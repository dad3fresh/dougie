/*
 * content.js — settings for the main page. index.html reads window.CONTENT.
 *
 * Day to day you don't need this file:
 *   - where you are  → /checkin app or the iOS shortcut (location.json)
 *   - your selfies   → /post app (feed.json)
 *   - other people's → /moderate (wall.json)
 */
window.CONTENT = {
  config: {
    // Used only when location.json can't be loaded. Leave currentLocation
    // empty and the location sticker simply doesn't show.
    isLive: false,
    currentLocation: "",

    // The small line on the location sticker, above the city.
    // Keep these free of place names and dates so they never go stale.
    liveLine: "Right now I'm in",
    moveLine: "On the move from",
    staleLine: "Last seen in",

    // If you haven't checked in for this many days, the sticker stops saying
    // "right now" and says "Last seen in" with the date instead.
    staleAfterDays: 14,

    // What the QR code opens. The code redraws itself from this.
    qrTarget: "https://www.instagram.com/dug3fresh/"
  },

  socials: {
    instagram: "https://www.instagram.com/dug3fresh/",
    facebook:  "https://www.facebook.com/dug3fresh",
    youtube:   "https://www.youtube.com/@dug3fresh",
    tiktok:    "https://www.tiktok.com/@dug3fresh"
  },

  // The photos stuck around the headline. Hand-picked on purpose: new posts
  // never land up here by themselves, so family and kids stay out of it.
  // `id` is the post's id in feed.json. If you delete that post, its photo
  // disappears from the top too. `image` is a small copy in /photos.
  hero: [
    { id: "mtjfls8yqpkgs", image: "photos/matcha-crew.jpg",   alt: "Dougie with the crew at a matcha shop in Asakusa, holding up his stickers" },
    { id: "mto1kheuof6s3", image: "photos/chaewon.jpg",       alt: "Dougie and Chaewon in Tokyo" },
    { id: "mthwejis4n80l", image: "photos/asakusa.jpg",       alt: "Dougie with a man in a white hard hat on a Tokyo street" },
    { id: "mtjgdhjro8ojf", image: "photos/no-name-latte.jpg", alt: "Dougie with two baristas at No Name Latte" },
    { id: "mtw71u8uzufqi", image: "photos/kevin-dale.jpg",    alt: "Dougie with Kevin and Dale on a street in Hong Kong" }
  ]
};
