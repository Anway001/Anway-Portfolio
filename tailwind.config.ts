import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#080d18",
          900: "#0b111d",
          850: "#101827",
          800: "#141d2e",
          700: "#1c283c",
          600: "#283750",
        },
        paper: "#e8eef4",
        muted: "#93a4b8",
        faint: "#697b90",
        accent: {
          DEFAULT: "#6ea8fe",
          strong: "#4f8ef7",
          soft: "#9fc2ff",
        },
        line: "rgba(148,176,206,0.14)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
        serif: ["var(--font-instrument)", "Georgia", "serif"],
      },
      maxWidth: { shell: "110rem" },
    },
  },
  plugins: [],
};

export default config;
