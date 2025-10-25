import type { Config } from "tailwindcss";
import customColors from "./src/style/colors";
import tailwindColor from "tailwindcss/colors";
import flowbite from "flowbite/plugin";

const customColor = customColors;
const colors = tailwindColor
const config: Config = {
  content: [
    "./index.html",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "node_modules/flowbite-react/lib/esm/**/*.js",
  ],
  theme: {
    colors: {
      ...customColor,
      primary: customColor.primary,
      amber: colors.amber,
      green: colors.green,
      blue: colors.blue,
      red: colors.red,
      cyan: colors.cyan,
    },
    extend: {},
  },
  plugins: [flowbite],
};

export default config;
