"use client";

import ProgramCard, {
  type TrainingProgram,
} from "../../components/training/ProgramCard";

const trainingStats = [
  {
    value: "500+",
    label: "Students Trained",
    icon: (
      <svg
        className="h-6 w-6 text-emerald-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    value: "50+",
    label: "Interns Placed",
    icon: (
      <svg
        className="h-6 w-6 text-emerald-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    value: "95%",
    label: "Placement Rate",
    icon: (
      <svg
        className="h-6 w-6 text-emerald-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    value: "20+",
    label: "Expert Mentors",
    icon: (
      <svg
        className="h-6 w-6 text-emerald-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
];

const programs: TrainingProgram[] = [
  {
    id: 1,
    title: "Fullstack",
    description: "Fullstack Development",
    moreDetails:
      "Covers front-end interfaces, back-end APIs, and databases with practical fullstack project workflows.",
    level: "beginner",
    hours: "1 hours",
    students: "10+ students",
    rating: "4.5 rating",
    image: "/images/training/fullstack.jpg",
    slug: "fullstack",
  },
  {
    id: 2,
    title: "FrontEnd",
    description: "FrontEnd Development",
    moreDetails:
      "Focuses on HTML structure, CSS styling, and interactive JavaScript fundamentals for modern interfaces.",
    level: "beginner",
    hours: "1 hours",
    students: "7+ students",
    rating: "4.5 rating",
    image: "/images/training/frontend.jpg",
    slug: "frontend",
  },
  {
    id: 3,
    title: "Cyber Security",
    description: "Get to learn about cyber security",
    moreDetails:
      "Introduces security principles, threat awareness, and essential practices for protecting systems and data.",
    level: "beginner",
    hours: "1 hours",
    students: "4+ students",
    rating: "4.5 rating",
    image: "/images/training/cybersecurity.jpg",
    slug: "cyber-security",
  },
  {
    id: 4,
    title: "Artificial Intelligence Training",
    description:
      "Our Artificial Intelligence Training program introduces learners to the fundamentals of AI, machine learning, data analysis, and intelligent...",
    moreDetails:
      "Covers foundational AI concepts, data workflows, and practical machine learning applications.",
    level: "beginner",
    hours: "1 hours",
    students: "2+ students",
    rating: "4.5 rating",
    image: "/images/training/ai.jpg",
    slug: "artificial-intelligence-training",
  },
  {
    id: 5,
    title: "DevOps",
    description:
      "Our DevOps Training program is designed to help learners understand modern software development, deployment, automation, and...",
    moreDetails:
      "Explores continuous integration, deployment automation, cloud operations, and monitoring practices.",
    level: "beginner",
    hours: "60 hours",
    students: "4+ students",
    rating: "4.5 rating",
    image: "/images/training/devops.jpg",
    slug: "devops",
  },
];

export default function TrainingPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* ================= HERO & STATS SECTION ================= */}
      <section className="relative bg-gradient-to-b from-[#060c1a] via-[#091326] to-[#050811] px-4 pb-20 pt-16 sm:pt-24">
        {/* Subtle Radial Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_65%)]" />

        <div className="relative mx-auto max-w-5xl text-center">
          {/* Pill Badge */}
          <span className="inline-block rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-400">
            Start Your Journey
          </span>

          {/* Main Title */}
          <h1 className="mt-6 text-4xl font-black uppercase leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            TRAINING &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500 bg-clip-text text-transparent">
              INTERNSHIP.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Kickstart your career in tech with our hands-on training and
            real-world internship opportunities. Learn from industry experts.
          </p>

          {/* 4-Column Stats Container */}
          <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080e1d]/95 shadow-2xl backdrop-blur-md">
            <div className="grid grid-cols-2 divide-x divide-y divide-slate-800/80 sm:grid-cols-4 sm:divide-y-0">
              {trainingStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center justify-center px-4 py-7 text-center transition-colors hover:bg-slate-900/40"
                >
                  <div className="mb-3 flex items-center justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-extrabold text-white sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROGRAMS SECTION ================= */}
      <section
        id="programs"
        className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8"
      >
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-400">
            Our Programs
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Comprehensive{" "}
            <span className="text-emerald-400">Training</span> Programs
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs text-slate-400 sm:text-sm">
            Industry-aligned courses designed to make you job-ready
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </section>
    </main>
  );
}