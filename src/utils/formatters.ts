import { CustomConfiguration } from "../types/product";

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

export function encodeConfigToQuery(config: CustomConfiguration): string {
  const params = new URLSearchParams({
    base: config.baseProductId,
    body: config.bodyColorId,
    lid: config.lidColorId,
    fin: config.finish,
    sc: config.hasSiliconeCover ? "1" : "0",
    scc: config.siliconeColorId,
    ch: config.charm,
    st: config.hasStrap ? "1" : "0",
    stc: config.strapColorId,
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

  return {
    baseProductId: params.get("base") || fallback.baseProductId,
    bodyColorId: params.get("body") || fallback.bodyColorId,
    lidColorId: params.get("lid") || fallback.lidColorId,
    finish: (params.get("fin") as CustomConfiguration["finish"]) || fallback.finish,
    hasSiliconeCover: params.get("sc") === "1",
    siliconeColorId: params.get("scc") || fallback.siliconeColorId,
    charm: (params.get("ch") as CustomConfiguration["charm"]) || fallback.charm,
    hasStrap: params.get("st") === "1",
    strapColorId: params.get("stc") || fallback.strapColorId,
    hasEngraving: params.get("eng") === "1",
    engravingText: (params.get("txt") || "").slice(0, 15),
    engravingFont:
      (params.get("fnt") as CustomConfiguration["engravingFont"]) ||
      fallback.engravingFont
  };
}
