import React from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Thermometer,
  Wrench,
  X
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { DEFAULT_CUSTOM_CONFIG } from "../data/catalog";
import { formatIDR } from "../utils/formatters";
import { ProductVisual } from "./ProductVisual";

export const ProductSpecModal: React.FC = () => {
  const {
    specModalProduct,
    setSpecModalProduct,
    addStandardToCart,
    loadPresetIntoCustomizer
  } = useStore();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {specModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSpecModalProduct(null)}
            className="fixed inset-0 bg-forest/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="spec-modal-title"
            className="relative z-10 w-full max-w-2xl bg-canvas rounded-3xl border border-forest/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-white border-b border-forest/10 flex items-center justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-terracotta font-semibold">
                  {specModalProduct.sku} · {specModalProduct.subCategory}
                </span>
                <h3
                  id="spec-modal-title"
                  className="font-display font-bold text-xl text-forest"
                >
                  {specModalProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSpecModalProduct(null)}
                aria-label="Tutup spesifikasi produk"
                className="p-2 rounded-full hover:bg-surface text-ink-muted"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div data-lenis-prevent className="p-6 overflow-y-auto space-y-6">
              <div className="grid sm:grid-cols-5 gap-6 items-center">
                <div className="sm:col-span-2 bg-surface rounded-2xl p-4 flex items-center justify-center">
                  <ProductVisual
                    config={{
                      ...DEFAULT_CUSTOM_CONFIG,
                      baseProductId: specModalProduct.shape
                        ? specModalProduct.id
                        : "core-tumbler-590",
                      bodyColorId: specModalProduct.defaultBodyColor ?? "sage",
                      lidColorId:
                        specModalProduct.defaultLidColor ?? "terracotta",
                      hasEngraving: false,
                      hasSiliconeCover: specModalProduct.id.includes("silicone"),
                      charm: specModalProduct.id.includes("charm")
                        ? "star"
                        : "none",
                      hasStrap: specModalProduct.id.includes("strap")
                    }}
                    shapeOverride={specModalProduct.shape ?? "tumbler"}
                    size="md"
                  />
                </div>
                <div className="sm:col-span-3 space-y-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono font-bold text-2xl text-forest">
                      {formatIDR(specModalProduct.price)}
                    </span>
                    {specModalProduct.originalPrice && (
                      <span className="font-mono text-sm line-through text-ink-muted">
                        {formatIDR(specModalProduct.originalPrice)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-ink leading-relaxed">
                    {specModalProduct.description}
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sage-soft text-forest text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4 text-sage" />
                    {specModalProduct.specs.complianceCode}
                  </div>
                </div>
              </div>

              {/* Technical Specs Grid (FR-01) */}
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3.5 rounded-2xl bg-white border border-forest/10">
                  <div className="text-xs font-mono uppercase text-ink-muted mb-1">
                    Material Kontak Pangan
                  </div>
                  <div className="font-medium text-forest">
                    {specModalProduct.specs.material}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-forest/10">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-ink-muted mb-1">
                    <Ruler className="w-3.5 h-3.5" /> Dimensi & Kapasitas
                  </div>
                  <div className="font-medium text-forest">
                    {specModalProduct.specs.dimensions} ·{" "}
                    {specModalProduct.specs.capacity}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-forest/10">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-ink-muted mb-1">
                    <Thermometer className="w-3.5 h-3.5" /> Ketahanan Suhu
                  </div>
                  <div className="font-medium text-forest">
                    {specModalProduct.specs.temperatureRange}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-forest/10">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-ink-muted mb-1">
                    <Wrench className="w-3.5 h-3.5" /> Suku Cadang Resmi
                  </div>
                  <div className="font-mono font-medium text-forest">
                    {specModalProduct.specs.replacementPartSku}
                  </div>
                </div>
              </div>

              {/* Care Guide */}
              <div className="p-4 rounded-2xl bg-surface/70 border border-forest/10">
                <h4 className="font-display font-semibold text-sm text-forest mb-2">
                  Panduan Perawatan & Umur Pakai Panjang
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-ink-muted">
                  {specModalProduct.specs.careGuide.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="px-6 py-4 bg-white border-t border-forest/10 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  addStandardToCart(specModalProduct);
                  setSpecModalProduct(null);
                }}
                className="flex-1 py-3 px-5 rounded-full bg-forest text-canvas text-sm font-semibold flex items-center justify-center gap-2 hover:bg-forest-light transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Tambah ke Keranjang
              </button>
              {specModalProduct.customizable && specModalProduct.shape && (
                <button
                  type="button"
                  onClick={() => {
                    loadPresetIntoCustomizer({
                      baseProductId: specModalProduct.id,
                      bodyColorId: specModalProduct.defaultBodyColor ?? "sage",
                      lidColorId:
                        specModalProduct.defaultLidColor ?? "terracotta"
                    });
                    setSpecModalProduct(null);
                    navigate("/customize");
                  }}
                  className="flex-1 py-3 px-5 rounded-full bg-terracotta text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-terracotta-dark transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  Kustomisasi di Studio
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
