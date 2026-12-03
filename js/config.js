// Sterling's Wave · shop settings
// ------------------------------------------------------------------
// 1) FIREBASE: paste the web-app config from the Firebase console.
//    While apiKey is empty the shop runs in PREVIEW MODE: sample products,
//    and owner-page changes are saved in that browser only.
//    Backend files (database rules, tests, setup steps) live in ../backend/.
// 2) CLOUDINARY (optional, recommended with 4 photos per item): free photo
//    hosting. Empty = photos are shrunk and stored inside the product.
// 3) SHOP: WhatsApp number for orders, area, socials.
// ------------------------------------------------------------------

export const FIREBASE_CONFIG = {
  // Empty = PREVIEW MODE. Go-live: new project on the client-projects account (saadstudio.clients).
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: "",
};

export const CLOUDINARY = {
  cloudName: "",     // set at go-live (own unsigned preset + folder for this shop)
  uploadPreset: "",
};

export const SHOP = {
  name: "Sterling's Wave",
  // PREVIEW: orders go to Salim's demo number until the owner gives their WhatsApp.
  whatsapp: "233577428684",
  currency: "GH₵",
  area: "Accra",
  // Nawaf wants orders in his Snapchat (3 Dec). Snapchat can't pre-fill a message, so the site
  // copies the order and opens his profile; the customer pastes it in the chat. "whatsapp" = old way.
  orderVia: "snapchat",
  // PREVIEW: Salim's Snapchat for testing (3 Dec). Switch both lines to "nawafdikerni" when handing over.
  snapUser: "s_saad20235366",
  snapchat: "https://www.snapchat.com/add/s_saad20235366",
  tiktok: "",    // none yet (empty = hidden)
  instagram: "", // none yet (empty = hidden)
};

export const CATEGORIES = [   // from Nawaf's own list (3 Dec): clothing, footwear, accessories
  { id: "tshirts", label: "T-shirts" },
  { id: "shirts", label: "Shirts" },
  { id: "sweatshirts", label: "Sweatshirts & hoodies" },
  { id: "jackets", label: "Jackets" },
  { id: "joggers", label: "Joggers & sets" },
  { id: "jerseys", label: "Football jerseys" },
  { id: "sneakers", label: "Sneakers" },
  { id: "slides", label: "Slides, Crocs & sandals" },
  { id: "caps", label: "Caps" },
  { id: "bags", label: "Bags & accessories" },
];

export const CONDITIONS = ["New with tags", "Like new", "Very good", "Good"];
export const MAX_PHOTOS = 4;

// ---- Testing only: http://localhost…/?emulator=1 talks to the local Firebase emulator ----
const params = new URLSearchParams(location.search);
export const USE_EMULATOR =
  params.has("emulator") && ["localhost", "127.0.0.1"].includes(location.hostname);
if (USE_EMULATOR) {
  Object.assign(FIREBASE_CONFIG, { apiKey: "demo-key", authDomain: "demo-sterlings.firebaseapp.com", projectId: "demo-sterlings", appId: "demo" });
}

export const LIVE = Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);
