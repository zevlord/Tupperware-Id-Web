import React, { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { useStore } from "../context/StoreContext";
import { EcosystemCategory } from "../types/product";
import { scrollToElementById } from "../utils/scroll";

interface NavbarProps {
  onSelectEcosystemTab?: (tab: EcosystemCategory) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectEcosystemTab }) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const openedByHoverRef = useRef(false);

  const { cartCount, setIsCartOpen, setIsRegisterModalOpen } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();

  const jumpToLandingSection = (
    sectionId: string,
    ecosystemTab?: EcosystemCategory
  ) => {
    setShopMenuOpen(false);
    setMobileMenuOpen(false);

    if (ecosystemTab && onSelectEcosystemTab) {
      onSelectEcosystemTab(ecosystemTab);
    }

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId, ecosystemTab } });
      return;
    }

    requestAnimationFrame(() => {
      scrollToElementById(sectionId, lenis);
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Subtle single-line shipping bar */}
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-forest text-canvas/90 overflow-hidden border-b border-white/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-xs">
              <p className="mx-auto text-center tracking-wide">
                Gratis ongkir seluruh Indonesia untuk pembelian minimal{" "}
                <span className="font-mono tabular-nums text-white font-medium">
                  Rp300.000
                </span>
              </p>
              <button
                type="button"
                onClick={() => setShowAnnouncement(false)}
                aria-label="Tutup pengumuman"
                className="p-1 text-canvas/60 hover:text-white transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Navigasi Utama"
        className="bg-canvas/95 backdrop-blur-md border-b border-forest/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-md"
          >
            <div className="w-8 h-8 rounded-lg bg-forest text-canvas flex items-center justify-center transition-colors duration-200 group-hover:bg-terracotta">
              <span className="font-display font-bold text-sm tracking-tight">
                T
              </span>
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-forest">
              Tupperware
              <span className="text-terracotta font-semibold text-[11px] align-top ml-0.5">
                ID
              </span>
            </span>
          </Link>

          {/* Desktop Center Nav */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-ink">
            <div
              className="relative"
              onMouseEnter={() => {
                openedByHoverRef.current = true;
                setShopMenuOpen(true);
              }}
              onMouseLeave={() => {
                openedByHoverRef.current = false;
                setShopMenuOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (openedByHoverRef.current && shopMenuOpen) {
                    jumpToLandingSection("ecosystem", "core");
                  } else {
                    setShopMenuOpen((v) => !v);
                  }
                }}
                className="inline-flex items-center gap-1 py-2 hover:text-terracotta transition-colors"
                aria-expanded={shopMenuOpen}
              >
                Belanja
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    shopMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {shopMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-2 w-64 z-50"
                  >
                    <div className="bg-white rounded-xl border border-forest/10 shadow-card p-1.5">
                      {[
                        {
                          tab: "core" as EcosystemCategory,
                          title: "Produk Utama",
                          sub: "Tumbler, botol minum & wadah makan"
                        },
                        {
                          tab: "accessories" as EcosystemCategory,
                          title: "Aksesori & Suku Cadang",
                          sub: "Cover silikon, charm, strap & tutup"
                        },
                        {
                          tab: "customization" as EcosystemCategory,
                          title: "Layanan Kustomisasi",
                          sub: "Grafir nama & kombinasi warna"
                        },
                        {
                          tab: "collections" as EcosystemCategory,
                          title: "Koleksi Terbatas",
                          sub: "Set hadiah & edisi khusus"
                        }
                      ].map((item) => (
                        <button
                          key={item.tab}
                          type="button"
                          onClick={() =>
                            jumpToLandingSection("ecosystem", item.tab)
                          }
                          className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-surface transition-colors block"
                        >
                          <div className="font-semibold text-forest text-sm">
                            {item.title}
                          </div>
                          <div className="text-xs text-ink-muted mt-0.5">
                            {item.sub}
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/customize"
              className={`py-2 transition-colors ${
                location.pathname === "/customize"
                  ? "text-terracotta font-semibold"
                  : "hover:text-terracotta"
              }`}
            >
              Kustomisasi
            </Link>

            <button
              type="button"
              onClick={() => jumpToLandingSection("kualitas")}
              className="py-2 hover:text-terracotta transition-colors"
            >
              Kualitas
            </button>

            <button
              type="button"
              onClick={() => jumpToLandingSection("garansi")}
              className="py-2 hover:text-terracotta transition-colors"
            >
              Garansi
            </button>
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsRegisterModalOpen(true)}
              className="hidden md:inline-flex items-center px-3 py-2 text-xs font-medium text-ink-muted hover:text-forest transition-colors"
            >
              Klaim Garansi
            </button>

            <button
              type="button"
              onClick={() => jumpToLandingSection("ecosystem", "core")}
              className="hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-forest text-canvas text-xs font-semibold hover:bg-terracotta active:scale-[0.98] transition-all duration-150"
            >
              Belanja Sekarang
            </button>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Buka keranjang belanja"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-forest/15 text-forest hover:border-forest hover:bg-surface active:scale-[0.97] transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-terracotta text-white text-[10px] font-mono tabular-nums font-bold flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Buka menu navigasi"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-forest/15 text-forest hover:bg-surface"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden bg-canvas border-t border-forest/10"
            >
              <div className="px-4 py-4 space-y-1.5">
                <button
                  type="button"
                  onClick={() => jumpToLandingSection("ecosystem", "core")}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg font-medium text-forest hover:bg-surface"
                >
                  Belanja Produk
                </button>
                <Link
                  to="/customize"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full px-3.5 py-2.5 rounded-lg font-medium text-terracotta hover:bg-terracotta-soft"
                >
                  Studio Kustomisasi
                </Link>
                <button
                  type="button"
                  onClick={() => jumpToLandingSection("kualitas")}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg font-medium text-forest hover:bg-surface"
                >
                  Kualitas &amp; Keamanan
                </button>
                <button
                  type="button"
                  onClick={() => jumpToLandingSection("garansi")}
                  className="w-full text-left px-3.5 py-2.5 rounded-lg font-medium text-forest hover:bg-surface"
                >
                  Garansi &amp; Suku Cadang
                </button>
                <div className="pt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsRegisterModalOpen(true);
                    }}
                    className="py-2.5 px-3 rounded-full border border-forest/20 text-xs font-semibold text-forest"
                  >
                    Klaim Garansi
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToLandingSection("ecosystem", "core")}
                    className="py-2.5 px-3 rounded-full bg-forest text-canvas text-xs font-semibold"
                  >
                    Belanja Sekarang
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
