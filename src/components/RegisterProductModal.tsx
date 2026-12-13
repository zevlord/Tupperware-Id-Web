import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, QrCode, ShieldCheck, Sparkles, X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { BATCH_REGISTRY_SAMPLES, PRODUCTS } from "../data/catalog";

export const RegisterProductModal: React.FC = () => {
  const { isRegisterModalOpen, setIsRegisterModalOpen, addRegisteredProduct } =
    useStore();

  const [batchCode, setBatchCode] = useState("");
  const [skuName, setSkuName] = useState(PRODUCTS[0].name);
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  // FR-05: Checkbox persetujuan eksplisit TIDAK tercentang otomatis
  const [pdpConsent, setPdpConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    batchCode: string;
    skuName: string;
    certInfo: string;
  } | null>(null);

  const lookupSample = BATCH_REGISTRY_SAMPLES[batchCode.trim().toUpperCase()];

  const handleSimulateScan = () => {
    const sampleCode = "TWR-2026-ID-8841A";
    setBatchCode(sampleCode);
    setSkuName(BATCH_REGISTRY_SAMPLES[sampleCode].skuName);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!batchCode.trim() || !ownerName.trim() || !email.trim()) {
      setError("Mohon lengkapi kode batch, nama lengkap, dan email Anda.");
      return;
    }
    if (!pdpConsent) {
      setError(
        "Sesuai UU PDP No. 27/2022, Anda harus mencentang persetujuan eksplisit pengumpulan data pribadi."
      );
      return;
    }

    setError(null);
    addRegisteredProduct({
      batchCode: batchCode.trim().toUpperCase(),
      skuName,
      ownerName: ownerName.trim(),
      email: email.trim()
    });

    setSubmittedRecord({
      batchCode: batchCode.trim().toUpperCase(),
      skuName,
      certInfo:
        lookupSample?.bpomCert ??
        "PerBPOM No. 11/2026 — Terdaftar untuk Garansi Suku Cadang Resmi"
    });
  };

  const resetAndClose = () => {
    setSubmittedRecord(null);
    setError(null);
    setIsRegisterModalOpen(false);
  };

  return (
    <AnimatePresence>
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-forest/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="register-modal-title"
            className="relative z-10 w-full max-w-lg bg-canvas rounded-3xl border border-forest/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 bg-forest text-canvas flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <QrCode className="w-5 h-5 text-butter" />
                <div>
                  <h3
                    id="register-modal-title"
                    className="font-display font-bold text-lg"
                  >
                    Registrasi Produk & Garansi Resmi
                  </h3>
                  <p className="text-xs text-canvas/75">
                    Batch traceability · Akses suku cadang tutup & gasket resmi
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Tutup modal registrasi"
                className="p-1.5 rounded-full hover:bg-white/10 text-canvas/80"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div data-lenis-prevent className="p-6 overflow-y-auto">
              {submittedRecord ? (
                <div className="text-center py-4 space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-sage-soft text-sage flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-forest">
                      Garansi Produk Aktif!
                    </h4>
                    <p className="text-sm text-ink-muted mt-1">
                      Batch{" "}
                      <span className="font-mono font-semibold text-forest">
                        {submittedRecord.batchCode}
                      </span>{" "}
                      ({submittedRecord.skuName}) telah terdaftar atas nama{" "}
                      <strong>{ownerName}</strong>.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-forest/10 text-left text-xs space-y-1">
                    <div className="font-semibold text-forest flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-sage" />
                      Status Kesesuaian Material
                    </div>
                    <p className="text-ink-muted">{submittedRecord.certInfo}</p>
                  </div>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="w-full py-3 rounded-full bg-forest text-canvas text-sm font-semibold hover:bg-terracotta transition-colors"
                  >
                    Selesai
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-forest">
                        Kode QR / Batch Produk *
                      </label>
                      <button
                        type="button"
                        onClick={handleSimulateScan}
                        className="text-xs font-semibold text-terracotta hover:underline inline-flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        Simulasi Scan QR
                      </button>
                    </div>
                    <input
                      type="text"
                      value={batchCode}
                      onChange={(e) => setBatchCode(e.target.value)}
                      placeholder="Contoh: TWR-2026-ID-8841A"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-forest/20 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                    />
                    {lookupSample && (
                      <div className="mt-2 p-2.5 rounded-xl bg-sage-soft text-xs text-forest space-y-0.5">
                        <div className="font-semibold">
                          ✓ Batch Terverifikasi: {lookupSample.skuName}
                        </div>
                        <div className="text-[11px] text-forest/80">
                          {lookupSample.bpomCert}
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest mb-1.5">
                      Pilih Seri Produk
                    </label>
                    <select
                      value={skuName}
                      onChange={(e) => setSkuName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                    >
                      {PRODUCTS.filter((p) => p.category === "core").map(
                        (p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-forest mb-1.5">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Nama pemilik produk"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest mb-1.5">
                        No. WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="0812xxxxxxxx"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest mb-1.5">
                      Email Resmi *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                    />
                  </div>

                  {/* FR-05 Mandatory Explicit Unchecked UU PDP Consent */}
                  <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-forest/15 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pdpConsent}
                      onChange={(e) => setPdpConsent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-terracotta rounded cursor-pointer"
                    />
                    <span className="text-xs text-ink-muted leading-relaxed">
                      Saya menyetujui pengumpulan dan pemrosesan data pribadi
                      untuk aktivasi garansi & layanan suku cadang resmi sesuai{" "}
                      <strong className="text-forest">
                        UU No. 27 Tahun 2022 (UU PDP)
                      </strong>
                      . (Tidak dicentang otomatis; hak hapus data tersedia kapan
                      saja).
                    </span>
                  </label>

                  {error && (
                    <p className="text-xs font-medium text-terracotta-dark bg-terracotta-soft px-3 py-2 rounded-xl">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-forest text-canvas text-sm font-semibold hover:bg-terracotta transition-colors"
                  >
                    Daftarkan Garansi & Batch
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
