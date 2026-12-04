import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import { Navbar } from "@/components/Navigation/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { ProjectDetailView } from "@/components/Projects/ProjectDetailView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found — Gauri Gotmare",
    };
  }

  return {
    title: `${project.title} — Gauri Gotmare`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projectsData.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projectsData[index];
  const prevProject =
    projectsData[(index - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(index + 1) % projectsData.length];

  return (
    <div className="midnight-atmosphere editorial-grid-bg min-h-screen">
      <Navbar />
      <ProjectDetailView
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
      <Footer />
    </div>
  );
}
