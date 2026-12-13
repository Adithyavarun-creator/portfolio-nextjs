import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { projects } from "@/data/project";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <main className="container-custom min-h-screen py-32">
          <p className="text-[var(--muted)]">Loading project...</p>
        </main>
      }
    >
      <ProjectDetails params={params} />
    </Suspense>
  );
}

async function ProjectDetails({ params }: ProjectPageProps) {
  const { slug } = await params;

  const projectIndex = projects.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;

  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Project Hero */}
      <section className="border-b border-[var(--border-color)] py-16 md:py-24">
        <div className="container-custom">
          <Link
            href="/projects"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[#a77bff]"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
          <div className="grid items-center gap-12">
            <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
              <span className="text-sm font-semibold uppercase tracking-[3px] text-[#a77bff]">
                {project.category}
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[#8750f7] hover:bg-[#8750f7] hover:text-white"
                  >
                    <FaGithub size={18} />
                    GitHub Repository
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8750f7] to-[#a855f7] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8750f7]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[#8750f7]/40"
                  >
                    <ExternalLink size={18} />
                    Live Preview
                  </a>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border-color)] px-4 py-2 text-xs font-medium text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16 md:py-20">
        <div className="container-custom grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#a77bff]">
              Introduction
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[var(--foreground)]">
              Project Overview
            </h2>
          </div>

          <p className="text-sm leading-8 text-[var(--muted)] md:text-base">
            {project.overview}
          </p>
        </div>
      </section>

      {/* Project Image */}
      <section className="bg-[var(--section-background)] py-16 md:py-20">
        <div className="container-custom">
          <div className="mb-10">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#a855f7]">
              Project Preview
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[var(--foreground)] md:text-4xl">
              Application Overview
            </h2>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--background)] shadow-2xl">
            <div className="relative min-h-[300px] w-full overflow-hidden rounded-2xl bg-[var(--section-background)] md:h-[600px]">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-contain"
              />
            </div>

            <figcaption className="border-t border-[var(--border-color)] px-6 py-4 text-sm text-[var(--muted)]">
              {project.image.caption}
            </figcaption>
          </figure>
        </div>
      </section>
      {/* My Responsibilities */}
      <section className="py-16 md:py-20">
        <div className="container-custom grid gap-10 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#a77bff]">
              My Contribution
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[var(--foreground)] md:text-4xl">
              My Responsibilities
            </h2>

            <p className="mt-5 text-sm leading-8 text-[var(--muted)]">
              The main areas of development and technical contributions
              associated with this project.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {project.responsibilities.map((responsibility, index) => (
              <div
                key={index}
                className="flex items-start gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--section-background)] p-5"
              >
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#a77bff]"
                />

                <p className="text-sm leading-7 text-[var(--muted)]">
                  {responsibility}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges and Solutions */}
      <section className="bg-[var(--section-background)] py-16 md:py-20">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#a77bff]">
              Problem Solving
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[var(--foreground)] md:text-4xl">
              Challenges & Solutions
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
              Technical challenges encountered during development and the
              approaches used to address them.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {project.challenges.map((challenge, index) => (
              <article
                key={index}
                className="group rounded-2xl border border-[var(--border-color)] bg-[var(--background)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8750f7]/10 text-[#8750f7]">
                  <Lightbulb size={23} />
                </div>

                <h3 className="mb-4 text-lg font-bold text-[var(--foreground)]">
                  {challenge.title}
                </h3>

                <p className="mb-5 text-sm leading-7 text-[var(--muted)]">
                  {challenge.description}
                </p>

                <div className="border-t border-[var(--border-color)] pt-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#a77bff]">
                    Solution
                  </p>

                  <p className="text-sm leading-7 text-[var(--muted)]">
                    {challenge.solution}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#a77bff]">
            Development Stack
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[var(--foreground)]">
            Technologies Used
          </h2>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--section-background)] px-5 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[#8750f7]/60"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Project Navigation */}
      <section className="border-t border-[var(--border-color)] py-12">
        <div className="container-custom flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {previousProject && (
              <Link
                href={`/projects/${previousProject.slug}`}
                className="group inline-flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[#a77bff]"
              >
                <ArrowLeft size={19} />
                <span>
                  <span className="block text-xs">Previous Project</span>
                  <span className="mt-1 block font-semibold text-[var(--foreground)]">
                    {previousProject.title}
                  </span>
                </span>
              </Link>
            )}
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-3 rounded-full border border-[#8750f7] bg-gradient-to-r from-[#8750f7] to-[#a855f7] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8750f7]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[#8750f7]/40"
          >
            All Projects
            <ArrowUpRight size={17} />
          </Link>

          <div className="sm:text-right">
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-3 text-sm text-[var(--muted)] transition-colors hover:text-[#a77bff]"
              >
                <span>
                  <span className="block text-xs">Next Project</span>
                  <span className="mt-1 block font-semibold text-[var(--foreground)]">
                    {nextProject.title}
                  </span>
                </span>
                <ArrowRight size={19} />
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
