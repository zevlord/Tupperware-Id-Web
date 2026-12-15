import {
  CharmType,
  ColorSwatch,
  CourierOption,
  CustomConfiguration,
  LidStyle,
  PaymentMethod,
  PersonaId,
  PinId,
  PinSlotId,
  ProductItem,
  ShippingRegion,
  StrapStyle,
  UvPatternId
} from "../types/product";

export const FREE_SHIPPING_THRESHOLD = 300000;
export const CUSTOMIZATION_UPGRADE_PRICE = 100000;
export const ACCESSORY_SILICONE_PRICE = 60000;
export const ACCESSORY_CHARM_PRICE = 60000;
export const ACCESSORY_STRAP_PRICE = 65000;
export const ACCESSORY_DUAL_LID_PRICE = 35000;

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
    name: "Cobalt Navy",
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

export const LID_OPTIONS: {
  id: LidStyle;
  label: string;
  badge: string;
  desc: string;
  extraPrice: number;
}[] = [
  {
    id: "straw",
    label: "Sedotan (Straw Lid)",
    badge: "Bawaan",
    desc: "Tutup dengan sedotan stainless reusable, nyaman diminum saat berkendara.",
    extraPrice: 0
  },
  {
    id: "direct",
    label: "Minum Langsung (Loop Cap)",
    badge: "Anti-Bocor",
    desc: "Tutup putar kedap rapat dengan gagang loop atas untuk dibawa satu tangan.",
    extraPrice: 0
  },
  {
    id: "dual",
    label: "2-in-1 (Sedotan + Langsung)",
    badge: "Modular",
    desc: "Satu tutup dengan mulut flip-sipper langsung dan port sedotan sekaligus.",
    extraPrice: ACCESSORY_DUAL_LID_PRICE
  }
];

export const STRAP_OPTIONS: {
  id: StrapStyle;
  label: string;
  desc: string;
}[] = [
  { id: "none", label: "Tanpa Tali", desc: "Tampilan bodi polos" },
  {
    id: "woven",
    label: "Woven Tag Strap",
    desc: "Anyaman nylon dengan badge Tupperware"
  },
  {
    id: "beaded",
    label: "Beaded Carabiner",
    desc: "Tali manik taktil + kait karabiner"
  },
  {
    id: "tag",
    label: "Keychain Ring Tag",
    desc: "Gantungan medali & ring gantungan kunci"
  }
];

export const PIN_OPTIONS: { id: PinId; label: string; imagePath: string }[] = [
  { id: "daisy", label: "Daisy", imagePath: "images/products/pins/daisy.png" },
  { id: "bear", label: "Bear", imagePath: "images/products/pins/bear.png" },
  { id: "leaf", label: "Leaf", imagePath: "images/products/pins/leaf.png" },
  {
    id: "mountain",
    label: "Mountain",
    imagePath: "images/products/pins/mountain.png"
  },
  { id: "star", label: "Star", imagePath: "images/products/pins/star.png" },
  { id: "coffee", label: "Coffee", imagePath: "images/products/pins/coffee.png" },
  { id: "cat", label: "Cat", imagePath: "images/products/pins/cat.png" },
  { id: "bunny", label: "Bunny", imagePath: "images/products/pins/bunny.png" },
  { id: "cloud", label: "Cloud", imagePath: "images/products/pins/cloud.png" },
  { id: "heart", label: "Heart", imagePath: "images/products/pins/heart.png" },
  { id: "bow", label: "Ribbon", imagePath: "images/products/pins/bow.png" },
  { id: "camera", label: "Camera", imagePath: "images/products/pins/camera.png" },
  { id: "planet", label: "Planet", imagePath: "images/products/pins/planet.png" },
  { id: "tree", label: "Tree", imagePath: "images/products/pins/tree.png" }
];

export const PIN_SLOTS: {
  id: PinSlotId;
  label: string;
  leftPct: number;
  topPct: number;
}[] = [
  { id: "slot-1", label: "Atas Kiri", leftPct: 43.8, topPct: 55.4 },
  { id: "slot-2", label: "Tengah", leftPct: 50.0, topPct: 61.5 },
  { id: "slot-3", label: "Kanan", leftPct: 56.2, topPct: 67.5 },
  { id: "slot-4", label: "Bawah Kiri", leftPct: 43.8, topPct: 73.6 }
];

export const UV_PATTERN_OPTIONS: {
  id: UvPatternId;
  label: string;
  desc: string;
}[] = [
  { id: "none", label: "Polos Studio", desc: "Warna solid bersih" },
  { id: "wave", label: "Organic Wave", desc: "Lengkungan halus modern" },
  { id: "botanical", label: "Botanical Line", desc: "Ilustrasi daun tipis" },
  { id: "floral", label: "Daisy Bloom", desc: "Motif bunga cerah" },
  { id: "checker", label: "Soft Checker", desc: "Kotak pastel klasik" }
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
  lidColorId: "cream",
  lidStyle: "straw",
  finish: "matte",
  hasSiliconeCover: true,
  sleeveStyle: "perforated",
  siliconeColorId: "cream",
  sleevePins: {
    "slot-1": "daisy",
    "slot-2": "leaf",
    "slot-4": "bear"
  },
  charm: "leaf",
  hasStrap: true,
  strapStyle: "woven",
  strapColorId: "forest",
  uvPattern: "none",
  hasEngraving: true,
  engravingText: "NADIA.JKT",
  engravingFont: "modern"
};

export const PRODUCTS: ProductItem[] = [
  // CORE PRODUCTS (Aligned with Slide 6 "Core Products")
  {
    id: "core-tumbler-590",
    sku: "TWR-CORE-TMB590",
    name: "Everyday Insulated Tumbler 590ml",
    category: "core",
    subCategory: "Drinkware",
    price: 220000,
    tagline: "Dingin 18 jam · Pilihan tutup Sedotan, Langsung, atau 2-in-1",
    description:
      "Tumbler berinsulasi ganda berstandar kontak pangan PerBPOM No. 11/2026. Kompatibel dengan tutup Straw, Loop Langsung, 2-in-1 Dual Lid, dan Perforated Sleeve tempel pin.",
    badge: "Best Seller",
    imageUrl: "images/products/card-tumbler.jpg",
    customizable: true,
    shape: "tumbler",
    defaultBodyColor: "cream",
    defaultLidColor: "cream",
    defaultLidStyle: "straw",
    weightGrams: 340,
    personas: ["genz", "professionals"],
    utmSlug: "everyday-tumbler-590",
    specs: {
      material: "SUS 304 Food-Grade Inner + Virgin PP-5 BPA-Free Modular Lid",
      dimensions: "Ø 7.8 cm × T 20.4 cm",
      capacity: "590 ml (20 oz)",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Uji Migrasi Terverifikasi",
      careGuide: [
        "Cuci dengan spons lembut dan sabun cair netral sebelum pemakaian pertama.",
        "Lepas gasket silikon dan sedotan secara berkala untuk pembersihan higienis.",
        "Lepaskan silicone sleeve & pin dekoratif sebelum dicuci air hangat."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "core-bottle-750",
    sku: "TWR-CORE-BTL750",
    name: "Active Insulated Flask 750ml",
    category: "core",
    subCategory: "Drinkware",
    price: 245000,
    tagline: "Leher stainless steel · Tutup loop anti-bocor · Muat perforated sleeve",
    description:
      "Botol minum isolasi vakum bergaya siluet modern dengan pegangan loop ergonomis, mudah dipadukan dengan tutup sedotan atau sleeve pin personal.",
    badge: "Baru 2026",
    imageUrl: "images/products/card-bottle.jpg",
    customizable: true,
    shape: "bottle",
    defaultBodyColor: "cream",
    defaultLidColor: "cream",
    defaultLidStyle: "direct",
    weightGrams: 360,
    personas: ["genz", "millennials", "professionals"],
    utmSlug: "active-insulated-flask-750",
    specs: {
      material: "SUS 304 Double-Wall Vacuum + Food-Grade Silicone Seal",
      dimensions: "Ø 7.9 cm × T 24.0 cm",
      capacity: "750 ml",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Non-Leaching Certified",
      careGuide: [
        "Lepaskan cover silikon sebelum mencuci bagian luar botol.",
        "Tersedia tutup pengganti resmi (Loop Cap, Straw Lid, & Dual 2-in-1)."
      ],
      replacementPartSku: "TWR-ACC-LIDS03"
    }
  },
  {
    id: "core-lunchbox-1100",
    sku: "TWR-CORE-LCH1100",
    name: "ModuBento Modular Lunchbox 1.1L",
    category: "core",
    subCategory: "Foodware",
    price: 275000,
    tagline: "Klip stainless ganda · Tutup bisa cetak UV motif atau grafir",
    description:
      "Kotak bekal modern berlapis seal silikon kedap cairan dengan sekat dalam dan engsel pengunci kokoh agar lauk berkuah aman dibawa komuter.",
    badge: "Favorit Meal Prep",
    imageUrl: "images/products/card-lunchbox.jpg",
    customizable: true,
    shape: "lunchbox",
    defaultBodyColor: "cream",
    defaultLidColor: "sage",
    weightGrams: 410,
    personas: ["millennials", "professionals"],
    utmSlug: "modubento-lunchbox-1100",
    specs: {
      material: "Food-Grade Virgin PP-5 (Heat-Resistant) + Platinum Silicone Gasket",
      dimensions: "21.5 cm × 14.5 cm × 6.8 cm",
      capacity: "1.100 ml (dengan 2 divider geser)",
      temperatureRange: "-20°C hingga 110°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Bebas Phthalates & BPA",
      careGuide: [
        "Buka sedikit tutup sebelum memanaskan di microwave (maks. 3 menit).",
        "Gasket dan sekat dapat dilepas penuh untuk pencucian menyeluruh."
      ],
      replacementPartSku: "TWR-ACC-DIVIDER"
    }
  },
  {
    id: "core-storage-2400",
    sku: "TWR-CORE-STR2400",
    name: "Stackable Round Meal Box Set",
    category: "core",
    subCategory: "Food Storage",
    price: 295000,
    tagline: "2 susun kedap udara · Rim bening higienis · Hemat ruang kulkas",
    description:
      "Pasangan wadah makan bulat bertumpuk presisi dengan segel ganda kedap udara untuk salad, buah potong, maupun penyimpanan bahan segar di rumah.",
    badge: "Pilihan Keluarga",
    imageUrl: "images/products/card-storage.jpg",
    customizable: true,
    shape: "storage",
    defaultBodyColor: "cream",
    defaultLidColor: "cream",
    weightGrams: 480,
    personas: ["parents", "millennials"],
    utmSlug: "stackable-round-box",
    specs: {
      material: "Virgin Polypropylene + Clear View Rim + Silicone Seal",
      dimensions: "Ø 16.5 cm × T 18.0 cm (2 susun)",
      capacity: "2 × 950 ml",
      temperatureRange: "-20°C hingga 90°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Batch Traceable",
      careGuide: [
        "Tekan keliling tutup hingga segel menutup rata untuk mengunci kesegaran.",
        "Tutup pengganti dan karet seal tersedia resmi sepanjang tahun."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "core-bundle-duo",
    sku: "TWR-CORE-BND01",
    name: "Wherever Life Takes You Core Set",
    category: "core",
    subCategory: "Bundle Hemat",
    price: 495000,
    originalPrice: 560000,
    tagline: "Flask 750ml + ModuBento 1.1L + Kantong Serut & Gratis Ongkir",
    description:
      "Paket lengkap ekosistem harian Tupperware generasi baru dalam palet Cream & Sage modern. Sudah memenuhi syarat Gratis Ongkir seluruh Indonesia.",
    badge: "Hemat Bundle",
    imageUrl: "images/products/card-bundle.jpg",
    customizable: false,
    shape: "tumbler",
    defaultBodyColor: "cream",
    defaultLidColor: "sage",
    weightGrams: 820,
    personas: ["millennials", "professionals", "parents"],
    utmSlug: "wherever-life-core-set",
    specs: {
      material: "SUS 304 Drinkware + Virgin PP-5 Bento + Cotton Drawstring Pouch",
      dimensions: "Set Botol 750ml + Bento 1.1L + Pouch",
      capacity: "750 ml + 1.100 ml",
      temperatureRange: "-20°C hingga 110°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Full Bundle Warranty",
      careGuide: [
        "Termasuk kartu registrasi QR garansi komponen tutup dan seal."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },

  // ACCESSORIES (Aligned with Slide 7 "Accessories")
  {
    id: "acc-silicone-cover",
    sku: "TWR-ACC-SLV01",
    name: "Perforated Silicone Sleeve Cover",
    category: "accessories",
    subCategory: "Cover & Pins",
    price: 60000,
    tagline: "Cover berlubang tempel pin/charm · Redam benturan · Mudah dilepas",
    description:
      "Sarung silikon lembut berlubang simetris untuk tumbler dan botol 590ml–750ml. Pasang dan atur posisi pin 3D favoritmu kapan saja tanpa lem.",
    badge: "Baru 2026",
    imageUrl: "images/products/card-sleeve-perforated.jpg",
    customizable: false,
    weightGrams: 75,
    personas: ["genz", "professionals"],
    utmSlug: "perforated-silicone-sleeve",
    specs: {
      material: "100% Platinum-Cured Matte Silicone",
      dimensions: "Ø 8.0 cm × T 13.5 cm (Fit 590ml & 750ml)",
      capacity: "Mendukung hingga 12+ pin tempel snap-on",
      temperatureRange: "-30°C hingga 120°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Latex-Free",
      careGuide: [
        "Lepaskan pin terlebih dahulu sebelum mencuci sleeve dengan sabun cair.",
        "Tersedia dalam warna Cream, Olive Sage, Sky Cobalt, dan Navy."
      ],
      replacementPartSku: "TWR-ACC-SLV01"
    }
  },
  {
    id: "acc-modular-lids",
    sku: "TWR-ACC-LIDS03",
    name: "Modular Lid Trio (Straw · Loop · 2-in-1)",
    category: "accessories",
    subCategory: "Modular Lids",
    price: 85000,
    tagline: "Ganti tutup sesuai gaya minum: sedotan, langsung, atau duo-duonya",
    description:
      "Sistem tutup ulir universal untuk tumbler dan flask. Pilih mode sedotan stainless untuk di mobil, tutup loop gagang rapat untuk tas, atau Dual 2-in-1 Lid.",
    badge: "3-in-1 Fit",
    imageUrl: "images/products/card-modular-lids.jpg",
    customizable: false,
    weightGrams: 95,
    personas: ["genz", "professionals"],
    utmSlug: "modular-lid-system",
    specs: {
      material: "Virgin PP-5 Lid + Food-Grade Silicone Gasket + SUS 304 Straw",
      dimensions: "Diameter ulir universal seri AeroSip & Active Flask",
      capacity: "Pilihan Straw / Direct Loop / 2-in-1 Dual Flip",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026",
      careGuide: [
        "Gunakan sikat sedotan bawaan untuk membersihkan port sedotan setelah kopi/teh."
      ],
      replacementPartSku: "TWR-ACC-LIDS03"
    }
  },
  {
    id: "acc-charms-set",
    sku: "TWR-ACC-CHM02",
    name: "Snap-On 3D Silicone Pins (Set of 3)",
    category: "accessories",
    subCategory: "Cover & Pins",
    price: 60000,
    tagline: "Pin tempel Daisy, Bear, Mountain, Star, & Coffee untuk cover berlubang",
    description:
      "Kancing pin dekoratif 3D berbahan silikon taktil yang tinggal ditekan masuk ke lubang Perforated Sleeve—bisa dibongkar pasang sesuka hati.",
    badge: "Gen Z Pick",
    imageUrl: "images/products/card-charms-pins.jpg",
    customizable: false,
    weightGrams: 35,
    personas: ["genz"],
    utmSlug: "snap-on-silicone-pins",
    specs: {
      material: "Soft-Touch Matte Silicone + ABS Anchor Stud",
      dimensions: "± 2.8 cm × 2.8 cm per pin",
      capacity: "Isi 3 pin acak / pilihan di Studio",
      temperatureRange: "Tahan air & pencucian harian",
      complianceCode: "Phthalate-Free & Lead-Free Pigment",
      careGuide: [
        "Dorong pelan dari bagian dalam sleeve saat ingin melepas pin tanpa merusak pengait."
      ],
      replacementPartSku: "TWR-ACC-CHM02"
    }
  },
  {
    id: "acc-paracord-strap",
    sku: "TWR-ACC-STRP1",
    name: "Woven, Beaded & Carabiner Strap Pack",
    category: "accessories",
    subCategory: "Straps & Handles",
    price: 65000,
    tagline: "Tali gantung komuter: lanyard woven tag, beaded loop & ring carabiner",
    description:
      "Koleksi tali gantungan ringan berklip logam presisi untuk dipasang ke leher botol, tutup loop, atau tas komuter.",
    imageUrl: "images/products/card-straps.jpg",
    customizable: false,
    weightGrams: 55,
    personas: ["genz", "professionals"],
    utmSlug: "woven-beaded-straps",
    specs: {
      material: "Woven Nylon Webbing / Silicone Beads + Anodized Clasp",
      dimensions: "Panjang 16–22 cm",
      capacity: "Beban uji hingga 15 kg",
      temperatureRange: "Cuci tangan suhu ruang",
      complianceCode: "ROHS Compliant Hardware",
      careGuide: [
        "Pastikan cincin pengait terkunci rapat di bawah ulir tutup botol."
      ],
      replacementPartSku: "TWR-ACC-STRP1"
    }
  },
  {
    id: "acc-pocket-sleeve",
    sku: "TWR-ACC-PKT01",
    name: "Card-Pocket Silicone Bottle Sleeve",
    category: "accessories",
    subCategory: "Cover & Pins",
    price: 75000,
    tagline: "Cover berlubang + slot kartu MRT/KRL & tempat kunci terintegrasi",
    description:
      "Varian sarung silikon berlubang dengan saku depan elastis yang muat kartu akses komuter, flazz, atau lip balm saat bepergian tanpa bawa tas besar.",
    imageUrl: "images/products/card-sleeve-pocket.jpg",
    customizable: false,
    weightGrams: 85,
    personas: ["genz", "professionals"],
    utmSlug: "card-pocket-sleeve",
    specs: {
      material: "Heavy-Duty Platinum Silicone + Reinforced Pocket Seam",
      dimensions: "Fit botol/tumbler 590–750 ml · Kantong muat 2 kartu",
      capacity: "Slot kartu + lubang pin dekoratif",
      temperatureRange: "Tahan suhu harian & air",
      complianceCode: "BPA-Free & Latex-Free",
      careGuide: [
        "Keluarkan kartu dan barang elektronik sebelum mencuci cover."
      ],
      replacementPartSku: "TWR-ACC-PKT01"
    }
  },
  {
    id: "acc-bento-divider",
    sku: "TWR-ACC-DIVIDER",
    name: "4-Grid Modular Tray & Round Meal Pods",
    category: "accessories",
    subCategory: "Dividers",
    price: 60000,
    tagline: "Sekat 4 kompartemen bertangkai lipat + mangkuk snack rapat",
    description:
      "Sisipan divider 4 bagian dengan pegangan lipat agar bekal lauk kering, buah, dan sambal tetap rapi terpisah hingga jam makan siang.",
    imageUrl: "images/products/card-bento-divider.jpg",
    customizable: false,
    weightGrams: 110,
    personas: ["millennials", "parents"],
    utmSlug: "bento-4grid-divider",
    specs: {
      material: "Virgin PP-5 Microwave-Safe + Silicone Seal Rim",
      dimensions: "Kompatibel seri ModuBento & Stackable Box",
      capacity: "Tray 4 sekat + 2 pod kecil",
      temperatureRange: "-20°C hingga 110°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026",
      careGuide: [
        "Aman dicuci dishwasher rak atas."
      ],
      replacementPartSku: "TWR-ACC-DIVIDER"
    }
  },
  {
    id: "acc-replacement-seal",
    sku: "TWR-ACC-SEAL01",
    name: "Official Seals, Stainless Straws & Brush Kit",
    category: "accessories",
    subCategory: "Komponen Pengganti",
    price: 65000,
    tagline: "Karet seal pengganti + 2 sedotan stainless + 2 sikat pembersih",
    description:
      "Paket perawatan & perpanjangan umur pakai produk Tupperware: ring gasket kedap air berbagai ukuran, sedotan guna ulang, dan sikat pembersih.",
    badge: "Right to Repair",
    imageUrl: "images/products/card-seal-kit.jpg",
    customizable: false,
    weightGrams: 90,
    personas: ["parents", "millennials"],
    utmSlug: "seal-straw-maintenance-kit",
    specs: {
      material: "Platinum Food-Grade Silicone + SUS 304 Straws + Nylon Brush",
      dimensions: "Universal Fit 590 ml – 2.4 L",
      capacity: "Set Gasket + 2 Sedotan + 2 Sikat",
      temperatureRange: "-20°C hingga 100°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 · Batch Verified",
      careGuide: [
        "Daftarkan kode batch lewat Register Product bila butuh ukuran karet seal seri lama."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },

  // CUSTOMIZATION SERVICES (Aligned with Slide 8 "Customization")
  {
    id: "cust-uv-print",
    sku: "TWR-CUST-UV100",
    name: "UV Flatbed Surface Print & Mix Color",
    category: "customization",
    subCategory: "UV Print & Warna",
    price: 100000,
    tagline: "Cetak motif wave, floral, botanical & checkerboard langsung di studio",
    description:
      "Padupadankan warna bodi, warna tutup, tipe tutup (Straw/Loop/2-in-1), serta cetak UV tahan gores pada tumbler maupun tutup bento.",
    badge: "Studio Eksklusif",
    imageUrl: "images/products/card-uv-collection.jpg",
    customizable: true,
    weightGrams: 0,
    personas: ["genz", "millennials"],
    utmSlug: "custom-uv-print",
    specs: {
      material: "Food-Safe UV Cured Ink + Eco Powder Coat",
      dimensions: "Full Wrap Botol & Tutup Bento",
      capacity: "6 Warna × 3 Tipe Tutup × 4 Motif UV",
      temperatureRange: "Tahan gores dan pencucian lembut harian",
      complianceCode: "Solvent-Free Exterior Coating",
      careGuide: [
        "Cuci dengan spons lembut sisi halus untuk menjaga kecerahan cetakan UV."
      ],
      replacementPartSku: "N/A"
    }
  },
  {
    id: "cust-engraving-tier",
    sku: "TWR-CUST-ENG100",
    name: "Personalized Fiber Laser Engraving",
    category: "customization",
    subCategory: "Name Personalization",
    price: 100000,
    tagline: "Ukir nama permanen · 4 gaya huruf · Tanpa tinta, anti luntur",
    description:
      "Ukiran laser serat presisi tinggi langsung ke lapisan powder coat tumbler dan bodi produk agar barang pribadi tidak pernah tertukar.",
    imageUrl: "images/products/card-laser-engraving.jpg",
    customizable: true,
    weightGrams: 0,
    personas: ["genz", "professionals"],
    utmSlug: "custom-laser-engraving",
    specs: {
      material: "Fiber-Laser Micro Etching (Zero Ink / Zero Chemical)",
      dimensions: "Area grafir hingga 8.0 cm × 2.5 cm",
      capacity: "Maksimal 15 karakter + filter kata otomatis",
      temperatureRange: "Permanen seumur hidup produk",
      complianceCode: "Non-toxic Surface Etch",
      careGuide: [
        "Tidak akan mengelupas walau dicuci setiap hari."
      ],
      replacementPartSku: "N/A"
    }
  },
  {
    id: "cust-gift-box",
    sku: "TWR-CUST-GIFT",
    name: "Curated Custom Gift Box Hampers",
    category: "customization",
    subCategory: "Gift Set",
    price: 395000,
    tagline: "Paket kado siap kirim: Botol + Perforated Sleeve + Pin + UV Bento",
    description:
      "Set hadiah eksklusif yang bisa dirakit langsung lewat Make It Yours Studio, dikemas dalam boks kado keras bertali pita siap dikirim ke kerabat atau corporate.",
    badge: "Siap Kirim Kado",
    imageUrl: "images/products/card-gift-box.jpg",
    customizable: true,
    shape: "tumbler",
    defaultBodyColor: "sage",
    defaultLidColor: "cream",
    weightGrams: 640,
    personas: ["millennials", "parents", "professionals"],
    utmSlug: "custom-gift-box",
    specs: {
      material: "SUS 304 Bottle + Platinum Silicone Sleeve + PP-5 Bento + Gift Box",
      dimensions: "Box 28 cm × 21 cm × 10 cm",
      capacity: "1 Botol/Tumbler + Sleeve + 2 Pin + Bento + Pita",
      temperatureRange: "-10°C hingga 110°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026",
      careGuide: [
        "Bisa menyertakan ukir nama penerima pada bodi tumbler."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },

  // COLLECTIONS & COLLABORATIONS (Aligned with Slide 5, 8, 9 "Collab Concept Showcase")
  {
    id: "col-collab-pastel",
    sku: "TWR-COL-PST26",
    name: "Collab Concept: Pastel Daily Wonders",
    category: "collections",
    subCategory: "Konsep Kolaborasi IP",
    price: 345000,
    tagline: "Showcase arah kolaborasi karakter ilustrasi pastel & tutup dual pop",
    description:
      "Pratinjau konsep lini kolaborasi Tupperware edisi kolektor dengan karakter ilustrasi bergaya ceria dan palet biru-pastel-butter.",
    badge: "Collab Concept",
    imageUrl: "images/products/collab-pastel-character.jpg",
    customizable: false,
    shape: "tumbler",
    defaultBodyColor: "cream",
    defaultLidColor: "butter",
    weightGrams: 350,
    personas: ["genz"],
    utmSlug: "collab-pastel-wonders",
    specs: {
      material: "SUS 304 Full Matte Coating + Multi-Pass UV Character Print",
      dimensions: "Varian 450ml – 750ml",
      capacity: "Limited Seasonal Collector Drop",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "Konsep Kolaborasi Berlisensi · Pre-Order Mockup",
      careGuide: [
        "Daftar Waitlist untuk mendapat notifikasi saat edisi kolaborasi resmi dibuka."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "col-collab-heritage",
    sku: "TWR-COL-RET26",
    name: "Collab Concept: Classic Lifestyle Series",
    category: "collections",
    subCategory: "Konsep Kolaborasi IP",
    price: 385000,
    tagline: "Inspirasi kolaborasi coffee & lifestyle bertema ilustrasi klasik",
    description:
      "Konsep kurasi tumbler, mug ber-tutup 3D, dan botol ramping bertema kafe modern dengan palet forest green & krem khas Tupperware baru.",
    badge: "Collab Concept",
    imageUrl: "images/products/collab-retro-lifestyle.jpg",
    customizable: false,
    shape: "tumbler",
    defaultBodyColor: "forest",
    defaultLidColor: "cream",
    weightGrams: 370,
    personas: ["professionals", "millennials"],
    utmSlug: "collab-classic-lifestyle",
    specs: {
      material: "SUS 304 Vacuum Tumbler & Sculpted Lid Concept",
      dimensions: "355 ml – 590 ml",
      capacity: "Collector Capsule Reference",
      temperatureRange: "-10°C hingga 95°C",
      complianceCode: "Konsep Kolaborasi Berlisensi",
      careGuide: [
        "Cuci tangan lembut untuk menjaga kilau ilustrasi kolektor."
      ],
      replacementPartSku: "TWR-ACC-SEAL01"
    }
  },
  {
    id: "col-collab-family",
    sku: "TWR-COL-FAM26",
    name: "Collab Concept: Illustrated Bento & Pouch",
    category: "collections",
    subCategory: "Konsep Kolaborasi IP",
    price: 365000,
    tagline: "Set kotak makan tutup klip ilustrasi + tas serut serasi",
    description:
      "Referensi kolaborasi khusus keluarga & anak muda: wadah makanan kaca/polimer jernih berpadu tutup warna cerah dan drawstring pouch bermotif senada.",
    badge: "Pre-Order Drop",
    imageUrl: "images/products/collab-family-glass.jpg",
    customizable: false,
    shape: "lunchbox",
    defaultBodyColor: "cream",
    defaultLidColor: "terracotta",
    weightGrams: 540,
    personas: ["parents", "millennials"],
    utmSlug: "collab-illustrated-bento",
    specs: {
      material: "High-Clarity Tritan™ / Borosilicate + BPA-Free Snap Lid + Cotton Bag",
      dimensions: "Set 3 Wadah + Tas Serut",
      capacity: "400 ml + 750 ml + 1.000 ml",
      temperatureRange: "-20°C hingga 110°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026 Concept",
      careGuide: [
        "Wadah aman dicuci harian; tutup dicuci manual agar gambar tahan lama."
      ],
      replacementPartSku: "TWR-ACC-DIVIDER"
    }
  },
  {
    id: "col-nusantara-set",
    sku: "TWR-COL-NUS26",
    name: "Earth & Sage Complete Bento Set",
    category: "collections",
    subCategory: "Edisi Musiman",
    price: 395000,
    tagline: "Bento cream ber-strap elastis + set wadah bulat sage & cobalt",
    description:
      "Koleksi harian palet bumi (Cream, Olive Sage, Deep Cobalt) lengkap dengan tali pengikat bento anyaman dan mangkuk samping untuk buah/camilan.",
    badge: "Edisi Terbatas",
    imageUrl: "images/products/card-bento-band.jpg",
    customizable: false,
    shape: "lunchbox",
    defaultBodyColor: "cream",
    defaultLidColor: "sage",
    weightGrams: 580,
    personas: ["millennials", "parents"],
    utmSlug: "earth-sage-bento-set",
    specs: {
      material: "Virgin PP-5 Matte + Elastic Nylon Bento Band",
      dimensions: "Bento 1.1L + 2 Bowl + 1 Snack Cup + Strap",
      capacity: "Paket Lengkap Meal Prep",
      temperatureRange: "-20°C hingga 110°C",
      complianceCode: "PerBPOM No. 11 Tahun 2026",
      careGuide: [
        "Lepas strap elastis sebelum membersihkan kotak makan."
      ],
      replacementPartSku: "TWR-ACC-DIVIDER"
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
    scenarioTitle: "Cover Berlubang, Pin 3D & Tutup 2-in-1",
    productCombo: "Tumbler + Perforated Sleeve + Daisy/Bear Pins + Strap",
    description:
      "Pilih gaya tutup sedotan atau flip sipper, pasang sarung silikon berlubang lalu tempelkan pin 3D favorit supaya tampil beda di kampus maupun KRL.",
    needSummary: "Estetika modern, personalisasi pin & strap, bebas ekspresi",
    imageUrl: "images/lifestyle-genz.jpg",
    ctaLabel: "Rakit Gaya Gen Z",
    presetConfig: {
      baseProductId: "core-tumbler-590",
      bodyColorId: "cobalt",
      lidColorId: "cream",
      lidStyle: "dual",
      finish: "matte",
      hasSiliconeCover: true,
      sleeveStyle: "perforated",
      siliconeColorId: "cream",
      sleevePins: {
        "slot-1": "daisy",
        "slot-2": "leaf",
        "slot-4": "bear"
      },
      charm: "leaf",
      hasStrap: true,
      strapStyle: "woven",
      strapColorId: "forest",
      uvPattern: "none",
      hasEngraving: true,
      engravingText: "BESTIE.VIBE",
      engravingFont: "modern"
    }
  },
  {
    id: "millennials",
    segmentLabel: "Millennials · Primer",
    priorityTag: "Daily Meal Prep",
    scenarioTitle: "Meal Prep Rapi dengan Bento Motif UV",
    productCombo: "ModuBento 1.1L + Divider + Cetak Motif Botanical",
    description:
      "Siapkan bekal sehat seminggu dengan kotak makan modern bertutup motif cetak UV halus yang awet dipakai bertahun-tahun.",
    needSummary: "Kualitas awet, fungsional meal prep, tampilan estetik",
    imageUrl: "images/products/card-bento-band.jpg",
    ctaLabel: "Kustomisasi Bento",
    presetConfig: {
      baseProductId: "core-lunchbox-1100",
      bodyColorId: "cream",
      lidColorId: "sage",
      lidStyle: "direct",
      finish: "matte",
      hasSiliconeCover: false,
      sleeveStyle: "none",
      siliconeColorId: "butter",
      sleevePins: {},
      charm: "none",
      hasStrap: false,
      strapStyle: "none",
      strapColorId: "forest",
      uvPattern: "wave",
      hasEngraving: true,
      engravingText: "CLEAN.PREP",
      engravingFont: "mono"
    }
  },
  {
    id: "professionals",
    segmentLabel: "Young Professionals · Sekunder",
    priorityTag: "Work Desk Essential",
    scenarioTitle: "Active Flask & Tutup Loop Anti-Tumpah",
    productCombo: "Active Flask 750ml + Loop Cap + Grafir Laser",
    description:
      "Tampilan tenang berwibawa untuk ruang rapat maupun commuting, menjaga kopi tetap hangat hingga sore tanpa mengembun di meja laptop.",
    needSummary: "Portabel, tampilan elegan kantor, anti-bocor",
    imageUrl: "images/products/card-bottle.jpg",
    ctaLabel: "Buat Gaya Kantor",
    presetConfig: {
      baseProductId: "core-bottle-750",
      bodyColorId: "forest",
      lidColorId: "cream",
      lidStyle: "direct",
      finish: "satin",
      hasSiliconeCover: false,
      sleeveStyle: "none",
      siliconeColorId: "forest",
      sleevePins: {},
      charm: "none",
      hasStrap: true,
      strapStyle: "tag",
      strapColorId: "cream",
      uvPattern: "none",
      hasEngraving: true,
      engravingText: "RAKA.PRATAMA",
      engravingFont: "serif"
    }
  },
  {
    id: "parents",
    segmentLabel: "Parents / Gen X · Sekunder",
    priorityTag: "Smart Family Kitchen",
    scenarioTitle: "Wadah Susun Kedap Udara & Garansi Seal",
    productCombo: "Stackable Round Set + Garansi Tutup Resmi",
    description:
      "Material kontak pangan terverifikasi PerBPOM No. 11/2026, bebas BPA, dengan suku cadang tutup & gasket resmi yang selalu tersedia.",
    needSummary: "Keamanan material food-grade, daya tahan, kapasitas keluarga",
    imageUrl: "images/products/card-storage.jpg",
    ctaLabel: "Rakit Wadah Keluarga",
    presetConfig: {
      baseProductId: "core-storage-2400",
      bodyColorId: "sage",
      lidColorId: "forest",
      lidStyle: "direct",
      finish: "frosted",
      hasSiliconeCover: false,
      sleeveStyle: "none",
      siliconeColorId: "terracotta",
      sleevePins: {},
      charm: "none",
      hasStrap: false,
      strapStyle: "none",
      strapColorId: "forest",
      uvPattern: "none",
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
    skuName: "Everyday Insulated Tumbler 590ml",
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
      "Cover berlubangnya tinggal klik pin daisy & beruang, terus tutup 2-in-1-nya enak banget mau sedotan atau minum langsung.",
    productTag: "Tumbler 590ml + Perforated Sleeve",
    likes: "14.2K",
    imageUrl: "images/lifestyle-genz.jpg"
  },
  {
    id: "ugc-2",
    handle: "@mealprep.jkt",
    platform: "Instagram",
    persona: "Millennials · Bekal Kantor",
    caption:
      "ModuBento dengan motif wave + elastic band kelihatan rapi banget di meja, gak takut bocor kuah di tas kerja.",
    productTag: "ModuBento 1.1L + Divider",
    likes: "8.9K",
    imageUrl: "images/products/card-bento-band.jpg"
  },
  {
    id: "ugc-3",
    handle: "@raka.workdesk",
    platform: "Instagram",
    persona: "Young Pro · SCBD",
    caption:
      "Active Flask cream & navy-nya clean di sebelah laptop, strap woven-nya juga praktis banget ditenteng rapat.",
    productTag: "Active Flask 750ml + Woven Strap",
    likes: "6.4K",
    imageUrl: "images/products/card-bottle.jpg"
  },
  {
    id: "ugc-4",
    handle: "@dapur.ibudina",
    platform: "TikTok",
    persona: "Parents · BSD City",
    caption:
      "Punya Tupperware dari 2012 masih kepakai, kemarin tinggal pesan replacement seal Rp65rb langsung rapet lagi!",
    productTag: "Stackable Set + Official Seal",
    likes: "21.5K",
    imageUrl: "images/hero-ecosystem.jpg"
  }
];
