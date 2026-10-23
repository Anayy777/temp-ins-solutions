import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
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

export const viewport: Viewport = { themeColor: "#6528a4" };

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
    <html lang="en" className={font.variable} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
      </body>
    </html>
  );
}
