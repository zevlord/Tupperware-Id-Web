import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COLOR_SWATCHES } from "../data/catalog";
import { BaseProductShape, CustomConfiguration } from "../types/product";

interface ProductVisualProps {
  config: CustomConfiguration;
  shapeOverride?: BaseProductShape;
  size?: "sm" | "md" | "lg";
  explodedProgress?: number; // 0 = assembled, 1 = exploded layers for scroll storytelling
  className?: string;
}

const CHARM_SVG_PATH: Record<string, string> = {
  star: "M12 2.5 L14.8 8.3 L21.2 9.2 L16.5 13.7 L17.6 20 L12 16.9 L6.4 20 L7.5 13.7 L2.8 9.2 L9.2 8.3 Z",
  leaf: "M19 4C11 4 5 9 5 17C5 18.5 5.4 19.5 6 20C14 20 19 14 19 4ZM7.5 17.5C9.5 14 12.5 11.5 16 9.5",
  coffee: "M6 9H16V14.5C16 17.3 13.8 19.5 11 19.5C8.2 19.5 6 17.3 6 14.5V9ZM16 10.5H17.8C19 10.5 19.8 11.3 19.8 12.5C19.8 13.7 19 14.5 17.8 14.5H16",
  wave: "M3 13C5.5 9.5 8.5 9.5 11 13C13.5 16.5 16.5 16.5 19 13C20 11.6 21 11 22 11",
  heart: "M12 20.3L10.6 19C5.4 14.3 2 11.2 2 7.5C2 4.4 4.4 2 7.5 2C9.2 2 10.9 2.8 12 4.1C13.1 2.8 14.8 2 16.5 2C19.6 2 22 4.4 22 7.5C22 11.2 18.6 14.3 13.4 19L12 20.3Z"
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  config,
  shapeOverride,
  size = "lg",
  explodedProgress = 0,
  className = ""
}) => {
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
    COLOR_SWATCHES.find((c) => c.id === config.bodyColorId) ?? COLOR_SWATCHES[0];
  const lidSwatch =
    COLOR_SWATCHES.find((c) => c.id === config.lidColorId) ?? COLOR_SWATCHES[1];
  const siliconeSwatch =
    COLOR_SWATCHES.find((c) => c.id === config.siliconeColorId) ?? COLOR_SWATCHES[2];
  const strapSwatch =
    COLOR_SWATCHES.find((c) => c.id === config.strapColorId) ?? COLOR_SWATCHES[3];

  const engravingColor =
    bodySwatch.textOnColor === "light"
      ? "rgba(250, 248, 244, 0.88)"
      : "rgba(19, 34, 30, 0.78)";

  const finishOpacity =
    config.finish === "satin" ? 0.42 : config.finish === "frosted" ? 0.25 : 0.16;

  const fontStyleClass =
    config.engravingFont === "serif"
      ? "Georgia, serif"
      : config.engravingFont === "script"
      ? "'Instrument Serif', Georgia, serif"
      : config.engravingFont === "mono"
      ? "'JetBrains Mono', monospace"
      : "'Bricolage Grotesque', sans-serif";

  const sizeClass =
    size === "sm"
      ? "w-24 h-28"
      : size === "md"
      ? "w-56 h-64"
      : "w-full max-w-[340px] h-[360px]";

  const lidOffsetY = -explodedProgress * 44;
  const siliconeOffsetY = explodedProgress * 22;
  const charmOffsetX = explodedProgress * 28;
  const uid = React.useId().replace(/:/g, "");

  return (
    <div className={`relative flex items-center justify-center select-none ${sizeClass} ${className}`}>
      <svg
        viewBox="0 0 320 360"
        className="w-full h-full overflow-visible drop-shadow-[0_24px_32px_rgba(19,34,30,0.16)]"
        role="img"
        aria-label={`Pratinjau ${shape} kustom warna ${bodySwatch.name}`}
      >
        <defs>
          {/* Body Cylindrical Shading */}
          <linearGradient id={`bodyGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={bodySwatch.shadeHex} />
            <stop offset="28%" stopColor={bodySwatch.highlightHex} />
            <stop offset="55%" stopColor={bodySwatch.hex} />
            <stop offset="88%" stopColor={bodySwatch.shadeHex} />
            <stop offset="100%" stopColor={bodySwatch.hex} />
          </linearGradient>

          {/* Lid Shading */}
          <linearGradient id={`lidGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={lidSwatch.shadeHex} />
            <stop offset="32%" stopColor={lidSwatch.highlightHex} />
            <stop offset="65%" stopColor={lidSwatch.hex} />
            <stop offset="100%" stopColor={lidSwatch.shadeHex} />
          </linearGradient>

          {/* Silicone Sleeve Shading */}
          <linearGradient id={`siliconeGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={siliconeSwatch.shadeHex} />
            <stop offset="30%" stopColor={siliconeSwatch.highlightHex} />
            <stop offset="62%" stopColor={siliconeSwatch.hex} />
            <stop offset="100%" stopColor={siliconeSwatch.shadeHex} />
          </linearGradient>

          {/* Satin/Frosted Specular Highlight */}
          <linearGradient id={`specular-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity={finishOpacity} />
            <stop offset="36%" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Ground shadow */}
          <radialGradient id={`floorShadow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#13221E" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#13221E" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#13221E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="160" cy="332" rx={shape === "lunchbox" || shape === "storage" ? "118" : "74"} ry="14" fill={`url(#floorShadow-${uid})`} />

        {(shape === "tumbler" || shape === "bottle") && (
          <g>
            {/* WOVEN PARACORD STRAP (Behind/Side of Neck) */}
            <AnimatePresence>
              {config.hasStrap && (
                <motion.g
                  initial={{ opacity: 0, x: -16, scale: 0.9 }}
                  animate={{ opacity: 1, x: -explodedProgress * 18, scale: 1 }}
                  exit={{ opacity: 0, x: -16, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                >
                  {/* Neck ring */}
                  <rect
                    x={shape === "bottle" ? "115" : "103"}
                    y={shape === "bottle" ? "96" : "86"}
                    width={shape === "bottle" ? "90" : "114"}
                    height="10"
                    rx="5"
                    fill={strapSwatch.hex}
                    stroke={strapSwatch.shadeHex}
                    strokeWidth="1.5"
                  />
                  {/* Woven Loop Hanging Left */}
                  <path
                    d={
                      shape === "bottle"
                        ? "M115 101 C80 112 66 155 76 196 C82 216 99 216 101 196 C103 170 96 134 115 104"
                        : "M103 91 C68 104 54 148 64 194 C70 214 88 214 91 192 C93 166 86 128 103 94"
                    }
                    fill="none"
                    stroke={strapSwatch.hex}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d={
                      shape === "bottle"
                        ? "M115 101 C80 112 66 155 76 196 C82 216 99 216 101 196 C103 170 96 134 115 104"
                        : "M103 91 C68 104 54 148 64 194 C70 214 88 214 91 192 C93 166 86 128 103 94"
                    }
                    fill="none"
                    stroke={strapSwatch.highlightHex}
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />
                  {/* Alloy Clasp */}
                  <circle
                    cx={shape === "bottle" ? "113" : "101"}
                    cy={shape === "bottle" ? "101" : "91"}
                    r="6"
                    fill="#D4D8D6"
                    stroke="#7D8582"
                    strokeWidth="1.5"
                  />
                </motion.g>
              )}
            </AnimatePresence>

            {/* MAIN BODY */}
            <motion.g
              layout
              transition={{ duration: 0.35 }}
            >
              {shape === "tumbler" ? (
                <>
                  {/* Tapered Insulated Tumbler Silhouette */}
                  <path
                    d="M104 92 L216 92 L206 306 C205 316 196 322 184 322 L136 322 C124 322 115 316 114 306 Z"
                    fill={`url(#bodyGrad-${uid})`}
                  />
                  {/* Specular overlay */}
                  <path
                    d="M104 92 L216 92 L206 306 C205 316 196 322 184 322 L136 322 C124 322 115 316 114 306 Z"
                    fill={`url(#specular-${uid})`}
                  />
                  {/* Frosted texture speckle / rim */}
                  <ellipse cx="160" cy="92" rx="56" ry="7" fill={bodySwatch.shadeHex} opacity="0.35" />
                  {/* Subtle Brand Stamp Near Bottom */}
                  <text
                    x="160"
                    y="296"
                    textAnchor="middle"
                    fill={engravingColor}
                    opacity="0.45"
                    fontSize="8"
                    fontFamily="'JetBrains Mono', monospace"
                    letterSpacing="2"
                  >
                    TUPPERWARE·ID
                  </text>
                </>
              ) : (
                <>
                  {/* Ergonomic EcoFlow Bottle Silhouette */}
                  <path
                    d="M124 88 L196 88 L206 122 C210 132 212 145 212 162 L208 304 C207 315 198 322 186 322 L134 322 C122 322 113 315 112 304 L108 162 C108 145 110 132 114 122 Z"
                    fill={`url(#bodyGrad-${uid})`}
                  />
                  <path
                    d="M124 88 L196 88 L206 122 C210 132 212 145 212 162 L208 304 C207 315 198 322 186 322 L134 322 C122 322 113 315 112 304 L108 162 C108 145 110 132 114 122 Z"
                    fill={`url(#specular-${uid})`}
                  />
                  {/* Grip contour line */}
                  <path d="M111 168 Q160 175 209 168" fill="none" stroke={bodySwatch.shadeHex} strokeOpacity="0.25" strokeWidth="2" />
                  <text
                    x="160"
                    y="296"
                    textAnchor="middle"
                    fill={engravingColor}
                    opacity="0.45"
                    fontSize="8"
                    fontFamily="'JetBrains Mono', monospace"
                    letterSpacing="2"
                  >
                    ECOFLOW·750ML
                  </text>
                </>
              )}
            </motion.g>

            {/* SILICONE COVER (SNAP-ON) */}
            <AnimatePresence>
              {config.hasSiliconeCover && (
                <motion.g
                  initial={{ opacity: 0, y: 36, scale: 0.94 }}
                  animate={{ opacity: 1, y: siliconeOffsetY, scale: 1 }}
                  exit={{ opacity: 0, y: 36, scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                >
                  <path
                    d={
                      shape === "tumbler"
                        ? "M108 205 Q160 212 212 205 L207 308 C206 318 197 324 184 324 L136 324 C123 324 114 318 113 308 Z"
                        : "M108 212 Q160 219 212 212 L209 306 C208 317 199 324 186 324 L134 324 C121 324 112 317 111 306 Z"
                    }
                    fill={`url(#siliconeGrad-${uid})`}
                  />
                  {/* Tactile Ribs */}
                  {[226, 240, 254, 268, 282, 296].map((ribY) => (
                    <path
                      key={ribY}
                      d={`M114 ${ribY} Q160 ${ribY + 6} 206 ${ribY}`}
                      fill="none"
                      stroke={siliconeSwatch.shadeHex}
                      strokeOpacity="0.35"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  ))}
                </motion.g>
              )}
            </AnimatePresence>

            {/* LASER ENGRAVING TEXT */}
            {config.hasEngraving && config.engravingText.trim() && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                <text
                  x="160"
                  y={shape === "tumbler" ? "158" : "154"}
                  textAnchor="middle"
                  fill={engravingColor}
                  fontSize={config.engravingText.length > 11 ? "12" : "14.5"}
                  fontWeight="700"
                  style={{
                    fontFamily: fontStyleClass,
                    fontStyle:
                      config.engravingFont === "serif" ||
                      config.engravingFont === "script"
                        ? "italic"
                        : "normal",
                    letterSpacing:
                      config.engravingFont === "mono" ? "0.18em" : "0.06em"
                  }}
                >
                  {config.engravingText}
                </text>
                {/* subtle laser micro-line under engraving */}
                <line
                  x1="132"
                  y1={shape === "tumbler" ? "166" : "162"}
                  x2="188"
                  y2={shape === "tumbler" ? "166" : "162"}
                  stroke={engravingColor}
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
              </motion.g>
            )}

            {/* LID ASSEMBLY */}
            <motion.g
              animate={{ y: lidOffsetY }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              {shape === "tumbler" ? (
                <>
                  {/* Silicone Gasket Ring */}
                  <rect x="103" y="84" width="114" height="8" rx="4" fill="#2A312F" opacity="0.85" />
                  {/* Main Lid */}
                  <path
                    d="M100 66 C100 56 112 52 160 52 C208 52 220 56 220 66 L218 86 L102 86 Z"
                    fill={`url(#lidGrad-${uid})`}
                  />
                  {/* Sip Slide Cap */}
                  <rect x="136" y="45" width="48" height="10" rx="5" fill={lidSwatch.shadeHex} />
                  <ellipse cx="160" cy="60" rx="56" ry="5" fill={lidSwatch.highlightHex} opacity="0.4" />
                </>
              ) : (
                <>
                  {/* Bottle Cap & Flip Loop */}
                  <path
                    d="M142 36 C142 26 178 26 178 36 L178 54 L142 54 Z"
                    fill="none"
                    stroke={lidSwatch.shadeHex}
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <rect x="122" y="52" width="76" height="36" rx="10" fill={`url(#lidGrad-${uid})`} />
                  <rect x="120" y="82" width="80" height="7" rx="3.5" fill={lidSwatch.shadeHex} />
                </>
              )}
            </motion.g>

            {/* DECORATIVE SNAP-ON CHARM */}
            <AnimatePresence>
              {config.charm !== "none" && (
                <motion.g
                  initial={{ opacity: 0, scale: 0.4, y: -12 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: charmOffsetX,
                    y: lidOffsetY * 0.4
                  }}
                  exit={{ opacity: 0, scale: 0.4 }}
                  transition={{ type: "spring", stiffness: 420, damping: 18 }}
                >
                  {/* Metal Ring & Chain */}
                  <circle
                    cx={shape === "bottle" ? "204" : "218"}
                    cy={shape === "bottle" ? "96" : "88"}
                    r="6"
                    fill="none"
                    stroke="#D9B767"
                    strokeWidth="2.5"
                  />
                  <line
                    x1={shape === "bottle" ? "208" : "222"}
                    y1={shape === "bottle" ? "101" : "93"}
                    x2={shape === "bottle" ? "226" : "238"}
                    y2={shape === "bottle" ? "130" : "124"}
                    stroke="#D9B767"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Enamel Charm Disc */}
                  <g
                    transform={`translate(${shape === "bottle" ? 210 : 222}, ${
                      shape === "bottle" ? 126 : 120
                    })`}
                  >
                    <circle cx="18" cy="18" r="19" fill="#FAF8F4" stroke="#D9B767" strokeWidth="2.5" />
                    <circle cx="18" cy="18" r="15" fill={lidSwatch.hex} opacity="0.16" />
                    <g transform="translate(6,6)">
                      <path
                        d={CHARM_SVG_PATH[config.charm] || CHARM_SVG_PATH.star}
                        fill={config.charm === "wave" || config.charm === "leaf" ? "none" : lidSwatch.hex}
                        stroke={lidSwatch.hex}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </g>
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        )}

        {(shape === "lunchbox" || shape === "storage") && (
          <g>
            {/* MAIN CONTAINER BODY */}
            <motion.g layout>
              <rect
                x="44"
                y={shape === "storage" ? "132" : "158"}
                width="232"
                height={shape === "storage" ? "168" : "136"}
                rx="28"
                fill={`url(#bodyGrad-${uid})`}
              />
              <rect
                x="44"
                y={shape === "storage" ? "132" : "158"}
                width="232"
                height={shape === "storage" ? "168" : "136"}
                rx="28"
                fill={`url(#specular-${uid})`}
              />

              {/* Clear Measurement Window for Storage */}
              {shape === "storage" && (
                <g opacity="0.88">
                  <rect x="68" y="170" width="184" height="96" rx="14" fill="#FAF8F4" fillOpacity="0.28" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
                  <line x1="78" y1="194" x2="92" y2="194" stroke={engravingColor} strokeOpacity="0.5" strokeWidth="1.5" />
                  <line x1="78" y1="216" x2="96" y2="216" stroke={engravingColor} strokeOpacity="0.5" strokeWidth="1.5" />
                  <line x1="78" y1="238" x2="92" y2="238" stroke={engravingColor} strokeOpacity="0.5" strokeWidth="1.5" />
                </g>
              )}

              {/* ModuBento Divider Indicator */}
              {shape === "lunchbox" && (
                <g opacity="0.25">
                  <line x1="160" y1="176" x2="160" y2="276" stroke={bodySwatch.shadeHex} strokeWidth="2" strokeDasharray="5 5" />
                </g>
              )}
            </motion.g>

            {/* SILICONE WRAP BAND */}
            <AnimatePresence>
              {config.hasSiliconeCover && (
                <motion.g
                  initial={{ opacity: 0, scaleX: 0.9 }}
                  animate={{ opacity: 1, scaleX: 1, y: siliconeOffsetY * 0.6 }}
                  exit={{ opacity: 0, scaleX: 0.9 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                >
                  <rect
                    x="41"
                    y={shape === "storage" ? "244" : "232"}
                    width="238"
                    height="36"
                    rx="12"
                    fill={`url(#siliconeGrad-${uid})`}
                  />
                  <line x1="56" y1={shape === "storage" ? "256" : "244"} x2="264" y2={shape === "storage" ? "256" : "244"} stroke={siliconeSwatch.shadeHex} strokeOpacity="0.3" strokeWidth="2" />
                  <line x1="56" y1={shape === "storage" ? "268" : "256"} x2="264" y2={shape === "storage" ? "268" : "256"} stroke={siliconeSwatch.shadeHex} strokeOpacity="0.3" strokeWidth="2" />
                </motion.g>
              )}
            </AnimatePresence>

            {/* LASER ENGRAVING ON FRONT PLAQUE */}
            {config.hasEngraving && config.engravingText.trim() && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <rect
                  x="88"
                  y={shape === "storage" ? "196" : "186"}
                  width="144"
                  height="34"
                  rx="8"
                  fill={bodySwatch.shadeHex}
                  fillOpacity="0.18"
                />
                <text
                  x="160"
                  y={shape === "storage" ? "218" : "208"}
                  textAnchor="middle"
                  fill={engravingColor}
                  fontSize={config.engravingText.length > 11 ? "12" : "14"}
                  fontWeight="700"
                  style={{
                    fontFamily: fontStyleClass,
                    fontStyle:
                      config.engravingFont === "serif" ||
                      config.engravingFont === "script"
                        ? "italic"
                        : "normal",
                    letterSpacing:
                      config.engravingFont === "mono" ? "0.16em" : "0.05em"
                  }}
                >
                  {config.engravingText}
                </text>
              </motion.g>
            )}

            {/* CARRY STRAP / ELASTIC BAND */}
            <AnimatePresence>
              {config.hasStrap && (
                <motion.g
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                >
                  <rect
                    x="220"
                    y={shape === "storage" ? "124" : "144"}
                    width="18"
                    height={shape === "storage" ? "180" : "154"}
                    rx="6"
                    fill={strapSwatch.hex}
                    opacity="0.92"
                  />
                  <rect
                    x="225"
                    y={shape === "storage" ? "124" : "144"}
                    width="8"
                    height={shape === "storage" ? "180" : "154"}
                    fill={strapSwatch.highlightHex}
                    opacity="0.3"
                  />
                </motion.g>
              )}
            </AnimatePresence>

            {/* AIRTIGHT LID */}
            <motion.g
              animate={{ y: lidOffsetY }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <rect
                x="38"
                y={shape === "storage" ? "112" : "136"}
                width="244"
                height="32"
                rx="14"
                fill={`url(#lidGrad-${uid})`}
              />
              {/* Steam Valve / Airtight Tab */}
              <rect
                x="138"
                y={shape === "storage" ? "106" : "130"}
                width="44"
                height="10"
                rx="5"
                fill={lidSwatch.shadeHex}
              />
              {/* Side Lock Clips */}
              <rect x="34" y={shape === "storage" ? "124" : "148"} width="12" height="24" rx="5" fill={lidSwatch.shadeHex} />
              <rect x="274" y={shape === "storage" ? "124" : "148"} width="12" height="24" rx="5" fill={lidSwatch.shadeHex} />
            </motion.g>

            {/* SNAP CHARM ON SIDE CLIP */}
            <AnimatePresence>
              {config.charm !== "none" && (
                <motion.g
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1, x: charmOffsetX * 0.6 }}
                  exit={{ opacity: 0, scale: 0.4 }}
                  transition={{ type: "spring", stiffness: 420, damping: 18 }}
                  transform={`translate(258, ${shape === "storage" ? 158 : 180})`}
                >
                  <circle cx="18" cy="18" r="18" fill="#FAF8F4" stroke="#D9B767" strokeWidth="2.5" />
                  <g transform="translate(6,6)">
                    <path
                      d={CHARM_SVG_PATH[config.charm] || CHARM_SVG_PATH.star}
                      fill={config.charm === "wave" || config.charm === "leaf" ? "none" : lidSwatch.hex}
                      stroke={lidSwatch.hex}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        )}
      </svg>
    </div>
  );
};
