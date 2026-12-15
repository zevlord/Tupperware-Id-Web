export type EcosystemCategory =
  | "core"
  | "accessories"
  | "customization"
  | "collections";

export type PersonaId = "genz" | "millennials" | "professionals" | "parents";

export type BaseProductShape = "tumbler" | "bottle" | "lunchbox" | "storage";

export type LidStyle = "straw" | "direct" | "dual";

export type SleeveStyle = "none" | "perforated";

export type StrapStyle = "none" | "woven" | "beaded" | "tag";

export type UvPatternId =
  | "none"
  | "wave"
  | "floral"
  | "botanical"
  | "checker";

export type SurfaceFinish = "matte" | "satin" | "frosted";

export type EngravingFontId = "modern" | "serif" | "script" | "mono";

export type CharmType = "none" | "star" | "leaf" | "coffee" | "wave" | "heart";

export type PinId =
  | "daisy"
  | "bear"
  | "mountain"
  | "star"
  | "coffee"
  | "leaf"
  | "cat"
  | "bunny"
  | "cloud"
  | "heart"
  | "bow"
  | "camera"
  | "planet"
  | "tree";

export type PinSlotId = "slot-1" | "slot-2" | "slot-3" | "slot-4";

export type SleevePinsMap = Partial<Record<PinSlotId, PinId>>;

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
  imageUrl: string;
  customizable: boolean;
  shape?: BaseProductShape;
  defaultBodyColor?: string;
  defaultLidColor?: string;
  defaultLidStyle?: LidStyle;
  weightGrams: number;
  personas: PersonaId[];
  specs: ProductSpec;
  utmSlug: string;
}

export interface CustomConfiguration {
  baseProductId: string;
  bodyColorId: string;
  lidColorId: string;
  lidStyle: LidStyle;
  finish: SurfaceFinish;
  hasSiliconeCover: boolean;
  sleeveStyle: SleeveStyle;
  siliconeColorId: string;
  sleevePins: SleevePinsMap;
  charm: CharmType;
  hasStrap: boolean;
  strapStyle: StrapStyle;
  strapColorId: string;
  uvPattern: UvPatternId;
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
  imageUrl?: string;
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
