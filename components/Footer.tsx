"use client";

import Link from "next/link";
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="bg-[var(--background)] border-t border-[var(--border-color)]"
    >
      <div className="container-custom py-12">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link
            href="#home"
            className="text-3xl font-bold text-[var(--foreground)]"
          >
            Adithya<span className="gradient-text">.</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="mb-8 flex flex-wrap justify-center gap-x-7 gap-y-4">
          {footerLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-[var(--muted)] transition-colors duration-300 hover:text-[#8750f7]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Social Links */}
        <div className="mb-8 flex justify-center gap-5">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-[var(--border-color)] p-3 text-[var(--muted)] transition-all duration-300 hover:border-purple-500 hover:bg-purple-500 hover:text-white"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-full border border-[var(--border-color)] p-3 text-[var(--muted)] transition-all duration-300 hover:border-purple-500 hover:bg-purple-500 hover:text-white"
          >
            <FaLinkedin size={19} />
          </a>

          <a
            href="mailto:your.email@example.com"
            aria-label="Email"
            className="rounded-full border border-[var(--border-color)] p-3 text-[var(--muted)] transition-all duration-300 hover:border-purple-500 hover:bg-purple-500 hover:text-white"
          >
            <Mail size={19} />
          </a>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border-color)] pt-7 text-center sm:flex-row">
          <p className="text-xs text-[var(--muted)]">
            © 2026 Adithya Varun. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex items-center gap-2 text-xs text-[var(--muted)] transition-colors hover:text-[#8750f7]"
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
