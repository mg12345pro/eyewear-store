import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Primary purple accent
          accent: "#7c3aed",
          "accent-light": "#8b5cf6",
          // Deep background
          deep: "#0d0a14",
          bg: "#0a0a0a",
          // Surface / card backgrounds
          surface: "#13101c",
          "surface-2": "#1a1626",
          // Text
          "text-primary": "#f5f5f5",
          "text-muted": "#a1a1aa",
          // Borders
          border: "rgba(255,255,255,0.10)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
