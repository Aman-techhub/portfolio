import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Aman Chauhan — Full-Stack Developer & Creative Technologist",
  description:
    "Portfolio of Aman Chauhan — full-stack developer, hackathon champion, and creative technologist building immersive web experiences with Next.js, Three.js, and GSAP.",
  keywords: [
    "developer", "portfolio", "full-stack", "three.js",
    "nextjs", "react", "hackathon", "internship",
  ],
  authors: [{ name: "Aman Chauhan" }],
  creator: "Aman Chauhan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://amanchauhan.dev",
    title: "Aman Chauhan — Full-Stack Developer",
    description: "Crafting digital experiences that move people.",
    siteName: "Aman Chauhan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Chauhan — Full-Stack Developer",
    description: "Crafting digital experiences that move people.",
    creator: "@amanchauhan",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#7B5CFA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
      style={{ colorScheme: "dark", backgroundColor: "#03020D" }}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased bg-[#03020D] text-[#EDE9FF]" style={{ backgroundColor: "#03020D" }}>
        {children}
      </body>
    </html>
  );
}
