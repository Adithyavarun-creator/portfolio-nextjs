"use client";

import { motion } from "framer-motion";
import {
  Code2,
  PanelsTopLeft,
  Database,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive, modern and user-friendly interfaces using React, Next.js, Vue.js and TypeScript.",
    icon: PanelsTopLeft,
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Developing secure backend applications, REST APIs and business logic using .NET and modern technologies.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Database Development",
    description:
      "Designing, managing and optimizing relational databases, queries and stored procedures using SQL Server.",
    icon: Database,
  },
  {
    number: "04",
    title: "Enterprise Application Development",
    description:
      "Creating business applications, workflow automation and integrated management systems.",
    icon: Workflow,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[var(--background)] px-4 py-20 md:py-24"
    >
      <div className="container-custom flex flex-col gap-6">
        <div className="mb-12 flex flex-col gap-4 text-center md:mb-16">
          <h2 className="text-3xl font-bold md:text-5xl">
            My Quality <span className="gradient-text">Services</span>
          </h2>

          <p className="text-sm leading-7 text-(--muted) md:text-base">
            I build reliable, scalable and user-friendly web applications that
            solve real business problems.
          </p>
        </div>

        <motion.div
          className="flex flex-col gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 35,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.6,
                      ease: "easeOut",
                    },
                  },
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25 },
                }}
                className="group grid grid-cols-1 items-center gap-5 rounded-xl border border-transparent !px-12 !py-6 transition-colors duration-300 hover:bg-[#8750f7] md:grid-cols-[70px_1fr_2fr_50px]"
              >
                <span className="text-lg font-semibold text-[#8750f7] transition-colors group-hover:text-white">
                  {service.number}
                </span>

                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Icon
                      size={24}
                      className="shrink-0 text-[#8750f7] transition-colors group-hover:text-white"
                    />
                  </motion.div>

                  <h3 className="text-lg font-bold text-[var(--foreground)] transition-colors group-hover:text-white md:text-xl">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm leading-7 text-[var(--muted)] transition-colors group-hover:text-white/80">
                  {service.description}
                </p>

                <div className="hidden justify-end md:flex">
                  <motion.div
                    whileHover={{ x: 5, y: -5 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ArrowUpRight
                      size={25}
                      className="text-[var(--foreground)] transition-colors group-hover:text-white"
                    />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
