import {
  CustomConfiguration,
  PinId,
  PinSlotId,
  SleevePinsMap
} from "../types/product";

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })
    .format(amount)
    .replace(/\s/g, "");
}

export function buildMarketplaceUtmUrl(
  platform: "shopee" | "tokopedia" | "tiktokshop",
  campaign = "reentry_ecosystem_2026",
  content = "footer_omnichannel"
): string {
  const baseUrls: Record<typeof platform, string> = {
    shopee: "https://shopee.co.id/tupperwareindonesia.official",
    tokopedia: "https://www.tokopedia.com/tupperware-official",
    tiktokshop: "https://shop.tiktok.com/@tupperware.id"
  };

  const params = new URLSearchParams({
    utm_source: "tupperware_id_landing",
    utm_medium: "omnichannel_redirect",
    utm_campaign: campaign,
    utm_content: content
  });

  return `${baseUrls[platform]}?${params.toString()}`;
}

export function normalizeCustomConfig(
  raw: Partial<CustomConfiguration> | undefined | null,
  fallback: CustomConfiguration
): CustomConfiguration {
  if (!raw) return fallback;
  const sleeveStyle =
    raw.sleeveStyle ??
    (raw.hasSiliconeCover ? "perforated" : "none");
  const strapStyle =
    raw.strapStyle ?? (raw.hasStrap ? "woven" : "none");

  return {
    baseProductId: raw.baseProductId || fallback.baseProductId,
    bodyColorId: raw.bodyColorId || fallback.bodyColorId,
    lidColorId: raw.lidColorId || fallback.lidColorId,
    lidStyle: raw.lidStyle || fallback.lidStyle,
    finish: raw.finish || fallback.finish,
    hasSiliconeCover:
      typeof raw.hasSiliconeCover === "boolean"
        ? raw.hasSiliconeCover
        : sleeveStyle !== "none",
    sleeveStyle,
    siliconeColorId: raw.siliconeColorId || fallback.siliconeColorId,
    sleevePins: raw.sleevePins ?? fallback.sleevePins,
    charm: raw.charm ?? fallback.charm,
    hasStrap:
      typeof raw.hasStrap === "boolean"
        ? raw.hasStrap
        : strapStyle !== "none",
    strapStyle,
    strapColorId: raw.strapColorId || fallback.strapColorId,
    uvPattern: raw.uvPattern || fallback.uvPattern,
    hasEngraving:
      typeof raw.hasEngraving === "boolean"
        ? raw.hasEngraving
        : fallback.hasEngraving,
    engravingText: (raw.engravingText ?? fallback.engravingText).slice(0, 15),
    engravingFont: raw.engravingFont || fallback.engravingFont
  };
}

function encodePins(pins: SleevePinsMap): string {
  return (["slot-1", "slot-2", "slot-3", "slot-4"] as PinSlotId[])
    .map((slot) => (pins[slot] ? `${slot}:${pins[slot]}` : ""))
    .filter(Boolean)
    .join(",");
}

function decodePins(str: string | null, fallback: SleevePinsMap): SleevePinsMap {
  if (!str) return fallback;
  const out: SleevePinsMap = {};
  for (const part of str.split(",")) {
    const [slot, pin] = part.split(":");
    if (
      (slot === "slot-1" ||
        slot === "slot-2" ||
        slot === "slot-3" ||
        slot === "slot-4") &&
      pin
    ) {
      out[slot] = pin as PinId;
    }
  }
  return out;
}

export function encodeConfigToQuery(config: CustomConfiguration): string {
  const params = new URLSearchParams({
    base: config.baseProductId,
    body: config.bodyColorId,
    lid: config.lidColorId,
    lt: config.lidStyle,
    fin: config.finish,
    sc: config.hasSiliconeCover ? "1" : "0",
    slv: config.sleeveStyle,
    scc: config.siliconeColorId,
    pins: encodePins(config.sleevePins),
    ch: config.charm,
    st: config.hasStrap ? "1" : "0",
    sts: config.strapStyle,
    stc: config.strapColorId,
    uv: config.uvPattern,
    eng: config.hasEngraving ? "1" : "0",
    txt: config.engravingText,
    fnt: config.engravingFont
  });
  return params.toString();
}

export function decodeConfigFromQuery(
  search: string,
  fallback: CustomConfiguration
): CustomConfiguration {
  const params = new URLSearchParams(search);
  if (!params.get("base")) return fallback;

  const hasSc = params.get("sc") === "1";
  const hasSt = params.get("st") === "1";

  return normalizeCustomConfig(
    {
      baseProductId: params.get("base") || fallback.baseProductId,
      bodyColorId: params.get("body") || fallback.bodyColorId,
      lidColorId: params.get("lid") || fallback.lidColorId,
      lidStyle:
        (params.get("lt") as CustomConfiguration["lidStyle"]) ||
        fallback.lidStyle,
      finish:
        (params.get("fin") as CustomConfiguration["finish"]) || fallback.finish,
      hasSiliconeCover: hasSc,
      sleeveStyle:
        (params.get("slv") as CustomConfiguration["sleeveStyle"]) ||
        (hasSc ? "perforated" : "none"),
      siliconeColorId: params.get("scc") || fallback.siliconeColorId,
      sleevePins: params.has("pins")
        ? decodePins(params.get("pins"), {})
        : fallback.sleevePins,
      charm: (params.get("ch") as CustomConfiguration["charm"]) || "none",
      hasStrap: hasSt,
      strapStyle:
        (params.get("sts") as CustomConfiguration["strapStyle"]) ||
        (hasSt ? "woven" : "none"),
      strapColorId: params.get("stc") || fallback.strapColorId,
      uvPattern:
        (params.get("uv") as CustomConfiguration["uvPattern"]) || "none",
      hasEngraving: params.get("eng") === "1",
      engravingText: (params.get("txt") || "").slice(0, 15),
      engravingFont:
        (params.get("fnt") as CustomConfiguration["engravingFont"]) ||
        fallback.engravingFont
    },
    fallback
  );
}
