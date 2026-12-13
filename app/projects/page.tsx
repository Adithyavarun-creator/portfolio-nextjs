"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { projects } from "@/data/project";
import Image from "next/image";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(projects.map((project) => project.category))),
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        project.title.toLowerCase().includes(searchText) ||
        project.description.toLowerCase().includes(searchText) ||
        project.category.toLowerCase().includes(searchText) ||
        project.technologies.some((tech) =>
          tech.toLowerCase().includes(searchText),
        );

      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {/* Page Heading */}
      <section className="border-b border-[var(--border-color)] py-20 md:py-28">
        <div className="container-custom text-center">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-[#a77bff]">
            My Work
          </span>

          <h1 className="mt-5 text-4xl font-bold text-[var(--foreground)] md:text-6xl">
            Explore My <span className="gradient-text">Projects</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[var(--muted)] md:text-base">
            A collection of projects showcasing my development experience,
            technical skills and problem-solving approach.
          </p>
        </div>
      </section>

      {/* Projects Listing */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          {/* Search and Filter */}
          <div className="mb-12 flex flex-col gap-6">
            {/* Search */}
            <div className="relative w-full">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search PHP, Next, React , Vue...."
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--section-background)] py-4 pl-14 pr-12 text-sm text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[#8750f7]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[#a77bff]"
                >
                  <X size={19} />
                </button>
              )}
            </div>

            {/* Category Filters */}
            {/* <div className="flex flex-wrap items-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "border-transparent bg-gradient-to-r from-[#8750f7] to-[#a855f7] text-white shadow-lg shadow-[#8750f7]/25"
                      : "border-[var(--border-color)] text-[var(--muted)] hover:border-[#a855f7] hover:text-[#a77bff]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div> */}

            {/* Result Count */}
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
              <p className="text-sm text-[var(--muted)]">
                Showing{" "}
                <span className="font-semibold text-[var(--foreground)]">
                  {filteredProjects.length}
                </span>{" "}
                of {projects.length} projects
              </p>

              {(search || selectedCategory !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("All");
                  }}
                  className="text-sm font-medium text-[#a77bff] hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Project Cards */}

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--section-background)] transition-all duration-300 hover:-translate-y-2 hover:border-[#8750f7]/60 hover:shadow-xl hover:shadow-[#8750f7]/10"
                >
                  {/* Project Image */}
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-gradient-to-br ${project.gradient}`}
                  >
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#8750f7] text-white shadow-lg transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                  {/* Project Information */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Category */}
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a77bff]">
                      {project.category}
                    </span>

                    {/* Title */}
                    <h2 className="mt-3 text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[#a77bff]">
                      {project.title}
                    </h2>

                    {/* Description */}
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-[var(--muted)]">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-color)] bg-[var(--background)] px-3 py-1.5 text-xs text-[var(--muted)] transition-colors duration-300 group-hover:border-[#8750f7]/30"
                        >
                          {tech}
                        </span>
                      ))}

                      {project.technologies.length > 4 && (
                        <span className="rounded-full border border-[var(--border-color)] bg-[var(--background)] px-3 py-1.5 text-xs text-[var(--muted)]">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* View Project */}
                    <div className="mt-auto flex items-center justify-between border-t border-[var(--border-color)] pt-5 mt-7">
                      <span className="text-sm font-semibold text-[var(--foreground)]">
                        View Project
                      </span>

                      <ArrowUpRight
                        size={20}
                        className="text-[#a77bff] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--section-background)] px-6 py-20 text-center">
              <Search size={36} className="mx-auto text-[var(--muted)]" />

              <h3 className="mt-5 text-xl font-bold text-[var(--foreground)]">
                No projects found
              </h3>

              <p className="mt-3 text-sm text-[var(--muted)]">
                Try another search term or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
                className="mt-6 rounded-full bg-gradient-to-r from-[#8750f7] to-[#a855f7] px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-[#8750f7]/30"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
