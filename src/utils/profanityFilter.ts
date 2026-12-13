// Filter kata kasar (Bahasa Indonesia & English) untuk fitur Name Engraving (FR-02)
const BLOCKED_TERMS = [
  "anjing",
  "babi",
  "bangsat",
  "bajingan",
  "brengsek",
  "goblok",
  "tolol",
  "bego",
  "kampret",
  "kontol",
  "memek",
  "jembut",
  "ngentot",
  "pepek",
  "perek",
  "pelacur",
  "sundal",
  "lonte",
  "asu",
  "jancok",
  "jancuk",
  "cuk",
  "tai",
  "taik",
  "keparat",
  "setan",
  "iblis",
  "sialan",
  "fuck",
  "shit",
  "bitch",
  "asshole",
  "bastard",
  "cunt",
  "dick",
  "pussy",
  "whore",
  "slut",
  "nigger",
  "faggot"
];

export const MAX_ENGRAVING_LENGTH = 15;

export interface EngravingValidationResult {
  isValid: boolean;
  error: string | null;
  length: number;
  flaggedTerm?: string;
}

export function validateEngravingText(raw: string): EngravingValidationResult {
  const trimmed = raw.trim();
  const length = raw.length;

  if (length > MAX_ENGRAVING_LENGTH) {
    return {
      isValid: false,
      error: `Maksimal ${MAX_ENGRAVING_LENGTH} karakter (saat ini ${length} karakter).`,
      length
    };
  }

  if (trimmed.length > 0 && !/^[a-zA-Z0-9\s.\-&♥★!]+$/.test(trimmed)) {
    return {
      isValid: false,
      error: "Gunakan huruf, angka, spasi, atau simbol dasar (. - & ! ★ ♥).",
      length
    };
  }

  // Normalize leet-speak and punctuation for profanity detection
  const normalized = trimmed
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/1/g, "i")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/[^a-z\s]/g, "");

  const compact = normalized.replace(/\s+/g, "");

  for (const term of BLOCKED_TERMS) {
    const wordRegex = new RegExp(`\\b${term}\\b`, "i");
    if (wordRegex.test(normalized) || (term.length >= 4 && compact.includes(term))) {
      return {
        isValid: false,
        error: "Teks mengandung kata yang tidak sesuai pedoman komunitas kami. Mohon ganti teks grafir Anda.",
        length,
        flaggedTerm: term
      };
    }
  }

  return {
    isValid: true,
    error: null,
    length
  };
}
