import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getPortfolioData } from "@/lib/portfolio-store";

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
   metadataBase: new URL(
    "https://my-portfolio-mostafahh11.vercel.app"
  ),
  title: "Mostafa Hassan | Mobile, AI & Full-Stack Portfolio",
  description:
    "Portfolio of Mostafa Hassan — Mobile Developer, AI Engineer, Data Analyst, and Full-Stack Web Developer.",
  openGraph:{
    title:"Mostafa Hassan | Mobile, AI & Full-Stack Portfolio",
    description: "Portfolio of Mostafa Hassan — Mobile Developer, AI Engineer, Data Analyst, and Full-Stack Web Developer.",
    images:[{
      url: "/images/stars.jpeg",
        width: 1200,
        height: 630,
        alt: "Mostafa portfolio",
    }],
     type: "website",
     siteName:'portfolio',
     
  }

};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = await getPortfolioData();

  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Header profile={data.profile} />
        <main>{children}</main>
        <Footer profile={data.profile} />
      </body>
    </html>
  );
}
