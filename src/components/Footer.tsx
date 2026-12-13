import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, ShieldCheck, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { buildMarketplaceUtmUrl } from "../utils/formatters";
import { useStore } from "../context/StoreContext";
import { EcosystemCategory } from "../types/product";
import { scrollToElementById } from "../utils/scroll";

interface FooterProps {
  onSelectEcosystemTab?: (tab: EcosystemCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectEcosystemTab }) => {
  const { setIsRegisterModalOpen } = useStore();
  const [activePolicyModal, setActivePolicyModal] = useState<
    "pdp" | "pmse" | "bpom" | null
  >(null);

  const location = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();

  const jumpToLanding = (sectionId: string, tab?: EcosystemCategory) => {
    if (tab && onSelectEcosystemTab) {
      onSelectEcosystemTab(tab);
    }
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId, ecosystemTab: tab } });
      return;
    }
    requestAnimationFrame(() => {
      scrollToElementById(sectionId, lenis);
    });
  };

  return (
    <footer className="bg-forest text-canvas border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-3">
          <div className="font-display font-bold text-xl text-white">
            Tupperware Indonesia
          </div>
          <p className="text-xs text-canvas/70 leading-relaxed max-w-xs">
            Wadah makan dan minuman tahan lama berstandar keamanan pangan dengan
            suku cadang resmi dan layanan personalisasi.
          </p>
          <div className="space-y-1.5 pt-1 text-xs text-canvas/70">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-butter shrink-0" />
              <span>Jl. Jend. Sudirman, SCBD, Jakarta Selatan</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-butter shrink-0" />
              <a
                href="mailto:halo@tupperware-id.example"
                className="hover:text-white transition-colors"
              >
                halo@tupperware-id.example
              </a>
            </div>
          </div>
        </div>

        {/* Belanja */}
        <div>
          <h4 className="font-display font-semibold text-sm text-white mb-3.5">
            Belanja
          </h4>
          <ul className="space-y-2.5 text-xs text-canvas/70">
            <li>
              <button
                type="button"
                onClick={() => jumpToLanding("ecosystem", "core")}
                className="hover:text-white transition-colors text-left"
              >
                Tumbler &amp; Botol Minum
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToLanding("ecosystem", "core")}
                className="hover:text-white transition-colors text-left"
              >
                Wadah Makanan &amp; Bento
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToLanding("ecosystem", "accessories")}
                className="hover:text-white transition-colors text-left"
              >
                Aksesori &amp; Suku Cadang
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => jumpToLanding("ecosystem", "collections")}
                className="hover:text-white transition-colors text-left"
              >
                Koleksi Terbatas
              </button>
            </li>
            <li>
              <Link
                to="/customize"
                className="hover:text-white transition-colors"
              >
                Studio Kustomisasi
              </Link>
            </li>
          </ul>
        </div>

        {/* Bantuan & Garansi */}
        <div>
          <h4 className="font-display font-semibold text-sm text-white mb-3.5">
            Bantuan &amp; Garansi
          </h4>
          <ul className="space-y-2.5 text-xs text-canvas/70">
            <li>
              <button
                type="button"
                onClick={() => setIsRegisterModalOpen(true)}
                className="hover:text-white transition-colors text-left"
              >
                Daftarkan Produk &amp; Garansi
              </button>
            </li>
            <li>
              <Link
                to="/checkout"
                className="hover:text-white transition-colors"
              >
                Pengiriman &amp; Pembayaran
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActivePolicyModal("bpom")}
                className="hover:text-white transition-colors text-left"
              >
                Standar Keamanan Pangan
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActivePolicyModal("pmse")}
                className="hover:text-white transition-colors text-left"
              >
                Ketentuan Retur &amp; Garansi
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActivePolicyModal("pdp")}
                className="hover:text-white transition-colors text-left"
              >
                Kebijakan Privasi
              </button>
            </li>
          </ul>
        </div>

        {/* Official Marketplace */}
        <div>
          <h4 className="font-display font-semibold text-sm text-white mb-3.5">
            Official Store
          </h4>
          <p className="text-xs text-canvas/70 leading-relaxed mb-3">
            Tersedia juga untuk pembelian produk standar di marketplace resmi.
          </p>
          <div className="flex flex-col items-start gap-2">
            {[
              { label: "Shopee Mall", platform: "shopee" as const },
              { label: "Tokopedia Official", platform: "tokopedia" as const },
              { label: "TikTok Shop", platform: "tiktokshop" as const }
            ].map((mp) => (
              <a
                key={mp.platform}
                href={buildMarketplaceUtmUrl(mp.platform)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-canvas/85 hover:text-butter transition-colors"
              >
                {mp.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-canvas/55">
          <span>© 2026 Tupperware Indonesia</span>
          <span>Made for Every Generation</span>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setActivePolicyModal(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-canvas text-ink p-6 shadow-xl border border-forest/15 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-display font-bold text-base text-forest">
                <ShieldCheck className="w-4 h-4 text-sage" />
                <span>
                  {activePolicyModal === "pdp"
                    ? "Kebijakan Privasi (UU PDP)"
                    : activePolicyModal === "pmse"
                    ? "Ketentuan Retur & Garansi"
                    : "Standar Keamanan Pangan"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicyModal(null)}
                aria-label="Tutup modal"
                className="p-1.5 rounded-full hover:bg-surface text-forest"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {activePolicyModal === "pdp" &&
                "Data pendaftaran garansi, newsletter, dan checkout dienkripsi dan hanya digunakan sesuai persetujuan Anda (UU No. 27/2022). Permintaan penghapusan data dapat dikirim kapan saja ke halo@tupperware-id.example."}
              {activePolicyModal === "pmse" &&
                "Harga yang tertera pada ringkasan pesanan mencakup produk, aksesori, layanan grafir (+Rp100.000), serta ongkos kirim secara transparan. Produk standar dapat diretur dalam 14 hari dengan segel utuh; komponen tutup dan seal dilindungi garansi penggantian."}
              {activePolicyModal === "bpom" &&
                "Seluruh material kontak pangan (SUS 304, Tritan™, Virgin PP-5, Platinum Silicone) bebas BPA/Phthalates dan memenuhi uji migrasi sesuai ketentuan PerBPOM No. 11 Tahun 2026."}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
