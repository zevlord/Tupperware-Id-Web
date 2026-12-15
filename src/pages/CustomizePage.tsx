import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Palette,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Type,
  Wand2,
  X
} from "lucide-react";
import {
  ACCESSORY_CHARM_PRICE,
  ACCESSORY_DUAL_LID_PRICE,
  ACCESSORY_SILICONE_PRICE,
  ACCESSORY_STRAP_PRICE,
  COLOR_SWATCHES,
  CUSTOMIZATION_UPGRADE_PRICE,
  DEFAULT_CUSTOM_CONFIG,
  ENGRAVING_FONTS,
  FREE_SHIPPING_THRESHOLD,
  LID_OPTIONS,
  PERSONA_SHOWCASES,
  PIN_OPTIONS,
  PIN_SLOTS,
  PRODUCTS,
  STRAP_OPTIONS,
  UV_PATTERN_OPTIONS
} from "../data/catalog";
import { useStore } from "../context/StoreContext";
import {
  CustomConfiguration,
  PinId,
  PinSlotId,
  SurfaceFinish
} from "../types/product";
import {
  decodeConfigFromQuery,
  encodeConfigToQuery,
  formatIDR,
  normalizeCustomConfig
} from "../utils/formatters";
import {
  MAX_ENGRAVING_LENGTH,
  validateEngravingText
} from "../utils/profanityFilter";
import { ProductVisual } from "../components/ProductVisual";

const BASE_URL = import.meta.env.BASE_URL;

const CUSTOMIZABLE_BASES = PRODUCTS.filter(
  (p) => p.category === "core" && p.customizable && p.shape
);

const STEP_LABELS = [
  { id: 1, title: "Produk & Tutup", short: "1. Produk" },
  { id: 2, title: "Warna & UV Motif", short: "2. Warna" },
  { id: 3, title: "Sleeve, Pin & Tali", short: "3. Aksesori" },
  { id: 4, title: "Name Engraving", short: "4. Grafir" }
];

export const CustomizePage: React.FC = () => {
  const {
    customizerDraft,
    setCustomizerDraft,
    calculateCustomPrice,
    addCustomToCart,
    savedDesigns,
    saveCustomDesign
  } = useStore();

  const location = useLocation();
  const navigate = useNavigate();
  const engravingInputRef = useRef<HTMLInputElement>(null);

  const [config, setConfig] = useState<CustomConfiguration>(() =>
    decodeConfigFromQuery(
      location.search,
      normalizeCustomConfig(customizerDraft, DEFAULT_CUSTOM_CONFIG)
    )
  );
  const [activeStep, setActiveStep] = useState<number>(1);
  const [activePinSlot, setActivePinSlot] = useState<PinSlotId>("slot-1");
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [justAddedToast, setJustAddedToast] = useState(false);
  const [validationAlertToast, setValidationAlertToast] = useState<string | null>(
    null
  );

  // Sync draft changes back into store
  useEffect(() => {
    setCustomizerDraft(config);
  }, [config, setCustomizerDraft]);

  const baseProduct = useMemo(
    () =>
      CUSTOMIZABLE_BASES.find((p) => p.id === config.baseProductId) ??
      CUSTOMIZABLE_BASES[0],
    [config.baseProductId]
  );

  const isDrinkware =
    baseProduct.shape === "tumbler" || baseProduct.shape === "bottle";
  const attachedPinCount = Object.values(config.sleevePins || {}).filter(
    Boolean
  ).length;

  const setSlotPin = (slot: PinSlotId, pinId: PinId | null) => {
    setConfig((prev) => {
      const nextPins = { ...(prev.sleevePins || {}) };
      if (pinId) {
        nextPins[slot] = pinId;
      } else {
        delete nextPins[slot];
      }
      return {
        ...prev,
        hasSiliconeCover: true,
        sleeveStyle: "perforated",
        sleevePins: nextPins,
        charm: pinId ? "leaf" : "none"
      };
    });
  };

  const pricing = useMemo(
    () => calculateCustomPrice(config),
    [calculateCustomPrice, config]
  );

  const engravingValidation = useMemo(
    () =>
      config.hasEngraving
        ? validateEngravingText(config.engravingText)
        : { isValid: true, error: null, length: 0 },
    [config.hasEngraving, config.engravingText]
  );

  const isEngravingBlocking =
    config.hasEngraving && !engravingValidation.isValid;

  const updateField = <K extends keyof CustomConfiguration>(
    key: K,
    value: CustomConfiguration[K]
  ) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectBase = (productId: string) => {
    const product = CUSTOMIZABLE_BASES.find((p) => p.id === productId);
    setConfig((prev) => ({
      ...prev,
      baseProductId: productId,
      bodyColorId: product?.defaultBodyColor ?? prev.bodyColorId,
      lidColorId: product?.defaultLidColor ?? prev.lidColorId,
      lidStyle: product?.defaultLidStyle ?? prev.lidStyle
    }));
  };

  const handleAddToCart = (goToCheckout = false) => {
    if (isEngravingBlocking) {
      setActiveStep(4);
      setValidationAlertToast(
        engravingValidation.error ?? "Periksa kembali teks grafir Anda."
      );
      setTimeout(() => {
        engravingInputRef.current?.focus();
      }, 180);
      return;
    }
    setValidationAlertToast(null);
    addCustomToCart(config, !goToCheckout);
    if (goToCheckout) {
      navigate("/checkout");
    } else {
      setJustAddedToast(true);
      setTimeout(() => setJustAddedToast(false), 2600);
    }
  };

  const shareUrl = useMemo(() => {
    const query = encodeConfigToQuery(config);
    return `${window.location.origin}${import.meta.env.BASE_URL}customize?${query}`;
  }, [config]);

  const handleCopyShareLink = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const area = document.createElement("textarea");
        area.value = shareUrl;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleSaveDesign = () => {
    const title = config.engravingText.trim()
      ? `${baseProduct.name.split(" ")[0]} · ${config.engravingText.trim()}`
      : `${baseProduct.name.split(" ")[0]} Custom`;
    saveCustomDesign(title, config);
    setShareModalOpen(true);
  };

  const bodySwatch = COLOR_SWATCHES.find((c) => c.id === config.bodyColorId);
  const lidSwatch = COLOR_SWATCHES.find((c) => c.id === config.lidColorId);

  return (
    <div className="min-h-screen bg-canvas bg-limestone-grid pb-20">
      {/* Studio Top Header */}
      <div className="bg-forest text-canvas border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-butter font-semibold">
              <Wand2 className="w-3.5 h-3.5" />
              Make It Yours Studio · /customize
            </span>
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white mt-1">
              Rakit &amp; Personalisasi Produk Anda
            </h1>
            <p className="text-xs sm:text-sm text-canvas/80 mt-1">
              Pratinjau real-time 60fps · Kalkulasi harga transparan · Bebas
              ekspresi lintas generasi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSaveDesign}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-butter" />
              Simpan &amp; Bagikan (FR-07)
            </button>
            <button
              type="button"
              onClick={() =>
                setConfig({
                  baseProductId: "core-tumbler-590",
                  bodyColorId: "cream",
                  lidColorId: "cream",
                  lidStyle: "straw",
                  finish: "matte",
                  hasSiliconeCover: false,
                  sleeveStyle: "none",
                  siliconeColorId: "cream",
                  sleevePins: {},
                  charm: "none",
                  hasStrap: false,
                  strapStyle: "none",
                  strapColorId: "forest",
                  uvPattern: "none",
                  hasEngraving: false,
                  engravingText: "",
                  engravingFont: "modern"
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 text-xs font-semibold text-canvas/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Main Studio Split Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT / STICKY LIVE PREVIEW STAGE */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="relative rounded-4xl bg-white border border-forest/10 shadow-float p-6 sm:p-8 flex flex-col items-center">
              {/* Top Status Chips */}
              <div className="w-full flex items-center justify-between gap-2 text-[11px] font-mono mb-2">
                <span className="px-2.5 py-1 rounded-full bg-surface text-forest font-semibold">
                  {baseProduct.sku}
                </span>
                <span className="inline-flex items-center gap-1 text-sage font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  PerBPOM 11/2026
                </span>
              </div>

              {/* Animated Real-time Product Visual */}
              <motion.div
                key={config.baseProductId}
                initial={{ opacity: 0.5, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="w-full flex items-center justify-center py-2"
              >
                <ProductVisual
                  config={config}
                  size="lg"
                  activePinSlot={
                    activeStep === 3 &&
                    isDrinkware &&
                    config.hasSiliconeCover &&
                    config.sleeveStyle === "perforated"
                      ? activePinSlot
                      : undefined
                  }
                  onPinSlotClick={
                    isDrinkware &&
                    config.hasSiliconeCover &&
                    config.sleeveStyle === "perforated"
                      ? (slot) => {
                          setActivePinSlot(slot);
                          setActiveStep(3);
                        }
                      : undefined
                  }
                />
              </motion.div>

              {isDrinkware &&
                config.hasSiliconeCover &&
                config.sleeveStyle === "perforated" && (
                  <p className="text-[11px] text-ink-muted text-center pb-2">
                    Tip: Klik salah satu lubang bertanda di atas cover untuk memilih posisi tempel pin.
                  </p>
                )}

              {/* Active Configuration Chips */}
              <div className="w-full pt-4 border-t border-forest/10 flex flex-wrap gap-1.5 justify-center">
                {isDrinkware && (
                  <button
                    type="button"
                    onClick={() => setActiveStep(1)}
                    className="px-2.5 py-1 rounded-full bg-surface hover:bg-terracotta-soft text-[11px] font-medium text-forest transition-colors"
                  >
                    Tutup:{" "}
                    {LID_OPTIONS.find((l) => l.id === config.lidStyle)?.label.split(
                      " ("
                    )[0]}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="px-2.5 py-1 rounded-full bg-surface hover:bg-terracotta-soft text-[11px] font-medium text-forest transition-colors"
                >
                  Bodi: {bodySwatch?.name}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="px-2.5 py-1 rounded-full bg-surface hover:bg-terracotta-soft text-[11px] font-medium text-forest transition-colors"
                >
                  Tutup: {lidSwatch?.name}
                </button>
                {config.uvPattern !== "none" && (
                  <button
                    type="button"
                    onClick={() => setActiveStep(2)}
                    className="px-2.5 py-1 rounded-full bg-butter-soft text-[11px] font-semibold text-forest"
                  >
                    + UV Motif ({config.uvPattern})
                  </button>
                )}
                {isDrinkware &&
                  config.hasSiliconeCover &&
                  config.sleeveStyle === "perforated" && (
                    <button
                      type="button"
                      onClick={() => setActiveStep(3)}
                      className="px-2.5 py-1 rounded-full bg-terracotta-soft text-[11px] font-semibold text-terracotta"
                    >
                      + Cover ({attachedPinCount} Pin)
                    </button>
                  )}
                {isDrinkware && config.hasStrap && config.strapStyle !== "none" && (
                  <button
                    type="button"
                    onClick={() => setActiveStep(3)}
                    className="px-2.5 py-1 rounded-full bg-sage-soft text-[11px] font-semibold text-forest"
                  >
                    +{" "}
                    {STRAP_OPTIONS.find((s) => s.id === config.strapStyle)?.label}
                  </button>
                )}
              </div>
            </div>

            {/* Saved Designs Quick Switcher (FR-07) */}
            {savedDesigns.length > 0 && (
              <div className="p-4 rounded-2xl bg-white border border-forest/10 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-forest">
                  <Bookmark className="w-3.5 h-3.5 text-terracotta" />
                  Desain Tersimpan Anda ({savedDesigns.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {savedDesigns.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setConfig(d.config)}
                      className="px-3 py-1.5 rounded-xl bg-surface hover:bg-terracotta-soft text-xs font-medium text-forest transition-colors"
                    >
                      {d.title} · {formatIDR(d.totalPrice)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: 4-STEP INTERACTIVE CONTROLS + SUMMARY PANEL */}
          <div className="lg:col-span-7 space-y-6">
            {/* Stepper Pills (Mobile & Desktop Thumb-Friendly) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STEP_LABELS.map((step) => {
                const isActive = activeStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className={`py-3 px-3 rounded-2xl text-xs font-semibold border transition-all text-left ${
                      isActive
                        ? "bg-forest text-white border-forest shadow-md"
                        : "bg-white text-forest border-forest/15 hover:bg-surface"
                    }`}
                  >
                    <span className="block truncate">{step.short}</span>
                    <span
                      className={`text-[10px] font-normal block truncate ${
                        isActive ? "text-butter" : "text-ink-muted"
                      }`}
                    >
                      {step.title.replace(/^\d+\.\s*/, "")}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Step Content Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-forest/10 shadow-card">
              <AnimatePresence mode="wait">
                {/* STEP 1: PILIH BASE PRODUCT */}
                {activeStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div>
                      <h2 className="font-display font-bold text-xl text-forest">
                        Langkah 1 — Pilih Base Product
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5">
                        Semua produk dasar berstandar food-grade PerBPOM No.
                        11/2026 dengan transisi visual halus.
                      </p>
                    </div>

                    {/* Quick Persona Preset Bar */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono text-ink-muted">
                        Preset Cepat:
                      </span>
                      {PERSONA_SHOWCASES.map((ps) => (
                        <button
                          key={ps.id}
                          type="button"
                          onClick={() => setConfig(ps.presetConfig)}
                          className="px-3 py-1 rounded-full bg-surface hover:bg-terracotta hover:text-white text-[11px] font-semibold text-forest transition-colors"
                        >
                          {ps.priorityTag}
                        </button>
                      ))}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {CUSTOMIZABLE_BASES.map((prod) => {
                        const selected = prod.id === config.baseProductId;
                        return (
                          <button
                            key={prod.id}
                            type="button"
                            onClick={() => handleSelectBase(prod.id)}
                            className={`p-3.5 rounded-2xl border-2 text-left transition-all flex items-center gap-3 ${
                              selected
                                ? "border-terracotta bg-terracotta-soft/40 shadow-sm"
                                : "border-forest/10 bg-canvas hover:border-forest/30"
                            }`}
                          >
                            <img
                              src={`${BASE_URL}${prod.imageUrl}`}
                              alt={prod.name}
                              className="w-16 h-16 rounded-xl object-contain p-1 shrink-0 border border-forest/10 bg-white"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="font-mono text-[10px] text-ink-muted truncate">
                                  {prod.subCategory} · {prod.specs.capacity}
                                </div>
                                {selected && (
                                  <span className="w-5 h-5 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">
                                    <Check className="w-3 h-3" />
                                  </span>
                                )}
                              </div>
                              <div className="font-display font-bold text-sm text-forest mt-0.5 truncate">
                                {prod.name}
                              </div>
                              <div className="mt-1 font-mono font-bold text-xs text-terracotta">
                                {formatIDR(prod.price)}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Modular Lid Type Selector for Drinkware (Straw / Direct Loop / 2-in-1 Dual) */}
                    {isDrinkware && (
                      <div className="pt-2 border-t border-forest/10 space-y-3">
                        <div>
                          <h3 className="font-display font-bold text-base text-forest">
                            Model Tutup Atas (Modular Fit)
                          </h3>
                          <p className="text-xs text-ink-muted">
                            Pilih mode minum: pakai sedotan, tutup loop langsung, atau 2-in-1 duo-duonya.
                          </p>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-2.5">
                          {LID_OPTIONS.map((lidOpt) => {
                            const active = config.lidStyle === lidOpt.id;
                            return (
                              <button
                                key={lidOpt.id}
                                type="button"
                                onClick={() => updateField("lidStyle", lidOpt.id)}
                                className={`p-3.5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-1.5 ${
                                  active
                                    ? "border-terracotta bg-terracotta-soft/35"
                                    : "border-forest/10 bg-canvas hover:border-forest/30"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white text-forest border border-forest/10">
                                    {lidOpt.badge}
                                  </span>
                                  {lidOpt.extraPrice > 0 && (
                                    <span className="font-mono text-[11px] font-semibold text-terracotta">
                                      +{formatIDR(lidOpt.extraPrice)}
                                    </span>
                                  )}
                                </div>
                                <div className="font-display font-bold text-xs sm:text-sm text-forest">
                                  {lidOpt.label}
                                </div>
                                <p className="text-[11px] text-ink-muted leading-snug">
                                  {lidOpt.desc}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setActiveStep(2)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-forest text-canvas text-xs font-semibold hover:bg-terracotta transition-colors"
                      >
                        Lanjut: Warna &amp; Finishing
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: WARNA & FINISHING */}
                {activeStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display font-bold text-xl text-forest flex items-center gap-2">
                        <Palette className="w-5 h-5 text-terracotta" />
                        Langkah 2 — Warna Bodi, Tutup &amp; Finishing
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5">
                        Padukan warna bodi dan tutup secara bebas (smooth
                        crossfade preview). Kombinasi kustom di luar warna pabrik
                        atau grafir mengaktifkan layanan studio (+Rp100.000).
                      </p>
                    </div>

                    {/* Body Color */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-forest mb-2.5">
                        <span>Warna Bodi Utama</span>
                        <span className="font-mono text-terracotta">
                          {bodySwatch?.name}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                        {COLOR_SWATCHES.map((sw) => (
                          <button
                            key={sw.id}
                            type="button"
                            onClick={() => updateField("bodyColorId", sw.id)}
                            className={`p-2 rounded-2xl border transition-all flex flex-col items-center gap-1.5 ${
                              config.bodyColorId === sw.id
                                ? "border-forest bg-surface ring-2 ring-forest/20"
                                : "border-forest/10 hover:bg-surface/60"
                            }`}
                          >
                            <span
                              className="w-8 h-8 rounded-full border border-black/10 shadow-inner"
                              style={{ backgroundColor: sw.hex }}
                            />
                            <span className="text-[10px] font-medium text-forest truncate w-full text-center">
                              {sw.name.split(" ")[0]}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Lid Color */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-forest mb-2.5">
                        <span>Warna Tutup (Mix &amp; Match Lid)</span>
                        <span className="font-mono text-terracotta">
                          {lidSwatch?.name}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                        {COLOR_SWATCHES.map((sw) => (
                          <button
                            key={sw.id}
                            type="button"
                            onClick={() => updateField("lidColorId", sw.id)}
                            className={`p-2 rounded-2xl border transition-all flex flex-col items-center gap-1.5 ${
                              config.lidColorId === sw.id
                                ? "border-forest bg-surface ring-2 ring-forest/20"
                                : "border-forest/10 hover:bg-surface/60"
                            }`}
                          >
                            <span
                              className="w-8 h-8 rounded-full border border-black/10 shadow-inner"
                              style={{ backgroundColor: sw.hex }}
                            />
                            <span className="text-[10px] font-medium text-forest truncate w-full text-center">
                              {sw.name.split(" ")[0]}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Finishing */}
                    <div>
                      <div className="text-xs font-semibold text-forest mb-2.5">
                        Finishing Permukaan
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          {
                            id: "matte" as SurfaceFinish,
                            label: "Matte Velour",
                            desc: "Halus anti-sidik jari"
                          },
                          {
                            id: "satin" as SurfaceFinish,
                            label: "Satin Sheen",
                            desc: "Kilau metalik elegan"
                          },
                          {
                            id: "frosted" as SurfaceFinish,
                            label: "Tactile Frost",
                            desc: "Tekstur lembut solid"
                          }
                        ].map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => updateField("finish", f.id)}
                            className={`p-3 rounded-2xl border text-left transition-all ${
                              config.finish === f.id
                                ? "border-terracotta bg-terracotta-soft/40"
                                : "border-forest/15 bg-canvas hover:bg-surface"
                            }`}
                          >
                            <div className="font-semibold text-xs text-forest">
                              {f.label}
                            </div>
                            <div className="text-[10px] text-ink-muted mt-0.5">
                              {f.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* UV Surface Print Pattern (Slide 8) */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-forest mb-2.5">
                        <span>Motif Cetak UV Permukaan (Opsional)</span>
                        <span className="font-mono text-terracotta">
                          {UV_PATTERN_OPTIONS.find((u) => u.id === config.uvPattern)?.label}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {UV_PATTERN_OPTIONS.map((uv) => (
                          <button
                            key={uv.id}
                            type="button"
                            onClick={() => updateField("uvPattern", uv.id)}
                            className={`p-2.5 rounded-2xl border text-left transition-all ${
                              config.uvPattern === uv.id
                                ? "border-terracotta bg-terracotta-soft/40"
                                : "border-forest/15 bg-canvas hover:bg-surface"
                            }`}
                          >
                            <div className="font-semibold text-xs text-forest truncate">
                              {uv.label}
                            </div>
                            <div className="text-[10px] text-ink-muted truncate mt-0.5">
                              {uv.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveStep(1)}
                        className="px-4 py-2.5 rounded-full border border-forest/20 text-xs font-semibold text-forest"
                      >
                        ← Kembali
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveStep(3)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-forest text-canvas text-xs font-semibold hover:bg-terracotta transition-colors"
                      >
                        Lanjut: Sleeve, Pin &amp; Tali
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: PERFORATED SLEEVE, PIN TEMPEL & TALI STRAP */}
                {activeStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div>
                      <h2 className="font-display font-bold text-xl text-forest">
                        Langkah 3 — Cover Berlubang, Pin &amp; Tali Strap
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5">
                        {isDrinkware
                          ? "Pasang perforated sleeve lalu pilih slot lubang untuk menempel pin 3D dan gaya tali gantung."
                          : "Aksesori cover berlubang dan pin berlaku khusus seri Drinkware (Tumbler & Active Flask). Lanjutkan ke Grafir Nama."}
                      </p>
                    </div>

                    {isDrinkware && (
                      <>
                        {/* Perforated Silicone Cover */}
                        <div className="p-4 rounded-2xl bg-canvas border border-forest/15 space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <div className="font-display font-bold text-sm text-forest">
                                Perforated Silicone Cover (Tempel Pin)
                              </div>
                              <div className="text-xs text-ink-muted">
                                Sarung berlubang tahan benturan ·{" "}
                                <span className="font-mono font-semibold text-terracotta">
                                  +{formatIDR(ACCESSORY_SILICONE_PRICE)}
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setConfig((prev) => {
                                  const nextOn = !(
                                    prev.hasSiliconeCover &&
                                    prev.sleeveStyle === "perforated"
                                  );
                                  return {
                                    ...prev,
                                    hasSiliconeCover: nextOn,
                                    sleeveStyle: nextOn ? "perforated" : "none"
                                  };
                                })
                              }
                              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                                config.hasSiliconeCover &&
                                config.sleeveStyle === "perforated"
                                  ? "bg-terracotta text-white"
                                  : "bg-white border border-forest/20 text-forest"
                              }`}
                            >
                              {config.hasSiliconeCover &&
                              config.sleeveStyle === "perforated"
                                ? "Terpasang ✓"
                                : "+ Pasang"}
                            </button>
                          </div>

                          {config.hasSiliconeCover &&
                            config.sleeveStyle === "perforated" && (
                              <div className="flex items-center gap-2 pt-1">
                                <span className="text-[11px] text-ink-muted mr-1">
                                  Warna Cover:
                                </span>
                                {COLOR_SWATCHES.map((sw) => (
                                  <button
                                    key={sw.id}
                                    type="button"
                                    aria-label={`Warna silicone cover ${sw.name}`}
                                    onClick={() =>
                                      updateField("siliconeColorId", sw.id)
                                    }
                                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                                      config.siliconeColorId === sw.id
                                        ? "border-forest scale-110"
                                        : "border-white"
                                    }`}
                                    style={{ backgroundColor: sw.hex }}
                                  />
                                ))}
                              </div>
                            )}
                        </div>

                        {/* Pin Tempel 3D on Perforated Sleeve */}
                        {config.hasSiliconeCover &&
                          config.sleeveStyle === "perforated" && (
                            <div className="p-4 rounded-2xl bg-canvas border border-forest/15 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <div className="font-display font-bold text-sm text-forest">
                                    Pin 3D Tempel (Pilih Slot di Cover)
                                  </div>
                                  <div className="text-xs text-ink-muted">
                                    Pasang hingga 4 pin ·{" "}
                                    <span className="font-mono font-semibold text-terracotta">
                                      +{formatIDR(ACCESSORY_CHARM_PRICE)}/set
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfig((prev) => ({
                                        ...prev,
                                        sleevePins: {
                                          "slot-1": "daisy",
                                          "slot-2": "leaf",
                                          "slot-4": "bear"
                                        },
                                        charm: "leaf"
                                      }))
                                    }
                                    className="px-2.5 py-1 rounded-full bg-white border border-forest/15 text-[11px] font-medium text-forest hover:bg-surface"
                                  >
                                    Paket Favorit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfig((prev) => ({
                                        ...prev,
                                        sleevePins: {},
                                        charm: "none"
                                      }))
                                    }
                                    className="px-2.5 py-1 rounded-full bg-white border border-forest/15 text-[11px] font-medium text-ink-muted hover:text-terracotta"
                                  >
                                    Kosongkan
                                  </button>
                                </div>
                              </div>

                              {/* 4 Slot Tabs */}
                              <div className="grid grid-cols-4 gap-2">
                                {PIN_SLOTS.map((slot) => {
                                  const assigned = config.sleevePins?.[slot.id];
                                  const pinObj = assigned
                                    ? PIN_OPTIONS.find((p) => p.id === assigned)
                                    : undefined;
                                  const active = activePinSlot === slot.id;
                                  return (
                                    <button
                                      key={slot.id}
                                      type="button"
                                      onClick={() => setActivePinSlot(slot.id)}
                                      className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                                        active
                                          ? "border-terracotta bg-white ring-2 ring-terracotta/25"
                                          : "border-forest/10 bg-white/70 hover:bg-white"
                                      }`}
                                    >
                                      {pinObj ? (
                                        <img
                                          src={`${BASE_URL}${pinObj.imagePath}`}
                                          alt={pinObj.label}
                                          className="w-6 h-6 object-contain"
                                        />
                                      ) : (
                                        <span className="w-6 h-6 rounded-full border border-dashed border-forest/30 flex items-center justify-center text-[10px] text-ink-muted">
                                          +
                                        </span>
                                      )}
                                      <span className="text-[10px] font-semibold text-forest truncate w-full">
                                        {slot.label}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>

                              {/* 14 Real Photo Pin Choices for Selected Slot */}
                              <div className="grid grid-cols-5 sm:grid-cols-7 gap-2 pt-1">
                                <button
                                  type="button"
                                  onClick={() => setSlotPin(activePinSlot, null)}
                                  className={`p-2 rounded-xl border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                                    !config.sleevePins?.[activePinSlot]
                                      ? "border-forest bg-surface font-semibold"
                                      : "border-forest/10 bg-white hover:bg-surface"
                                  }`}
                                >
                                  <span className="text-sm text-ink-muted">—</span>
                                  <span className="text-[10px] text-ink-muted">Lepas</span>
                                </button>

                                {PIN_OPTIONS.map((pin) => {
                                  const selectedHere =
                                    config.sleevePins?.[activePinSlot] === pin.id;
                                  return (
                                    <button
                                      key={pin.id}
                                      type="button"
                                      onClick={() =>
                                        setSlotPin(activePinSlot, pin.id)
                                      }
                                      className={`p-1.5 rounded-xl border text-center flex flex-col items-center gap-1 transition-all ${
                                        selectedHere
                                          ? "border-terracotta bg-terracotta-soft/45 font-semibold"
                                          : "border-forest/10 bg-white hover:bg-surface"
                                      }`}
                                    >
                                      <img
                                        src={`${BASE_URL}${pin.imagePath}`}
                                        alt={pin.label}
                                        className="w-8 h-8 object-contain"
                                      />
                                      <span className="text-[10px] text-forest truncate w-full">
                                        {pin.label}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                        {/* Carry Straps / Lanyards */}
                        <div className="p-4 rounded-2xl bg-canvas border border-forest/15 space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <div className="font-display font-bold text-sm text-forest">
                                Model Tali &amp; Gantungan Leher
                              </div>
                              <div className="text-xs text-ink-muted">
                                Lanyard anyam, manik karabiner, atau keychain tag ·{" "}
                                <span className="font-mono font-semibold text-terracotta">
                                  +{formatIDR(ACCESSORY_STRAP_PRICE)}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {STRAP_OPTIONS.map((opt) => {
                              const active =
                                (opt.id === "none" && !config.hasStrap) ||
                                (config.hasStrap && config.strapStyle === opt.id);
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setConfig((prev) => ({
                                      ...prev,
                                      hasStrap: opt.id !== "none",
                                      strapStyle: opt.id
                                    }))
                                  }
                                  className={`p-2.5 rounded-xl border text-left transition-all ${
                                    active
                                      ? "border-terracotta bg-terracotta-soft/40"
                                      : "border-forest/10 bg-white hover:bg-surface"
                                  }`}
                                >
                                  <div className="font-semibold text-xs text-forest truncate">
                                    {opt.label}
                                  </div>
                                  <div className="text-[10px] text-ink-muted truncate mt-0.5">
                                    {opt.desc}
                                  </div>
                                </button>
                              );
                            })}
                          </div>

                          {config.hasStrap && config.strapStyle !== "none" && (
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[11px] text-ink-muted mr-1">
                                Warna Tali:
                              </span>
                              {COLOR_SWATCHES.map((sw) => (
                                <button
                                  key={sw.id}
                                  type="button"
                                  aria-label={`Warna strap ${sw.name}`}
                                  onClick={() => updateField("strapColorId", sw.id)}
                                  className={`w-6 h-6 rounded-full border-2 transition-transform ${
                                    config.strapColorId === sw.id
                                      ? "border-forest scale-110"
                                      : "border-white"
                                  }`}
                                  style={{ backgroundColor: sw.hex }}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </>
                    )}

                    <div className="pt-2 flex justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveStep(2)}
                        className="px-4 py-2.5 rounded-full border border-forest/20 text-xs font-semibold text-forest"
                      >
                        ← Kembali
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveStep(4)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-forest text-canvas text-xs font-semibold hover:bg-terracotta transition-colors"
                      >
                        Lanjut: Name Engraving
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: NAME ENGRAVING (MAX 15 CHARS + PROFANITY FILTER) */}
                {activeStep === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display font-bold text-xl text-forest flex items-center gap-2">
                          <Type className="w-5 h-5 text-terracotta" />
                          Langkah 4 — Personalized Name Engraving
                        </h2>
                        <p className="text-xs text-ink-muted mt-0.5">
                          Grafir laser permanen (+{formatIDR(CUSTOMIZATION_UPGRADE_PRICE)}
                          /transaksi termasuk custom warna/coating). Maksimal 15
                          karakter dengan filter kata otomatis.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateField("hasEngraving", !config.hasEngraving)
                        }
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                          config.hasEngraving
                            ? "bg-forest text-white"
                            : "bg-surface text-forest"
                        }`}
                      >
                        {config.hasEngraving ? "Aktif" : "Nonaktif"}
                      </button>
                    </div>

                    {config.hasEngraving && (
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <label
                              htmlFor="engraving-input"
                              className="font-semibold text-forest"
                            >
                              Teks Grafir Anda
                            </label>
                            <span
                              className={`font-mono font-semibold ${
                                config.engravingText.length >
                                MAX_ENGRAVING_LENGTH
                                  ? "text-terracotta-dark"
                                  : "text-ink-muted"
                              }`}
                            >
                              {config.engravingText.length}/
                              {MAX_ENGRAVING_LENGTH} karakter
                            </span>
                          </div>
                          <input
                            ref={engravingInputRef}
                            id="engraving-input"
                            type="text"
                            value={config.engravingText}
                            maxLength={18}
                            onChange={(e) => {
                              updateField("engravingText", e.target.value);
                              setValidationAlertToast(null);
                            }}
                            placeholder="Contoh: NADIA.JKT"
                            className={`w-full px-4 py-3 rounded-2xl bg-canvas border text-base font-semibold focus:outline-none focus:ring-2 ${
                              engravingValidation.error
                                ? "border-terracotta-dark focus:ring-terracotta/40"
                                : "border-forest/20 focus:ring-forest/30"
                            }`}
                          />

                          {engravingValidation.error ? (
                            <div className="mt-2 p-3 rounded-xl bg-terracotta-soft text-terracotta-dark text-xs font-medium flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{engravingValidation.error}</span>
                            </div>
                          ) : (
                            <div className="mt-1.5 text-[11px] text-sage font-medium">
                              ✓ Teks lolos validasi panjang &amp; filter kata
                              komunitas.
                            </div>
                          )}
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-forest mb-2">
                            Pilih Gaya Huruf Grafir
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {ENGRAVING_FONTS.map((font) => (
                              <button
                                key={font.id}
                                type="button"
                                onClick={() =>
                                  updateField("engravingFont", font.id)
                                }
                                className={`p-3 rounded-2xl border text-center transition-all ${
                                  config.engravingFont === font.id
                                    ? "border-terracotta bg-terracotta-soft/40"
                                    : "border-forest/15 bg-canvas hover:bg-surface"
                                }`}
                              >
                                <div
                                  className={`text-sm text-forest ${font.sampleClass}`}
                                >
                                  {config.engravingText.trim().slice(0, 8) ||
                                    "Abc 123"}
                                </div>
                                <div className="text-[10px] text-ink-muted mt-1">
                                  {font.label}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex justify-start">
                      <button
                        type="button"
                        onClick={() => setActiveStep(3)}
                        className="px-4 py-2.5 rounded-full border border-forest/20 text-xs font-semibold text-forest"
                      >
                        ← Kembali ke Aksesori
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* RINGKASAN & HARGA REAL-TIME PANEL */}
            <div className="p-6 sm:p-7 rounded-3xl bg-forest text-canvas shadow-float space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-butter">
                    Ringkasan &amp; Harga Real-Time
                  </span>
                  <h3 className="font-display font-bold text-xl text-white">
                    Rincian Kustomisasi Anda
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-mono text-butter">
                  {pricing.total >= FREE_SHIPPING_THRESHOLD
                    ? "✓ Gratis Ongkir Aktif"
                    : `Kurang ${formatIDR(
                        FREE_SHIPPING_THRESHOLD - pricing.total
                      )} utk Gratis Ongkir`}
                </span>
              </div>

              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-canvas/80">
                    Base Product ({baseProduct.name})
                  </span>
                  <span className="font-mono font-semibold text-white">
                    {formatIDR(pricing.basePrice)}
                  </span>
                </div>
                {pricing.lidUpgradePrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-canvas/80">
                      Upgrade Tutup: 2-in-1 Dual Lid (Sedotan + Langsung)
                    </span>
                    <span className="font-mono font-semibold text-white">
                      +{formatIDR(pricing.lidUpgradePrice)}
                    </span>
                  </div>
                )}
                {pricing.siliconePrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-canvas/80">
                      Aksesori: Perforated Silicone Sleeve
                    </span>
                    <span className="font-mono font-semibold text-white">
                      +{formatIDR(pricing.siliconePrice)}
                    </span>
                  </div>
                )}
                {pricing.charmPrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-canvas/80">
                      Aksesori: Set Pin 3D ({attachedPinCount} terpasang)
                    </span>
                    <span className="font-mono font-semibold text-white">
                      +{formatIDR(pricing.charmPrice)}
                    </span>
                  </div>
                )}
                {pricing.strapPrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-canvas/80">
                      Aksesori:{" "}
                      {STRAP_OPTIONS.find((s) => s.id === config.strapStyle)?.label ??
                        "Carry Strap"}
                    </span>
                    <span className="font-mono font-semibold text-white">
                      +{formatIDR(pricing.strapPrice)}
                    </span>
                  </div>
                )}
                {pricing.customizationTierPrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-canvas/80">
                      Layanan Studio (Custom Color/Coating &amp; Laser Engraving)
                    </span>
                    <span className="font-mono font-semibold text-butter">
                      +{formatIDR(pricing.customizationTierPrice)}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-white/15 flex items-baseline justify-between">
                <div>
                  <div className="text-xs text-canvas/75">
                    Total Estimasi Pesanan
                  </div>
                  <div className="text-[11px] font-mono text-canvas/65">
                    Estimasi pengerjaan:{" "}
                    {config.hasEngraving && config.engravingText.trim()
                      ? "2–3 hari kerja"
                      : "1–2 hari kerja"}
                  </div>
                </div>
                <motion.div
                  key={pricing.total}
                  initial={{ scale: 0.94 }}
                  animate={{ scale: 1 }}
                  className="font-mono font-bold text-2xl sm:text-3xl text-butter"
                >
                  {formatIDR(pricing.total)}
                </motion.div>
              </div>

              {validationAlertToast && (
                <div className="p-3 rounded-2xl bg-terracotta text-white text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{validationAlertToast}</span>
                </div>
              )}

              {justAddedToast && (
                <div className="p-3 rounded-2xl bg-sage text-white text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Desain berhasil ditambahkan ke Keranjang Ekosistem!
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleAddToCart(false)}
                  className="py-3.5 px-5 rounded-full bg-white text-forest font-semibold text-sm flex items-center justify-center gap-2 hover:bg-butter transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Tambah ke Keranjang
                </button>
                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  className="py-3.5 px-5 rounded-full bg-terracotta text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-terracotta-dark transition-colors shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  Lanjut ke Pembayaran
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FR-07 SHARE & SAVE DESIGN MODAL */}
      <AnimatePresence>
        {shareModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShareModalOpen(false)}
              className="fixed inset-0 bg-forest/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 w-full max-w-md rounded-3xl bg-canvas p-6 shadow-2xl border border-forest/15 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-forest">
                  Desain Tersimpan &amp; Siap Dibagikan
                </h3>
                <button
                  type="button"
                  onClick={() => setShareModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-surface"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Story-Ready Preview Card */}
              <div className="rounded-3xl bg-gradient-to-br from-forest to-forest-light text-canvas p-5 flex flex-col items-center text-center">
                <span className="font-mono text-[10px] uppercase tracking-widest text-butter">
                  My Tupperware Custom · ID
                </span>
                <div className="my-2">
                  <ProductVisual config={config} size="md" />
                </div>
                <div className="font-display font-bold text-base text-white">
                  {baseProduct.name}
                </div>
                {config.hasEngraving && config.engravingText.trim() && (
                  <div className="text-xs font-mono text-butter mt-0.5">
                    Engraving: &ldquo;{config.engravingText.trim()}&rdquo;
                  </div>
                )}
                <div className="mt-2 font-mono font-bold text-sm text-white">
                  {formatIDR(pricing.total)}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-forest block">
                  Tautan Desain Kustom Anda (Otomatis Memuat Konfigurasi):
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    onClick={(e) => e.currentTarget.select()}
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-forest/15 text-xs font-mono text-ink-muted"
                  />
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="px-4 py-2 rounded-xl bg-forest text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-terracotta transition-colors"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Salin
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Lihat desain Tupperware custom saya! ${shareUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-full bg-sage text-white text-xs font-semibold text-center hover:bg-forest transition-colors"
                >
                  Bagikan ke WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="py-2.5 px-3 rounded-full bg-terracotta text-white text-xs font-semibold text-center hover:bg-terracotta-dark transition-colors"
                >
                  {copiedLink ? "Link Disalin ✓" : "Salin untuk IG / TikTok"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
