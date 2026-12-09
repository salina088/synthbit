"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
    image: "/images/training/FullStack.jpg",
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
    image: "/images/training/devp.jpg",
    slug: "devops",
  },
];

const internshipHighlights = [
  {
    title: "Real Projects",
    description: "Work on actual client projects and build your portfolio",
    icon: (
      <svg
        className="h-4 w-4 text-emerald-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "Mentorship",
    description: "Learn from senior developers with industry experience",
    icon: (
      <svg
        className="h-4 w-4 text-emerald-400"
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
    title: "Certification",
    description: "Earn industry-recognized certification upon completion",
    icon: (
      <svg
        className="h-4 w-4 text-emerald-400"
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
  {
    title: "Job Placement",
    description: "Opportunity for full-time positions after internship",
    icon: (
      <svg
        className="h-4 w-4 text-emerald-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
];

const internshipCohorts = [
  {
    cohort: "Summer 2025",
    track: "Software Development Intern",
    status: "Applications Open",
    isOpen: true,
  },
  {
    cohort: "Fall 2025",
    track: "Cybersecurity Intern",
    status: "Coming Soon",
    isOpen: false,
  },
  {
    cohort: "Spring 2026",
    track: "Data Science Intern",
    status: "Coming Soon",
    isOpen: false,
  },
];

const footerColumns = [
  {
    heading: "PRODUCT",
    links: [
      { label: "Services", href: "/services" },
      {
        label: "Data Analytics & Business Intelligence",
        href: "/services/data-analytics-and-business-intelligence",
      },
      {
        label: "IT Consulting & Maintenance Support",
        href: "/services/it-consulting-and-maintenance-support",
      },
      {
        label: "Graphic Design & Branding Solutions",
        href: "/services/graphic-design-and-branding-solutions",
      },
      {
        label: "Cloud Computing & DevOps Solutions",
        href: "/services/cloud-computing-and-devops-solutions",
      },
      {
        label: "AI & Machine Learning (AI/ML)",
        href: "/services/ai-and-machine-learning-aiml",
      },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "RESOURCES",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Training", href: "/training" },
      { label: "Request Demo", href: "/demo" },
      { label: "Get a Quote", href: "/quote" },
    ],
  },
  {
    heading: "LEGAL",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];

function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  direction = "up",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (immediate) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const hiddenTransform =
    direction === "left"
      ? "-translate-x-7 translate-y-3 opacity-0"
      : direction === "right"
        ? "translate-x-7 translate-y-3 opacity-0"
        : "translate-y-6 opacity-0";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-x-0 translate-y-0 opacity-100" : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function TrainingPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* ================= HERO & STATS SECTION ================= */}
      <section className="relative bg-gradient-to-b from-[#060c1a] via-[#091326] to-[#050811] px-4 pb-20 pt-16 sm:pt-24">
        {/* Subtle Radial Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_65%)]" />

        <div className="relative mx-auto max-w-5xl text-center">
          {/* Pill Badge */}
          <RevealOnScroll immediate delay={0}>
            <span className="inline-block rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-400">
              Start Your Journey
            </span>
          </RevealOnScroll>

          {/* Main Title */}
          <RevealOnScroll immediate delay={80}>
            <h1 className="mt-6 text-4xl font-black uppercase leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              TRAINING &amp;{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500 bg-clip-text text-transparent">
                INTERNSHIP.
              </span>
            </h1>
          </RevealOnScroll>

          {/* Subtitle */}
          <RevealOnScroll immediate delay={160}>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Kickstart your career in tech with our hands-on training and
              real-world internship opportunities. Learn from industry experts.
            </p>
          </RevealOnScroll>

          {/* 4-Column Stats Container */}
          <RevealOnScroll immediate delay={240}>
            <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080e1d]/95 shadow-2xl backdrop-blur-md">
              <div className="grid grid-cols-2 divide-x divide-y divide-slate-800/80 sm:grid-cols-4 sm:divide-y-0">
                {trainingStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group flex flex-col items-center justify-center px-4 py-7 text-center transition-colors duration-300 hover:bg-slate-900/40"
                  >
                    <div className="mb-3 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110">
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
          </RevealOnScroll>
        </div>
      </section>

      {/* ================= PROGRAMS SECTION ================= */}
      <section
        id="programs"
        className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8"
      >
        {/* Section Heading */}
        <RevealOnScroll className="mb-12 text-center">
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
        </RevealOnScroll>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <RevealOnScroll
              key={program.id}
              delay={index * 65}
              className="h-full"
            >
              <div className="h-full transition-transform duration-300 hover:-translate-y-1">
                <ProgramCard program={program} />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ================= WHAT OUR TEAM SAYS SECTION ================= */}
      <section className="bg-black px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <RevealOnScroll className="text-center">
            <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-medium text-emerald-400">
              Employee Stories
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              What our <span className="text-emerald-400">team</span> says
            </h2>

            <p className="mt-2 text-xs text-slate-400 sm:text-sm">
              Approved employee testimonials from people who grew with our
              training programs.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={100}>
            <div className="mt-8 flex min-h-[120px] items-center justify-center rounded-xl border border-dashed border-slate-800/90 bg-[#050914] px-6 py-10 text-center transition-colors duration-300 hover:border-emerald-500/30">
              <p className="text-xs text-slate-500">
                No approved employee testimonials yet.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ================= INTERNSHIP PROGRAM SECTION ================= */}
      <section className="bg-gradient-to-b from-[#040711] via-[#060c1b] to-[#03060e] px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <RevealOnScroll className="mb-14 text-center">
            <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-medium text-emerald-400">
              Real Experience
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="text-emerald-400">Internship</span> Program
            </h2>

            <p className="mx-auto mt-2.5 max-w-xl text-xs leading-relaxed text-slate-400 sm:text-sm">
              Bridge the gap between learning and working with our
              industry-integrated internships
            </p>
          </RevealOnScroll>

          {/* 2-Column Content */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Image Frame */}
            <RevealOnScroll direction="left" className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0b1222] shadow-2xl transition-colors duration-300 hover:border-emerald-500/40">
                <img
                  src="/images/training/internship.jpg"
                  alt="Intern working on a tablet during a hands-on training session"
                  className="h-[270px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[320px]"
                />
                <span className="absolute bottom-4 left-4 animate-pulse rounded-full bg-[#06b66b] px-3.5 py-1 text-[11px] font-semibold text-white shadow-md">
                  Now Accepting Applications
                </span>
              </div>
            </RevealOnScroll>

            {/* Right Launch Career + 2x2 Highlights + Program Details */}
            <RevealOnScroll direction="right" className="lg:col-span-7">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Launch Your Career With Us
              </h3>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                Our merit-based internship program provides hands-on experience
                working on real-world projects alongside industry professionals.
              </p>

              {/* 2x2 Feature Cards */}
              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {internshipHighlights.map((item, index) => (
                  <RevealOnScroll key={item.title} delay={index * 65}>
                    <div className="group h-full rounded-xl border border-slate-800/80 bg-[#070d1b] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/30">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/10 transition-transform duration-300 group-hover:scale-110">
                          {item.icon}
                        </span>
                        <h4 className="text-xs font-bold text-white sm:text-sm">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>

              {/* Program Details Cohort Card */}
              <RevealOnScroll delay={220}>
                <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#070d1b] p-5">
                  <h4 className="text-xs font-semibold text-white">
                    Program Details:
                  </h4>

                  <div className="mt-3 divide-y divide-slate-800/80">
                    {internshipCohorts.map((cohort) => (
                      <div
                        key={cohort.cohort}
                        className="flex items-center justify-between gap-4 py-3 transition-colors duration-200 first:pt-1 last:pb-0 hover:bg-slate-900/30"
                      >
                        <div>
                          <div className="text-xs font-bold text-white sm:text-sm">
                            {cohort.cohort}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {cohort.track}
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-medium transition-colors duration-200 ${
                            cohort.isOpen
                              ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                              : "border border-slate-700/80 bg-slate-800/70 text-slate-300"
                          }`}
                        >
                          {cohort.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ================= FOOTER SECTION ================= */}
      <footer className="bg-[#03060f] px-4 pb-12 pt-14 text-slate-400 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-8">
            {/* BRAND & SOCIALS */}
            <div className="md:col-span-4 lg:col-span-4">
              <div className="inline-block border-y border-emerald-400/50 py-1">
                <div className="text-base font-extrabold tracking-wider text-white">
                  SYNTH<span className="text-emerald-400">01</span>T
                </div>
                <div className="text-[7px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                  GROUP PVT. LTD.
                </div>
              </div>

              <p className="mt-4 max-w-xs text-xs leading-5 text-slate-400">
                Building high-performance software, secure infrastructure, and
                digital systems for ambitious businesses.
              </p>

              {/* Social Circles */}
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 text-[11px] font-semibold text-slate-300 transition hover:-translate-y-0.5 hover:bg-emerald-500/20 hover:text-emerald-400"
                >
                  f
                </a>

                <a
                  href="#tiktok"
                  aria-label="TikTok"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 text-[11px] font-semibold text-slate-300 transition hover:-translate-y-0.5 hover:bg-emerald-500/20 hover:text-emerald-400"
                >
                  ♪
                </a>

                <a
                  href="#linkedin"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 text-[11px] font-semibold text-slate-300 transition hover:-translate-y-0.5 hover:bg-emerald-500/20 hover:text-emerald-400"
                >
                  in
                </a>

                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 text-[11px] font-semibold text-slate-300 transition hover:-translate-y-0.5 hover:bg-emerald-500/20 hover:text-emerald-400"
                >
                  ◎
                </a>
              </div>
            </div>

            {/* FOOTER LINK COLUMNS */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8 lg:col-span-8">
              {footerColumns.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    {col.heading}
                  </h3>

                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="block text-xs leading-5 text-slate-400 transition hover:translate-x-0.5 hover:text-white"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM CONTACT & COPYRIGHT BAR */}
          <div className="mt-12 border-t border-slate-800/80 pt-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              {/* Left Contact Info */}
              <div className="space-y-3 text-xs text-slate-300">
                {/* Top row: Location + Phone */}
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                  {/* Location */}
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>Butwal-06, Amarpath Rupandehi</span>
                  </div>

                  {/* Phone */}
                  <a
                    href="tel:+9779857086391"
                    className="flex items-center gap-2 transition hover:text-emerald-400"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>+977 9857086391</span>
                  </a>
                </div>

                {/* Bottom row: Email */}
                <div>
                  <a
                    href="mailto:synthbitgroup@gmail.com"
                    className="inline-flex items-center gap-2 transition hover:text-emerald-400"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span>synthbitgroup@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Right Copyright */}
              <p className="text-xs text-slate-400 sm:text-right">
                © 2026 Synthbit Technologies. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}