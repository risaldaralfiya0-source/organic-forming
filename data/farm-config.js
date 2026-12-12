/**
 * ============================================================================
 * FARM CONFIGURATION (खेत और संपर्क की जानकारी यहाँ बदलें)
 * ============================================================================
 * Replace the placeholder text (like "[FARM NAME]") with your real details.
 * ============================================================================
 */

window.FARM_CONFIG = {
  // 1. Farm Name / खेत का नाम
  farmName: {
    en: "[FARM NAME]",
    hi: "[FARM NAME]",
  },

  // 2. Location / स्थान
  location: {
    districtStateEn: "[DISTRICT, STATE]",
    districtStateHi: "[DISTRICT, STATE]",
    cityEn: "[CITY]",
    cityHi: "[CITY]",
  },

  // 3. Phone & WhatsApp / फ़ोन और व्हाट्सऐप नंबर
  // Tip: For WhatsApp links to open directly to your chat, enter country code + number
  // without '+' or spaces, e.g. "919876543210".
  contact: {
    phoneDisplay: "[NUMBER]",
    whatsappNumber: "[NUMBER]",
    // Optional Google Maps search query or full embed iframe src URL
    mapQuery: "[DISTRICT, STATE]",
    mapEmbedUrl: "",
  },

  // 4. Delivery Areas & Timings / डिलीवरी क्षेत्र और समय
  delivery: {
    areasEn: [
      "[CITY] & nearby localities",
      "Direct farm pickup in [DISTRICT, STATE]",
      "Bulk delivery to shops, restaurants & housing societies",
    ],
    areasHi: [
      "[CITY] और आस-पास के क्षेत्र",
      "[DISTRICT, STATE] में सीधे खेत से पिकअप",
      "दुकानों, रेस्टोरेंट और सोसाइटी के लिए थोक डिलीवरी",
    ],
    scheduleEn: "Fresh harvest orders confirmed on WhatsApp. Delivery timings are shared directly on order.",
    scheduleHi: "ताज़ी फसल के ऑर्डर व्हाट्सऐप पर कन्फर्म किए जाते हैं। डिलीवरी का समय ऑर्डर के साथ बताया जाता है।",
  },

  // 5. Organic Certification (Optional / वैकल्पिक)
  // IMPORTANT: Set `show: true` ONLY if you have an actual certificate to display.
  // Keeping `show: false` hides the certification block completely.
  certification: {
    show: false,
    titleEn: "",
    titleHi: "",
    bodyEn: "",
    bodyHi: "",
    certificateId: "",
  },

  // 6. Farmer Story & Farming Methods (Editable / बदलाव के लिए)
  farmStory: {
    farmerNameEn: "[FARMER NAME / FAMILY]",
    farmerNameHi: "[किसान का नाम / परिवार]",
    storyParagraphsEn: [
      "[FARM NAME] in [DISTRICT, STATE] grows seasonal vegetables using natural, chemical-free farming practices.",
      "Every harvest is picked fresh to order so local families, shops, and kitchens in [CITY] get clean, honest produce directly from the soil.",
    ],
    storyParagraphsHi: [
      "[DISTRICT, STATE] स्थित [FARM NAME] में मौसम के अनुसार प्राकृतिक और रसायन-मुक्त तरीकों से सब्ज़ियाँ उगाई जाती हैं।",
      "ताज़ी फसल सीधे खेत से तोड़ी जाती है ताकि [CITY] के परिवारों, दुकानों और रसोइयों को शुद्ध उपज मिल सके।",
    ],
  },
};
