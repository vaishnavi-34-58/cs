import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        orange: "#F98F33",
        coral: "#F05E47",
        rose: "#E73B50",
        magenta: "#D21D61",
        purple: "#950B6D",
        coralInk: "#B8291A",
        navy: "#080B2E",
        navy2: "#25294D",
        muted: "#52577A",
        line: "#E2E5F0",
        soft: "#F5F6FA",
        warm: "#FFF7F2",
      },
      fontFamily: {
        sans: [
          "var(--font-plus-jakarta-sans)",
          "Plus Jakarta Sans Variable",
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        heading: [
          "var(--font-plus-jakarta-sans)",
          "Plus Jakarta Sans Variable",
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        serif: [
          "var(--font-plus-jakarta-sans)",
          "Plus Jakarta Sans Variable",
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        bodoni: [
          "var(--font-plus-jakarta-sans)",
          "Plus Jakarta Sans Variable",
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      backgroundImage: {
        swift:
          "linear-gradient(120deg, #F98F33 0%, #F05E47 30%, #E73B50 55%, #D21D61 78%, #950B6D 100%)",
        "swift-cta":
          "linear-gradient(120deg, #C83526 0%, #D21D61 55%, #950B6D 100%)",
        "navy-fade":
          "linear-gradient(100deg, #080B2E 0%, rgba(8,11,46,0.88) 44%, rgba(8,11,46,0.28) 100%)",
      },
      fontSize: {
        display: ["clamp(2.5rem, 4.6vw, 4.125rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(2.1rem, 3.6vw, 3.25rem)", { lineHeight: "1.10", letterSpacing: "-0.015em" }],
        "section-title": ["clamp(1.75rem, 2.8vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
      },
      maxWidth: {
        shell: "1246px",
        prose: "68ch",
      },
      boxShadow: {
        card: "0 1px 2px rgba(8, 11, 46, 0.04), 0 8px 24px -12px rgba(8, 11, 46, 0.08)",
        elevated:
          "0 4px 12px rgba(8, 11, 46, 0.06), 0 20px 44px -16px rgba(8, 11, 46, 0.14)",
        header: "0 1px 0 rgba(8, 11, 46, 0.06), 0 10px 30px -22px rgba(8, 11, 46, 0.4)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
