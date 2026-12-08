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
        background: "var(--paper)",
        foreground: "var(--ink)",
        primary: "var(--forest)",
        "primary-dark": "var(--forest-dark)",
        secondary: "var(--paper-deep)",
        accent: "var(--gold)",
      },
      fontFamily: {
        sans: ["var(--sans)"],
        display: ["var(--serif)"],
      },
    },
  },
  plugins: [],
};
export default config;
