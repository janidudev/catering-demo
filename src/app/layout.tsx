import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { DishDetailModal } from "@/components/food/DishDetailModal";
import { PlannerModalHost } from "@/components/planner/PlannerModalHost";
import { ScrollProgressIndicator } from "@/components/animation/ScrollProgressIndicator";
import { Footer } from "@/components/layout/Footer";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { siteConfig } from "@/data/site-config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ceylontable.co.uk"),
  title: siteConfig.meta.seoTitle,
  description: siteConfig.meta.seoDescription,
  robots: siteConfig.meta.noindex
    ? {
        index: false,
        follow: false,
        nocache: true,
      }
    : undefined,
  openGraph: {
    title: siteConfig.meta.seoTitle,
    description: siteConfig.meta.seoDescription,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/assets/brand/og-preview.svg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brand.name} — ${siteConfig.brand.market}`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${spaceGrotesk.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-[#101110] font-body text-[#F7F6F2] antialiased selection:bg-[#C6F36B] selection:text-[#101110]">
        <EnquiryProvider>
          <Navbar />
          <MobileDrawer />
          <ScrollProgressIndicator />
          {children}
          <DishDetailModal />
          <PlannerModalHost />
          <Footer />
        </EnquiryProvider>
      </body>
    </html>
  );
}
