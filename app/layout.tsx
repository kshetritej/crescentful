import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://crescentful.com";
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  title: "Crescentful — Send flowers 💐",
  description:
    "Pick a flower, write a message, and send a little joy to someone's inbox. No occasion needed.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Crescentful — Send flowers 💐",
    description:
      "Pick a flower, write a message, and send a little joy to someone's inbox. No occasion needed.",
    siteName: "Crescentful",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crescentful — Send flowers 💐",
    description:
      "Pick a flower, write a message, and send a little joy to someone's inbox.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Crescentful",
              url: siteUrl,
              description:
                "Send virtual flowers to someone special. Pick a bloom, write a message, make someone smile.",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}

        <header className="border-b-4 border-black bg-[#F5C518]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
            <span className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-black">
              🌸 crescentful
            </span>
            <span className="text-xs sm:text-sm font-bold uppercase text-black/60 hidden sm:block">
              send a bloom, brighten a day
            </span>
          </div>
        </header>

        {children}

        <footer className="border-t-4 border-black bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-center">
            <p className="text-xs font-bold uppercase text-black/50">
              © {new Date().getFullYear()} crescentful — made with 🌸 for the
              ones you care about
            </p>
          </div>
        </footer>

        <Analytics />
      </body>
    </html>
  );
}
