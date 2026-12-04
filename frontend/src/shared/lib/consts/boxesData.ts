export interface BoxContentItem {
  name: string;
  qty: number;
  badge: string;
}

export interface DetailedBox {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ageCategory: string;
  tag: string;
  tagVariant: "sage" | "rose" | "taupe" | "cream" | "primary";
  price: number;
  originalPrice?: number;
  images: string[];
  contents: BoxContentItem[];
  careInstructions: string;
  shippingInfo: string;
  relatedIds: string[];
}

export const ALL_BOXES: Record<string, DetailedBox> = {
  "essential-box": {
    id: "essential-box",
    title: "إيسنشيال بوكس",
    subtitle: "أساسيات يومية مختارة للأسابيع الأولى — جاهز للإهداء",
    description:
      "بوكس متكامل يضم كل ما يحتاجه المولود الجديد في أولى أسابيعه من خامات قطنية فائقة النعومة وتجهيزات لطيفة مختارة بعناية لحماية بشرته الحساسة، مغلف بأناقة وجاهز للإهداء الفوري.",
    ageCategory: "0 - 3 شهور (حديثي الولادة)",
    tag: "بوكس أساسي",
    tagVariant: "sage",
    price: 899,
    originalPrice: 1050,
    images: [
      "/images/hero-box.jpg",
      "/images/baby-essentials-flatlay.jpg",
      "/images/luxury-ribbon-packaging.jpg",
      "/images/stacked-boxes-lifestyle.jpg",
    ],
    contents: [
      { name: "بودي وسالوبيت قطن ناعم", qty: 2, badge: "قطن 100% بيور" },
      { name: "قماش موسلين / كوفرتة ناعمة", qty: 2, badge: "خامة طبيعية" },
      { name: "مناديل مبللة لطيفة للبشرة", qty: 1, badge: "طبية ومعتمدة" },
      { name: "منتج عناية بالبيبي (لوشن / غسول)", qty: 1, badge: "خالٍ من العطور" },
      { name: "كارت إهداء وتغليف فاخر بشريط ستان", qty: 1, badge: "من [DAFA]" },
    ],
    careInstructions:
      "أقمشة قطنية 100% طبيعية معتمدة طبياً، آمنة للغسيل في الغسالة بماء دافئ 30 درجة مئوية مع منظف لطيف وخالٍ من المبيضات لحماية ألياف القطن وبشرة طفلك.",
    shippingInfo:
      "شحن سريع لجميع أنحاء مصر خلال 24 - 48 ساعة. إمكانية المعاينة عند الاستلام والاستبدال أو الاسترجاع خلال 14 يوماً وفقاً للشروط والأحكام.",
    relatedIds: ["mini-gift", "classic-box", "new-mom-box", "deluxe-box"],
  },
  "mini-gift": {
    id: "mini-gift",
    title: "ميني جيفت",
    subtitle: "بوكس هدية صغير ولطيف للزيارات السريعة ولمسات التهنئة الخفيفة",
    description:
      "الهدية المثالية السريعة التي تجمع بين الرقة والقيمة، تضم قطعاً أساسية من القطن الطبيعي مع تغليف أنيق وكارت إهداء لطيف.",
    ageCategory: "0 - 3 شهور",
    tag: "بوكس صغير",
    tagVariant: "rose",
    price: 599,
    originalPrice: 750,
    images: [
      "/images/baby-essentials-flatlay.jpg",
      "/images/hero-box.jpg",
      "/images/luxury-ribbon-packaging.jpg",
      "/images/stacked-boxes-lifestyle.jpg",
    ],
    contents: [
      { name: "أفرول قطن ناعم", qty: 1, badge: "قطن 100% طبيعي" },
      { name: "شخشيخة خشبية آمنة", qty: 1, badge: "خشب زان طبيعي" },
      { name: "قبعة قطنية دافئة", qty: 1, badge: "لحديثي الولادة" },
      { name: "كارت إهداء وتغليف فاخر", qty: 1, badge: "من [DAFA]" },
    ],
    careInstructions:
      "غسيل يدوي أو آلي خفيف بالماء البارد للمحافظة على نعومة القطن ونقاء الألوان.",
    shippingInfo: "توصيل خلال 24 - 48 ساعة لجميع المحافظات.",
    relatedIds: ["essential-box", "classic-box", "new-mom-box"],
  },
  "classic-box": {
    id: "classic-box",
    title: "كلاسيك بوكس",
    subtitle: "اختيار متوازن وأنيق للإهداء، يشمل مستلزمات البيبي وتغليف فاخر",
    description:
      "مجموعة كلاسيكية متوازنة تفيض بالأناقة والعملية، تحتوي على مزيج متناسق من الملابس القطنية ومستلزمات الراحة لأول شهور البيبي.",
    ageCategory: "0 - 6 شهور",
    tag: "بوكس كلاسيك",
    tagVariant: "taupe",
    price: 1299,
    originalPrice: 1450,
    images: [
      "/images/stacked-boxes-lifestyle.jpg",
      "/images/hero-box.jpg",
      "/images/baby-essentials-flatlay.jpg",
      "/images/luxury-ribbon-packaging.jpg",
    ],
    contents: [
      { name: "طقم سالوبيت واستقبال فاخر", qty: 2, badge: "قطن مصري بيور" },
      { name: "بطانية مهد ناعمة خفيفة", qty: 1, badge: "موسلين فائق النقاء" },
      { name: "حذاء قطني ناعم للأقدام", qty: 1, badge: "تصميم مريح" },
      { name: "لعبة تسنين خشبية", qty: 1, badge: "سيليكون طبي وخشب" },
      { name: "كارت إهداء وتغليف شريط ستان", qty: 1, badge: "من [DAFA]" },
    ],
    careInstructions: "غسيل في درجة حرارة 30 مئوية مع ألوان مماثلة.",
    shippingInfo: "شحن سريع وتوصيل للمنزل مع خيار الدفع عند الاستلام.",
    relatedIds: ["essential-box", "deluxe-box", "new-mom-box"],
  },
  "new-mom-box": {
    id: "new-mom-box",
    title: "بوكس الأم الجديدة",
    subtitle: "عناية ودلال للأم بعد الولادة مع منتجات استرخاء وراحة متكاملة",
    description:
      "لأن الأم هي مصدر الدفا والحب، صممنا لها هذا البوكس المخصص لراحتها واسترخائها بعد رحلة الحمل والولادة، ليمنحها لمسة تدليل تستحقها.",
    ageCategory: "للأمهات بعد الولادة",
    tag: "للأم الجديدة",
    tagVariant: "rose",
    price: 1499,
    originalPrice: 1750,
    images: [
      "/images/mom-pamper-box.jpg",
      "/images/stacked-boxes-lifestyle.jpg",
      "/images/luxury-ribbon-packaging.jpg",
      "/images/hero-box.jpg",
    ],
    contents: [
      { name: "روب أو مناشف قطنية فائقة النعومة", qty: 1, badge: "قطن 100%" },
      { name: "مستحضرات عناية وترطيب طبيعية", qty: 2, badge: "خالية من الكيماويات" },
      { name: "شمعة صويا طبيعية معطرة", qty: 1, badge: "زيوت عطرية مهدئة" },
      { name: "أكياس أعشاب استرخاء دافئة", qty: 3, badge: "بابونج وأعشاب طبيعية" },
      { name: "كارت إهداء خاص وتغليف راقٍ", qty: 1, badge: "من [DAFA]" },
    ],
    careInstructions: "تُحفظ المنتجات في مكان جاف وبارد بعيداً عن أشعة الشمس المباشرة.",
    shippingInfo: "توصيل خلال 24 - 48 ساعة في تغليف معزول وفاخر.",
    relatedIds: ["essential-box", "classic-box", "deluxe-box"],
  },
  "deluxe-box": {
    id: "deluxe-box",
    title: "ديلوكس بوكس",
    subtitle: "تشكيلة أوسع وتغليف مميز مع بطانية ناعمة وتطريز فاخر",
    description:
      "بوكس الهدايا الاستثنائي للمناسبات الكبيرة وحفلات السبوع والاستقبال، يحتوي على مجموعة ثرية ومطرزة بعناية فائقة.",
    ageCategory: "0 - 12 شهر",
    tag: "ديلوكس",
    tagVariant: "taupe",
    price: 1999,
    originalPrice: 2300,
    images: [
      "/images/luxury-ribbon-packaging.jpg",
      "/images/stacked-boxes-lifestyle.jpg",
      "/images/hero-box.jpg",
      "/images/baby-essentials-flatlay.jpg",
    ],
    contents: [
      { name: "أطقم استقبال مطرزة متكاملة", qty: 3, badge: "قطن مصري فاخر" },
      { name: "بطانية شتوية ناعمة مزدوجة", qty: 1, badge: "طبقتين قطن ناعم" },
      { name: "أطقم قبعات وجوارب مطرزة", qty: 2, badge: "خامات طبية" },
      { name: "طقم شخاشيخ وألعاب تسنين", qty: 2, badge: "خشب طبيعي" },
      { name: "كارت إهداء فاخر محفور وشريط ستان", qty: 1, badge: "من [DAFA]" },
    ],
    careInstructions: "غسيل رقيق مع تجفيف طبيعي للحفاظ على جودة التطريز.",
    shippingInfo: "شحن مجاني للطلبات فوق 1,000 ج.م.",
    relatedIds: ["essential-box", "classic-box", "premium-box"],
  },
  "premium-box": {
    id: "premium-box",
    title: "بريميوم بوكس",
    subtitle: "المجموعة الأرقى بمنتجات ماركات عالمية موثوقة في صندوق خشبي محفور",
    description:
      "قمة الفخامة والتميز من دفا، صندوق خشبي تذكاري فاخر محفور يضم باقة ملكية شاملة للأم والمولود مع ضمان رضا 100%.",
    ageCategory: "0 - 2 سنة",
    tag: "بريميوم",
    tagVariant: "sage",
    price: 2999,
    originalPrice: 3400,
    images: [
      "/images/stacked-boxes-lifestyle.jpg",
      "/images/luxury-ribbon-packaging.jpg",
      "/images/hero-box.jpg",
      "/images/mom-pamper-box.jpg",
    ],
    contents: [
      { name: "صندوق خشبي تذكاري محفور بالاسم", qty: 1, badge: "خشب طبيعي محفور" },
      { name: "تشكيلة أطقم قطن طبيعي فاخرة", qty: 4, badge: "أعلى درجات القطن" },
      { name: "مجموعة عناية متكاملة للبيبي والأم", qty: 3, badge: "منتجات معتمدة دولياً" },
      { name: "بطانية استقبال ملكية بشريط ستان", qty: 1, badge: "تصميم حصري" },
      { name: "كارت إهداء ملكي مختوم بالشمع", qty: 1, badge: "من [DAFA]" },
    ],
    careInstructions: "عناية خاصة للأقمشة الخشبية والقطنية الفاخرة.",
    shippingInfo: "شحن سريع ومجاني مع خدمة التوصيل المباشر كهدية.",
    relatedIds: ["deluxe-box", "classic-box", "essential-box"],
  },
};

// Aliases for backwards compatibility with old IDs
ALL_BOXES["box-basic"] = ALL_BOXES["essential-box"];
ALL_BOXES["box-welcome-plus"] = ALL_BOXES["essential-box"];
ALL_BOXES["box-pamper-mom"] = ALL_BOXES["new-mom-box"];
ALL_BOXES["box-royal-dafa"] = ALL_BOXES["premium-box"];
