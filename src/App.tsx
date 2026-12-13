import React, { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ReactLenis, useLenis } from "lenis/react";
import { StoreProvider, useStore } from "./context/StoreContext";
import { EcosystemCategory } from "./types/product";
import { Navbar } from "./components/Navbar";
import { CartDrawer } from "./components/CartDrawer";
import { ProductSpecModal } from "./components/ProductSpecModal";
import { RegisterProductModal } from "./components/RegisterProductModal";
import { CustomerCareWidget } from "./components/CustomerCareWidget";
import { Footer } from "./components/Footer";
import { LandingPage } from "./pages/LandingPage";
import { CustomizePage } from "./pages/CustomizePage";
import { CheckoutPage } from "./pages/CheckoutPage";

const ScrollToTop: React.FC = () => {
  const { pathname, state } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    const navState = state as { scrollTo?: string } | null;
    if (!navState?.scrollTo) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    }
  }, [pathname, state, lenis]);
  return null;
};

const LenisOverlayLock: React.FC = () => {
  const { isCartOpen, specModalProduct, isRegisterModalOpen } = useStore();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (isCartOpen || specModalProduct || isRegisterModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, isCartOpen, specModalProduct, isRegisterModalOpen]);

  return null;
};

const AppShell: React.FC = () => {
  const [activeEcosystemTab, setActiveEcosystemTab] =
    useState<EcosystemCategory>("core");

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <ScrollToTop />
      <LenisOverlayLock />
      <Navbar onSelectEcosystemTab={setActiveEcosystemTab} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                activeEcosystemTab={activeEcosystemTab}
                setActiveEcosystemTab={setActiveEcosystemTab}
              />
            }
          />
          <Route path="/customize" element={<CustomizePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onSelectEcosystemTab={setActiveEcosystemTab} />
      <CartDrawer />
      <ProductSpecModal />
      <RegisterProductModal />
      <CustomerCareWidget />
    </div>
  );
};

export function App() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        anchors: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true
      }}
    >
      <StoreProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppShell />
        </BrowserRouter>
      </StoreProvider>
    </ReactLenis>
  );
}

export default App;
