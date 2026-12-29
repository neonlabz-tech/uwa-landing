import type { Metadata } from "next";
import { Noto_Sans_Tamil, Cinzel, Poppins, Nunito, Playfair_Display } from "next/font/google";
import LangProvider from "@/components/LangProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CornerButtons from "@/components/CornerButtons";
import ChatBot from "@/components/ChatBot";
import "./globals.css";

const tamil = Noto_Sans_Tamil({ subsets: ["tamil", "latin"], variable: "--font-tamil", weight: ["400", "500", "700", "800"] });
const poppins = Poppins({ subsets: ["latin"], variable: "--font-poppins", weight: ["500", "600", "700"] });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", weight: ["400", "500", "600", "700"] });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-pf", weight: ["500", "700", "800"] });
const display = Cinzel({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700"] });

export const metadata: Metadata = {
  title: {
    default: "முத்தமிழ் பண்பாட்டுக் கழகம் | Muthamil Panpaattuk Kazhagam - UWU",
    template: "%s | முத்தமிழ் பண்பாட்டுக் கழகம்",
  },
  description: "Tamil cultural society of Uva Wellassa University - முத்தமிழ் பண்பாட்டுக் கழகம்.",
  icons: { icon: "/logo.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ta" className={`${tamil.variable} ${display.variable} ${poppins.variable} ${nunito.variable} ${playfair.variable}`}>
      <body><LangProvider><ScrollProgress /><Navbar /><main>{children}</main><Footer /><CornerButtons /><ChatBot /></LangProvider></body>
    </html>
  );
}
