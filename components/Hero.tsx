"use client";

import Image from "next/image";
import { Mail, ArrowDownToLine } from "lucide-react";
import Button from "@/components/Button";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[700px] items-center overflow-hidden bg-[var(--background)] px-4 pb-12 pt-28 md:min-h-[650px] md:pt-24 lg:min-h-[650px] xl:min-h-[750px]"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-[#8750f7]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#8750f7]/10 blur-[130px]" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-1 items-center gap-10 xl:grid-cols-2">
          {/* Left Content */}
          <motion.div
            className="flex flex-col gap-4 text-center xl:text-left"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.15,
                },
              },
            }}
          >
            <motion.h2
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[4px] text-[#8750f7]"
            >
              Hello, I am
            </motion.h2>
            <motion.h1
              variants={fadeUp}
              className="mb-4 text-4xl font-bold leading-tight tracking-tight text-(--foreground) sm:text-5xl md:text-6xl xl:text-7xl"
            >
              Adithya
              <span className="gradient-text"> Varun</span>
            </motion.h1>
            <motion.h2
              variants={fadeUp}
              className="mb-6 text-xl font-semibold text-(--foreground) sm:text-2xl md:text-3xl"
            >
              Full Stack Developer
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mx-auto mb-8 text-sm leading-8 text-(--muted) sm:text-base lg:mx-0"
            >
              I build modern, scalable web applications with a focus on clean
              architecture, intuitive user experiences and reliable backend
              solutions. Experienced in Vue.js, TypeScript, .NET and SQL Server,
              with a passion for learning modern technologies.
            </motion.p>
            {/* Buttons */}
            <div className="mb-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Button href="/resume/cv.pdf" variant="primary" download>
                Download CV
              </Button>

              <Button href="#contact" variant="outline" icon={true}>
                Let Us Talk
              </Button>
            </div>
            {/* Social Links */}
            <div className="flex items-center justify-center gap-4 lg:justify-start">
              <span className="mr-2 text-xs font-semibold uppercase tracking-widest text-(--muted)">
                Find me on
              </span>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-(--border-color) text-(--foreground) transition hover:border-[#8750f7] hover:bg-[#8750f7] hover:text-white"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-(--border-color) text-(--foreground) transition hover:border-[#8750f7] hover:bg-[#8750f7] hover:text-white"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="mailto:your-email@example.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-(--border-color) text-(--foreground) transition hover:border-[#8750f7] hover:bg-[#8750f7] hover:text-white"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
          {/* Right Profile Image */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.9,
              delay: shouldReduceMotion ? 0 : 0.4,
              ease: "easeOut",
            }}
          >
            <div className="relative">
              <div className="absolute -inset-5 rounded-[35px] border border-[#8750f7]/30 rotate-6 transition duration-500 hover:rotate-3" />

              <div className="relative h-[300px] w-[280px] overflow-hidden rounded-[30px] border-2 border-[#8750f7]/60 bg-[var(--section-background)] shadow-2xl shadow-[#8750f7]/10 sm:h-[390px] sm:w-[340px] lg:h-[440px] lg:w-[380px]">
                <Image
                  src="https://st4.depositphotos.com/9998432/22670/v/450/depositphotos_226700594-stock-illustration-person-gray-photo-placeholder-man.jpg"
                  alt="Adithya Varun - Full Stack Developer"
                  fill
                  sizes="(max-width: 768px) 280px, 380px"
                  className="object-cover object-center"
                />
              </div>

              <div className="absolute -bottom-5 -left-5 rounded-xl border border-(--border-color) bg-(--section-background) px-5 py-3 shadow-xl sm:-left-10">
                <p className="text-sm font-bold text-(--foreground)">
                  Full Stack Developer
                </p>
                <p className="mt-1 text-xs text-[#8750f7]">
                  Building Web Experiences
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
