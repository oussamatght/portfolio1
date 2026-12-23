import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistPixelGrid } from "geist/font/pixel";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: "variable" });

const title = "Oussama Taright | Full-Stack Developer & Instructor";
const description = "Full-stack developer and instructor in Algiers. I build web and mobile products with React, Next.js, Node.js and React Native, and teach others to do the same.";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Oussama Taright" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#151515" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistPixelGrid.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        {/* Content is only hidden for reveal animations when scripts can run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
      </body>
    </html>
  );
}
