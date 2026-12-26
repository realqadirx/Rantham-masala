import { Anek_Latin, Tiro_Devanagari_Hindi } from "next/font/google";
import EnquiryDrawer from "@/components/enquiry/EnquiryDrawer";
import { ArchDefs } from "@/components/common/Arch";
import JsonLd from "@/components/common/JsonLd";
import Toaster from "@/components/common/Toaster";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MobileMenu from "@/components/layout/MobileMenu";
import SearchOverlay from "@/components/layout/SearchOverlay";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { site } from "@/data/site";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import AppProviders from "@/providers/AppProviders";
import "./globals.css";

// Tiro sets the headings and the Hindi product names; Anek sets everything else.
const tiro = Tiro_Devanagari_Hindi({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-tiro",
  display: "swap",
});

const anek = Anek_Latin({
  subsets: ["latin"],
  variable: "--font-anek",
  display: "swap",
});

const { title, ...shared } = pageMetadata({ description: site.description });

export const metadata = {
  ...shared,
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Wholesale Indian Masalas and Spices`, template: `%s | ${site.name}` },
  alternates: {},
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#173b2b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${tiro.variable} ${anek.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 bg-forest px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <ArchDefs />
        <AppProviders>
          <aside
            aria-label="Trade enquiries"
            className="on-dark bg-forest px-5 py-2 text-center text-[0.95rem] leading-snug text-cream"
          >
            Wholesale and distributor enquiries welcome. Prices and supply terms on request.
          </aside>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <MobileMenu />
          <SearchOverlay />
          <EnquiryDrawer />
          <WhatsAppButton />
          <Toaster />
        </AppProviders>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
