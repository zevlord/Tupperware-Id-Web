import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  CreditCard,
  Lock,
  Minus,
  PackageCheck,
  Plus,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  Truck,
  Wallet
} from "lucide-react";
import {
  COURIER_OPTIONS,
  DEFAULT_CUSTOM_CONFIG,
  FREE_SHIPPING_THRESHOLD,
  PAYMENT_METHODS,
  SHIPPING_REGIONS
} from "../data/catalog";
import { useStore } from "../context/StoreContext";
import { OrderRecord, PaymentCategory } from "../types/product";
import { formatIDR } from "../utils/formatters";
import { ProductVisual } from "../components/ProductVisual";

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartTotalWeightGrams,
    updateCartQuantity,
    removeCartItem,
    addCustomToCart,
    clearCart,
    lastOrder,
    setLastOrder
  } = useStore();

  // Shipping Form State
  const [recipientName, setRecipientName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [regionId, setRegionId] = useState(SHIPPING_REGIONS[0].id);
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [courierId, setCourierId] = useState(COURIER_OPTIONS[0].id);

  // Payment State
  const [paymentCategory, setPaymentCategory] =
    useState<PaymentCategory>("qris");
  const [paymentMethodId, setPaymentMethodId] = useState("qris");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [pmseAgreed, setPmseAgreed] = useState(false); // Explicit unchecked consent
  const [formError, setFormError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(
    null
  );
  const [notifSent, setNotifSent] = useState<"wa" | "email" | null>(null);
  const [copiedResi, setCopiedResi] = useState(false);

  const selectedRegion = useMemo(
    () =>
      SHIPPING_REGIONS.find((r) => r.id === regionId) ?? SHIPPING_REGIONS[0],
    [regionId]
  );

  const availableCouriers = useMemo(
    () =>
      COURIER_OPTIONS.filter(
        (c) => !c.flatInstantFee || selectedRegion.instantEligible
      ),
    [selectedRegion]
  );

  const selectedCourier = useMemo(() => {
    const found = availableCouriers.find((c) => c.id === courierId);
    return found ?? availableCouriers[0];
  }, [availableCouriers, courierId]);

  const handleRegionChange = (nextRegionId: string) => {
    setRegionId(nextRegionId);
    const nextReg = SHIPPING_REGIONS.find((r) => r.id === nextRegionId);
    if (nextReg && !nextReg.instantEligible && courierId === "gosend-instant") {
      setCourierId(COURIER_OPTIONS[0].id);
    }
  };

  const weightKg = Math.max(1, Math.ceil(cartTotalWeightGrams / 1000));
  const rawShippingCost = selectedCourier.flatInstantFee
    ? selectedCourier.flatInstantFee
    : Math.round(
        (selectedRegion.baseRate * weightKg * selectedCourier.multiplier) / 500
      ) * 500;

  const isFreeShippingEligible = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingDiscount = isFreeShippingEligible
    ? Math.min(rawShippingCost, 25000)
    : 0;
  const finalShippingCost = Math.max(0, rawShippingCost - shippingDiscount);

  const selectedPayment =
    PAYMENT_METHODS.find((m) => m.id === paymentMethodId) ?? PAYMENT_METHODS[0];

  const grandTotal = cartSubtotal + finalShippingCost + selectedPayment.fee;

  const handleCategorySwitch = (cat: PaymentCategory) => {
    setPaymentCategory(cat);
    const firstInCat = PAYMENT_METHODS.find((m) => m.category === cat);
    if (firstInCat) setPaymentMethodId(firstInCat.id);
  };

  const handleCopyResi = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement("textarea");
        el.value = text;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopiedResi(true);
      setTimeout(() => setCopiedResi(false), 2000);
    } catch {
      setCopiedResi(true);
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (
      !recipientName.trim() ||
      !whatsapp.trim() ||
      !email.trim() ||
      !address.trim() ||
      !postalCode.trim()
    ) {
      setFormError(
        "Mohon lengkapi seluruh data penerima, WhatsApp, email, alamat lengkap, dan kode pos."
      );
      return;
    }

    if (
      paymentCategory === "card" &&
      (!cardNumber.trim() || !cardExpiry.trim() || !cardCvv.trim())
    ) {
      setFormError("Mohon lengkapi nomor kartu, masa berlaku (MM/YY), dan CVV.");
      return;
    }

    if (!pmseAgreed) {
      setFormError(
        "Mohon centang persetujuan syarat transaksi PMSE & perlindungan data UU PDP."
      );
      return;
    }

    setFormError(null);
    setIsProcessing(true);

    setTimeout(() => {
      const orderNum = `TWR-ID-${new Date()
        .getFullYear()
        .toString()
        .slice(-2)}${Math.floor(100000 + Math.random() * 899999)}`;
      const resi = `${selectedCourier.id
        .split("-")[0]
        .toUpperCase()}-${Math.floor(100000000 + Math.random() * 899999999)}`;

      const record: OrderRecord = {
        orderNumber: orderNum,
        trackingNumber: resi,
        createdAt: new Date().toLocaleString("id-ID"),
        items: [...cart],
        subtotal: cartSubtotal,
        shippingCost: rawShippingCost,
        shippingDiscount,
        paymentFee: selectedPayment.fee,
        total: grandTotal,
        courierName: `${selectedCourier.name} (${selectedCourier.service})`,
        courierEta: selectedCourier.etaDays,
        paymentMethodName: selectedPayment.name,
        recipientName: recipientName.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        address: address.trim(),
        cityLabel: `${selectedRegion.city}, ${selectedRegion.province} ${postalCode.trim()}`
      };

      setCompletedOrder(record);
      setLastOrder(record);
      clearCart();
      setIsProcessing(false);
    }, 850);
  };

  // ORDER SUCCESS & TRACKING VIEW
  if (completedOrder) {
    return (
      <div className="min-h-screen bg-canvas bg-limestone-grid py-12 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto rounded-4xl bg-white border border-forest/10 shadow-float overflow-hidden"
        >
          <div className="p-8 bg-forest text-canvas text-center space-y-3">
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="w-16 h-16 mx-auto rounded-full bg-sage text-white flex items-center justify-center shadow-lg"
            >
              <CheckCircle2 className="w-9 h-9" />
            </motion.div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-butter block">
              Pembayaran Terkonfirmasi · {completedOrder.paymentMethodName}
            </span>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Terima Kasih, {completedOrder.recipientName}!
            </h1>
            <p className="text-xs sm:text-sm text-canvas/80">
              Pesanan Anda sedang masuk antrean produksi &amp; pengepakan resmi
              Tupperware Indonesia.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Order & Resi Numbers */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-surface border border-forest/10">
                <div className="text-[11px] font-mono uppercase text-ink-muted">
                  Nomor Pesanan Resmi
                </div>
                <div className="font-mono font-bold text-lg text-forest mt-0.5">
                  {completedOrder.orderNumber}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-surface border border-forest/10 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono uppercase text-ink-muted">
                    Nomor Resi ({completedOrder.courierName})
                  </div>
                  <div className="font-mono font-bold text-lg text-terracotta mt-0.5">
                    {completedOrder.trackingNumber}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyResi(completedOrder.trackingNumber)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-forest/15 text-xs font-semibold text-forest hover:bg-terracotta-soft"
                >
                  {copiedResi ? "Disalin ✓" : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Live Order Tracking Stepper */}
            <div className="p-5 rounded-2xl bg-canvas border border-forest/10 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-forest">
                <span>Status Pelacakan Pesanan</span>
                <span className="font-mono text-sage">
                  ETA: {completedOrder.courierEta}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                {[
                  { label: "Pembayaran Lunas", active: true },
                  { label: "QC & Grafir Studio", active: true },
                  { label: "Diserahkan ke Kurir", active: false },
                  { label: "Tiba di Tujuan", active: false }
                ].map((step, i) => (
                  <div key={i} className="space-y-1.5">
                    <div
                      className={`h-2 rounded-full ${
                        step.active ? "bg-sage" : "bg-forest/15"
                      }`}
                    />
                    <div
                      className={
                        step.active
                          ? "font-semibold text-forest"
                          : "text-ink-muted"
                      }
                    >
                      {step.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Items & Total Summary */}
            <div className="space-y-2 text-sm border-t border-forest/10 pt-4">
              {completedOrder.items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex justify-between text-xs sm:text-sm"
                >
                  <span className="text-ink">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-mono font-semibold text-forest">
                    {formatIDR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between text-xs text-ink-muted">
                <span>Ongkos Kirim ({completedOrder.courierName})</span>
                <span className="font-mono">
                  {formatIDR(
                    completedOrder.shippingCost - completedOrder.shippingDiscount
                  )}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base text-forest pt-2 border-t border-forest/10">
                <span>Total Dibayar</span>
                <span className="font-mono text-terracotta">
                  {formatIDR(completedOrder.total)}
                </span>
              </div>
            </div>

            {/* Automatic Notification Triggers (3.6) */}
            <div className="grid sm:grid-cols-2 gap-3">
              <a
                href={`https://wa.me/${completedOrder.whatsapp.replace(
                  /^0/,
                  "62"
                )}?text=${encodeURIComponent(
                  `Halo ${completedOrder.recipientName}, pesanan Tupperware ${completedOrder.orderNumber} (${formatIDR(
                    completedOrder.total
                  )}) telah terkonfirmasi! Resi pelacakan: ${
                    completedOrder.trackingNumber
                  }`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setNotifSent("wa")}
                className="py-3 px-4 rounded-full bg-sage text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-forest transition-colors"
              >
                <Smartphone className="w-4 h-4" />
                Kirim Resi ke WhatsApp ({completedOrder.whatsapp})
              </a>
              <button
                type="button"
                onClick={() => setNotifSent("email")}
                className="py-3 px-4 rounded-full border border-forest/20 text-forest text-xs font-semibold flex items-center justify-center gap-2 hover:bg-surface transition-colors"
              >
                <PackageCheck className="w-4 h-4" />
                Kirim Salinan Invoice ke Email
              </button>
            </div>

            {notifSent && (
              <div className="p-3 rounded-xl bg-sage-soft text-forest text-xs font-medium text-center">
                ✓ Notifikasi invoice &amp; tautan pelacakan dikirim ke{" "}
                {notifSent === "wa"
                  ? completedOrder.whatsapp
                  : completedOrder.email}
                .
              </div>
            )}

            <div className="flex justify-center pt-2">
              <Link
                to="/"
                className="text-xs font-semibold text-terracotta hover:underline"
              >
                ← Kembali ke Beranda Tupperware Indonesia
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // EMPTY CART STATE
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-canvas bg-limestone-grid py-16 px-4">
        <div className="max-w-xl mx-auto rounded-4xl bg-white border border-forest/10 shadow-card p-8 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-surface flex items-center justify-center text-terracotta">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="font-display font-bold text-2xl text-forest">
            Keranjang Belanja Anda Masih Kosong
          </h1>
          <p className="text-sm text-ink-muted">
            Mulai merakit tumbler atau lunchbox personal Anda di Studio
            Kustomisasi, atau muat contoh paket populer untuk mencoba alur
            pembayaran.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/customize"
              className="px-6 py-3 rounded-full bg-terracotta text-white text-sm font-semibold hover:bg-terracotta-dark transition-colors"
            >
              Buka Make It Yours Studio
            </Link>
            <button
              type="button"
              onClick={() => addCustomToCart(DEFAULT_CUSTOM_CONFIG, false)}
              className="px-6 py-3 rounded-full border border-forest/20 text-forest text-sm font-semibold hover:bg-surface transition-colors"
            >
              Muat Contoh Paket Custom
            </button>
          </div>

          {lastOrder && (
            <div className="pt-4 border-t border-forest/10 text-left flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-forest mb-0.5">
                  Pesanan Terakhir: {lastOrder.orderNumber}
                </div>
                <div className="text-xs text-ink-muted">
                  Resi: <span className="font-mono">{lastOrder.trackingNumber}</span>{" "}
                  · Total {formatIDR(lastOrder.total)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCompletedOrder(lastOrder)}
                className="px-3.5 py-2 rounded-full bg-surface text-xs font-semibold text-forest hover:bg-terracotta hover:text-white transition-colors shrink-0"
              >
                Lacak Resi →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas bg-limestone-grid pb-20">
      {/* Top Header */}
      <div className="bg-forest text-canvas border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <Link
              to="/customize"
              className="inline-flex items-center gap-1.5 text-xs text-butter hover:underline mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali ke Studio Kustomisasi
            </Link>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Checkout &amp; Pembayaran Resmi
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 text-xs text-canvas">
            <Lock className="w-3.5 h-3.5 text-butter" />
            <span>TLS Encrypted · Transparan Permendag 19/2026</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <form
          onSubmit={handleSubmitOrder}
          className="grid lg:grid-cols-12 gap-8 items-start"
        >
          {/* LEFT: SHIPPING & PAYMENT FORM */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Alamat Pengiriman & Kalkulasi Ongkir */}
            <section className="p-6 sm:p-7 rounded-3xl bg-white border border-forest/10 shadow-card space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-forest text-white text-xs font-mono font-bold flex items-center justify-center">
                  1
                </span>
                <h2 className="font-display font-bold text-xl text-forest">
                  Alamat Pengiriman &amp; Kurir 3PL
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Nama Lengkap Penerima *
                  </label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Contoh: Nadia Kusuma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    No. WhatsApp (Untuk Resi Otomatis) *
                  </label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Email Konfirmasi *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nadia@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Kota / Kabupaten Tujuan *
                  </label>
                  <select
                    value={regionId}
                    onChange={(e) => handleRegionChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  >
                    {SHIPPING_REGIONS.map((reg) => (
                      <option key={reg.id} value={reg.id}>
                        {reg.city}, {reg.province}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Alamat Lengkap (Jalan, No. Rumah, Patokan) *
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Jl. Senopati No. 18, Kebayoran Baru"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-forest/20 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Kode Pos *
                  </label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="12190"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-forest/20 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>
              </div>

              {/* Courier 3PL Selector with Automatic Rate Calculation */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs font-semibold text-forest mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-terracotta" />
                    Pilih Kurir 3PL (Berat Paket: {(cartTotalWeightGrams / 1000).toFixed(2)} kg)
                  </span>
                  {isFreeShippingEligible && (
                    <span className="font-mono text-sage">
                      ✓ Gratis Ongkir Aktif (Diskon s.d. Rp25rb)
                    </span>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {availableCouriers.map((c) => {
                    const rate = c.flatInstantFee
                      ? c.flatInstantFee
                      : Math.round(
                          (selectedRegion.baseRate * weightKg * c.multiplier) /
                            500
                        ) * 500;
                    const active = selectedCourier.id === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCourierId(c.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
                          active
                            ? "border-terracotta bg-terracotta-soft/40"
                            : "border-forest/15 bg-canvas hover:bg-surface"
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-xs text-forest">
                            {c.name} · {c.service}
                          </div>
                          <div className="text-[11px] text-ink-muted">
                            Est. tiba {c.etaDays}
                          </div>
                        </div>
                        <div className="font-mono font-bold text-xs text-forest">
                          {formatIDR(rate)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 2. Metode Pembayaran Lengkap (Payment Gateway) */}
            <section className="p-6 sm:p-7 rounded-3xl bg-white border border-forest/10 shadow-card space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-forest text-white text-xs font-mono font-bold flex items-center justify-center">
                  2
                </span>
                <h2 className="font-display font-bold text-xl text-forest">
                  Metode Pembayaran (Payment Gateway)
                </h2>
              </div>

              {/* Payment Category Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "qris" as PaymentCategory, label: "QRIS", icon: QrCode },
                  {
                    id: "va" as PaymentCategory,
                    label: "Virtual Account",
                    icon: ShieldCheck
                  },
                  {
                    id: "ewallet" as PaymentCategory,
                    label: "E-Wallet",
                    icon: Wallet
                  },
                  {
                    id: "card" as PaymentCategory,
                    label: "Kartu Kredit/Debit",
                    icon: CreditCard
                  }
                ].map((cat) => {
                  const Icon = cat.icon;
                  const active = paymentCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategorySwitch(cat.id)}
                      className={`p-3 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                        active
                          ? "bg-forest text-white border-forest"
                          : "bg-canvas text-forest border-forest/15 hover:bg-surface"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Payment Options in Active Category */}
              <div className="space-y-2.5">
                {PAYMENT_METHODS.filter(
                  (m) => m.category === paymentCategory
                ).map((method) => {
                  const active = paymentMethodId === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethodId(method.id)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                        active
                          ? "border-terracotta bg-terracotta-soft/35"
                          : "border-forest/15 bg-canvas hover:bg-surface"
                      }`}
                    >
                      <div>
                        <div className="font-display font-bold text-sm text-forest">
                          {method.name}
                        </div>
                        <div className="text-xs text-ink-muted mt-0.5">
                          {method.description}
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-forest/15 font-mono text-[11px] font-bold text-forest shrink-0">
                        {method.code}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Contextual Payment Gateway Preview */}
              {paymentCategory === "qris" && (
                <div className="p-4 rounded-2xl bg-surface flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl bg-white p-2 border border-forest/15 shrink-0 flex items-center justify-center">
                    <QrCode className="w-14 h-14 text-forest" />
                  </div>
                  <div className="text-xs text-ink-muted">
                    <strong className="text-forest block mb-0.5">
                      QRIS Dinamis Siap Dipindai
                    </strong>
                    Kode QR sesuai nominal{" "}
                    <span className="font-mono font-bold text-forest">
                      {formatIDR(grandTotal)}
                    </span>{" "}
                    akan langsung aktif saat Anda menekan tombol bayar.
                  </div>
                </div>
              )}

              {paymentCategory === "card" && (
                <div className="p-4 rounded-2xl bg-surface space-y-3">
                  <div className="text-xs font-semibold text-forest">
                    Detail Kartu (3D Secure Protected)
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 4242 4242 4242"
                      className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-forest/20 text-xs font-mono"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="px-3 py-2 rounded-xl bg-white border border-forest/20 text-xs font-mono"
                      />
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="CVV"
                        className="px-3 py-2 rounded-xl bg-white border border-forest/20 text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* RIGHT: RINGKASAN PESANAN & PRATINJAU KUSTOMISASI */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="p-6 rounded-3xl bg-white border border-forest/10 shadow-float space-y-5">
              <h2 className="font-display font-bold text-xl text-forest">
                Ringkasan Pesanan &amp; Pratinjau
              </h2>

              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="p-3 rounded-2xl bg-canvas border border-forest/10 flex gap-3"
                  >
                    {item.customConfig ? (
                      <div className="w-16 h-20 rounded-xl bg-white border border-forest/10 flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                        <ProductVisual config={item.customConfig} size="sm" />
                      </div>
                    ) : item.imageUrl ? (
                      <div className="w-16 h-20 rounded-xl bg-surface border border-forest/10 shrink-0 overflow-hidden">
                        <img
                          src={`${import.meta.env.BASE_URL}${item.imageUrl}`}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-20 rounded-xl bg-surface flex items-center justify-center shrink-0 font-mono text-[10px] text-forest text-center px-1">
                        {item.sku.replace("TWR-", "")}
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-display font-bold text-xs text-forest">
                          {item.name}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCartItem(item.cartItemId)}
                          aria-label="Hapus item"
                          className="text-ink-muted hover:text-terracotta"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {item.summaryLines && (
                        <ul className="mt-1 space-y-0.5 text-[11px] text-ink-muted">
                          {item.summaryLines.map((line, i) => (
                            <li key={i} className="truncate">
                              {line}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="text-[10px] font-mono text-sage mt-1">
                        Pengerjaan: {item.estimatedPrepDays}
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-forest">
                          {formatIDR(item.unitPrice * item.quantity)}
                        </span>
                        <div className="inline-flex items-center rounded-full border border-forest/15 bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.cartItemId, -1)
                            }
                            aria-label="Kurangi jumlah"
                            className="w-6 h-6 flex items-center justify-center text-forest"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-mono">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.cartItemId, 1)
                            }
                            aria-label="Tambah jumlah"
                            className="w-6 h-6 flex items-center justify-center text-forest"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown (Permendag No. 19/2026 Price Transparency) */}
              <div className="space-y-2 pt-3 border-t border-forest/10 text-xs sm:text-sm">
                <div className="flex justify-between text-ink-muted">
                  <span>Subtotal Produk &amp; Kustomisasi</span>
                  <span className="font-mono font-semibold text-forest">
                    {formatIDR(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-ink-muted">
                  <span>Ongkos Kirim ({selectedCourier.name})</span>
                  <span className="font-mono font-semibold text-forest">
                    {formatIDR(rawShippingCost)}
                  </span>
                </div>
                {shippingDiscount > 0 && (
                  <div className="flex justify-between text-sage font-medium">
                    <span>Subsidi Gratis Ongkir (≥ Rp300rb)</span>
                    <span className="font-mono">
                      -{formatIDR(shippingDiscount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-ink-muted">
                  <span>Biaya Layanan Payment Gateway</span>
                  <span className="font-mono text-sage">Gratis (Rp0)</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-forest/10">
                  <span className="font-display font-bold text-base text-forest">
                    Total Pembayaran
                  </span>
                  <span className="font-mono font-bold text-2xl text-terracotta">
                    {formatIDR(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Mandatory Unchecked PMSE & UU PDP Consent */}
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-canvas border border-forest/15 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pmseAgreed}
                  onChange={(e) => setPmseAgreed(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-terracotta rounded"
                />
                <span className="text-[11px] text-ink-muted leading-relaxed">
                  Saya menyetujui Syarat &amp; Ketentuan PMSE (Permendag No.
                  19/2026), kebijakan retur kustom, serta pemrosesan data pesanan
                  sesuai{" "}
                  <strong className="text-forest">UU PDP No. 27/2022</strong>.
                </span>
              </label>

              {formError && (
                <div className="p-3 rounded-xl bg-terracotta-soft text-terracotta-dark text-xs font-medium">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 px-6 rounded-full bg-forest text-canvas font-semibold text-sm flex items-center justify-center gap-2 hover:bg-terracotta transition-colors shadow-lg disabled:opacity-60"
              >
                {isProcessing ? (
                  <span>Memproses Pembayaran Aman...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>
                      Bayar Sekarang · {formatIDR(grandTotal)}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
