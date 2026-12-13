import {
  CharmType,
  ColorSwatch,
  CourierOption,
  CustomConfiguration,
  PaymentMethod,
  PersonaId,
  ProductItem,
  ShippingRegion
} from "../types/product";

export const FREE_SHIPPING_THRESHOLD = 300000;
export const CUSTOMIZATION_UPGRADE_PRICE = 100000;
export const ACCESSORY_SILICONE_PRICE = 60000;
export const ACCESSORY_CHARM_PRICE = 60000;
export const ACCESSORY_STRAP_PRICE = 65000;

export const COLOR_SWATCHES: ColorSwatch[] = [
  {
    id: "sage",
    name: "Sage Meadow",
    hex: "#67917D",
    shadeHex: "#496D5C",
    highlightHex: "#8EB4A1",
    textOnColor: "light"
  },
  {
    id: "terracotta",
    name: "Terracotta Coral",
    hex: "#DF5A3C",
    shadeHex: "#B54026",
    highlightHex: "#F0836A",
    textOnColor: "light"
  },
  {
    id: "cream",
    name: "Sandstone Cream",
    hex: "#EAE2D3",
    shadeHex: "#C9BEA9",
    highlightHex: "#FAF6EE",
    textOnColor: "dark"
  },
  {
    id: "forest",
    name: "Forest Slate",
    hex: "#1B342D",
    shadeHex: "#0F201B",
    highlightHex: "#31544A",
    textOnColor: "light"
  },
  {
    id: "cobalt",
    name: "Cobalt Sky",
    hex: "#2B5FD9",
    shadeHex: "#1D44A3",
    highlightHex: "#5B87EE",
    textOnColor: "light"
  },
  {
    id: "butter",
    name: "Butter Gold",
    hex: "#E6B44C",
    shadeHex: "#BE8E2B",
    highlightHex: "#F5CF7E",
    textOnColor: "dark"
  }
];

export const CHARM_OPTIONS: { id: CharmType; label: string; symbol: string }[] = [
  { id: "none", label: "Tanpa Charm", symbol: "—" },
  { id: "star", label: "Bintang Nusantara", symbol: "★" },
  { id: "leaf", label: "Daun Tropis", symbol: "✿" },
  { id: "coffee", label: "Kopi Senja", symbol: "☕" },
  { id: "wave", label: "Ombak Samudra", symbol: "≈" },
  { id: "heart", label: "Heritage Heart", symbol: "♥" }
];

export const ENGRAVING_FONTS: {
  id: CustomConfiguration["engravingFont"];
  label: string;
  sampleClass: string;
}[] = [
  { id: "modern", label: "Modern Sans", sampleClass: "font-display tracking-wide font-bold" },
  { id: "serif", label: "Editorial Serif", sampleClass: "font-serif-accent italic tracking-normal" },
  { id: "script", label: "Signature", sampleClass: "font-serif italic tracking-wider" },
  { id: "mono", label: "Mono Stamp", sampleClass: "font-mono tracking-[0.2em] uppercase" }
];

export const DEFAULT_CUSTOM_CONFIG: CustomConfiguration = {
  baseProductId: "core-tumbler-590",
  bodyColorId: "sage",
  lidColorId: "terracotta",
  finish: "matte",
  hasSiliconeCover: true,
  siliconeColorId: "cream",
  charm: "star",
  hasStrap: true,
  strapColorId: "forest",
  hasEngraving: true,
  engravingText: "NADIA.JKT",
  engravingFont: "modern"
};

export const PRODUCTS: ProductItem[] = [
  // CORE PRODUCTS (Mulai Rp220.000)
  {
    id: "core-tumbler-590",
    sku: "TWR-CORE-TMB590",
    name: "AeroSip Insulated Tumbler 590ml",
    category: "core",
    subCategory: "Drinkware",
    price: 220000,
    tagline: "Dingin 18 jam · Panas 10 jam · Tutup anti-bocor 360°",
    description:
      "Tumbler berinsulasi ganda berstandar kontak pangan PerBPOM No. 11/2026 dengan desain ergonomis ramah cup-holder dan siap dikustomisasi dengan cover, charm, serta laser engraving.",
    badge: "Best Seller",
    customizable: true,
    shape: "tumbler",
    defaultBodyColor: "sage",
    defaultLidColor: "terracotta",
    weightGrams: 340,
    personas: ["genz", "professionals"],
    utmSlug: "aerosip-tumbler-590",
    specs: {
      material: "SUS 304 Food-Grade Inner + Virgin Polypropylene (PP-5) BPA-Free Lid",
      dimensions: "Ø 7.8 cm × T 20.4 cm",
      capacity: "590 ml (20 oz)",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Uji Migrasi Terverifikasi",
      careGuide: [
        "Cuci dengan spons lembut dan sabun cair netral sebelum pemakaian pertama.",
        "Lepaskan gasket silikon pada tutup secara berkala untuk pembersihan higienis.",
        "Tidak disarankan untuk microwave atau freezer suhu ekstrem."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "core-bottle-750",
    sku: "TWR-CORE-BTL750",
    name: "EcoFlow Active Bottle 750ml",
    category: "core",
    subCategory: "Drinkware",
    price: 235000,
    tagline: "Super ringan · Flip-cap satu tangan · Tahan benturan",
    description:
      "Botol minum harian generasi baru dengan bodi polimer murni tahan bau dan noda, ideal untuk komuter, gym, maupun aktivitas kampus.",
    badge: "Baru 2026",
    customizable: true,
    shape: "bottle",
    defaultBodyColor: "cobalt",
    defaultLidColor: "cream",
    weightGrams: 220,
    personas: ["genz", "millennials"],
    utmSlug: "ecoflow-bottle-750",
    specs: {
      material: "Food-Grade Copolyester Tritan™ BPA/BPS-Free + Silicone Seal",
      dimensions: "Ø 7.5 cm × T 23.2 cm",
      capacity: "750 ml",
      temperatureRange: "0°C hingga 85°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Non-Leaching Certified",
      careGuide: [
        "Aman dicuci di rak atas dishwasher (maks. 65°C).",
        "Simpan dalam keadaan terbuka dan kering setelah dicuci.",
        "Tersedia tutup pengganti resmi jika hilang atau aus."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "core-lunchbox-1100",
    sku: "TWR-CORE-LCH1100",
    name: "ModuBento Modular Lunchbox 1.1L",
    category: "core",
    subCategory: "Foodware",
    price: 275000,
    tagline: "Sekat fleksibel anti-campur · Katup uap microwave-safe",
    description:
      "Kotak makan modern dengan sistem pengunci ganda kedap cairan agar kuah masakan Indonesia tidak tumpah di dalam tas.",
    badge: "Favorit Meal Prep",
    customizable: true,
    shape: "lunchbox",
    defaultBodyColor: "cream",
    defaultLidColor: "forest",
    weightGrams: 410,
    personas: ["millennials", "professionals"],
    utmSlug: "modubento-lunchbox-1100",
    specs: {
      material: "Food-Grade Virgin PP-5 (Heat-Resistant) + Platinum Silicone Gasket",
      dimensions: "21.5 cm × 14.5 cm × 6.8 cm",
      capacity: "1.100 ml (dengan 2 divider geser)",
      temperatureRange: "-20°C hingga 110°C (Buka katup uap saat microwave)",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Bebas Phthalates & BPA",
      careGuide: [
        "Buka katup silikon kecil di bagian tutup sebelum memanaskan di microwave (maks. 3 menit).",
        "Gunakan larutan baking soda hangat bila ingin menghilangkan aroma bumbu kunyit/santan.",
        "Gasket dan sekat dapat dilepas penuh untuk pencucian menyeluruh."
      ],
      replacementPartSku: "TWR-ACC-DIVIDER"
    }
  },
  {
    id: "core-storage-2400",
    sku: "TWR-CORE-STR2400",
    name: "CrispLock Airtight Storage 2.4L",
    category: "core",
    subCategory: "Food Storage",
    price: 295000,
    tagline: "Kedap udara 99% · Hemat ruang dapur · Jaga kesegaran 3× lebih lama",
    description:
      "Wadah penyimpanan keluarga modular yang dapat ditumpuk presisi di kulkas maupun pantry, lengkap dengan kode batch QR untuk garansi suku cadang.",
    badge: "Pilihan Keluarga",
    customizable: true,
    shape: "storage",
    defaultBodyColor: "forest",
    defaultLidColor: "cream",
    weightGrams: 480,
    personas: ["parents", "millennials"],
    utmSlug: "crisplock-storage-2400",
    specs: {
      material: "High-Clarity Food-Grade Polypropylene + Medical-Grade Silicone Rim",
      dimensions: "24.0 cm × 16.5 cm × 11.0 cm",
      capacity: "2.400 ml",
      temperatureRange: "-20°C hingga 90°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Batch Traceable",
      careGuide: [
        "Pastikan keempat sisi klip pengunci ditekan merata hingga terdengar bunyi klik.",
        "Aman untuk kulkas dan freezer tanpa membuat plastik getas.",
        "Klaim garansi tutup retak atau segel melar melalui fitur Register Product."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "core-bundle-duo",
    sku: "TWR-CORE-BND01",
    name: "Daily Commute Duo Bundle",
    category: "core",
    subCategory: "Bundle Hemat",
    price: 450000,
    originalPrice: 495000,
    tagline: "AeroSip Tumbler 590ml + ModuBento 1.1L (Hemat Rp45.000 + Gratis Ongkir)",
    description:
      "Paket paling efisien untuk rutinitas kerja dan meal prep harian. Otomatis memenuhi syarat Gratis Ongkir ke seluruh Indonesia.",
    badge: "Hemat Bundle",
    customizable: false,
    shape: "tumbler",
    defaultBodyColor: "terracotta",
    defaultLidColor: "cream",
    weightGrams: 750,
    personas: ["millennials", "professionals"],
    utmSlug: "daily-commute-bundle",
    specs: {
      material: "Kombinasi SUS 304 Drinkware & Virgin PP-5 Foodware",
      dimensions: "Paket Tumbler 590ml + Bento 1.1L + Divider Set",
      capacity: "590 ml + 1.100 ml",
      temperatureRange: "-20°C hingga 110°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Full Bundle Warranty",
      careGuide: [
        "Ikuti panduan perawatan masing-masing SKU.",
        "Termasuk kartu registrasi QR garansi seumur hidup komponen."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },

  // ACCESSORIES (Mulai Rp60.000)
  {
    id: "acc-silicone-cover",
    sku: "TWR-ACC-SLV01",
    name: "Ribbed Protective Silicone Cover",
    category: "accessories",
    subCategory: "Cover & Grip",
    price: 60000,
    tagline: "Anti-selip · Redam benturan · Mudah dilepas pasang",
    description:
      "Pelindung silikon bertekstur garis lembut yang memberi genggaman mantap serta tampilan warna berlapis pada tumbler atau botol.",
    badge: "Mulai Rp60rb",
    customizable: false,
    weightGrams: 75,
    personas: ["genz", "professionals"],
    utmSlug: "silicone-cover",
    specs: {
      material: "100% Platinum-Cured Food-Grade Silicone",
      dimensions: "Ø 8.0 cm × T 11.5 cm (Universal AeroSip & EcoFlow)",
      capacity: "Fit 590ml – 750ml",
      temperatureRange: "-30°C hingga 200°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Latex-Free",
      careGuide: [
        "Bilas dengan air hangat saat membersihkan bodi tumbler.",
        "Tersedia dalam 6 warna Signature Palette."
      ],
      replacementPartSku: "TWR-ACC-SLV01"
    }
  },
  {
    id: "acc-charms-set",
    sku: "TWR-ACC-CHM02",
    name: "Snap-On Decorative Charms (Set of 2)",
    category: "accessories",
    subCategory: "Charms",
    price: 60000,
    tagline: "Klip snap-on instan · Ekspresi personal · Tahan air",
    description:
      "Aksesori charm enamel dan silikon berklip cepat untuk dipasang pada strap tumbler, gagang lunchbox, atau tas komuter.",
    badge: "Gen Z Pick",
    customizable: false,
    weightGrams: 35,
    personas: ["genz"],
    utmSlug: "decorative-charms",
    specs: {
      material: "Recycled Zinc Alloy Enamel + Silicone Cushion Backing",
      dimensions: "3.2 cm × 3.2 cm per charm",
      capacity: "Universal Loop Mount",
      temperatureRange: "Tahan hujan & cipratan pencucian",
      complianceCode: "Nickel-Free & Lead-Free Coating",
      careGuide: [
        "Lepaskan charm sebelum memasukkan wadah ke dishwasher.",
        "Lap kering setelah terkena air hujan."
      ],
      replacementPartSku: "TWR-ACC-CHM02"
    }
  },
  {
    id: "acc-paracord-strap",
    sku: "TWR-ACC-STRP1",
    name: "Woven Paracord Carry Strap",
    category: "accessories",
    subCategory: "Straps & Handles",
    price: 65000,
    tagline: "Gantungan tangan kokoh · Karabinier aluminium ringan",
    description:
      "Tali pegangan anyaman nylon berkekuatan tarik hingga 15kg, membuat tumbler dan botol nyaman dibawa saat naik KRL, MRT, atau berjalan di kampus.",
    customizable: false,
    weightGrams: 55,
    personas: ["genz", "professionals"],
    utmSlug: "paracord-strap",
    specs: {
      material: "High-Tensile Recycled Nylon Paracord + Anodized Alloy Clasp",
      dimensions: "Panjang 22 cm × Tebal 0.8 cm",
      capacity: "Beban uji hingga 15 kg",
      temperatureRange: "Cuci tangan suhu ruang",
      complianceCode: "ROHS Compliant Clasp Hardware",
      careGuide: [
        "Pastikan ring silikon pengikat terpasang rapat di leher botol.",
        "Keringkan secara alami bila basah."
      ],
      replacementPartSku: "TWR-ACC-STRP1"
    }
  },
  {
    id: "acc-clip-handle",
    sku: "TWR-ACC-HDL01",
    name: "Ergonomic Flex Carry Handle",
    category: "accessories",
    subCategory: "Straps & Handles",
    price: 70000,
    tagline: "Pegangan lipat ergonomis untuk tumbler & bento",
    description:
      "Handle modular fleksibel yang bisa dipasang di tutup tumbler atau samping lunchbox agar lebih praktis dibawa satu tangan.",
    customizable: false,
    weightGrams: 65,
    personas: ["professionals", "millennials"],
    utmSlug: "flex-handle",
    specs: {
      material: "Glass-Filled Polypropylene + TPE Soft-Touch Grip",
      dimensions: "11.5 cm × 4.2 cm",
      capacity: "Fit seri AeroSip & ModuBento",
      temperatureRange: "0°C hingga 80°C",
      complianceCode: "BPA-Free Structural Polymer",
      careGuide: [
        "Lap dengan kain lembap.",
        "Pasang hingga klik terkunci sempurna."
      ],
      replacementPartSku: "TWR-ACC-HDL01"
    }
  },
  {
    id: "acc-bento-divider",
    sku: "TWR-ACC-DIVIDER",
    name: "Modular Bento Divider & Sauce Cup",
    category: "accessories",
    subCategory: "Dividers",
    price: 60000,
    tagline: "Pisahkan sambal & lauk kering tanpa bercampur",
    description:
      "Set 2 sekat geser + 1 mangkuk sambal kedap berukuran 60ml yang didesain khusus untuk ModuBento 1.1L.",
    customizable: false,
    weightGrams: 85,
    personas: ["millennials", "parents"],
    utmSlug: "bento-divider",
    specs: {
      material: "Virgin PP-5 Microwave-Safe + Silicone Mini Lid",
      dimensions: "13.2 cm × 5.8 cm (divider) + Ø 5.2 cm (sauce cup)",
      capacity: "2 Divider + 60 ml Sauce Cup",
      temperatureRange: "-20°C hingga 110°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026",
      careGuide: [
        "Aman untuk dishwasher dan microwave (buka tutup mini sauce cup saat dipanaskan)."
      ],
      replacementPartSku: "TWR-ACC-DIVIDER"
    }
  },
  {
    id: "acc-replacement-seal",
    sku: "TWR-ACC-SEAL01",
    name: "Official Replacement Lid & Gasket Kit",
    category: "accessories",
    subCategory: "Komponen Pengganti",
    price: 65000,
    tagline: "Perpanjang umur pakai produk · Tersedia sepanjang tahun",
    description:
      "Paket tutup cadangan dan 2 ring karet silikon resmi Tupperware Indonesia. Tak perlu membuang wadah lama saat tutup hilang atau segel melar.",
    badge: "Right to Repair",
    customizable: false,
    weightGrams: 95,
    personas: ["parents", "millennials"],
    utmSlug: "replacement-lid-seal",
    specs: {
      material: "Food-Grade Virgin PP-5 + Platinum Silicone Gasket",
      dimensions: "Kompatibel seri AeroSip, EcoFlow, & CrispLock",
      capacity: "1 Tutup Pengganti + 2 Seal Cadangan",
      temperatureRange: "-20°C hingga 95°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Batch Verified",
      careGuide: [
        "Cek kode seri di bawah wadah Anda atau daftarkan batch QR untuk pencocokan otomatis."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },

  // CUSTOMIZATION SERVICES (+Rp100.000/transaksi)
  {
    id: "cust-engraving-tier",
    sku: "TWR-CUST-ENG100",
    name: "Personalized Laser Engraving & Name Tag",
    category: "customization",
    subCategory: "Name Personalization",
    price: 100000,
    tagline: "Grafir presisi permanen · 4 gaya huruf · Maks. 15 karakter",
    description:
      "Ukir nama, inisial, atau mantra favorit langsung di bodi tumbler atau lunchbox Anda dengan teknologi laser presisi yang tidak luntur dicuci.",
    badge: "Studio Eksklusif",
    customizable: true,
    weightGrams: 0,
    personas: ["genz", "professionals"],
    utmSlug: "custom-engraving",
    specs: {
      material: "Fiber-Laser Micro Etching (Zero Ink / Zero Chemical)",
      dimensions: "Area grafir hingga 8.0 cm × 2.5 cm",
      capacity: "Maksimal 15 karakter + filter kata otomatis",
      temperatureRange: "Permanen & tahan cuci seumur hidup",
      complianceCode: "Non-toxic Food-Safe Surface Etch",
      careGuide: [
        "Tidak memerlukan perawatan khusus; grafir tidak akan mengelupas."
      ],
      replacementPartSku: "N/A"
    }
  },
  {
    id: "cust-coating-mix",
    sku: "TWR-CUST-COAT100",
    name: "Custom Color Mix & Tactile Coating",
    category: "customization",
    subCategory: "Color & Finish",
    price: 100000,
    tagline: "Kombinasi bebas warna bodi & tutup + pilihan Matte/Satin/Frost",
    description:
      "Bebas memadupadankan warna tutup, bodi, dan finishing permukaan di studio interaktif Make It Yours tanpa batasan paket pabrik.",
    customizable: true,
    weightGrams: 0,
    personas: ["genz", "millennials"],
    utmSlug: "custom-coating",
    specs: {
      material: "Water-Based Eco Powder & Tactile Velour Finish",
      dimensions: "Seluruh permukaan luar bodi produk",
      capacity: "36 kombinasi warna × 3 tekstur",
      temperatureRange: "Tahan gores ringan harian",
      complianceCode: "SOLVENT-FREE & PerBPOM Compliant Exterior",
      careGuide: [
        "Gunakan spons lembut sisi halus untuk menjaga tekstur Matte Velour tetap prima."
      ],
      replacementPartSku: "N/A"
    }
  },

  // COLLECTIONS & COLLABORATIONS
  {
    id: "col-nusantara-set",
    sku: "TWR-COL-NUS26",
    name: "Nusantara Earth Special Gift Set",
    category: "collections",
    subCategory: "Edisi Musiman",
    price: 395000,
    tagline: "Palet terakota, sage, & sandstone dalam boks hadiah eksklusif",
    description:
      "Edisi terbatas terinspirasi warna alam Nusantara: berisi AeroSip 590ml, Silicone Cover, Charm Bintang Nusantara, dan kartu ucapan personal.",
    badge: "Edisi Terbatas",
    customizable: false,
    shape: "tumbler",
    defaultBodyColor: "terracotta",
    defaultLidColor: "cream",
    weightGrams: 510,
    personas: ["millennials", "parents"],
    utmSlug: "nusantara-earth-gift-set",
    specs: {
      material: "SUS 304 + Platinum Silicone + Recycled Kraft Rigid Gift Box",
      dimensions: "Box 25 cm × 18 cm × 9.5 cm",
      capacity: "1 Tumbler 590ml + Cover + Charm + Kartu Ucapan",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Serialized Edition",
      careGuide: [
        "Siap dikirim sebagai kado wisuda, ulang tahun, atau corporate hamper."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "col-jakarta-dusk",
    sku: "TWR-COL-JKT26",
    name: "Jakarta Dusk Executive Pack",
    category: "collections",
    subCategory: "Warna Eksklusif",
    price: 465000,
    tagline: "Forest Slate & Cobalt Sky dengan finishing satin metalik",
    description:
      "Dirancang untuk profesional muda Jakarta: AeroSip Tumbler + EcoFlow Bottle dengan aksen metalik senja dan strap komuter.",
    badge: "Eksklusif Online",
    customizable: false,
    shape: "bottle",
    defaultBodyColor: "forest",
    defaultLidColor: "cobalt",
    weightGrams: 620,
    personas: ["professionals"],
    utmSlug: "jakarta-dusk-pack",
    specs: {
      material: "SUS 304 Satin Finish + Tritan™ + Anodized Clasp",
      dimensions: "Box 28 cm × 20 cm × 10 cm",
      capacity: "590ml Tumbler + 750ml Bottle + Strap",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026",
      careGuide: [
        "Cuci tangan lembut untuk mempertahankan kilau satin eksterior."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "col-batik-drop",
    sku: "TWR-COL-BTK01",
    name: "Batik Geometry Limited Drop #01",
    category: "collections",
    subCategory: "Kolaborasi Berlisensi",
    price: 360000,
    tagline: "Edisi kolektor 1.500 unit · Grafir motif Nusantara & charm kuningan",
    description:
      "Kolaborasi berlisensi resmi desainer pola Nusantara dengan bodi SUS 304 bertekstur matte dan pengait charm edisi terbatas.",
    badge: "Pre-Order Drop",
    customizable: true,
    shape: "tumbler",
    defaultBodyColor: "forest",
    defaultLidColor: "butter",
    weightGrams: 360,
    personas: ["genz", "professionals"],
    utmSlug: "batik-geometry-drop",
    specs: {
      material: "SUS 304 Food-Grade + Brass-Plated Charm + Silicone Boot",
      dimensions: "Ø 7.8 cm × T 20.4 cm",
      capacity: "590 ml · Serialized 0001–1500",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Lisensi Karya Sah",
      careGuide: [
        "Cuci manual untuk menjaga kilau grafir motif dan charm edisi kolektor."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  }
];

export const JAKPAT_GENZ_STATS = [
  { label: "Membawa botol minum sendiri", pct: 56 },
  { label: "Menggunakan tas belanja reusable", pct: 47 },
  { label: "Membawa tempat makan sendiri", pct: 46 },
  { label: "Menghindari plastik sekali pakai", pct: 39 },
  { label: "Mengurangi kemasan berlebih", pct: 36 }
];

export interface PersonaShowcaseItem {
  id: PersonaId;
  segmentLabel: string;
  priorityTag: string;
  scenarioTitle: string;
  productCombo: string;
  description: string;
  needSummary: string;
  imageUrl: string;
  presetConfig: CustomConfiguration;
  ctaLabel: string;
}

export const PERSONA_SHOWCASES: PersonaShowcaseItem[] = [
  {
    id: "genz",
    segmentLabel: "Gen Z · Primer",
    priorityTag: "Campus & Commute",
    scenarioTitle: "Ekspresi Gaya di Kampus & KRL",
    productCombo: "AeroSip Tumbler + Silicone Cover + Snap Charm",
    description:
      "Bawa minuman favorit seharian dengan kombinasi warna mix & match, charm unik, dan grafir nama biar tidak tertukar di meja coworking.",
    needSummary: "Estetika modern, ekspresi diri, praktis dibawa",
    imageUrl: "/images/lifestyle-genz.jpg",
    ctaLabel: "Rakit Gaya Gen Z",
    presetConfig: {
      baseProductId: "core-tumbler-590",
      bodyColorId: "terracotta",
      lidColorId: "cream",
      finish: "matte",
      hasSiliconeCover: true,
      siliconeColorId: "sage",
      charm: "leaf",
      hasStrap: true,
      strapColorId: "forest",
      hasEngraving: true,
      engravingText: "BESTIE.VIBE",
      engravingFont: "modern"
    }
  },
  {
    id: "millennials",
    segmentLabel: "Millennials · Primer",
    priorityTag: "Daily Meal Prep",
    scenarioTitle: "Meal Prep Rapi & Hemat Harian",
    productCombo: "ModuBento Lunchbox 1.1L + Divider + Sauce Cup",
    description:
      "Siapkan bekal sehat seminggu dengan sekat presisi anti-bocor yang aman dipanaskan di microwave dan awet dipakai bertahun-tahun.",
    needSummary: "Kualitas awet, fungsional meal prep, value for money",
    imageUrl: "/images/lifestyle-millennials.png",
    ctaLabel: "Kustomisasi Bento",
    presetConfig: {
      baseProductId: "core-lunchbox-1100",
      bodyColorId: "sage",
      lidColorId: "cream",
      finish: "satin",
      hasSiliconeCover: true,
      siliconeColorId: "butter",
      charm: "coffee",
      hasStrap: false,
      strapColorId: "forest",
      hasEngraving: true,
      engravingText: "CLEAN.PREP",
      engravingFont: "mono"
    }
  },
  {
    id: "professionals",
    segmentLabel: "Young Professionals · Sekunder",
    priorityTag: "Work Desk Essential",
    scenarioTitle: "Meja Kerja Elegan & Anti-Tumpah",
    productCombo: "Minimalist Forest Slate Tumbler + Flex Handle",
    description:
      "Tampilan tenang berwibawa untuk ruang rapat maupun commuting, menjaga kopi tetap hangat hingga sore tanpa mengembun di meja laptop.",
    needSummary: "Portabel, tampilan elegan kantor, anti-bocor",
    imageUrl: "/images/lifestyle-professionals.png",
    ctaLabel: "Buat Gaya Kantor",
    presetConfig: {
      baseProductId: "core-tumbler-590",
      bodyColorId: "forest",
      lidColorId: "cobalt",
      finish: "satin",
      hasSiliconeCover: false,
      siliconeColorId: "forest",
      charm: "none",
      hasStrap: true,
      strapColorId: "forest",
      hasEngraving: true,
      engravingText: "RAKA.PRATAMA",
      engravingFont: "serif"
    }
  },
  {
    id: "parents",
    segmentLabel: "Parents / Gen X · Sekunder",
    priorityTag: "Smart Family Kitchen",
    scenarioTitle: "Dapur Keluarga Sehat & Terjamin BPOM",
    productCombo: "CrispLock Airtight Storage Set + Garansi Tutup Resmi",
    description:
      "Material kontak pangan terverifikasi PerBPOM No. 11/2026, bebas BPA, dengan suku cadang tutup & gasket resmi yang selalu tersedia.",
    needSummary: "Keamanan material food-grade, daya tahan, kapasitas keluarga",
    imageUrl: "/images/lifestyle-family.png",
    ctaLabel: "Rakit Wadah Keluarga",
    presetConfig: {
      baseProductId: "core-storage-2400",
      bodyColorId: "cream",
      lidColorId: "forest",
      finish: "frosted",
      hasSiliconeCover: true,
      siliconeColorId: "terracotta",
      charm: "heart",
      hasStrap: false,
      strapColorId: "forest",
      hasEngraving: true,
      engravingText: "DAPUR KELUARGA",
      engravingFont: "modern"
    }
  }
];

export const SHIPPING_REGIONS: ShippingRegion[] = [
  { id: "jkt-sel", province: "DKI Jakarta", city: "Jakarta Selatan", baseRate: 12000, instantEligible: true },
  { id: "jkt-pus", province: "DKI Jakarta", city: "Jakarta Pusat", baseRate: 12000, instantEligible: true },
  { id: "tgr-sel", province: "Banten", city: "Tangerang Selatan", baseRate: 14000, instantEligible: true },
  { id: "bdg", province: "Jawa Barat", city: "Kota Bandung", baseRate: 16000, instantEligible: false },
  { id: "sby", province: "Jawa Timur", city: "Kota Surabaya", baseRate: 21000, instantEligible: false },
  { id: "yog", province: "DI Yogyakarta", city: "Kota Yogyakarta", baseRate: 19000, instantEligible: false },
  { id: "mdn", province: "Sumatera Utara", city: "Kota Medan", baseRate: 32000, instantEligible: false },
  { id: "dps", province: "Bali", city: "Kota Denpasar", baseRate: 26000, instantEligible: false },
  { id: "mks", province: "Sulawesi Selatan", city: "Kota Makassar", baseRate: 35000, instantEligible: false }
];

export const COURIER_OPTIONS: CourierOption[] = [
  {
    id: "jne-reg",
    name: "JNE Express",
    service: "REG (Reguler)",
    etaDays: "2–4 hari kerja",
    multiplier: 1,
    badge: "Paling Populer"
  },
  {
    id: "sicepat-best",
    name: "SiCepat",
    service: "BEST (Besok Sampai Tujuan)",
    etaDays: "1–2 hari kerja",
    multiplier: 1.35
  },
  {
    id: "jnt-ez",
    name: "J&T Express",
    service: "EZ Reguler",
    etaDays: "2–3 hari kerja",
    multiplier: 1.05
  },
  {
    id: "anteraja",
    name: "Anteraja",
    service: "Reguler Ekspres",
    etaDays: "2–4 hari kerja",
    multiplier: 0.95
  },
  {
    id: "gosend-instant",
    name: "GoSend Instant",
    service: "Kurir Instan Jabodetabek",
    etaDays: "2–4 jam setelah pengerjaan",
    multiplier: 1,
    flatInstantFee: 32000,
    badge: "Khusus Jabodetabek"
  }
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "qris",
    category: "qris",
    name: "QRIS All-Payment",
    code: "QRIS",
    description: "Scan instan via BCA Mobile, Livin', GoPay, OVO, Dana, ShopeePay, & seluruh bank.",
    fee: 0
  },
  {
    id: "va-bca",
    category: "va",
    name: "BCA Virtual Account",
    code: "VA BCA",
    description: "Verifikasi otomatis tanpa perlu unggah bukti transfer.",
    fee: 0
  },
  {
    id: "va-mandiri",
    category: "va",
    name: "Mandiri Virtual Account",
    code: "VA Mandiri",
    description: "Bayar mudah melalui Livin' by Mandiri atau ATM.",
    fee: 0
  },
  {
    id: "va-bni",
    category: "va",
    name: "BNI Virtual Account",
    code: "VA BNI",
    description: "Mendukung BNI Mobile Banking & ATM Bersama.",
    fee: 0
  },
  {
    id: "va-bri",
    category: "va",
    name: "BRI Virtual Account (BRIVA)",
    code: "VA BRI",
    description: "Pembayaran otomatis via BRImo dan jaringan BRI.",
    fee: 0
  },
  {
    id: "ewallet-gopay",
    category: "ewallet",
    name: "GoPay",
    code: "GOPAY",
    description: "Konfirmasi instan langsung dari aplikasi Gojek/GoPay.",
    fee: 0
  },
  {
    id: "ewallet-ovo",
    category: "ewallet",
    name: "OVO",
    code: "OVO",
    description: "Notifikasi push pembayaran masuk ke nomor HP terdaftar.",
    fee: 0
  },
  {
    id: "ewallet-dana",
    category: "ewallet",
    name: "DANA",
    code: "DANA",
    description: "Bebas biaya admin untuk transaksi resmi website.",
    fee: 0
  },
  {
    id: "ewallet-shopeepay",
    category: "ewallet",
    name: "ShopeePay",
    code: "SPAY",
    description: "Bayar cepat dengan saldo ShopeePay atau SPayLater.",
    fee: 0
  },
  {
    id: "card-cc",
    category: "card",
    name: "Kartu Kredit / Debit Online",
    code: "VISA / MC",
    description: "Visa, Mastercard, dan JCB dengan proteksi 3D Secure.",
    fee: 0
  }
];

export const BATCH_REGISTRY_SAMPLES: Record<
  string,
  {
    skuName: string;
    batchDate: string;
    plant: string;
    bpomCert: string;
    warrantyStatus: string;
  }
> = {
  "TWR-2026-ID-8841A": {
    skuName: "AeroSip Insulated Tumbler 590ml",
    batchDate: "14 Oktober 2026",
    plant: "Cikarang Eco-Plant · Line 03",
    bpomCert: "PerBPOM No. 11/2026 — Lolos Uji Migrasi Total (<0.01 mg/kg)",
    warrantyStatus: "Garansi Seumur Hidup Komponen Aktif · Tutup & Seal Tersedia"
  },
  "TWR-2026-ID-4410B": {
    skuName: "ModuBento Modular Lunchbox 1.1L",
    batchDate: "02 November 2026",
    plant: "Cikarang Eco-Plant · Line 01",
    bpomCert: "PerBPOM No. 11/2026 — Virgin PP-5 Food Contact Certified",
    warrantyStatus: "Garansi Seumur Hidup Komponen Aktif · Divider & Gasket Tersedia"
  }
};

export interface UgcStory {
  id: string;
  handle: string;
  platform: "TikTok" | "Instagram";
  persona: string;
  caption: string;
  productTag: string;
  likes: string;
  imageUrl: string;
}

export const UGC_STORIES: UgcStory[] = [
  {
    id: "ugc-1",
    handle: "@nadia.commutes",
    platform: "TikTok",
    persona: "Gen Z · KRL Sudirman",
    caption:
      "Akhirnya tumbler nggak ketuker lagi di kampus gara-gara laser engraving + charm daunnya lucu banget!",
    productTag: "AeroSip 590ml + Custom Cover",
    likes: "14.2K",
    imageUrl: "/images/lifestyle-genz.jpg"
  },
  {
    id: "ugc-2",
    handle: "@mealprep.jkt",
    platform: "Instagram",
    persona: "Millennials · Bekal Kantor",
    caption:
      "ModuBento ini jujur paling kedap buat bawa sayur berkuah & sambal terpisah. Sekatnya gampang banget dicuci.",
    productTag: "ModuBento 1.1L + Divider",
    likes: "8.9K",
    imageUrl: "/images/hero-ecosystem.jpg"
  },
  {
    id: "ugc-3",
    handle: "@raka.workdesk",
    platform: "Instagram",
    persona: "Young Pro · SCBD",
    caption:
      "Finish satin Forest Slate-nya clean banget di sebelah laptop. Es kopi jam 9 pagi masih dingin pas jam 5 sore.",
    productTag: "AeroSip Forest Slate Satin",
    likes: "6.4K",
    imageUrl: "/images/hero-ecosystem.jpg"
  },
  {
    id: "ugc-4",
    handle: "@dapur.ibudina",
    platform: "TikTok",
    persona: "Parents · BSD City",
    caption:
      "Punya Tupperware dari 2012 masih kepakai, kemarin tinggal pesan replacement seal Rp65rb langsung rapet lagi!",
    productTag: "CrispLock 2.4L + Official Seal",
    likes: "21.5K",
    imageUrl: "/images/hero-ecosystem.jpg"
  }
];
