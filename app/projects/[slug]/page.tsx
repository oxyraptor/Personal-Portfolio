import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ProjectDetailView } from "@/components/views/ProjectDetailView";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  return {
    title: project ? `${project.name} — Mandar Jadhav` : "Project",
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return <ProjectDetailView slug={params.slug} />;
}
