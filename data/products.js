/**
 * ============================================================================
 * PRODUCE CATALOGUE (एक ही फाइल में सभी उत्पादों की जानकारी)
 * ============================================================================
 * How to edit / बदलाव कैसे करें:
 * - `pricePerKg`: आज का भाव (₹ प्रति किलो)
 * - `availability`: "available" (उपलब्ध) | "limited" (सीमित / मौसमी) | "out_of_stock" (अभी उपलब्ध नहीं)
 * - `featured`: true रखने पर यह उत्पाद Home पेज पर दिखेगा
 * - `season`: { en: "...", hi: "..." } फसल का मौसम
 * ============================================================================
 */

window.PRODUCTS_DATA = [
  {
    id: "desi-tomatoes",
    name: {
      en: "Desi Tomatoes",
      hi: "देसी टमाटर",
    },
    category: "seasonal",
    pricePerKg: 40,
    season: {
      en: "Winter – Spring",
      hi: "सर्दी – बसंत",
    },
    availability: "available",
    featured: true,
    image: "images/tomatoes.jpg",
    note: {
      en: "Sun-ripened, naturally grown red tomatoes.",
      hi: "धूप में पके, प्राकृतिक रूप से उगाए गए लाल टमाटर।",
    },
  },
  {
    id: "organic-palak",
    name: {
      en: "Fresh Palak (Spinach)",
      hi: "ताज़ा पालक",
    },
    category: "leafy",
    pricePerKg: 30,
    season: {
      en: "Winter",
      hi: "सर्दी",
    },
    availability: "available",
    featured: true,
    image: "images/spinach.jpg",
    note: {
      en: "Tender green leaves harvested early morning.",
      hi: "सुबह-सुबह तोड़ी गई कोमल हरी पत्तियाँ।",
    },
  },
  {
    id: "desi-bhindi",
    name: {
      en: "Green Bhindi (Okra)",
      hi: "हरी भिंडी",
    },
    category: "seasonal",
    pricePerKg: 50,
    season: {
      en: "Summer – Monsoon",
      hi: "गर्मी – बरसात",
    },
    availability: "limited",
    featured: true,
    image: "images/okra.jpg",
    note: {
      en: "Crisp, chemical-free tender okra pods.",
      hi: "रसायन-मुक्त ताज़ी और नरम भिंडी।",
    },
  },
  {
    id: "fresh-gobhi",
    name: {
      en: "Phool Gobhi (Cauliflower)",
      hi: "फूलगोभी",
    },
    category: "seasonal",
    pricePerKg: 45,
    season: {
      en: "Winter",
      hi: "सर्दी",
    },
    availability: "available",
    featured: true,
    image: "images/cauliflower.jpg",
    note: {
      en: "Firm white florets grown with organic compost.",
      hi: "जैविक खाद से उगाई गई ताज़ी फूलगोभी।",
    },
  },
  {
    id: "seasonal-mix-basket",
    name: {
      en: "Mixed Seasonal Vegetables",
      hi: "मौसमी सब्ज़ी मिक्स टोकरी",
    },
    category: "seasonal",
    pricePerKg: 45,
    season: {
      en: "All Seasons (Daily Harvest)",
      hi: "सभी मौसम (ताज़ी तुड़ाई)",
    },
    availability: "available",
    featured: false,
    image: "images/hero-farm.jpg",
    note: {
      en: "Assorted farm-fresh vegetables picked for your daily kitchen needs.",
      hi: "रोज़मर्रा की रसोई के लिए खेत से चुनी हुई ताज़ी मिली-जुली सब्ज़ियाँ।",
    },
  },
];
