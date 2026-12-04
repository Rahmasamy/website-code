/**
 * DAFA Design System Standards
 * Arabic-first (RTL) • Mobile-first • Noto Sans Arabic + DM Sans
 */

export const DESIGN_SYSTEM = {
  colors: {
    cream: "#F7F3EE",
    white: "#FFFFFF",
    sage: {
      DEFAULT: "#B8C4B5",
      light: "#E6EBE4",
      dark: "#5C6B59",
    },
    rose: {
      DEFAULT: "#D9B6B1",
      light: "#F3E6E3",
    },
    taupe: {
      DEFAULT: "#8A6F63",
      dark: "#6F574C",
    },
    charcoal: "#333333",
    textMuted: "#6B625C",
    border: "#E4DBD1",
    error: "#D3412F",
  },
  typography: {
    fontArabic: "var(--font-noto-arabic), Noto Sans Arabic, sans-serif",
    fontEnglish: "var(--font-dm-sans), DM Sans, sans-serif",
    sizes: {
      display: "48px",
      h1: "36px",
      h2: "28px",
      h3: "22px",
      body: "16px",
      small: "14px",
      caption: "12px",
    },
  },
  radius: {
    sm: "8px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    "2xl": "24px",
    pill: "9999px",
  },
  spacing: {
    4: "4px",
    8: "8px",
    12: "12px",
    16: "16px",
    24: "24px",
    32: "32px",
    48: "48px",
    64: "64px",
    96: "96px",
  },
  contrastRatios: {
    charcoalOnCream: "11.4:1",
    whiteOnTaupeDark: "6.7:1",
    mutedOnCream: "5.4:1",
  },
} as const;
