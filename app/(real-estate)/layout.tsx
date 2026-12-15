import type { Metadata } from "next";
import { Noto_Serif, Outfit } from "next/font/google";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto-serif",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const description =
  "Real estate photography, cinematic walkthrough video, drone photography, and floor plans for agents across Oregon — Portland, Eugene, Salem, Bend, Medford, Roseburg and the Oregon Coast — plus Vancouver, Washington, Sacramento, California and Southern California's Inland Empire (Riverside, San Bernardino, Ontario, Temecula, Palm Springs, Victorville). Photos delivered in 24 hours.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lukashahn.media"),
  title: "Real Estate Photography & Video in Oregon, WA & Southern California | Hahn Media",
  description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Hahn Media",
    locale: "en_US",
    title: "Real Estate Photography & Video in Oregon, WA & Southern California | Hahn Media",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Photography & Video in Oregon, WA & Southern California | Hahn Media",
    description,
  },
};

export default function RealEstate2Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${outfit.variable} antialiased scroll-smooth`}>
      <body className="min-h-screen bg-white text-[#181A1C] font-outfit">
        {children}
        <footer className="w-full border-t border-[#181A1C]/10 px-4 py-7 text-center font-outfit text-[13px] text-[#181A1C]/50">
          <p>
            <span className="italic">&ldquo;Commit to the Lord whatever you do, and he will establish your plans.&rdquo;</span> Proverbs 16:3
          </p>
          <p className="mt-2">
            Hahn Media · Lukas Hahn ·{" "}
            <a href="https://www.instagram.com/hahn__media" target="_blank" rel="noopener" className="underline-offset-4 hover:text-[#181A1C] hover:underline">
              @hahn__media
            </a>
          </p>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
