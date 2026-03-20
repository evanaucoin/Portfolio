import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F5F3",
        text: "#1A1A1A",
        muted: "#D1D1D1",
        dzd: "#DCEBFF",
        prism: "#E3DDF9",
        gaffer: "#DCF4E4",
        gladiator: "#F8E3C5"
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Helvetica Neue"',
          "Arial",
          "sans-serif"
        ],
        display: ["var(--font-playfair)", "serif"]
      },
      boxShadow: {
        soft: "0 24px 60px rgba(0, 0, 0, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

