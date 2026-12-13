export type EcosystemCategory =
  | "core"
  | "accessories"
  | "customization"
  | "collections";

export type PersonaId = "genz" | "millennials" | "professionals" | "parents";

export type BaseProductShape = "tumbler" | "bottle" | "lunchbox" | "storage";

export type SurfaceFinish = "matte" | "satin" | "frosted";

export type EngravingFontId = "modern" | "serif" | "script" | "mono";

export type CharmType = "none" | "star" | "leaf" | "coffee" | "wave" | "heart";

export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
  shadeHex: string;
  highlightHex: string;
  textOnColor: "light" | "dark";
}

export interface ProductSpec {
  material: string;
  dimensions: string;
  capacity: string;
  temperatureRange: string;
  complianceCode: string;
  careGuide: string[];
  replacementPartSku: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: EcosystemCategory;
  subCategory: string;
  price: number;
  originalPrice?: number;
  tagline: string;
  description: string;
  badge?: string;
  customizable: boolean;
  shape?: BaseProductShape;
  defaultBodyColor?: string;
  defaultLidColor?: string;
  weightGrams: number;
  personas: PersonaId[];
  specs: ProductSpec;
  utmSlug: string;
}

export interface CustomConfiguration {
  baseProductId: string;
  bodyColorId: string;
  lidColorId: string;
  finish: SurfaceFinish;
  hasSiliconeCover: boolean;
  siliconeColorId: string;
  charm: CharmType;
  hasStrap: boolean;
  strapColorId: string;
  hasEngraving: boolean;
  engravingText: string;
  engravingFont: EngravingFontId;
}

export interface CartItem {
  cartItemId: string;
  type: "standard" | "custom";
  productId: string;
  sku: string;
  name: string;
  unitPrice: number;
  quantity: number;
  weightGrams: number;
  estimatedPrepDays: string;
  customConfig?: CustomConfiguration;
  summaryLines?: string[];
}

export interface SavedDesign {
  id: string;
  createdAt: string;
  title: string;
  config: CustomConfiguration;
  totalPrice: number;
}

export interface ShippingRegion {
  id: string;
  province: string;
  city: string;
  baseRate: number;
  instantEligible: boolean;
}

export interface CourierOption {
  id: string;
  name: string;
  service: string;
  etaDays: string;
  multiplier: number;
  flatInstantFee?: number;
  badge?: string;
}

export type PaymentCategory = "qris" | "va" | "ewallet" | "card";

export interface PaymentMethod {
  id: string;
  category: PaymentCategory;
  name: string;
  code: string;
  description: string;
  fee: number;
}

export interface OrderRecord {
  orderNumber: string;
  trackingNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  shippingDiscount: number;
  paymentFee: number;
  total: number;
  courierName: string;
  courierEta: string;
  paymentMethodName: string;
  recipientName: string;
  whatsapp: string;
  email: string;
  address: string;
  cityLabel: string;
}
