import type { ColorVariant, ColorWeight } from "./type";

const colors: Record<ColorVariant, Record<ColorWeight, string>> = {
  primary: {
    600: "#01959F",
    500: "#F3FBFC",
    400: "#4DB5BC",
    300: "#01777F",
    200: "#01595F",
    100: "#01959F",
  },
  secondary: {
    600: "#FBC037",
    500: "#FFFCF5",
    400: "#FEEABC",
    300: "#F8A92F",
    200: "#FA9810",
    100: "#FBC037",
  },
  error: {
    600: "#E01428",
    500: "#FFF9FA",
    400: "#F5B1B7",
    300: "#BC1121",
    200: "#700A14",
    100: "#E01428",
  },
  warning: {
    600: "#CA7336",
    500: "#FCF7F3",
    400: "#FEB17B",
    300: "#B1652F",
    200: "#985628",
    100: "#CA7336",
  },
  success: {
    600: "#43936C",
    500: "#F7F7F7",
    400: "#B8DBCA",
    300: "#367A59",
    200: "#20573D",
    100: "#731912",
  },
  neutral: {
    600: "#68686F",
    500: "#919196",
    400: "#BABABD",
    300: "#E2E2E4",
    200: "#F7F7F7",
    100: "#FFFFFF",
  }
};

export default colors;