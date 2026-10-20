import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://www.insightbuzz.in"),
  title: "Insight Buzz | Enterprise AI, Communication & Adtech Solutions",
  description:
    "One hub. Endless possibilities. Explore Enterprise AI, BuzzConnect communication solutions and BuzzServe adtech solutions with Insight Buzz.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Insight Buzz — One hub. Endless possibilities.",
    description:
      "Enterprise AI. Communication. Adtech. Technology built around your next move.",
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
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
