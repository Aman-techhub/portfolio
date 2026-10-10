import type { Metadata } from "next";
import Link from "next/link";
import Projects from "@/components/sections/Projects";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "All Projects — Aman Chauhan",
  description: "Browse Aman Chauhan's complete collection of full-stack, AI, real-time, and interactive web projects.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "All Projects — Aman Chauhan",
    description: "Browse Aman Chauhan's complete project collection.",
    type: "website",
    url: "https://portfolio-ebon-eight-ud3l5cw2ql.vercel.app/projects",
  },
};

export default function AllProjectsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-[var(--nav-h)]">
        <div className="container pt-8">
          <Link href="/" className="text-sm font-medium" style={{ color: "var(--accent-light)" }}>
            ← Back to Portfolio
          </Link>
        </div>
        <Projects allProjects />
      </main>
      <Footer />
    </>
  );
}
