import React from "react";
import { PersonaId } from "../types/product";

interface PersonaVisualProps {
  personaId: PersonaId;
  imageUrl?: string;
}

export const PersonaVisual: React.FC<PersonaVisualProps> = ({
  personaId,
  imageUrl
}) => {
  if (personaId === "genz" && imageUrl) {
    return (
      <img
        src={imageUrl}
        alt="Gen Z Campus & Commute Tumbler Lifestyle"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
    );
  }

  if (personaId === "millennials") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#F3ECE0] via-[#FAF8F4] to-[#E7F0EC] flex items-center justify-center p-4">
        <svg viewBox="0 0 360 250" className="w-full h-full drop-shadow-md">
          {/* Terrazzo kitchen tabletop */}
          <rect x="0" y="165" width="360" height="85" fill="#E9E1D2" />
          <circle cx="48" cy="195" r="3" fill="#C4B69F" />
          <circle cx="110" cy="222" r="4" fill="#DF5A3C" opacity="0.45" />
          <circle cx="290" cy="198" r="3.5" fill="#67917D" opacity="0.55" />
          <circle cx="322" cy="230" r="2.5" fill="#13221E" opacity="0.3" />

          {/* Open ModuBento Meal Prep Box */}
          <g transform="translate(55, 65)">
            {/* Base Outer */}
            <rect x="0" y="34" width="210" height="122" rx="20" fill="#67917D" />
            <rect x="8" y="42" width="194" height="106" rx="14" fill="#FAF8F4" />
            {/* Movable Dividers */}
            <rect x="102" y="44" width="6" height="102" rx="3" fill="#67917D" />
            <rect x="106" y="92" width="94" height="6" rx="3" fill="#67917D" />
            {/* Left compartment: Healthy warm grain & greens */}
            <circle cx="52" cy="76" r="22" fill="#E5B44B" opacity="0.88" />
            <circle cx="62" cy="112" r="19" fill="#54826D" />
            <circle cx="42" cy="118" r="14" fill="#DF5A3C" opacity="0.9" />
            {/* Top-right: citrus & protein */}
            <rect x="120" y="52" width="68" height="30" rx="8" fill="#DF5A3C" opacity="0.85" />
            <circle cx="138" cy="67" r="7" fill="#FAF8F4" opacity="0.35" />
            {/* Bottom-right: airtight sauce cup */}
            <circle cx="154" cy="121" r="20" fill="#EAE2D3" stroke="#DF5A3C" strokeWidth="3" />
            <circle cx="154" cy="121" r="12" fill="#DF5A3C" />
          </g>

          {/* Stacked Lid & Wooden Cutlery */}
          <g transform="translate(215, 38) rotate(8)">
            <rect x="0" y="0" width="95" height="65" rx="12" fill="#EAE2D3" stroke="#C9BEA9" strokeWidth="2" />
            <rect x="34" y="-5" width="27" height="9" rx="4.5" fill="#DF5A3C" />
          </g>
          {/* Spoon silhouette */}
          <rect x="32" y="138" width="14" height="82" rx="7" transform="rotate(-18 32 138)" fill="#C69B6D" />
        </svg>
      </div>
    );
  }

  if (personaId === "professionals") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#EAE5DC] via-[#F7F4EE] to-[#DCE4E0] flex items-center justify-center p-4">
        <svg viewBox="0 0 360 250" className="w-full h-full drop-shadow-md">
          {/* Light Oak Desk Surface */}
          <rect x="0" y="158" width="360" height="92" fill="#DFC9AD" />
          <line x1="0" y1="158" x2="360" y2="158" stroke="#C7AC8B" strokeWidth="2" />

          {/* Minimalist Aluminum Laptop Edge */}
          <rect x="160" y="54" width="175" height="112" rx="10" fill="#2A3230" />
          <rect x="167" y="61" width="161" height="94" rx="5" fill="#F2EDE3" />
          <rect x="180" y="76" width="84" height="8" rx="4" fill="#13221E" opacity="0.2" />
          <rect x="180" y="92" width="128" height="6" rx="3" fill="#13221E" opacity="0.12" />
          <rect x="180" y="106" width="106" height="6" rx="3" fill="#13221E" opacity="0.12" />
          <rect x="148" y="164" width="196" height="8" rx="4" fill="#B5BCB9" />

          {/* Linen Notebook */}
          <rect x="26" y="148" width="112" height="58" rx="6" fill="#FAF8F4" stroke="#C9BEA9" strokeWidth="1.5" />
          <rect x="26" y="148" width="12" height="58" rx="3" fill="#2557D6" />

          {/* Sleek Forest Slate Tumbler on Desk */}
          <g transform="translate(88, 42)">
            <ellipse cx="40" cy="144" rx="32" ry="6" fill="#13221E" opacity="0.22" />
            <path d="M14 26 L66 26 L60 138 C59 143 52 146 40 146 C28 146 21 143 20 138 Z" fill="#1B342D" />
            <path d="M22 26 L34 26 L31 142 L22 140 Z" fill="#FFFFFF" opacity="0.12" />
            <rect x="13" y="21" width="54" height="6" rx="3" fill="#0F201B" />
            <path d="M12 12 C12 6 20 4 40 4 C60 4 68 6 68 12 L67 22 L13 22 Z" fill="#2B5FD9" />
            <text x="40" y="78" textAnchor="middle" fill="#FAF8F4" opacity="0.82" fontSize="7" fontFamily="'Instrument Serif', Georgia, serif" fontStyle="italic">
              Raka.P
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // Parents / Gen X: Smart Family Kitchen
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F4EFE6] via-[#FAF8F4] to-[#FCECE8] flex items-center justify-center p-4">
      <svg viewBox="0 0 360 250" className="w-full h-full drop-shadow-md">
        {/* Pantry Shelves */}
        <rect x="28" y="198" width="304" height="14" rx="4" fill="#C7AC8B" />
        <rect x="28" y="108" width="304" height="10" rx="4" fill="#D9C3A8" />

        {/* Large Stackable Airtight Container Left (Bottom Shelf) */}
        <g transform="translate(52, 126)">
          <rect x="0" y="14" width="112" height="58" rx="12" fill="#FAF8F4" stroke="#1B342D" strokeWidth="2.5" />
          <rect x="14" y="28" width="84" height="32" rx="6" fill="#E5B44B" opacity="0.45" />
          <rect x="-3" y="4" width="118" height="14" rx="6" fill="#1B342D" />
          <rect x="44" y="0" width="30" height="6" rx="3" fill="#67917D" />
        </g>

        {/* Medium Stacked Containers Right (Bottom Shelf) */}
        <g transform="translate(184, 122)">
          <rect x="0" y="14" width="122" height="62" rx="12" fill="#FAF8F4" stroke="#DF5A3C" strokeWidth="2.5" />
          <circle cx="38" cy="48" r="11" fill="#DF5A3C" opacity="0.7" />
          <circle cx="64" cy="46" r="12" fill="#54826D" opacity="0.8" />
          <circle cx="88" cy="50" r="10" fill="#E5B44B" opacity="0.85" />
          <rect x="-3" y="4" width="128" height="14" rx="6" fill="#DF5A3C" />
        </g>

        {/* Top Shelf CrispLock Pair */}
        <g transform="translate(74, 34)">
          <rect x="0" y="14" width="96" height="60" rx="12" fill="#FAF8F4" stroke="#67917D" strokeWidth="2.5" />
          <rect x="-2" y="4" width="100" height="13" rx="6" fill="#67917D" />
          <rect x="16" y="28" width="64" height="34" rx="6" fill="#67917D" opacity="0.18" />
        </g>
        <g transform="translate(192, 46)">
          <rect x="0" y="12" width="88" height="50" rx="10" fill="#FAF8F4" stroke="#1B342D" strokeWidth="2.5" />
          <rect x="-2" y="3" width="92" height="12" rx="5" fill="#E5B44B" />
          {/* BPOM Shield Badge */}
          <circle cx="44" cy="38" r="12" fill="#E7F0EC" />
          <path d="M39 38 L43 42 L50 34" fill="none" stroke="#1B342D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
};
