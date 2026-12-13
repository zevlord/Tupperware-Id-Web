import React, { createContext, useContext, useEffect, useState } from "react";
import {
  ACCESSORY_CHARM_PRICE,
  ACCESSORY_SILICONE_PRICE,
  ACCESSORY_STRAP_PRICE,
  COLOR_SWATCHES,
  CUSTOMIZATION_UPGRADE_PRICE,
  DEFAULT_CUSTOM_CONFIG,
  PRODUCTS
} from "../data/catalog";
import {
  CartItem,
  CustomConfiguration,
  OrderRecord,
  ProductItem,
  SavedDesign
} from "../types/product";

export interface RegisteredProductRecord {
  id: string;
  batchCode: string;
  skuName: string;
  ownerName: string;
  email: string;
  registeredAt: string;
}

interface StoreContextValue {
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addStandardToCart: (product: ProductItem, openDrawer?: boolean) => void;
  addCustomToCart: (config: CustomConfiguration, openDrawer?: boolean) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeCartItem: (cartItemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  cartTotalWeightGrams: number;

  // Customizer bridge (for preset triggers from landing page)
  customizerDraft: CustomConfiguration;
  setCustomizerDraft: React.Dispatch<React.SetStateAction<CustomConfiguration>>;
  loadPresetIntoCustomizer: (preset: Partial<CustomConfiguration>) => void;
  calculateCustomPrice: (config: CustomConfiguration) => {
    basePrice: number;
    siliconePrice: number;
    charmPrice: number;
    strapPrice: number;
    customizationTierPrice: number;
    total: number;
    hasCustomTier: boolean;
  };

  // Saved designs (FR-07)
  savedDesigns: SavedDesign[];
  saveCustomDesign: (title: string, config: CustomConfiguration) => SavedDesign;

  // Modals & Product Registration (FR-05 / 3.8)
  isRegisterModalOpen: boolean;
  setIsRegisterModalOpen: (open: boolean) => void;
  specModalProduct: ProductItem | null;
  setSpecModalProduct: (product: ProductItem | null) => void;
  registeredProducts: RegisteredProductRecord[];
  addRegisteredProduct: (record: Omit<RegisteredProductRecord, "id" | "registeredAt">) => RegisteredProductRecord;

  // Recent order tracking
  lastOrder: OrderRecord | null;
  setLastOrder: (order: OrderRecord | null) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_CART_KEY = "twr_id_cart_v1";
const STORAGE_DESIGNS_KEY = "twr_id_designs_v1";
const STORAGE_ORDER_KEY = "twr_id_last_order_v1";

export function calculateCustomConfigPricing(config: CustomConfiguration) {
  const baseProduct =
    PRODUCTS.find((p) => p.id === config.baseProductId) ?? PRODUCTS[0];
  const basePrice = baseProduct.price;
  const siliconePrice = config.hasSiliconeCover ? ACCESSORY_SILICONE_PRICE : 0;
  const charmPrice = config.charm !== "none" ? ACCESSORY_CHARM_PRICE : 0;
  const strapPrice = config.hasStrap ? ACCESSORY_STRAP_PRICE : 0;

  // Customization (+Rp100.000/transaksi per PRD 3.4 & 3.5):
  // active when engraving text is provided/enabled OR custom non-default coating/mix is selected
  const hasEngraving = config.hasEngraving && config.engravingText.trim().length > 0;
  const isDefaultColorMix =
    config.bodyColorId === (baseProduct.defaultBodyColor ?? "sage") &&
    config.lidColorId === (baseProduct.defaultLidColor ?? "terracotta") &&
    config.finish === "matte";
  const hasCustomTier = hasEngraving || !isDefaultColorMix;
  const customizationTierPrice = hasCustomTier ? CUSTOMIZATION_UPGRADE_PRICE : 0;

  const total =
    basePrice + siliconePrice + charmPrice + strapPrice + customizationTierPrice;

  return {
    basePrice,
    siliconePrice,
    charmPrice,
    strapPrice,
    customizationTierPrice,
    total,
    hasCustomTier
  };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_DESIGNS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDER_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizerDraft, setCustomizerDraft] =
    useState<CustomConfiguration>(DEFAULT_CUSTOM_CONFIG);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [specModalProduct, setSpecModalProduct] = useState<ProductItem | null>(
    null
  );
  const [registeredProducts, setRegisteredProducts] = useState<
    RegisteredProductRecord[]
  >([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DESIGNS_KEY, JSON.stringify(savedDesigns));
    } catch {
      // ignore
    }
  }, [savedDesigns]);

  useEffect(() => {
    try {
      if (lastOrder) {
        localStorage.setItem(STORAGE_ORDER_KEY, JSON.stringify(lastOrder));
      } else {
        localStorage.removeItem(STORAGE_ORDER_KEY);
      }
    } catch {
      // ignore
    }
  }, [lastOrder]);

  const addStandardToCart = (product: ProductItem, openDrawer = true) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.type === "standard" && item.productId === product.id
      );
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === existing.cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId: `std-${product.id}`,
          type: "standard",
          productId: product.id,
          sku: product.sku,
          name: product.name,
          unitPrice: product.price,
          quantity: 1,
          weightGrams: product.weightGrams || 250,
          estimatedPrepDays: "1 hari kerja",
          summaryLines: [product.subCategory, product.tagline]
        }
      ];
    });
    if (openDrawer) setIsCartOpen(true);
  };

  const addCustomToCart = (config: CustomConfiguration, openDrawer = true) => {
    const baseProduct =
      PRODUCTS.find((p) => p.id === config.baseProductId) ?? PRODUCTS[0];
    const pricing = calculateCustomConfigPricing(config);
    const bodyColor =
      COLOR_SWATCHES.find((c) => c.id === config.bodyColorId)?.name ??
      config.bodyColorId;
    const lidColor =
      COLOR_SWATCHES.find((c) => c.id === config.lidColorId)?.name ??
      config.lidColorId;

    const summaryLines: string[] = [
      `Bodi ${bodyColor} · Tutup ${lidColor} (${config.finish})`
    ];
    if (config.hasSiliconeCover) {
      const scName =
        COLOR_SWATCHES.find((c) => c.id === config.siliconeColorId)?.name ??
        config.siliconeColorId;
      summaryLines.push(`+ Silicone Cover (${scName})`);
    }
    if (config.charm !== "none") {
      summaryLines.push(`+ Snap Charm (${config.charm})`);
    }
    if (config.hasStrap) {
      summaryLines.push(`+ Paracord Carry Strap`);
    }
    if (config.hasEngraving && config.engravingText.trim()) {
      summaryLines.push(
        `+ Grafir: "${config.engravingText.trim()}" (${config.engravingFont})`
      );
    }

    const extraWeight =
      (config.hasSiliconeCover ? 75 : 0) +
      (config.charm !== "none" ? 35 : 0) +
      (config.hasStrap ? 55 : 0);

    const newItem: CartItem = {
      cartItemId: `cust-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: "custom",
      productId: baseProduct.id,
      sku: `${baseProduct.sku}-CUSTOM`,
      name: `${baseProduct.name} (Custom Studio)`,
      unitPrice: pricing.total,
      quantity: 1,
      weightGrams: baseProduct.weightGrams + extraWeight,
      estimatedPrepDays:
        config.hasEngraving && config.engravingText.trim()
          ? "2–3 hari kerja (grafir laser)"
          : "1–2 hari kerja (perakitan warna)",
      customConfig: { ...config },
      summaryLines
    };

    setCart((prev) => [...prev, newItem]);
    if (openDrawer) setIsCartOpen(true);
  };

  const updateCartQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const loadPresetIntoCustomizer = (preset: Partial<CustomConfiguration>) => {
    setCustomizerDraft((prev) => ({
      ...prev,
      ...preset
    }));
  };

  const saveCustomDesign = (
    title: string,
    config: CustomConfiguration
  ): SavedDesign => {
    const pricing = calculateCustomConfigPricing(config);
    const design: SavedDesign = {
      id: `dsn-${Date.now().toString(36)}`,
      createdAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }),
      title,
      config: { ...config },
      totalPrice: pricing.total
    };
    setSavedDesigns((prev) => [design, ...prev].slice(0, 8));
    return design;
  };

  const addRegisteredProduct = (
    record: Omit<RegisteredProductRecord, "id" | "registeredAt">
  ) => {
    const fullRecord: RegisteredProductRecord = {
      ...record,
      id: `reg-${Date.now().toString(36)}`,
      registeredAt: new Date().toLocaleString("id-ID")
    };
    setRegisteredProducts((prev) => [fullRecord, ...prev]);
    return fullRecord;
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );
  const cartTotalWeightGrams = cart.reduce(
    (acc, item) => acc + item.weightGrams * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addStandardToCart,
        addCustomToCart,
        updateCartQuantity,
        removeCartItem,
        clearCart,
        cartCount,
        cartSubtotal,
        cartTotalWeightGrams,
        customizerDraft,
        setCustomizerDraft,
        loadPresetIntoCustomizer,
        calculateCustomPrice: calculateCustomConfigPricing,
        savedDesigns,
        saveCustomDesign,
        isRegisterModalOpen,
        setIsRegisterModalOpen,
        specModalProduct,
        setSpecModalProduct,
        registeredProducts,
        addRegisteredProduct,
        lastOrder,
        setLastOrder
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
