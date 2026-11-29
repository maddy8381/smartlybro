/*
  ============================================================
  SMARTLYBRO — SITE CONTENT
  This is the only file you need to edit to add or change deals.
  ============================================================

  To add a new deal, copy one block inside PRODUCTS (from { to },)
  and change the values. Fields:

    id        short unique name, no spaces (e.g. "cred-app")
    name      title shown on the card
    category  one of the CATEGORIES below (or add a new one there)
    tagline   one short line under the title
    points    3–4 short bullet points (what's good about it)
    link      your referral / affiliate link
    code      referral code (leave "" if there is none)
    reward    what the code gives the user, shown under the code ("" for none)
    cta       button text
    badge     small label on the card ("" for none)
    logo      emoji, OR an image path like "/images/kiwi-logo.svg"
              (put logo files in the images folder)
    color     icon box colour (any CSS colour)
    featured  true = also shown in the big box at the top
*/

window.SITE = {
  name: "Smartlybro",
  tagline: "Smart apps, deals & referral codes — tried and shared by Smartlybro.",
  // Add your channel links here. Leave "" to hide a link.
  socials: {
    youtube: "",
    instagram: "",
    telegram: "",
    x: ""
  }
};

window.CATEGORIES = ["All", "Finance & UPI", "Apps", "Gadgets", "Shopping", "Home & Electrical"];

window.PRODUCTS = [
  {
    id: "rccb-residual-current-circuit-breaker-pick-2",
    name: "RCCB — Residual Current Circuit Breaker (Pick 2)",
    category: "Home & Electrical",
    tagline: "Another RCCB option to protect your home wiring from shock and earth leakage.",
    points: [],
    link: "https://link.amazon/B0ge24HTk",
    code: "",
    reward: "",
    cta: "Buy on Amazon",
    badge: "",
    logo: "⚡",
    color: "#eef2ff",
    featured: false
  },
  {
    id: "rccb-residual-current-circuit-breaker",
    name: "RCCB — Residual Current Circuit Breaker",
    category: "Home & Electrical",
    tagline: "Protects your home wiring from electric shock and earth leakage.",
    points: [],
    link: "https://link.amazon/B09FssyzM",
    code: "",
    reward: "",
    cta: "Buy on Amazon",
    badge: "",
    logo: "⚡",
    color: "#eef2ff",
    featured: false
  },
  {
    id: "prcd-portable-residual-current-device",
    name: "PRCD — Portable Residual Current Device",
    category: "Home & Electrical",
    tagline: "Plug-in shock protection for power tools and appliances.",
    points: [],
    link: "https://link.amazon/B0h7T9BMW",
    code: "",
    reward: "",
    cta: "Buy on Amazon",
    badge: "",
    logo: "🔌",
    color: "#eef2ff",
    featured: false
  },
  {
    id: "lavna-smart-lock-bluetooth",
    name: "Lavna Smart Lock — Bluetooth",
    category: "Gadgets",
    tagline: "Smart door lock you can control over Bluetooth with the app.",
    points: [],
    link: "https://link.amazon/B08tZUXaA",
    code: "",
    reward: "",
    cta: "Buy on Amazon",
    badge: "",
    logo: "🔐",
    color: "#eef2ff",
    featured: false
  },
  {
    id: "lavna-smart-lock-wi-fi",
    name: "Lavna Smart Lock — Wi-Fi",
    category: "Gadgets",
    tagline: "Smart door lock you can control over Wi-Fi with the app.",
    points: [],
    link: "https://link.amazon/B02SMgO4X",
    code: "",
    reward: "",
    cta: "Buy on Amazon",
    badge: "",
    logo: "🔐",
    color: "#eef2ff",
    featured: false
  },
  {
    id: "kiwi-upi",
    name: "Kiwi — Credit Card on UPI",
    category: "Finance & UPI",
    tagline: "Use your RuPay credit card to pay by scanning any UPI QR code.",
    points: [
      "Pay with credit at shops that accept UPI",
      "Earn rewards on your UPI spends",
      "Use referral code D777U5 to get ₹100 cashback"
    ],
    link: "https://gokiwi.sng.link/E5owq/bisn/ezn3",
    code: "D777U5",
    reward: "Use this code to get ₹100 cashback",
    cta: "Get Kiwi app",
    badge: "Top pick",
    logo: "/images/kiwi-logo.svg",
    color: "#ffffff",
    featured: true
  }
];
