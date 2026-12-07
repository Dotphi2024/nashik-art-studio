import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Prata } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const prata = Prata({
  variable: "--font-prata",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Nashik Art Foundation",
  description:
    "Nashik Art Foundation — Art Promotion, Art Conservation, and Art Education.",
  icons: {
    icon: "https://nashikartfoundation.com/demo/assets/img/7a492d626c3a338a541fb586ea1ab0e9.jpg",
    apple:
      "https://nashikartfoundation.com/demo/assets/images/favicon/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#141e3c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-US"
      className={`${jakarta.variable} ${playfair.variable} ${prata.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f9f5ec] text-[#12182b] selection:bg-[#d94e34] selection:text-white">
        {children}
      </body>
    </html>
  );
}
