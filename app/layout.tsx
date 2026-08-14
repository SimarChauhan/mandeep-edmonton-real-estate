import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const title = "Mandeep Singh | Edmonton Real Estate";
const description = "Clear, personal real estate guidance for buyers, sellers, and investors in Edmonton and surrounding communities.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mandeep-edmonton-real-estate.simranjeetchouhan773.chatgpt.site";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
    images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630, alt: "Mandeep Singh — Move with confidence in Edmonton real estate" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteUrl}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
