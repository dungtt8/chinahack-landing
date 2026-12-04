import type { CSSProperties } from "react";
import { Be_Vietnam_Pro } from "next/font/google";

const font = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Root class + font variable for every block that uses the scoped landing stylesheet (.ch). */
export const chClass = `ch ${font.className}`;
export const chStyle = { "--font": font.style.fontFamily } as CSSProperties;
