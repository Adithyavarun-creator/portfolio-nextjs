"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Frontend Development",
    skills: ["PHP", "React", "Next.js", "Vue.js", "TypeScript", "JavaScript"],
  },
  {
    icon: Server,
    title: "Backend Development",
    skills: ["Laravel", "C#", ".NET 8", "REST APIs", "ASP.NET Core"],
  },
  {
    icon: Database,
    title: "Database Management",
    skills: [
      "MySQL",
      "PostgreSQL",
      "SQL Server",
      "T-SQL",
      "Stored Procedures",
      "Database Design",
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "Swagger", "Visual Studio", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[var(--section-background)] py-20 md:py-28"
    >
      <div className="container-custom">
        {/* Section Heading */}
        <motion.div
          className="mb-6 flex flex-col gap-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold md:text-5xl">
            My Technical <span className="gradient-text">Skills</span>
          </h2>

          <p className="mx-auto text-sm leading-7 text-[var(--muted)] md:text-base">
            Technologies and tools I use to build reliable, scalable and
            user-friendly applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                variants={{
                  hidden: { opacity: 0, y: 35 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className="group flex flex-col gap-6 rounded-xl border border-[var(--border-color)] bg-[var(--background)] p-7 transition-colors duration-300 hover:border-purple-500/50 md:p-9"
              >
                {/* Category Heading */}
                <div className="mb-6 flex items-center gap-4">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.12 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-lg bg-[#8750f7]/10 p-3"
                  >
                    <Icon size={25} className="text-[#a77bff]" />
                  </motion.div>

                  <h3 className="text-lg font-bold text-[var(--foreground)] md:text-xl">
                    {category.title}
                  </h3>
                </div>

                {/* Technology Tags */}
                <motion.div
                  className="flex flex-wrap gap-3"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.07 },
                    },
                  }}
                >
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={{
                        hidden: { opacity: 0, scale: 0.85 },
                        visible: { opacity: 1, scale: 1 },
                      }}
                      transition={{ duration: 0.35 }}
                      whileHover={{ y: -3, scale: 1.04 }}
                      className="rounded-lg border border-[var(--border-color)] px-4 py-2 text-sm text-[var(--muted)] transition-colors duration-300 hover:border-[#8750f7] hover:bg-[#8750f7] hover:text-white"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
