import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import type { Metadata } from "next";
import { Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import type { ReactNode } from "react";
import StarEffects from "@/components/StarEffects";
import BackgroundBlobs from "@/components/BackgroundBlobs";
import "./globals.css";
import { profile } from "@/data/portfolio";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: `${profile.name} | Portfolio`,
  description: `${profile.tagline} ${profile.subtagline}`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-bs-theme="light"
      className={`${serif.variable} ${script.variable}`}
    >
      <body>
        <BackgroundBlobs />
        <StarEffects />
        {children}
      </body>
    </html>
  );
}
