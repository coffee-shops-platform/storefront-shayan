/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./src/app/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        /* Self-hosted via next/font (layout.tsx) — vars carry the real family */
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Lato", "sans-serif"],
        /* Legacy cursive kept for any remaining references */
        cursive: ["var(--font-serif)", "Playfair Display", "serif"],
        cursive2: ["var(--font-sans)", "Lato", "sans-serif"],
      },
      colors: {
        /* ── Modern Organic Brand Palette ── */
        espresso: "#2C1810",        /* Deep brown – headings, hero bg */
        caramel: "#8B4513",         /* Mid brown – primary brand */
        latte: "#D2A679",           /* Warm amber – secondary accent */
        cream: "#FDF8F0",           /* Off-white – light bg */
        sage: "#7A8C6E",            /* Sage green – accent */
        parchment: "#F5ECD7",       /* Card bg light */
        /* Dark mode variants */
        "espresso-dark": "#1A0F0A",
        "caramel-dark": "#A0522D",
        "latte-dark": "#C4956A",
        "sage-dark": "#8FA882",
        /* Legacy colors kept so nothing breaks */
        primary: "#8B4513",
        secondary: "#4a1e1b",
        brandDark: "#2C1810",
        dark: "#1e1e1e",
        light: "#FDF8F0",
      },
      backgroundImage: {
        "espresso-gradient": "linear-gradient(135deg, #2C1810 0%, #4a1e1b 50%, #2C1810 100%)",
        "caramel-gradient": "linear-gradient(135deg, #8B4513 0%, #D2A679 100%)",
        "cream-gradient": "linear-gradient(180deg, #FDF8F0 0%, #F5ECD7 100%)",
        "sage-gradient": "linear-gradient(135deg, #7A8C6E 0%, #8FA882 100%)",
        "hero-radial": "radial-gradient(ellipse at 70% 50%, rgba(139,69,19,0.3) 0%, transparent 60%)",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "3rem",
        },
      },
      animation: {
        "spin-slow": "spin 40s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(139,69,19,0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(139,69,19,0.6)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "glass": "0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)",
        "card-light": "0 4px 24px rgba(44,24,16,0.08), 0 1px 3px rgba(44,24,16,0.06)",
        "card-hover": "0 20px 60px rgba(44,24,16,0.15), 0 8px 20px rgba(44,24,16,0.1)",
        "caramel": "0 8px 32px rgba(139,69,19,0.35)",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

export default config;
