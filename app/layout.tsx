import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AdminBar } from "@/components/admin/AdminBar";
import { ChristmasEffects } from "@/components/holiday/ChristmasEffects";

const inter = Inter({ subsets: ["latin"] });

// Adds `no-flex-gap` to <html> on browsers that ignore `gap` in flexbox
// (Safari < 14.1); tailwind.config.ts then fakes it with margins.
const FLEX_GAP_CHECK = `(function(){try{var d=document,f=d.createElement("div");f.style.display="flex";f.style.flexDirection="column";f.style.rowGap="1px";f.appendChild(d.createElement("div"));f.appendChild(d.createElement("div"));d.documentElement.appendChild(f);var ok=f.scrollHeight===1;d.documentElement.removeChild(f);if(!ok)d.documentElement.className+=" no-flex-gap"}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  ),
  title: {
    default: "NextWave Global - Learn, Earn, Lead",
    template: "%s | NextWave Global",
  },
  description:
    "Empowering students through events, mentorship, and career development.",
  keywords: [
    "NextWave Global",
    "student empowerment",
    "career development",
    "mentorship",
    "academy",
  ],
  openGraph: {
    title: "NextWave Global - Learn, Earn, Lead",
    description:
      "Empowering students through events, mentorship, and career development",
    url: process.env.NEXT_PUBLIC_BASE_URL,
    siteName: "NextWave Global",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NextWave Global - Learn, Earn, Lead",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  category: "education",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d0d0d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: FLEX_GAP_CHECK }} />
      </head>
      <body className={inter.className}>
        {children}
        <AdminBar />
        <ChristmasEffects />
      </body>
    </html>
  );
}
