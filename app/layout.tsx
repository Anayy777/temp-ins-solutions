import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { themeScript, themeSwitching } from "@/lib/theme";
import { company, socials } from "@/lib/site";
import "./globals.css";

const font = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: "Insight Buzz | Enterprise AI, Communication & Adtech",
  description:
    "Insight Buzz brings Enterprise AI, BuzzConnect communication and BuzzServe adtech together, helping organizations turn data into intelligence and campaigns into reach.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Insight Buzz: Enterprise AI, Communication & Adtech",
    description: company.tagline,
    url: "/",
    siteName: "Insight Buzz",
    type: "website",
    images: [
      {
        url: "/media/social.png",
        width: 1200,
        height: 630,
        alt: "Insight Buzz",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/media/social.png"] },
};

export const viewport: Viewport = {
  themeColor: themeSwitching
    ? [
        { media: "(prefers-color-scheme: light)", color: "#6528a4" },
        { media: "(prefers-color-scheme: dark)", color: "#120a1d" },
      ]
    : "#120a1d",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: company.url,
  logo: `${company.url}/media/logo.png`,
  email: company.email,
  telephone: company.telephone,
  sameAs: socials.map((s) => s.href),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={font.variable}
      // Dark from the first byte when the theme is fixed, even without JavaScript.
      data-theme={themeSwitching ? undefined : "dark"}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
      </body>
    </html>
  );
}
