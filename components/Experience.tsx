"use client";

import { motion, useReducedMotion } from "framer-motion";

const experiences = [
  {
    period: "March 2024 – December 2026",
    role: "Full Stack Engineer",
    company: "JRS",
    location: "Rome, Italy",
    type: "Professional Experience",
    points: [
      "Create CRUD operations with PHP and Laravel with PostgreSQL",
      "Handling User Authentication with Tokens",
      "Manage SQL Server databases and develop backend services using .NET 8 Web API to handle office and user data.",
      "Develop controllers and models for entities such as users, events, user roles and office features for a globally operating organization.",
      "Collaborate with HR teams across different countries to develop and maintain application features using Vue.js and Tailwind CSS.",
      "Implement CRUD operations (Create, Read, Update and Delete), handle API requests and maintain API documentation using Swagger.",
      "Implement user authentication and role-based frontend access, including admin and user dashboards.",
    ],
  },
  {
    period: "January 2021 – February 2022",
    role: "Full Stack Engineer",
    company: "Lodgme Travel Agency",
    location: "Paris, France",
    type: "Professional Experience",
    points: [
      "Developed a full-stack accommodation booking application for a travel startup, supporting rooms, dormitories and vacation stays.",
      "Built the frontend using React.js and Tailwind CSS, with Node.js and MongoDB powering the backend (MERN stack).",
      "Implemented authentication through Google, Facebook and email/password login.",
      "Developed property publishing and availability management features for registered users.",
      "Created country selection and custom filtering options to help users find available accommodation.",
      "Integrated Stripe payments and generated downloadable PDF booking confirmations.",
    ],
  },
  {
    period: "July 2020 – January 2021",
    role: "Intern Backend Developer",
    company: "Beehivve",
    location: "Vienna, Austria",
    type: "Internship",
    website: "https://beehivve.com",
    points: [
      "Contributed to a sustainability-focused NGO platform associated with Beeanco, helping develop features for business clients.",
      "Built dashboard visualizations, including graphs, bar charts and pie charts, using React.js and Styled Components.",
      "Worked with Firebase to manage user information, events and news-related data.",
      "Integrated frontend features with Firebase and Axios to support CRUD operations.",
    ],
  },
  {
    period: "May 2020 – July 2020",
    role: "Freelance Developer",
    company: "4GL",
    location: "Murcia, Spain",
    type: "Freelance",
    points: [
      "Developed a payment management website for a startup software company, enabling debit and credit card payments for dormitory services.",
      "Built an administrative dashboard to monitor successful and failed payment transactions stored in Firebase.",
      "Implemented QR code generation for individual machines to support payment redirection.",
      "Integrated Stripe payment endpoints and enabled automatic PDF receipt downloads with verification details after successful payments.",
    ],
  },
];

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="bg-[var(--section-background)] py-20 md:py-28"
    >
      <div className="mx-auto w-[94%] max-w-[1500px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
          }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#a855f7]">
            My Professional Journey
          </p>

          <h2 className="text-3xl font-bold text-[var(--foreground)] md:text-5xl">
            Work <span className="gradient-text">Experience</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] md:text-base">
            My professional journey across full-stack development, backend
            engineering and building real-world applications.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-12 xl:space-y-16">
          {/* Timeline Vertical Line */}
          <div
            className="absolute bottom-4 left-[10px] top-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#8750f7] via-[#a855f7] to-[#8750f7]/20 xl:left-1/2"
            aria-hidden="true"
          />

          {experiences.map((experience, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={`${experience.company}-${experience.role}`}
                className="relative grid grid-cols-[22px_minmax(0,1fr)] items-start gap-x-4 xl:grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)] xl:gap-x-5"
              >
                {/* Timeline Marker */}
                <div className="relative z-10 col-start-1 row-start-1 mt-7 flex justify-center xl:col-start-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-[#a855f7] bg-[var(--section-background)] shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a855f7]" />
                  </span>
                </div>

                {/* Experience Card */}
                <motion.article
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 30,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion ? 0 : 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className={`col-start-2 row-start-1 rounded-2xl border border-[var(--border-color)] bg-[var(--background)] p-6 transition-colors duration-300 hover:border-[#8750f7]/60 sm:p-8 lg:p-10 ${
                    isLeft ? "xl:col-start-1" : "xl:col-start-3"
                  }`}
                >
                  {/* Date and Experience Type */}
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#8750f7]/10 px-3 py-1.5 text-xs font-semibold text-[#a855f7]">
                      {experience.period}
                    </span>

                    <span className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs text-[var(--muted)]">
                      {experience.type}
                    </span>
                  </div>

                  {/* Job Title */}
                  <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                    {experience.role}
                  </h3>

                  {/* Company */}
                  <p className="mt-2 font-semibold text-[#a855f7]">
                    {experience.company}
                  </p>

                  {/* Location */}
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {experience.location}
                  </p>

                  {/* Company Website */}
                  {experience.website && (
                    <a
                      href={experience.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-[#a855f7] transition-colors hover:text-[#c084fc]"
                    >
                      Visit website ↗
                    </a>
                  )}

                  {/* Responsibilities */}
                  <ul className="mt-6 space-y-3">
                    {experience.points.map((point, pointIndex) => (
                      <li
                        key={pointIndex}
                        className="flex items-start gap-3 text-sm leading-7 text-[var(--muted)]"
                      >
                        <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#a855f7]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
