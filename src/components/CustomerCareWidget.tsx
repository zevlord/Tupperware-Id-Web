import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, MessageCircle, ShieldCheck, X } from "lucide-react";

const QUICK_FAQS = [
  {
    q: "Bagaimana cara klaim garansi tutup/seal?",
    a: "Klik 'Register Product' di menu atas, masukkan kode batch QR pada wadah Anda, dan Anda langsung terhubung ke stok tutup & gasket pengganti resmi."
  },
  {
    q: "Apakah aman untuk makanan panas & microwave?",
    a: "Seluruh lini kami teruji lolos standar migrasi pangan PerBPOM No. 11 Tahun 2026 & 100% BPA-Free. Seri ModuBento aman untuk microwave (buka katup uap terlebih dahulu)."
  },
  {
    q: "Berapa lama proses grafir kustom?",
    a: "Pesanan dengan grafir laser diproses dalam 2–3 hari kerja sebelum diserahkan ke kurir JNE/SiCepat/GoSend pilihan Anda."
  }
];

export const CustomerCareWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-80 sm:w-96 rounded-3xl bg-white border border-forest/15 shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3.5 bg-forest text-canvas flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-terracotta flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm">
                    Tupperware Care ID
                  </div>
                  <div className="text-[11px] text-canvas/75">
                    Layanan Konsumen & Suku Cadang Resmi
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup customer care"
                className="p-1 rounded-full hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div data-lenis-prevent className="p-4 space-y-2.5 bg-canvas max-h-80 overflow-y-auto">
              <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                Pertanyaan Populer
              </div>
              {QUICK_FAQS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-forest/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx((prev) => (prev === idx ? null : idx))
                    }
                    className="w-full text-left px-3.5 py-2.5 text-xs font-semibold text-forest hover:bg-surface/60 transition-colors"
                  >
                    {item.q}
                  </button>
                  {activeIdx === idx && (
                    <div className="px-3.5 pb-3 text-xs text-ink-muted leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-2 flex flex-col gap-2">
                <a
                  href="https://wa.me/6281100002026?text=Halo%20Tupperware%20Indonesia%20Care,%20saya%20ingin%20bertanya%20tentang%20produk%20dan%20kustomisasi."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-sage text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-forest transition-colors"
                >
                  Chat Langsung via WhatsApp Resmi
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-ink-muted">
                  <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                  <span>
                    Layanan Konsumen · Senin–Sabtu 08.00–20.00 WIB
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Buka Customer Care WhatsApp & Bantuan"
        className="h-12 px-4 rounded-full bg-forest text-canvas shadow-float border border-white/15 flex items-center gap-2 text-xs sm:text-sm font-semibold hover:bg-terracotta transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">Customer Care</span>
      </button>
    </div>
  );
};
