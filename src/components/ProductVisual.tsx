import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  COLOR_SWATCHES,
  DEFAULT_CUSTOM_CONFIG,
  PIN_OPTIONS,
  PIN_SLOTS
} from "../data/catalog";
import {
  BaseProductShape,
  ColorSwatch,
  CustomConfiguration,
  PinSlotId
} from "../types/product";
import { normalizeCustomConfig } from "../utils/formatters";

interface ProductVisualProps {
  config: CustomConfiguration;
  shapeOverride?: BaseProductShape;
  size?: "sm" | "md" | "lg";
  activePinSlot?: PinSlotId;
  onPinSlotClick?: (slot: PinSlotId) => void;
  className?: string;
}

const BASE_URL = import.meta.env.BASE_URL;
const STUDIO_PATH = `${BASE_URL}images/products/studio`;

interface TintMaskProps {
  swatch: ColorSwatch;
  maskUrl: string;
}

function getSwatchOpacity(swatch: ColorSwatch): number {
  if (swatch.id === "cream") return 0.22;
  if (swatch.id === "butter") return 0.88;
  return 0.92;
}

const TintMask: React.FC<TintMaskProps> = ({ swatch, maskUrl }) => {
  const maskStyle: React.CSSProperties = {
    backgroundColor: swatch.hex,
    opacity: getSwatchOpacity(swatch),
    mixBlendMode: "multiply",
    maskImage: `url(${maskUrl})`,
    WebkitMaskImage: `url(${maskUrl})`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center"
  };

  return <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={maskStyle} />;
};

const FinishMask: React.FC<{ finish: CustomConfiguration["finish"]; maskUrl: string }> = ({
  finish,
  maskUrl
}) => {
  if (finish === "matte") return null;

  const isSatin = finish === "satin";
  const style: React.CSSProperties = {
    background: isSatin
      ? "linear-gradient(105deg, transparent 18%, rgba(255,255,255,0.42) 34%, rgba(255,255,255,0.08) 48%, transparent 72%)"
      : "linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(250,248,244,0.08) 100%)",
    mixBlendMode: isSatin ? "soft-light" : "screen",
    opacity: isSatin ? 0.85 : 0.45,
    maskImage: `url(${maskUrl})`,
    WebkitMaskImage: `url(${maskUrl})`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center"
  };

  return <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={style} />;
};

const UvPatternMask: React.FC<{
  pattern: CustomConfiguration["uvPattern"];
  maskUrl: string;
}> = ({ pattern, maskUrl }) => {
  if (!pattern || pattern === "none") return null;
  const patternUrl = `${STUDIO_PATH}/uv-${pattern}.png`;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        maskImage: `url(${maskUrl})`,
        WebkitMaskImage: `url(${maskUrl})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center"
      }}
    >
      <img
        src={patternUrl}
        alt=""
        className="w-full h-full object-contain opacity-90 mix-blend-normal"
        draggable={false}
      />
    </div>
  );
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  config: rawConfig,
  shapeOverride,
  size = "lg",
  activePinSlot,
  onPinSlotClick,
  className = ""
}) => {
  const config = normalizeCustomConfig(rawConfig, DEFAULT_CUSTOM_CONFIG);

  const shape: BaseProductShape =
    shapeOverride ??
    (config.baseProductId.includes("lunchbox")
      ? "lunchbox"
      : config.baseProductId.includes("bottle")
      ? "bottle"
      : config.baseProductId.includes("storage")
      ? "storage"
      : "tumbler");

  const bodySwatch =
    COLOR_SWATCHES.find((c) => c.id === config.bodyColorId) ?? COLOR_SWATCHES[2];
  const lidSwatch =
    COLOR_SWATCHES.find((c) => c.id === config.lidColorId) ?? COLOR_SWATCHES[0];
  const siliconeSwatch =
    COLOR_SWATCHES.find((c) => c.id === config.siliconeColorId) ?? COLOR_SWATCHES[2];
  const strapSwatch =
    COLOR_SWATCHES.find((c) => c.id === config.strapColorId) ?? COLOR_SWATCHES[3];

  const isDrinkware = shape === "tumbler" || shape === "bottle";
  const showSleeve =
    isDrinkware &&
    config.hasSiliconeCover &&
    config.sleeveStyle === "perforated";
  const showStrap =
    isDrinkware && config.hasStrap && config.strapStyle !== "none";

  const sizeClass =
    size === "sm"
      ? "w-24 h-24"
      : size === "md"
      ? "w-56 h-56"
      : "w-full max-w-[360px] aspect-square";

  const fontClass =
    config.engravingFont === "serif"
      ? "font-serif-accent italic"
      : config.engravingFont === "script"
      ? "font-serif italic tracking-wider"
      : config.engravingFont === "mono"
      ? "font-mono tracking-[0.18em] uppercase"
      : "font-display font-bold tracking-wide";

  const engravingTone =
    bodySwatch.textOnColor === "light"
      ? "text-white/85 drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]"
      : "text-forest/75";

  const engravingText = config.engravingText.trim();

  // Compute asset URLs
  const prefix = shape === "bottle" ? "bottle" : "tumbler";
  const bodyImg = `${STUDIO_PATH}/${prefix}-body.png`;
  const bodyMask = `${STUDIO_PATH}/${prefix}-body-mask.png`;
  const lidImg = `${STUDIO_PATH}/${prefix}-lid-${config.lidStyle}.png`;
  const lidMask = `${STUDIO_PATH}/${prefix}-lid-${config.lidStyle}-mask.png`;
  const sleeveImg = `${STUDIO_PATH}/${prefix}-sleeve-perforated.png`;
  const sleeveMask = `${STUDIO_PATH}/${prefix}-sleeve-mask.png`;
  const strapFilePrefix =
    shape === "bottle" ? `bottle-strap-${config.strapStyle}` : `strap-${config.strapStyle}`;
  const strapImg = `${STUDIO_PATH}/${strapFilePrefix}.png`;
  const strapMask = `${STUDIO_PATH}/${strapFilePrefix}-mask.png`;

  return (
    <div
      role="img"
      aria-label={`Pratinjau foto ${shape} kustom warna ${bodySwatch.name}`}
      className={`relative flex items-center justify-center select-none ${sizeClass} ${className}`}
    >
      {/* Subtle studio floor contact shadow */}
      <div
        aria-hidden="true"
        className="absolute bottom-[7%] left-1/2 -translate-x-1/2 w-[54%] h-[5%] rounded-full bg-forest/20 blur-md pointer-events-none"
      />

      {isDrinkware ? (
        <div className="relative w-full h-full">
          {/* LAYER 1: STRAP (Behind Neck Edge) */}
          <AnimatePresence>
            {showStrap && (
              <motion.div
                key={config.strapStyle}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 isolate pointer-events-none"
              >
                <img
                  src={strapImg}
                  alt=""
                  className="w-full h-full object-contain drop-shadow-[0_8px_12px_rgba(19,34,30,0.16)]"
                  draggable={false}
                />
                {!(config.strapStyle === "beaded" && strapSwatch.id === "sage") && (
                  <TintMask swatch={strapSwatch} maskUrl={strapMask} />
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* LAYER 2: MAIN BOTTLE / TUMBLER BODY */}
          <div className="absolute inset-0 isolate pointer-events-none">
            <img
              src={bodyImg}
              alt={`${shape} body`}
              className="w-full h-full object-contain drop-shadow-[0_18px_22px_rgba(19,34,30,0.14)]"
              draggable={false}
            />
            <TintMask swatch={bodySwatch} maskUrl={bodyMask} />
            <UvPatternMask pattern={config.uvPattern} maskUrl={bodyMask} />
            <FinishMask finish={config.finish} maskUrl={bodyMask} />
          </div>

          {/* LAYER 3: MODULAR LID (Straw / Direct / 2-in-1 Dual) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${prefix}-${config.lidStyle}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 isolate pointer-events-none"
            >
              <img
                src={lidImg}
                alt={`Tutup ${config.lidStyle}`}
                className="w-full h-full object-contain"
                draggable={false}
              />
              <TintMask swatch={lidSwatch} maskUrl={lidMask} />
            </motion.div>
          </AnimatePresence>

          {/* LAYER 4: PERFORATED SILICONE SLEEVE */}
          <AnimatePresence>
            {showSleeve && (
              <motion.div
                key="perforated-sleeve"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.22 }}
                className="absolute inset-0 isolate pointer-events-none"
              >
                <img
                  src={sleeveImg}
                  alt="Cover silikon berlubang"
                  className="w-full h-full object-contain"
                  draggable={false}
                />
                <TintMask swatch={siliconeSwatch} maskUrl={sleeveMask} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* LAYER 5: INTERACTIVE PIN SLOTS ON PERFORATED SLEEVE */}
          {showSleeve &&
            PIN_SLOTS.map((slot) => {
              const assignedPinId = config.sleevePins?.[slot.id];
              const pinInfo = assignedPinId
                ? PIN_OPTIONS.find((p) => p.id === assignedPinId)
                : undefined;
              const isSelectedSlot = activePinSlot === slot.id;
              const interactive = Boolean(onPinSlotClick);

              if (!pinInfo && !interactive) return null;

              const pinSizeClass =
                size === "sm"
                  ? "w-[11%] h-[11%]"
                  : size === "md"
                  ? "w-[10%] h-[10%]"
                  : "w-[9%] h-[9%]";

              return (
                <div
                  key={slot.id}
                  style={{
                    left: `${slot.leftPct}%`,
                    top: `${slot.topPct}%`
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 ${pinSizeClass}`}
                >
                  {interactive ? (
                    <button
                      type="button"
                      onClick={() => onPinSlotClick?.(slot.id)}
                      title={`${slot.label}${pinInfo ? `: ${pinInfo.label}` : " (klik untuk pasang pin)"}`}
                      className={`w-full h-full rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                        isSelectedSlot
                          ? "ring-2 ring-terracotta ring-offset-1 scale-110 bg-white/30"
                          : pinInfo
                          ? "hover:scale-110"
                          : "border border-dashed border-forest/45 bg-white/25 hover:bg-white/55"
                      }`}
                    >
                      {pinInfo ? (
                        <img
                          src={`${BASE_URL}${pinInfo.imagePath}`}
                          alt={pinInfo.label}
                          className="w-full h-full object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.32)]"
                          draggable={false}
                        />
                      ) : (
                        <span className="text-[9px] font-bold text-forest leading-none">
                          +
                        </span>
                      )}
                    </button>
                  ) : (
                    pinInfo && (
                      <motion.img
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        src={`${BASE_URL}${pinInfo.imagePath}`}
                        alt={pinInfo.label}
                        className="w-full h-full object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.32)] pointer-events-none"
                        draggable={false}
                      />
                    )
                  )}
                </div>
              );
            })}

          {/* LAYER 6: LASER NAME ENGRAVING OVERLAY */}
          {config.hasEngraving && engravingText && size !== "sm" && (
            <div
              aria-hidden="true"
              style={{ top: showSleeve ? "43.5%" : "48%" }}
              className="absolute inset-x-0 flex justify-center pointer-events-none z-10"
            >
              <span
                className={`${fontClass} ${engravingTone} ${
                  size === "md" ? "text-[10px]" : "text-xs sm:text-sm"
                } px-2 text-center select-none`}
              >
                {engravingText}
              </span>
            </div>
          )}
        </div>
      ) : (
        /* LUNCHBOX OR STACKABLE STORAGE */
        <div className="relative w-full h-full">
          <div className="relative w-full h-full isolate pointer-events-none">
            <img
              src={`${STUDIO_PATH}/${shape}-full.png`}
              alt={`${shape} custom studio`}
              className="w-full h-full object-contain drop-shadow-[0_18px_22px_rgba(19,34,30,0.14)]"
              draggable={false}
            />
            <TintMask
              swatch={bodySwatch}
              maskUrl={`${STUDIO_PATH}/${shape}-body-mask.png`}
            />
            <TintMask
              swatch={lidSwatch}
              maskUrl={`${STUDIO_PATH}/${shape}-lid-mask.png`}
            />
            <UvPatternMask
              pattern={config.uvPattern}
              maskUrl={
                shape === "lunchbox"
                  ? `${STUDIO_PATH}/lunchbox-lid-mask.png`
                  : `${STUDIO_PATH}/storage-body-mask.png`
              }
            />
            <FinishMask
              finish={config.finish}
              maskUrl={`${STUDIO_PATH}/${shape}-body-mask.png`}
            />
          </div>

          {config.hasEngraving && engravingText && size !== "sm" && (
            <div
              aria-hidden="true"
              style={{
                top: shape === "lunchbox" ? "51%" : "68%"
              }}
              className="absolute inset-x-0 flex justify-center pointer-events-none z-10"
            >
              <span
                className={`${fontClass} ${engravingTone} ${
                  size === "md" ? "text-[10px]" : "text-xs sm:text-sm"
                } px-2 text-center select-none`}
              >
                {engravingText}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
