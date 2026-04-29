import type { Config } from "tailwindcss";

/**
 * Tailwind CSS Configuration
 * Note: For Tailwind v4, tokens are primarily managed in CSS via @theme.
 * This file is maintained for compatibility and JS-based token access.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/styles/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          default: "var(--background-default)",
          secondary: "var(--background-secondary)",
          tertiary: "var(--background-tertiary)",
          brand: "var(--background-brand)",
          neutral: "var(--background-neutral)",
          positive: "var(--background-positive)",
          warning: "var(--background-warning)",
          danger: "var(--background-danger)",
          disabled: "var(--background-disabled)",
        },
        text: {
          default: "var(--text-default)",
          secondary: "var(--text-secondary)",
          tertiary: "var(--text-tertiary)",
          brand: "var(--text-brand)",
          neutral: "var(--text-neutral)",
          positive: "var(--text-positive)",
          warning: "var(--text-warning)",
          danger: "var(--text-danger)",
          disabled: "var(--text-disabled)",
        },
        border: {
          default: "var(--border-default)",
          secondary: "var(--border-secondary)",
          tertiary: "var(--border-tertiary)",
          brand: "var(--border-brand)",
          neutral: "var(--border-neutral)",
          positive: "var(--border-positive)",
          warning: "var(--border-warning)",
          danger: "var(--border-danger)",
        },
      },
      spacing: {
        100: "var(--spacing-100)",
        200: "var(--spacing-200)",
        300: "var(--spacing-300)",
        400: "var(--spacing-400)",
        600: "var(--spacing-600)",
        800: "var(--spacing-800)",
        1600: "var(--spacing-1600)",
        2400: "var(--spacing-2400)",
        4000: "var(--spacing-4000)",
      },
      borderRadius: {
        100: "var(--radius-100)",
        200: "var(--radius-200)",
        400: "var(--radius-400)",
        xl: "var(--radius-xl)",
        full: "var(--radius-full)",
      },
    },
  },
  plugins: [],
};

export default config;
