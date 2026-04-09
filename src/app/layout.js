import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import SmoothScroll from "@/components/SmoothScroll";

// ... keep fonts ...
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Rosabae Beauté | The Science of Calm. The Spirit of the Rose.",
  description:
    "India's first Molecular Phytology skincare brand. Bio-intelligent formulations designed for the Indian urban ecosystem — restoring skin and emotional equilibrium.",
  keywords:
    "luxury skincare, molecular phytology, rose PDRN, Indian skincare, anti-acne, sunscreen SPF 60, serum, Rosabae",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <SmoothScroll>
          <Navbar />
          <div className="navbar-spacer" />
          <ScrollReveal />
          <div id="page-content" className="grain">
            <main>{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
