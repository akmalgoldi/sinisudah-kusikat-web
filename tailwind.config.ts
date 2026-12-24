import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        display: ["var(--font-caprasimo)", "Georgia", "serif"],
        retro: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      colors: {
        canvas: {
          cream: "#DBCC95",
          soft: "#E8DCB0",
          warm: "#D1BE80",
          paper: "#F4ECCB",
          white: "#F4ECCB",
        },
        editorial: {
          cream: "#DBCC95",
          card: "#E8DCB0",
          red: "#D12225",
          crimson: "#6E0F12",
          deep: "#3E0B0D",
          amber: "#E08B22",
          marigold: "#EB9326",
        },
        ink: "#6E0F12",
        brand: {
          red: "#D12225",
          "red-bright": "#D12225",
          "red-dark": "#6E0F12",
          "red-deep": "#3E0B0D",
          "red-tint": "#E8DCB0",
          amber: "#E08B22",
          marigold: "#EB9326",
        },
      },
      transitionTimingFunction: {
        "bounce-pop": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        "editorial-xs": "0 2px 8px -2px rgba(62, 11, 13, 0.12)",
        "editorial-sm": "0 4px 16px -4px rgba(62, 11, 13, 0.14)",
        editorial: "0 12px 32px -8px rgba(62, 11, 13, 0.16)",
        "editorial-lg": "0 20px 44px -12px rgba(62, 11, 13, 0.22)",
        "retro-xs": "2px 2px 0px #3E0B0D",
        "retro-sm": "3px 3px 0px #3E0B0D",
        retro: "4px 4px 0px #3E0B0D",
        "retro-lg": "6px 6px 0px #3E0B0D",
        stamp: "3px 3px 0px #3E0B0D",
      },
      borderWidth: {
        "1.5": "1.5px",
      },
      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "14px",
        lg: "18px",
      },
    },
  },
  plugins: [],
};

export default config;
