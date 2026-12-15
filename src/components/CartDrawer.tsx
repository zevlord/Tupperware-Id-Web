import React from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { FREE_SHIPPING_THRESHOLD, PRODUCTS } from "../data/catalog";
import { formatIDR } from "../utils/formatters";
import { ProductVisual } from "./ProductVisual";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    addStandardToCart,
    updateCartQuantity,
    removeCartItem,
    cartSubtotal
  } = useStore();
  const navigate = useNavigate();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  // Masterdeck Part 8.8 & 14.3: AI-assisted Cross-Sell Recommendations
  const inCartProductIds = new Set(cart.map((item) => item.productId));
  const smartRecommendations = PRODUCTS.filter(
    (p) =>
      p.category === "accessories" &&
      !inCartProductIds.has(p.id) &&
      (p.id === "acc-silicone-cover" ||
        p.id === "acc-charms-set" ||
        p.id === "acc-replacement-seal")
  ).slice(0, 2);

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/checkout");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-forest/45 backdrop-blur-sm"
          />

          {/* Slide-over Drawer (Section 5 Interactive Cart Feedback) */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            aria-label="Keranjang Belanja"
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-canvas shadow-2xl border-l border-forest/10 flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-forest/10 flex items-center justify-between bg-white/70">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-terracotta" />
                <h2 className="font-display font-bold text-lg text-forest">
                  Keranjang Ekosistem
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Tutup keranjang"
                className="p-2 rounded-full hover:bg-surface text-ink-muted hover:text-forest transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* AOV Rp300.000 Free Shipping Progress */}
            <div className="px-5 py-3 bg-surface/80 border-b border-forest/10">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                  <Truck className="w-3.5 h-3.5 text-terracotta" />
                  {remainingForFreeShipping === 0
                    ? "Selamat! Pesanan Anda mendapat Gratis Ongkir Nasional"
                    : `Tambah ${formatIDR(
                        remainingForFreeShipping
                      )} lagi untuk Gratis Ongkir`}
                </span>
                <span className="font-mono text-[11px] font-semibold text-forest">
                  {progressPct}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-forest/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-sage to-terracotta rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Items */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-surface flex items-center justify-center text-forest/60">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <p className="font-display font-semibold text-lg text-forest">
                    Keranjang masih kosong
                  </p>
                  <p className="text-sm text-ink-muted mt-1 mb-6">
                    Mulai dari Core Products Rp220.000 atau rakit desain unik Anda
                    di Studio Kustomisasi.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate("/customize");
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-terracotta text-white text-sm font-semibold hover:bg-terracotta-dark transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    Buka Studio Kustomisasi
                  </button>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <motion.div
                      layout
                      key={item.cartItemId}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-2xl bg-white border border-forest/10 shadow-sm flex gap-3"
                    >
                      {item.customConfig ? (
                        <div className="w-20 h-24 rounded-xl bg-surface flex items-center justify-center shrink-0 overflow-hidden p-1">
                          <ProductVisual config={item.customConfig} size="sm" />
                        </div>
                      ) : item.imageUrl ? (
                        <div className="w-20 h-24 rounded-xl bg-surface shrink-0 overflow-hidden">
                          <img
                            src={`${import.meta.env.BASE_URL}${item.imageUrl}`}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-20 h-24 rounded-xl bg-surface flex flex-col items-center justify-center shrink-0 px-2 text-center">
                          <span className="font-mono text-[10px] text-ink-muted uppercase">
                            SKU
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-forest mt-0.5 break-all">
                            {item.sku.replace("TWR-", "")}
                          </span>
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-semibold text-sm text-forest leading-snug">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeCartItem(item.cartItemId)}
                            aria-label={`Hapus ${item.name}`}
                            className="text-ink-muted hover:text-terracotta p-1 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {item.summaryLines && item.summaryLines.length > 0 && (
                          <ul className="mt-1 space-y-0.5 text-[11px] text-ink-muted">
                            {item.summaryLines.map((line, i) => (
                              <li key={i} className="truncate">
                                {line}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-1 text-[11px] font-mono text-sage">
                          Est. pengerjaan: {item.estimatedPrepDays}
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="font-mono font-bold text-sm text-forest">
                            {formatIDR(item.unitPrice * item.quantity)}
                          </span>

                          <div className="inline-flex items-center rounded-full border border-forest/15 bg-canvas">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.cartItemId, -1)
                              }
                              aria-label="Kurangi jumlah"
                              className="w-7 h-7 flex items-center justify-center text-forest hover:text-terracotta"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-mono font-semibold text-forest">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.cartItemId, 1)
                              }
                              aria-label="Tambah jumlah"
                              className="w-7 h-7 flex items-center justify-center text-forest hover:text-terracotta"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Smart Cross-Sell Add-ons (Masterdeck Part 8.8 & 14.3) */}
                  {smartRecommendations.length > 0 && (
                    <div className="pt-3 border-t border-forest/10 space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-terracotta font-semibold">
                        Sering Dipadukan Pembeli Tumbler (Cross-Sell)
                      </div>
                      <div className="space-y-2">
                        {smartRecommendations.map((rec) => (
                          <div
                            key={rec.id}
                            className="p-3 rounded-2xl bg-surface/80 border border-forest/10 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-forest truncate">
                                {rec.name}
                              </div>
                              <div className="text-[11px] font-mono text-terracotta">
                                {formatIDR(rec.price)}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addStandardToCart(rec, false)}
                              className="px-3 py-1.5 rounded-full bg-forest text-white text-[11px] font-semibold hover:bg-terracotta transition-colors shrink-0"
                            >
                              + Tambah
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {cart.length > 0 && (
              <div className="p-5 bg-white border-t border-forest/10 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-muted">Subtotal Produk</span>
                  <span className="font-mono font-bold text-lg text-forest">
                    {formatIDR(cartSubtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-ink-muted">
                  Harga sudah transparan termasuk biaya kustomisasi (jika ada)
                  sesuai Permendag No. 19/2026. Ongkir dihitung otomatis di
                  halaman pembayaran.
                </p>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 px-5 rounded-full bg-forest text-canvas font-semibold text-sm flex items-center justify-center gap-2 hover:bg-terracotta transition-colors shadow-md"
                >
                  Lanjut ke Pembayaran (/checkout)
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
