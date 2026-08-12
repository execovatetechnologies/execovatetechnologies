import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { SPLASH_GATE } from "@/lib/splash";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/navigation/header";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { SplashToNavbarTransition } from "@/components/splash/splash-to-navbar-transition";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

/** Single weight, italic only — used exclusively for headline accents. */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "digital transformation",
    "SAP consulting",
    "Oracle consulting",
    "ERP implementation",
    "enterprise software",
    "AI automation",
    "DevOps",
    "cloud infrastructure",
    "custom SaaS development",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Icons live in /public because the manifest references them by path too.
  // The .ico carries 16/32/48 frames for legacy clients and Google's crawler,
  // which still prefers a root favicon.ico.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  formatDetection: { telephone: true, address: false, email: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The splash gate marks the document before hydration, which React would
      // otherwise report as a mismatched attribute on <html>.
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        {/* Decides before first paint whether the splash plays — see
            src/lib/splash.ts. It has to be inline and blocking: anything later
            would paint the page first. */}
        <script dangerouslySetInnerHTML={{ __html: SPLASH_GATE }} />

        {/* Scroll reveals hide their targets in CSS, so if scripting is
            unavailable the hidden state has to be undone. */}
        <noscript>
          <style>{`[data-animate],[data-animate]>*,[data-schematic] [data-node],[data-schematic] [data-draw]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col bg-canvas">
        <a
          href="#main"
          className="sr-only-focusable fixed top-4 left-4 z-100 rounded-full bg-steel-950 px-5 py-3 text-sm font-medium text-white"
        >
          Skip to content
        </a>

        <SmoothScroll>
          <ScrollReveal />
          {/* Inside the provider so it can borrow the scroll lock, and above the
              header so the overlay's stacking context is never nested. */}
          <SplashToNavbarTransition />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScroll>

        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
