import { Anton, Inter, Martian_Mono } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-martian-mono",
  display: "swap",
});

export { anton, inter, martianMono };
