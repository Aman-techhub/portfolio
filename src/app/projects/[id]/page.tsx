import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CASE_STUDIES } from "@/lib/case-studies";
import CaseStudyView from "@/components/case-study/CaseStudyView";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return Object.keys(CASE_STUDIES).map((id) => ({
    id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const caseStudy = CASE_STUDIES[id];

  if (!caseStudy) {
    return {
      title: "Project Not Found — Aman Chauhan",
    };
  }

  return {
    alternates: {
      canonical: `/projects/${caseStudy.slug}`,
    },
    title: `${caseStudy.title} — Architectural Case Study | Aman Chauhan`,
    description: `${caseStudy.subtitle}. ${caseStudy.tagline}`,
    openGraph: {
      title: `${caseStudy.title} Case Study — Aman Chauhan`,
      description: caseStudy.subtitle,
      type: "article",
      url: `https://portfolio-ebon-eight-ud3l5cw2ql.vercel.app/projects/${caseStudy.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { id } = await params;
  const caseStudy = CASE_STUDIES[id];

  if (!caseStudy) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main id="main-content">
        <CaseStudyView caseStudy={caseStudy} />
      </main>
      <Footer />
    </>
  );
}
