"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import Button from "./Button";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[var(--border-color)] bg-[var(--nav-background)] backdrop-blur-md">
      <nav className="container-custom flex h-20 items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          AV<span className="text-[#8750f7]">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-[var(--foreground)] transition hover:text-[#8750f7]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            disabled={!mounted}
            aria-label="Toggle light and dark mode"
            title="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--foreground)] transition hover:border-[#8750f7] hover:text-[#8750f7]"
          >
            {mounted &&
              (theme === "dark" ? <Sun size={20} /> : <Moon size={20} />)}
          </button>

          {/* <a
            href="mailto:your-email@example.com"
            className="hidden rounded-full bg-[#8750f7] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6d36d9] md:block"
          >
            Hire Me
          </a> */}
          <Button variant="primary">Hire Me</Button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[var(--foreground)] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col items-center justify-center gap-8 overflow-y-auto bg-[#0f0715] px-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Logo */}
            {/* <motion.div
              className="absolute left-6 top-7"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-bold text-white"
              >
                Adithya<span className="text-[#a855f7]">.</span>
              </Link>
            </motion.div> */}

            {/* Close button */}
            <motion.button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-6 top-6 rounded-full border border-white/10 p-3 text-white"
              whileHover={{ rotate: 90, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={26} />
            </motion.button>

            {/* Navigation links */}
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-2xl font-semibold text-white transition-colors duration-300 hover:text-[#a855f7]"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}

            {/* Hire Me button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: navLinks.length * 0.08 + 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-block rounded-full bg-gradient-to-r from-[#8750f7] to-[#a855f7] px-10 py-3.5 font-semibold text-white shadow-lg shadow-[#8750f7]/25"
              >
                Hire Me
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
