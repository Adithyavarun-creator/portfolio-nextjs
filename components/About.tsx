"use client";

import { Code2, BriefcaseBusiness, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building responsive frontend applications and scalable backend services.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional Experience",
    description:
      "Developing enterprise business applications, workflows and REST APIs.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Master's studies in Business Administration at Turība University, Latvia.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-(--section-background) py-24">
      <div className="container-custom flex flex-col gap-6">
        {/* Section heading */}
        <motion.div
          className="mb-14 flex flex-col gap-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-3 font-semibold uppercase tracking-[4px] text-[#8750f7]">
            About Me
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Know More <span className="gradient-text">About Me</span>
          </h2>
        </motion.div>

        <div className="grid gap-14 md:grid-cols-2">
          {/* Introduction */}
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="mb-6 text-2xl font-semibold">
              Full Stack Developer
            </h3>

            <p className="mb-5 leading-8 text-(--muted)">
              I am a software developer passionate about building modern,
              scalable and user-friendly web applications. My experience
              includes frontend development, backend engineering, database
              management and enterprise application development.
            </p>

            <p className="leading-8 text-(--muted)">
              I enjoy solving technical problems, designing efficient
              application architectures and continuously learning new
              technologies to improve my development skills.
            </p>

            {/* Skill tags */}
            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.12 },
                },
              }}
            >
              {[
                "Problem Solving",
                "Clean Code",
                "Teamwork",
                "Continuous Learning",
              ].map((item) => (
                <motion.span
                  key={item}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="rounded-xl border border-purple-500/30 bg-purple-500/10 !px-2 !py-4 text-sm"
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            className="flex flex-col gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.18 },
              },
            }}
          >
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={{
                    hidden: { opacity: 0, x: 40 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  whileHover={{ y: -5 }}
                  className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-purple-500/50"
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: 8 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-[#a77bff]"
                  >
                    <Icon size={25} />
                  </motion.div>

                  <div>
                    <h4 className="mb-2 text-lg font-semibold">{item.title}</h4>

                    <p className="text-sm leading-7 text-(--muted)">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
