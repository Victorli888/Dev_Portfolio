import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  // Makes relative metadata URLs (e.g. the /feed.xml RSS alternate) absolute.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dev-portfolio-psi-flame.vercel.app"),
  title: "Victor Li",
  description: "Software engineer portfolio — professional, personal, and volunteer work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-stone-900 overflow-x-hidden">{children}</body>
    </html>
  );
}
