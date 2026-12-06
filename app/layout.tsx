import type { Metadata } from "next";
import { Funnel_Display, Geist_Mono, Inter } from "next/font/google";
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import "./globals.css";

// Body text. Inter, as on imperialmilestone.com, which this type pairing is
// modelled on.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for headings: Funnel Display, set light and tightly tracked.
const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
  weight: "variable",
});

export const metadata: Metadata = {
  title: "Abdus Salam — Full-Stack Developer",
  description:
    "Full-stack developer in New Delhi. I design, build and launch fast, production-ready websites and web apps for businesses — from first sketch to domain, hosting and SEO.",
  openGraph: {
    title: "Abdus Salam — Full-Stack Developer",
    description:
      "Websites and web apps for businesses, designed, built and launched end to end.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${funnelDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
