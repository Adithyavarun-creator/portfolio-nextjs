"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "adithyavarun95@gmail.com",
    href: "mailto:adithyavarun95@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+371-28019922",
    href: "tel:+37128019922",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Riga, Latvia",
    href: undefined,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const mailtoLink = `mailto:your.email@example.com?subject=${encodeURIComponent(
      formData.subject,
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="bg-[var(--section-background)] py-20 md:py-28"
    >
      <div className="container-custom">
        {/* Section Heading */}
        <motion.div
          className="mb-16 flex flex-col gap-4 text-center"
          initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold md:text-5xl">
            Let&apos;s Work <span className="gradient-text">Together</span>
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-7 text-[var(--muted)] md:text-base">
            Have a project in mind or an opportunity to discuss? Feel free to
            get in touch.
          </p>
        </motion.div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Contact Information */}
          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div>
              <h3 className="mb-3 text-2xl font-bold text-[var(--foreground)]">
                Get in Touch
              </h3>

              <p className="max-w-md text-sm leading-7 text-[var(--muted)]">
                I&apos;m always interested in discussing new projects, software
                development opportunities and collaborations.
              </p>
            </div>

            <motion.div
              className="flex flex-col gap-8"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.15 },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.5 }}
                    className="group flex items-center gap-5"
                  >
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.12 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--background)] p-4 transition-colors duration-300 group-hover:border-purple-500/50"
                    >
                      <Icon size={24} className="text-[#8750f7]" />
                    </motion.div>

                    <div>
                      <p className="text-sm text-[var(--muted)]">
                        {item.label}
                      </p>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-1 block font-semibold text-[var(--foreground)] transition-colors hover:text-[#a855f7]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 font-semibold text-[var(--foreground)]">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-5 rounded-2xl border border-[var(--border-color)] bg-[var(--background)] p-6 shadow-xl shadow-[#8750f7]/5 transition-shadow duration-500 hover:shadow-[#8750f7]/10 md:p-9"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--section-background)] px-4 py-4 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--muted)] focus:border-[#8750f7] focus:ring-2 focus:ring-[#8750f7]/20"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--section-background)] px-4 py-4 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--muted)] focus:border-[#8750f7] focus:ring-2 focus:ring-[#8750f7]/20"
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--section-background)] px-4 py-4 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--muted)] focus:border-[#8750f7] focus:ring-2 focus:ring-[#8750f7]/20"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full resize-none rounded-lg border border-[var(--border-color)] bg-[var(--section-background)] px-4 py-4 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--muted)] focus:border-[#8750f7] focus:ring-2 focus:ring-[#8750f7]/20"
            />

            <motion.button
              type="submit"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="inline-flex w-fit items-center gap-3 rounded-full bg-gradient-to-r from-[#8750f7] to-[#a855f7] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#8750f7]/20 transition-shadow duration-300 hover:shadow-[#8750f7]/40"
            >
              Send Message
              <Send size={17} />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
