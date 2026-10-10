import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  fallback: ["monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ebon-eight-ud3l5cw2ql.vercel.app"),
  title: "Aman Chauhan — Software Engineer & Full-Stack Developer",
  description:
    "Portfolio of Aman Chauhan — Computer Science engineering student building AI-powered products, full-stack web applications, and real-time WebRTC tools.",
  keywords: [
    "Aman Chauhan", "developer", "portfolio", "full-stack", "AI developer",
    "software engineer", "React", "Next.js", "Node.js", "WebRTC", "MongoDB",
  ],
  authors: [{ name: "Aman Chauhan" }],
  creator: "Aman Chauhan",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-ebon-eight-ud3l5cw2ql.vercel.app/",
    title: "Aman Chauhan — Software Engineer & Full-Stack Developer",
    description: "Building AI-Powered Products & Full-Stack Applications.",
    siteName: "Aman Chauhan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Chauhan — Software Engineer & Full-Stack Developer",
    description: "Building AI-Powered Products & Full-Stack Applications.",
    creator: "@aman_chauhan05",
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
