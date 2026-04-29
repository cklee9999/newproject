/**
 * Design Tokens
 * 
 * primitives: Raw values (colors, sizes, etc.)
 * semantic: Purpose-based tokens mapped to primitives
 */

export const primitives = {
  white: "#ffffff",
  black: "#000000",
  gray: {
    50: "#f5f5f5",
    100: "#e6e6e6",
    200: "#d9d9d9",
    300: "#b3b3b3",
    400: "#767676",
    500: "#5a5a5a",
    600: "#434343",
    700: "#2c2c2c",
    800: "#1e1e1e",
    900: "#000000",
  },
  blue: {
    500: "#0088ff",
  },
  green: {
    100: "#ebffee",
    200: "#cff7d3",
    300: "#aff4c6",
    500: "#14ae5c",
    600: "#009951",
    700: "#02542d",
    800: "#024023",
  },
  yellow: {
    100: "#fffbeb",
    200: "#fff1c2",
    500: "#e8b931",
    600: "#e5a000",
    700: "#bf6a02",
    800: "#975102",
    900: "#682d03",
    1000: "#522504",
    1100: "#401b01",
  },
  red: {
    100: "#fee9e7",
    200: "#fdd3d0",
    300: "#fcb3ad",
    500: "#ec221f",
    600: "#c00f0c",
    700: "#900b09",
  },
};

export const semantic = {
  color: {
    background: {
      default: primitives.white,
      secondary: primitives.gray[50],
      tertiary: primitives.gray[200],
      brand: primitives.gray[700],
      brandHover: primitives.gray[800],
      neutral: primitives.gray[500],
      neutralHover: primitives.gray[600],
      neutralSecondary: primitives.gray[200],
      neutralTertiary: primitives.gray[100],
      positive: primitives.green[500],
      positiveHover: primitives.green[600],
      warning: primitives.yellow[500],
      warningHover: primitives.yellow[600],
      danger: primitives.red[500],
      dangerHover: primitives.red[600],
      disabled: primitives.gray[200],
    },
    text: {
      default: primitives.gray[800],
      secondary: primitives.gray[400],
      tertiary: primitives.gray[300],
      brand: primitives.gray[700],
      brandInverse: primitives.white,
      neutral: primitives.gray[700],
      positive: primitives.green[700],
      warning: primitives.yellow[1000],
      danger: primitives.red[700],
      disabled: primitives.gray[300],
      inverse: primitives.white,
    },
    border: {
      default: primitives.gray[200],
      secondary: primitives.gray[400],
      tertiary: primitives.gray[700],
      brand: primitives.gray[700],
      neutral: primitives.gray[700],
      neutralSecondary: primitives.gray[400],
      neutralTertiary: primitives.gray[300],
      positive: primitives.green[700],
      warning: primitives.yellow[1000],
      danger: primitives.red[700],
    },
    icon: {
      default: primitives.gray[800],
      secondary: primitives.gray[400],
      tertiary: primitives.gray[300],
      brand: primitives.gray[700],
      neutral: primitives.gray[700],
      positive: primitives.green[700],
      warning: primitives.yellow[1000],
      danger: primitives.red[700],
    },
  },
  spacing: {
    100: "4px",
    200: "8px",
    300: "12px",
    400: "16px",
    600: "24px",
    800: "32px",
    1000: "40px",
    1200: "48px",
    1600: "64px",
    2400: "96px",
    4000: "160px",
  },
  radius: {
    100: "4px",
    200: "8px",
    400: "16px",
    xl: "24px",
    full: "9999px",
  },
};

export type Tokens = typeof semantic;
export type Primitives = typeof primitives;
