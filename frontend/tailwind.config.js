/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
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
        "text-muted": "#6B625C",
        muted: "#6B625C",
        border: "#E4DBD1",
        error: "#D3412F",
        primary: {
          DEFAULT: "#6F574C",
          hover: "#5A443A",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#8A6F63",
          foreground: "#FFFFFF",
        },
      },
      fontFamily: {
        arabic: ["var(--font-noto-arabic)", "'Noto Sans Arabic'", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        sans: ["var(--font-dm-sans)", "'DM Sans'", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
        pill: "9999px",
        full: "9999px",
      },
      fontSize: {
        display: ["48px", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        h1: ["36px", { lineHeight: "1.25" }],
        h2: ["28px", { lineHeight: "1.3" }],
        h3: ["22px", { lineHeight: "1.35" }],
        body: ["16px", { lineHeight: "1.6" }],
        small: ["14px", { lineHeight: "1.5" }],
        caption: ["12px", { lineHeight: "1.4" }],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(111, 87, 76, 0.06)",
        card: "0 6px 24px -4px rgba(111, 87, 76, 0.08)",
        floating: "0 12px 32px -4px rgba(111, 87, 76, 0.12)",
      },
    },
  },
  plugins: [],
};
