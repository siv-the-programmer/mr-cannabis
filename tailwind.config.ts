import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F6F5F0",
        surface: "#FFFFFF",
        ink: "#141412",
        charcoal: "#161613",
        line: "#E3E0D4",
        muted: "#6F7369",
        brass: "#8A6D3B",
        brass2: "#C9A86A",
      },
      fontFamily: {
        display: ["'Inter Tight'", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,20,18,.05), 0 16px 40px rgba(20,20,18,.10)",
        soft: "0 1px 2px rgba(20,20,18,.06)",
      },
    },
  },
  plugins: [],
};
export default config;
