"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const projects = [
  {
    number: "01",
    title: "Enterprise HR Management",
    category: "Enterprise Application",
    slug: "enterprise-hr-management",
    description:
      "An enterprise HR platform supporting employee management, organizational workflows and administrative operations.",
    technologies: ["Vue.js", "TypeScript", ".NET 8", "SQL Server"],
    gradient: "from-green-500/20 to-emerald-900/10",
  },
  {
    number: "02",
    title: "Leave Management System",
    category: "Workflow Application",
    slug: "leave-management",
    description:
      "A leave management solution featuring leave requests, multi-level approvals, leave balances and reporting.",
    technologies: ["Vue.js", "C#", "ASP.NET Core", "SQL Server"],
    gradient: "from-purple-500/20 to-violet-900/10",
  },
  {
    number: "03",
    title: "Developer Portfolio",
    category: "Personal Project",
    slug: "developer-portfolio",
    description:
      "A responsive personal portfolio showcasing development skills, professional experience and selected projects.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    gradient: "from-green-500/20 to-purple-900/10",
  },
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="bg-[var(--section-background)] py-20 md:py-28"
    >
      <div className="container-custom">
        {/* Section Heading */}
        <motion.div
          className="mb-16 flex flex-col gap-4 text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
        >
          <h2 className="text-3xl font-bold md:text-5xl">
            My Recent <span className="gradient-text">Projects</span>
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-7 text-[var(--muted)] md:text-base">
            A selection of applications and solutions I have worked on.
          </p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {projects.map((project) => (
            <motion.article
              key={project.number}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                ease: "easeOut",
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              className="group overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--background)] transition-colors duration-300 hover:border-[#8750f7]/60"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="block h-full"
                aria-label={`View ${project.title} project details`}
              >
                {/* Project Preview */}
                <div
                  className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
                >
                  <div className="absolute inset-4 rounded-lg border border-white/10 bg-black/10" />

                  <div className="relative z-10 text-center transition-transform duration-300 group-hover:scale-105">
                    {/* <span className="text-5xl font-bold text-white/30">
                      {project.number}
                    </span> */}

                    <p className="mt-2 text-sm font-medium text-white/80">
                      {project.category}
                    </p>
                  </div>

                  <div className="absolute -bottom-12 -right-10 h-40 w-40 rounded-full bg-[#8750f7]/20 blur-3xl" />
                </div>

                {/* Project Information */}
                <div className="flex flex-col p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#a77bff]">
                      {project.category}
                    </span>

                    <span className="text-sm text-[var(--muted)]">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[#a77bff]">
                    {project.title}
                  </h3>

                  <p className="mb-6 text-sm leading-7 text-[var(--muted)]">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs text-[var(--muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Link */}
                  <div className="mt-auto flex items-center justify-between border-t border-[var(--border-color)] pt-4">
                    <span className="text-sm font-medium text-[var(--foreground)]">
                      Project Overview
                    </span>

                    <ArrowUpRight
                      size={20}
                      className="text-[#a77bff] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Projects */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 rounded-full border border-[#8750f7] bg-gradient-to-r from-[#8750f7] to-[#a855f7] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8750f7]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[#8750f7]/40"
          >
            View All Projects
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
