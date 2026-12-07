import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#101A13",
        pine: "#16241A",
        charcoal: "#111411",
        emerald2: "#315D3C",
        moss: "#3E7350",
        sage: "#A5CE8B",
        sagelight: "#D8EBC9",
        cream: "#F4F5EF",
        muted2: "#858D84",
        line: "#263328",
        gold: "#C9A86A",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["Inter", "Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 50px rgba(0,0,0,.35)",
        soft: "0 10px 30px rgba(0,0,0,.25)",
      },
    },
  },
  plugins: [],
};
export default config;
