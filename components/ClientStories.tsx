"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Client Name",
    role: "Project Manager",
    company: "Company Name",
    message:
      "Add genuine feedback from a client or colleague about your collaboration, technical skills and contribution to the project.",
  },
  {
    name: "Client Name",
    role: "Business Owner",
    company: "Company Name",
    message:
      "Add another authentic testimonial describing the experience of working with you and the value you delivered.",
  },
  {
    name: "Client Name",
    role: "Business Owner",
    company: "Company Name",
    message:
      "Add another authentic testimonial describing the experience of working with you and the value you delivered.",
  },
];

export default function ClientStories() {
  return (
    <section
      id="client-stories"
      className="bg-[var(--background)] py-20 md:py-28"
    >
      <div className="container-custom">
        {/* Section heading */}
        <motion.div
          className="mb-16 flex flex-col gap-4 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold md:text-5xl">
            My Clients <span className="gradient-text">Stories</span>
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-7 text-[var(--muted)] md:text-base">
            Feedback and experiences from people I have worked with.
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <motion.article
              key={index}
              initial={{
                opacity: 0,
                rotateY: index % 2 === 0 ? -18 : 18,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                rotateY: 0,
                y: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -8,
                rotateX: 2,
                rotateY: index % 2 === 0 ? 1 : -1,
                transition: { duration: 0.3 },
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--section-background)] p-7 transition-colors duration-300 hover:border-[#8750f7]/60 md:p-9"
            >
              {/* Decorative purple glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#8750f7]/10 blur-3xl transition-opacity duration-500 group-hover:bg-[#8750f7]/25" />

              {/* Quote and rating */}
              <div className="relative mb-7 flex items-center justify-between">
                <motion.div
                  initial={{ scale: 0.5, rotate: -25 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + index * 0.2,
                  }}
                >
                  <Quote
                    size={42}
                    className="text-[#8750f7] transition-transform duration-300 group-hover:rotate-12"
                  />
                </motion.div>

                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      className="fill-[#8750f7] text-[#8750f7] transition-transform duration-300 group-hover:scale-110"
                    />
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <p className="relative mb-9 text-sm leading-8 text-[var(--muted)] md:text-base">
                {item.message}
              </p>

              {/* Client details */}
              <div className="relative flex items-center gap-4 border-t border-[var(--border-color)] pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8750f7] to-[#a855f7] text-lg font-bold text-white">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[var(--foreground)]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {item.role} · {item.company}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
