import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench
} from "lucide-react";
import {
  COLOR_SWATCHES,
  DEFAULT_CUSTOM_CONFIG,
  PERSONA_SHOWCASES,
  PRODUCTS
} from "../data/catalog";
import { useLenis } from "lenis/react";
import { useStore } from "../context/StoreContext";
import { EcosystemCategory } from "../types/product";
import { formatIDR } from "../utils/formatters";
import { scrollToElementById } from "../utils/scroll";
import { ProductVisual } from "../components/ProductVisual";
import { HeroScroll3DStage } from "../components/HeroScroll3DStage";

interface LandingPageProps {
  activeEcosystemTab: EcosystemCategory;
  setActiveEcosystemTab: (tab: EcosystemCategory) => void;
}

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Bebas BPA & Standar BPOM",
    desc: "Material kontak pangan teruji aman untuk panas maupun dingin."
  },
  {
    icon: Wrench,
    title: "Suku Cadang Resmi",
    desc: "Tutup, divider, dan seal pengganti tersedia terpisah."
  },
  {
    icon: Sparkles,
    title: "Grafir Nama Permanen",
    desc: "Laser engraving tanpa tinta yang tidak luntur dicuci."
  },
  {
    icon: Truck,
    title: "Gratis Ongkir",
    desc: "Ke seluruh Indonesia untuk belanja minimal Rp300.000."
  }
];

const BASE_URL = import.meta.env.BASE_URL;

const LIFESTYLE_SCENARIOS = [
  {
    id: "commute",
    title: "Komuter & Kampus",
    subtitle: "Tumbler + Cover Berlubang & Pin 3D",
    image: `${BASE_URL}images/lifestyle-genz.jpg`,
    preset: PERSONA_SHOWCASES[0].presetConfig
  },
  {
    id: "mealprep",
    title: "Bekal & Bento Modular",
    subtitle: "ModuBento 1.1L + Motif Cetak UV",
    image: `${BASE_URL}images/products/card-bento-band.jpg`,
    preset: PERSONA_SHOWCASES[1].presetConfig
  },
  {
    id: "desk",
    title: "Kerja & Harian",
    subtitle: "Active Flask 750ml + Loop Cap",
    image: `${BASE_URL}images/products/card-bottle.jpg`,
    preset: PERSONA_SHOWCASES[2].presetConfig
  }
];

const COLLAB_SHOWCASES = [
  {
    id: "collab-pastel",
    tag: "Lifestyle Pastel",
    title: "Pastel Daily Wonders",
    desc: "Siluet tumbler warna lembut & tutup pop edisi karakter.",
    image: `${BASE_URL}images/products/collab-pastel-character.jpg`
  },
  {
    id: "collab-classic",
    tag: "Café Collector",
    title: "Classic Character Series",
    desc: "Kurasi tumbler & mug ber-tutup 3D untuk teman ngopi.",
    image: `${BASE_URL}images/products/collab-retro-lifestyle.jpg`
  },
  {
    id: "collab-bento",
    tag: "Family Pack",
    title: "Illustrated Bento & Pouch",
    desc: "Kotak makan tutup klip warna cerah lengkap dengan pouch serut.",
    image: `${BASE_URL}images/products/collab-family-glass.jpg`
  }
];

export const LandingPage: React.FC<LandingPageProps> = ({
  activeEcosystemTab,
  setActiveEcosystemTab
}) => {
  const {
    addStandardToCart,
    loadPresetIntoCustomizer,
    setSpecModalProduct,
    setIsRegisterModalOpen
  } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const lenis = useLenis();

  const [subFilter, setSubFilter] = useState<string>("Semua");
  const [cardColors, setCardColors] = useState<Record<string, string>>({});

  // Countdown timer for Limited Drop on Collections tab
  const [dropTimeLeft, setDropTimeLeft] = useState({
    days: 4,
    hours: 14,
    minutes: 32,
    seconds: 18
  });

  // Newsletter & Early Access state
  const waitlistInputRef = useRef<HTMLInputElement>(null);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistConsent, setWaitlistConsent] = useState(false); // Unchecked by default
  const [waitlistFeedback, setWaitlistFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setDropTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0)
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const state = location.state as {
      scrollTo?: string;
      ecosystemTab?: EcosystemCategory;
    } | null;
    if (state?.ecosystemTab) {
      setActiveEcosystemTab(state.ecosystemTab);
    }
    if (state?.scrollTo) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          scrollToElementById(state.scrollTo!, lenis);
        }, 60);
      });
    }
  }, [location.state, setActiveEcosystemTab, lenis]);

  const tabProducts = PRODUCTS.filter((p) => p.category === activeEcosystemTab);
  const subCategories = [
    "Semua",
    ...Array.from(new Set(tabProducts.map((p) => p.subCategory)))
  ];
  const filteredProducts =
    subFilter === "Semua"
      ? tabProducts
      : tabProducts.filter((p) => p.subCategory === subFilter);

  useEffect(() => {
    setSubFilter("Semua");
  }, [activeEcosystemTab]);

  const scrollToSection = (id: string, tab?: EcosystemCategory) => {
    if (tab) setActiveEcosystemTab(tab);
    requestAnimationFrame(() => {
      scrollToElementById(id, lenis);
    });
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail.trim()) {
      setWaitlistFeedback({
        type: "error",
        text: "Masukkan alamat email Anda terlebih dahulu."
      });
      return;
    }
    if (!waitlistConsent) {
      setWaitlistFeedback({
        type: "error",
        text: "Centang kotak persetujuan untuk berlangganan info rilis produk."
      });
      return;
    }
    setWaitlistFeedback({
      type: "success",
      text: `Terima kasih! Info rilis terbaru akan dikirim ke ${waitlistEmail.trim()}.`
    });
    setWaitlistEmail("");
    setWaitlistConsent(false);
  };

  return (
    <div className="bg-canvas text-ink overflow-x-clip">
      {/* 1. SCROLL-SCRUBBED PRODUCT HERO */}
      <HeroScroll3DStage
        onJumpToEcosystem={(tab) => scrollToSection("ecosystem", tab ?? "core")}
        onJumpToSafety={() => scrollToSection("kualitas")}
      />

      {/* 2. QUIET QUALITY & VALUE BAR */}
      <section
        id="kualitas"
        aria-label="Keunggulan Produk"
        className="border-b border-forest/10 bg-canvas"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-forest/75 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display font-semibold text-sm text-forest">
                    {item.title}
                  </h2>
                  <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CLEAN RETAIL PRODUCT CATALOG */}
      <section id="ecosystem" className="py-16 sm:py-24 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest tracking-tight">
                Koleksi Produk
              </h2>
              <p className="text-sm text-ink-muted mt-1.5">
                Pilih wadah utama, aksesori pelengkap, atau paket hemat untuk
                kebutuhan harian.
              </p>
            </div>

            {/* Clean Single-Line Category Tabs */}
            <div
              role="tablist"
              aria-label="Kategori Produk"
              className="flex flex-wrap gap-1.5 p-1 rounded-full bg-surface border border-forest/10"
            >
              {[
                { id: "core" as EcosystemCategory, label: "Produk Utama" },
                {
                  id: "accessories" as EcosystemCategory,
                  label: "Aksesori & Seal"
                },
                {
                  id: "customization" as EcosystemCategory,
                  label: "Layanan Custom"
                },
                { id: "collections" as EcosystemCategory, label: "Koleksi" }
              ].map((tab) => {
                const active = activeEcosystemTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveEcosystemTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                      active
                        ? "bg-forest text-canvas"
                        : "text-ink-muted hover:text-forest"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-forest/10">
            <div className="flex flex-wrap gap-2">
              {subCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSubFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    subFilter === cat
                      ? "bg-forest text-white"
                      : "bg-transparent text-ink-muted hover:bg-surface hover:text-forest"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Link
              to="/customize"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline"
            >
              Buka Studio Kustomisasi
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Clean Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const selectedBodyColor =
                cardColors[product.id] ?? product.defaultBodyColor ?? "cream";
              const isCustomPreviewColor =
                Boolean(cardColors[product.id]) &&
                cardColors[product.id] !== product.defaultBodyColor &&
                Boolean(product.shape);

              return (
                <motion.article
                  layout={!shouldReduceMotion}
                  key={product.id}
                  className="group rounded-2xl bg-white border border-forest/10 hover:border-forest/25 transition-colors flex flex-col overflow-hidden"
                >
                  {/* Real Studio Photograph (or live tinted studio photo when swatch toggled) */}
                  <button
                    type="button"
                    onClick={() => setSpecModalProduct(product)}
                    aria-label={`Lihat detail ${product.name}`}
                    className="relative h-64 w-full bg-[#F5F1E9] flex items-center justify-center overflow-hidden cursor-pointer"
                  >
                    {product.badge && (
                      <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-md bg-white/95 text-forest text-[11px] font-medium border border-forest/10">
                        {product.badge}
                      </span>
                    )}

                    {isCustomPreviewColor ? (
                      <div className="p-3 transition-transform duration-300 group-hover:scale-[1.03]">
                        <ProductVisual
                          config={{
                            ...DEFAULT_CUSTOM_CONFIG,
                            baseProductId: product.id,
                            bodyColorId: selectedBodyColor,
                            lidColorId:
                              product.defaultLidColor ?? selectedBodyColor,
                            lidStyle: product.defaultLidStyle ?? "straw",
                            hasSiliconeCover: false,
                            sleeveStyle: "none",
                            sleevePins: {},
                            hasStrap: false,
                            strapStyle: "none",
                            hasEngraving: false
                          }}
                          shapeOverride={product.shape}
                          size="md"
                        />
                      </div>
                    ) : (
                      <img
                        src={`${BASE_URL}${product.imageUrl}`}
                        alt={product.name}
                        className={
                          product.id === "core-tumbler-590" ||
                          product.id === "core-lunchbox-1100" ||
                          product.id === "core-storage-2400"
                            ? "w-full h-full object-contain p-3 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
                            : "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        }
                        loading="lazy"
                      />
                    )}
                  </button>

                  {/* Product Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSpecModalProduct(product)}
                          className="font-display font-bold text-base text-forest hover:text-terracotta transition-colors text-left leading-snug"
                        >
                          {product.name}
                        </button>
                        <div className="text-right shrink-0">
                          <span className="font-mono tabular-nums font-semibold text-sm text-forest block">
                            {formatIDR(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="font-mono tabular-nums text-[11px] line-through text-ink-muted">
                              {formatIDR(product.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-ink-muted leading-relaxed">
                        {product.tagline}
                      </p>

                      {/* Interactive Color Swatches for Customizable Items */}
                      {product.customizable && product.shape && (
                        <div className="flex items-center gap-1.5 pt-2">
                          {COLOR_SWATCHES.map((swatch) => {
                            const active = selectedBodyColor === swatch.id;
                            return (
                              <button
                                key={swatch.id}
                                type="button"
                                aria-label={`Pilih warna ${swatch.name}`}
                                onClick={() =>
                                  setCardColors((prev) => ({
                                    ...prev,
                                    [product.id]: swatch.id
                                  }))
                                }
                                className={`w-4 h-4 rounded-full border transition-transform ${
                                  active
                                    ? "ring-2 ring-forest ring-offset-2 scale-105"
                                    : "border-black/15 hover:scale-110"
                                }`}
                                style={{ backgroundColor: swatch.hex }}
                              />
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-forest/10">
                      {product.category === "customization" ? (
                        <Link
                          to="/customize"
                          className="w-full py-2.5 px-4 rounded-full bg-forest text-canvas text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-terracotta active:scale-[0.98] transition-all"
                        >
                          Buka Studio Kustomisasi
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => addStandardToCart(product)}
                            className="flex-1 py-2.5 px-4 rounded-full bg-forest text-canvas text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-terracotta active:scale-[0.98] transition-all"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Keranjang
                          </button>

                          {product.customizable && (
                            <button
                              type="button"
                              onClick={() => {
                                loadPresetIntoCustomizer({
                                  baseProductId: product.id,
                                  bodyColorId: selectedBodyColor,
                                  lidColorId:
                                    product.defaultLidColor ?? "terracotta"
                                });
                                navigate("/customize");
                              }}
                              className="py-2.5 px-4 rounded-full border border-forest/15 text-xs font-semibold text-forest hover:bg-surface active:scale-[0.98] transition-all"
                            >
                              Custom
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => setSpecModalProduct(product)}
                            aria-label={`Spesifikasi ${product.name}`}
                            className="w-9 h-9 rounded-full border border-forest/15 text-ink-muted hover:text-forest hover:bg-surface inline-flex items-center justify-center transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Limited Drop Banner (Only shown on Collections tab, clean & understated) */}
          {activeEcosystemTab === "collections" && (
            <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-forest text-canvas flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-xl">
                <span className="text-[11px] font-medium uppercase tracking-widest text-butter">
                  Rilis Terbatas · 1.500 Unit
                </span>
                <h3 className="font-display font-bold text-2xl text-white">
                  Batik Geometry × Tupperware Nusantara
                </h3>
                <p className="text-xs sm:text-sm text-canvas/75 leading-relaxed">
                  Grafir motif Nusantara pada bodi matte SUS 304 dengan charm
                  kuningan edisi kolektor.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex gap-2 font-mono tabular-nums">
                  {[
                    { val: dropTimeLeft.days, lbl: "Hr" },
                    { val: dropTimeLeft.hours, lbl: "Jam" },
                    { val: dropTimeLeft.minutes, lbl: "Mnt" },
                    { val: dropTimeLeft.seconds, lbl: "Dtk" }
                  ].map((t) => (
                    <div
                      key={t.lbl}
                      className="w-12 py-2 rounded-lg bg-white/10 text-center"
                    >
                      <div className="text-base font-bold text-white">
                        {String(t.val).padStart(2, "0")}
                      </div>
                      <div className="text-[10px] text-canvas/65">{t.lbl}</div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    scrollToSection("garansi");
                    setTimeout(() => waitlistInputRef.current?.focus(), 450);
                  }}
                  className="px-5 py-2.5 rounded-full bg-butter text-forest font-semibold text-xs sm:text-sm hover:bg-white transition-colors"
                >
                  Masuk Waitlist
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. CUSTOM STUDIO SPOTLIGHT (SPLIT WITH REAL PHOTOGRAPH) */}
      <section className="py-16 sm:py-24 bg-surface border-y border-forest/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-forest/5 border border-forest/10">
              <img
                src={`${BASE_URL}images/products/card-gift-box.jpg`}
                alt="Botol Tupperware dengan cover berlubang berpin daisy, bento motif UV dalam kotak kado"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta">
                Make It Yours Studio
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest tracking-tight leading-tight [text-wrap:balance]">
                Cover berlubang, tutup 3-in-1, dan pin tempel sesuka hati.
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-lg">
                Atur kombinasi warna bodi dan tutup, pilih mode tutup sedotan
                atau minum langsung, pasang cover silikon berlubang untuk tempel
                pin 3D serta tali strap, lalu tambahkan motif cetak UV atau
                grafir nama.
              </p>
            </div>

            <dl className="divide-y divide-forest/10 border-y border-forest/10 text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-muted">
                  Cover silikon berlubang / set pin 3D tempel
                </dt>
                <dd className="font-mono tabular-nums font-semibold text-forest">
                  +Rp60.000
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-muted">
                  Tali strap (Woven Tag / Beaded / Keychain)
                </dt>
                <dd className="font-mono tabular-nums font-semibold text-forest">
                  +Rp65.000
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-muted">
                  Upgrade tutup Dual 2-in-1 (Sedotan + Langsung)
                </dt>
                <dd className="font-mono tabular-nums font-semibold text-forest">
                  +Rp35.000
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-muted">
                  Cetak motif UV permukaan / grafir laser nama
                </dt>
                <dd className="font-mono tabular-nums font-semibold text-forest">
                  +Rp100.000
                </dd>
              </div>
            </dl>

            <div>
              <Link
                to="/customize"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-canvas text-sm font-semibold hover:bg-terracotta active:scale-[0.98] transition-all"
              >
                Buka Studio Kustomisasi
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COLLABORATION CONCEPT SHOWCASE (SLIDE 9 DIRECTION) */}
      <section className="py-16 sm:py-24 bg-canvas border-b border-forest/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta mb-2">
                Collaboration Concept
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest tracking-tight">
                Pratinjau konsep edisi kolaborasi
              </h2>
              <p className="text-sm text-ink-muted mt-1.5">
                Eksplorasi arah desain karakter dan lini kapsul kolektor untuk
                rilis kolaborasi mendatang.
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("ecosystem", "collections")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-terracotta transition-colors self-start sm:self-auto"
            >
              Lihat di Tab Koleksi
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {COLLAB_SHOWCASES.map((col) => (
              <div
                key={col.id}
                className="rounded-2xl overflow-hidden bg-white border border-forest/10 flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F1E9]">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover object-[center_72%]"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-terracotta font-semibold">
                    {col.tag}
                  </span>
                  <h3 className="font-display font-bold text-base text-forest">
                    {col.title}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {col.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LIFESTYLE SCENARIOS (CLEAN 3-COLUMN GRID, REAL VISUALS ONLY) */}
      <section className="py-16 sm:py-24 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest tracking-tight">
              Siap untuk setiap rutinitas
            </h2>
            <p className="text-sm text-ink-muted mt-1.5">
              Klik salah satu inspirasi di bawah untuk langsung mencoba
              kombinasi warnanya di studio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {LIFESTYLE_SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  loadPresetIntoCustomizer(item.preset);
                  navigate("/customize");
                }}
                className="group text-left rounded-2xl overflow-hidden bg-white border border-forest/10 hover:border-forest/30 transition-all hover:-translate-y-0.5 flex flex-col cursor-pointer"
              >
                <div className="h-56 w-full overflow-hidden bg-[#020e0b]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-base text-forest group-hover:text-terracotta transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-terracotta group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GARANSI & NEWSLETTER (CALM CLOSING BAND) */}
      <section
        id="garansi"
        className="py-16 sm:py-20 bg-surface border-t border-forest/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Warranty / Spare Parts */}
          <div className="space-y-4">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest tracking-tight">
              Garansi komponen &amp; suku cadang resmi
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed max-w-md">
              Punya wadah Tupperware yang tutup atau karet seal-nya perlu
              diganti? Daftarkan kode batch produk Anda untuk memesan komponen
              pengganti yang sesuai.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setIsRegisterModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-canvas text-xs sm:text-sm font-semibold hover:bg-terracotta active:scale-[0.98] transition-all"
              >
                Daftarkan Kode Produk
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Clean Newsletter / Early Access */}
          <div className="space-y-4">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest tracking-tight">
              Kabar warna baru &amp; edisi terbatas
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed max-w-md">
              Daftar untuk mendapat pemberitahuan saat stok koleksi khusus dan
              warna musiman dibuka.
            </p>

            <form onSubmit={handleWaitlistSubmit} className="space-y-3 max-w-md">
              <div className="flex gap-2">
                <input
                  ref={waitlistInputRef}
                  type="email"
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  placeholder="nama@email.com"
                  aria-label="Alamat email untuk info rilis"
                  className="flex-1 px-4 py-2.5 rounded-full bg-white border border-forest/20 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-forest/30"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-terracotta text-white text-sm font-semibold hover:bg-terracotta-dark active:scale-[0.98] transition-all shrink-0"
                >
                  Daftar
                </button>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-ink-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={waitlistConsent}
                  onChange={(e) => setWaitlistConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-terracotta rounded"
                />
                <span>
                  Saya bersedia menerima informasi rilis produk dan promo lewat
                  email.
                </span>
              </label>

              {waitlistFeedback && (
                <div
                  className={`flex items-center gap-2 text-xs font-medium ${
                    waitlistFeedback.type === "error"
                      ? "text-terracotta-dark"
                      : "text-forest"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{waitlistFeedback.text}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
