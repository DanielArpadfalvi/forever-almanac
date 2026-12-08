// Central site settings. Change the name / domain here only (decision point in docs/TERV-community-oldal.md).
export const SITE = {
  name: "Forever Almanac",
  tagline: "Raid resets, guides and daily news for WoW: Forever",
  // Placeholder until a domain is chosen. Used for canonical URLs, sitemap and RSS.
  url: "https://forever-almanac.pages.dev",
  lang: "en",
  discord: "https://discord.gg/GB6FY7TFdR",
  kofi: "https://ko-fi.com/foreverworkshop",
  workshop: "https://forever-workshop.pages.dev",
  source: "https://github.com/DanielArpadfalvi/forever-workshop",
  // Content patch the guides are written against.
  patch: "1.60.1",
};

export const RESTEDXP = {
  link: "https://shop.restedxp.com/ref/wanteder/",
  // Official affiliate creatives (hosted by RestedXP), same ids as on forever-workshop.pages.dev.
  banners: [
    { id: 8, img: "https://shop.restedxp.com/wp-content/uploads/2025/02/rxp-affiliate-1.png" },
    { id: 9, img: "https://shop.restedxp.com/wp-content/uploads/2025/02/rxp-affiliate-2.png" },
    { id: 29, img: "https://shop.restedxp.com/wp-content/uploads/2025/05/rxp-affiliate-7.png" },
  ],
};

// Click counter: the existing Supabase RPC stats.track_click (project anfdhkfamxqdljcyfkxc).
// The publishable key is public by design (same as on forever-workshop.pages.dev).
export const TRACKING = {
  supabaseUrl: "https://anfdhkfamxqdljcyfkxc.supabase.co",
  supabaseKey: "sb_publishable_7tJs20tW4MbMnzEFKBzy-A_pMHLaRum",
  site: "forever-almanac", // p_site value; shows up as its own row on the dashboard
};

// Display ads are off until a network is approved (plan v1.2). Slots still reserve their space (no layout shift).
export const ADS = {
  enabled: false,
  showPlaceholders: false, // true = grey boxes in dev, to check layout
};

// Promo limits per page (plan chapter 7); scripts/check-promo.mjs enforces them after the build.
export const PROMO_LIMITS = { addonCards: 2, affiliate: 1, ads: 4 };

// Data controller shown on /privacy/ (GDPR Art. 13). The draft notice disappears once both are filled in.
export const CONTROLLER = { name: "Árpádfalvi Dániel", email: "wantedhs@gmail.com", country: "Hungary", authority: { name: "Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)", url: "https://naih.hu" } };
