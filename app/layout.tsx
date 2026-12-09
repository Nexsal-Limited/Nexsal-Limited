import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { CriticalStyles } from "@/components/critical-styles";
import { StyleRuntime } from "@/components/style-runtime";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { globalStyles as s } from "@/utilities/styles/theme.style";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

const siteUrl = "https://nexsal.org";
const siteDescription =
  "NexSal Limited builds practical digital products, including MerchantCore for business operations and ThesisFlow for academic research and writing.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NexSal Limited | Digital Products for Business and Research",
    template: "%s | NexSal Limited",
  },
  description: siteDescription,
  applicationName: "NexSal",
  keywords: [
    "NexSal",
    "NexSal Limited",
    "NexSal Sierra Leone",
    "MerchantCore",
    "ThesisFlow",
    "business operations software",
    "academic research software",
    "Sierra Leone technology company",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "NexSal Limited",
    title: "NexSal Limited | Digital Products for Business and Research",
    description: siteDescription,
    locale: "en_SL",
    images: [
      {
        url: "/nexsal-logo.png",
        alt: "NexSal Limited logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexSal Limited | Digital Products for Business and Research",
    description: siteDescription,
    images: [
      {
        url: "/nexsal-logo.png",
        alt: "NexSal Limited logo",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "${siteUrl}/#organization",
      name: "NexSal Limited",
      alternateName: "NexSal",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: "${siteUrl}/nexsal-logo.png",
      },
      description: siteDescription,
      email: "hello@nexsal.org",
    },
    {
      "@type": "WebSite",
      "@id": "${siteUrl}/#website",
      url: siteUrl,
      name: "NexSal Limited",
      publisher: {
        "@id": "${siteUrl}/#organization",
      },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <head>
        <CriticalStyles />
        <meta name="google-site-verification" content="prd9y-pFtDKw-g-Yvs-NKu73J8Pr2FfV99zPSiV65_s" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={s.classes.body}>
        <StyleRuntime />
        <a className={s.classes.skipLink} href="#main-content">Skip to content</a>
        <div className={s.classes.appShell}>
          <Header />
          <main id="main-content" className={s.classes.main}>{children}</main>
          <Footer />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  );
}
