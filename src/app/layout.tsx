import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://calcdial.com"),
  title: {
    default: "CalcDial — High-Accuracy Seller Fee & Profit Calculators",
    template: "%s | CalcDial",
  },
  description:
    "Free seller fee & profit calculators for Etsy, Shopify, TikTok Shop, and POD. Client-side math verified for 2026 platform fee schedules.",
  keywords: [
    "etsy fee calculator",
    "shopify profit calculator",
    "tiktok shop fee calculator",
    "print on demand margin calculator",
    "stripe vs paypal fees",
  ],
  authors: [{ name: "CalcDial Editorial Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://calcdial.com/",
    siteName: "CalcDial",
    title: "CalcDial — High-Accuracy Seller Fee & Profit Calculators",
    description:
      "Instant, client-side seller profit and platform fee calculators updated for 2026 platform fee schedules.",
    images: [
      {
        url: "/og/calcdial-og.png",
        width: 1200,
        height: 630,
        alt: "CalcDial — Seller Fee & Profit Calculators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CalcDial — Seller Fee & Profit Calculators",
    description: "Calculate Etsy, Shopify, and TikTok Shop fees with 100% precision.",
    images: ["/og/calcdial-og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/favicon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "p:domain_verify": "ea321d2ff2fa1c3b671c40dcc36b977b",
    "impact-site-verification": "ddf313c6-85a9-4b3e-a57f-d597caae095a",
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-VHNNXPTG88";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-TL8KG9ZG";
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "zgp4pbvmi1";
const AD_NETWORK = process.env.NEXT_PUBLIC_AD_NETWORK || "adsense";
const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_ID;
const GROW_SITE_ID =
  process.env.NEXT_PUBLIC_GROW_SITE_ID ||
  "U2l0ZToyYWJiNWQxYS1hMzcyLTQ3NTUtODQ3My1iN2E4NDdkNzliNzg=";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} light`}
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          href="/fonts/Roobert-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Roobert-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Roobert-SemiBold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Grow by Mediavine Initializer (Must be raw HTML script tag for Grow crawler verification; deferred append after load to protect LCP) */}
        {GROW_SITE_ID && (
          <script
            data-grow-initializer=""
            dangerouslySetInnerHTML={{
              __html: `!(function(){window.growMe||((window.growMe=function(e){window.growMe._.push(e);}),(window.growMe._=[]));function loadGrow(){var e=document.createElement("script");(e.type="text/javascript"),(e.src="https://faves.grow.me/main.js"),(e.defer=!0),e.setAttribute("data-grow-faves-site-id","${GROW_SITE_ID}");document.head.appendChild(e);}if(document.readyState==="complete"){setTimeout(loadGrow,0);}else{window.addEventListener("load",loadGrow,{once:true});}})();`,
            }}
          />
        )}
      </head>
      <body
        className="min-h-screen bg-[#f4f4f5] text-zinc-950 font-sans antialiased selection:bg-[#2b5cfd] selection:text-white"
        suppressHydrationWarning
      >
        {/* Google Analytics 4 (gtag.js) */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="lazyOnload"
            />
            <Script
              id="google-analytics"
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}');
                `,
              }}
            />
          </>
        )}

        {/* Google Tag Manager Container */}
        {GTM_ID && (
          <Script
            id="gtm-container"
            strategy="lazyOnload"
            src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          />
        )}

        {/* Microsoft Clarity */}
        {CLARITY_ID && (
          <Script
            id="microsoft-clarity"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${CLARITY_ID}");
              `,
            }}
          />
        )}

        {/* Modular Monetization Scripts: AdSense vs Grow by Mediavine */}
        {AD_NETWORK === "adsense" && ADSENSE_ID && (
          <Script
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
            strategy="lazyOnload"
            crossOrigin="anonymous"
          />
        )}



        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
