import type { Metadata } from "next";
import { Arimo, Cormorant_Garamond, Gilda_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["700"],
});

const gilda = Gilda_Display({
  variable: "--font-gilda",
  subsets: ["latin"],
  weight: ["400"],
});

const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Marzavas & Son Jewelers | Lorain, OH",
    template: "%s | Marzavas & Son Jewelers",
  },
  description:
    "Family owned jewelers in Lorain, Ohio since 1957. Custom jewelry design, engagement rings, wedding bands, jewelry repair and watch service.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${gilda.variable} ${arimo.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
