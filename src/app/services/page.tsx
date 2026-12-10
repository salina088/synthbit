"use client";

import { useState } from "react";
import ServiceCard, {
  type Service,
} from "../../components/services/ServiceCard";

const services: Service[] = [
  {
    id: 1,
    title: "Data Analytics & Business Intelligence",
    description:
      "We help executives make data-backed operational decisions through clean data aggregation and real-time visualization.",
    image: "/images/services/businessanalytics.jpg",
    tags: ["data", "analytics"],
    slug: "data-analytics-and-business-intelligence",
  },
  {
    id: 2,
    title: "IT Consulting & Maintenance Support",
    description:
      "We act as your extended engineering team, ensuring that enterprise systems stay secure, updated, and fault-tolerant.",
    image: "/images/services/itsupport.jpg",
    tags: ["consulting", "maintenance"],
    slug: "it-consulting-and-maintenance-support",
  },
  {
    id: 3,
    title: "Graphic Design & Branding Solutions",
    description:
      "We create coherent, memorable visual identities that align with your business values and appeal to your target market.",
    image: "/images/services/graphicsdesigning.jpg",
    tags: ["branding", "graphic-design"],
    slug: "graphic-design-and-branding-solutions",
  },
  {
    id: 4,
    title: "Cloud Computing & DevOps Solutions",
    description:
      "We help businesses embrace smarter cloud solutions and streamline their development and operations.",
    image: "/images/services/devops.jpg",
    tags: ["cloud", "devops"],
    slug: "cloud-computing-and-devops-solutions",
  },
  {
    id: 5,
    title: "AI & Machine Learning (AI/ML)",
    description:
      "We bring cutting-edge data science with business intelligence to help businesses explore new opportunities.",
    image: "/images/services/ai.jpg",
    tags: ["AI", "machine-learning"],
    slug: "ai-and-machine-learning-aiml",
  },
  {
    id: 6,
    title: "Content Management System (CMS)",
    description:
      "We build intuitive CMS interfaces that empower your team to manage website content with ease.",
    image: "/images/services/cms.jpg",
    tags: ["CMS", "web-solutions"],
    slug: "content-management-system-cms",
  },
  {
    id: 7,
    title: "Digital Marketing",
    description:
      "We focus on measurable results through digital marketing strategies, targeted campaigns and creative solutions.",
    image: "/images/services/digitalmarketing.jpg",
    tags: ["marketing", "digital"],
    slug: "digital-marketing",
  },
  {
    id: 8,
    title: "Software Development",
    description:
      "We build reliable, scalable software applications tailored to your business requirements.",
    image: "/images/services/softwaredevelopment.jpg",
    tags: ["software", "development"],
    slug: "software-development",
  },
  {
    id: 9,
    title: "Mobile Application Development",
    description:
      "We create user-friendly mobile applications with modern technologies and industry knowledge.",
    image: "/images/services/mobileapplicationdevelopment.jpg",
    tags: ["mobile", "applications"],
    slug: "mobile-application-development",
  },
];

const statistics = [
  { icon: "〈〉", value: "150+", label: "Projects Delivered" },
  { icon: "♧", value: "50+", label: "Expert Engineers" },
  { icon: "✓", value: "99.9%", label: "Client Satisfaction" },
  { icon: "◷", value: "24/7", label: "Support Available" },
];

const methodology = [
  {
    number: "01",
    icon: "♧",
    color: "bg-sky-500",
    title: "Discovery & Strategy",
    description:
      "We dive deep into your business goals, analyze requirements, and create a strategic roadmap.",
    duration: "1-2 weeks",
  },
  {
    number: "02",
    icon: "✿",
    color: "bg-fuchsia-500",
    title: "Design & Prototyping",
    description:
      "Our designers craft intuitive interfaces and interactive prototypes for your approval.",
    duration: "2-3 weeks",
  },
  {
    number: "03",
    icon: "〈〉",
    color: "bg-emerald-500",
    title: "Development & Testing",
    description:
      "Agile development with continuous integration, testing, and client feedback loops.",
    duration: "4-12 weeks",
  },
  {
    number: "04",
    icon: "🚀",
    color: "bg-orange-500",
    title: "Deployment & Launch",
    description:
      "Seamless deployment, performance optimization, and 24/7 monitoring after launch.",
    duration: "1-2 weeks",
  },
  {
    number: "05",
    icon: "↗",
    color: "bg-indigo-500",
    title: "Support & Growth",
    description:
      "Ongoing maintenance, updates, and continuous improvement based on analytics.",
    duration: "Ongoing",
  },
];

const technologies = [
  { name: "React", icon: "〈〉" },
  { name: "Next.js", icon: "〈〉" },
  { name: "Node.js", icon: "▤" },
  { name: "Python", icon: "〈〉" },
  { name: "AWS", icon: "☁" },
  { name: "Docker", icon: "▤" },
  { name: "Kubernetes", icon: "▤" },
  { name: "MongoDB", icon: "▤" },
  { name: "PostgreSQL", icon: "▤" },
  { name: "TypeScript", icon: "〈〉" },
  { name: "Tailwind", icon: "◉" },
  { name: "Figma", icon: "◉" },
];

const reasons = [
  {
    icon: "♢",
    title: "Enterprise-Grade Security",
    description:
      "Bank-level encryption and security best practices built into every solution.",
  },
  {
    icon: "ϟ",
    title: "Lightning Fast Performance",
    description:
      "Optimized code and infrastructure for maximum speed and efficiency.",
  },
  {
    icon: "♧",
    title: "Dedicated Support Team",
    description:
      "24/7 support from experts who know your project inside out.",
  },
];

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Timelines vary depending on scope and complexity. Smaller websites or MVPs typically take 3–6 weeks, while full-scale platforms and custom enterprise systems generally take 8–16+ weeks.",
  },
  {
    question: "Do you provide ongoing maintenance?",
    answer:
      "Yes. We offer ongoing support, security updates, performance monitoring, and feature enhancements after launch so your product continues to scale smoothly.",
  },
  {
    question: "What is your development process?",
    answer:
      "We follow a structured 5-phase workflow: Discovery & Strategy, Design & Prototyping, Development & Testing, Deployment & Launch, and Support & Growth.",
  },
  {
    question: "Can you work with our existing team?",
    answer:
      "Absolutely. We can integrate directly with your internal engineers, designers, or product managers as a dedicated extension of your team.",
  },
  {
    question: "What about data security and NDAs?",
    answer:
      "We routinely sign NDAs before project discovery and follow strict security practices, access controls, and data protection standards across every engagement.",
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

export default function ServicesPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO SECTION */}
      <section className="relative bg-[#0c1427] px-4 pb-20 pt-12 sm:pt-16">

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.08),transparent_65%)]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[9px] font-semibold text-emerald-400">
            What We Offer
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            OUR{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              EXPERTISE.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
            We provide a full suite of digital solutions to help your business
            stay competitive, secure, and future-ready in today&apos;s
            fast-paced digital landscape.
          </p>

          <a
            href="#services"
            className="mt-5 inline-block text-[9px] font-medium uppercase tracking-wider text-slate-400 hover:text-emerald-400"
          >
            Explore Services
          </a>

        </div>

        {/* STATISTICS */}
        <div className="absolute -bottom-12 left-1/2 z-10 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2">

          <div className="grid grid-cols-2 divide-x divide-y divide-slate-700/70 overflow-hidden rounded-xl border border-slate-700/80 bg-[#030819]/95 shadow-xl backdrop-blur-md sm:grid-cols-4 sm:divide-y-0">

            {statistics.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center px-2 py-4 text-center sm:py-5"
              >
                <span className="mb-2 text-2xl font-semibold text-emerald-400">
                  {item.icon}
                </span>

                <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                  {item.value}
                </h3>

                <p className="mt-1 text-[9px] text-slate-400 sm:text-[10px]">
                  {item.label}
                </p>
              </div>
            ))}

          </div>
        </div>

      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8"
      >

        {/* SECTION HEADING */}
        <div className="mb-9 text-center">

          <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[9px] font-medium text-emerald-400">
            Our Services
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            What We Deliver
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs leading-6 text-slate-400 sm:text-sm">
            Comprehensive solutions tailored to your unique business needs.
          </p>

        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

      </section>

      {/* ================= METHODOLOGY SECTION ================= */}
      <section className="relative overflow-hidden bg-[#0c1427] px-4 py-16 sm:py-20">

        {/* Background Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.04),transparent_65%)]" />

        {/* Section Heading */}
        <div className="relative mb-12 text-center">

          <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[9px] font-medium text-emerald-400">
            Our Methodology
          </span>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
            How We Bring Ideas to Life
          </h2>

          <p className="mt-3 text-xs text-slate-400 sm:text-sm">
            A proven, transparent process that delivers results
          </p>

        </div>

        {/* Methodology Timeline */}
        <div className="relative mx-auto max-w-5xl">

          <div className="flex flex-col gap-10 sm:gap-10">

            {methodology.map((step, index) => (
              <div
                key={step.number}
                className={`flex w-full ${
                  index % 2 === 0
                    ? "justify-start"
                    : "justify-end"
                }`}
              >

                {/* Process Card */}
                <div className="relative w-full max-w-md rounded-xl border border-slate-700/40 bg-[#151e32] p-5 shadow-lg transition-all duration-300 hover:border-emerald-400/40 hover:shadow-emerald-500/5 sm:p-6">

                  {/* Number Badge */}
                  <span className="absolute -top-2 left-4 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold text-white shadow-md">
                    {step.number}
                  </span>

                  {/* Card Heading */}
                  <div className="mb-3 mt-3 flex items-center gap-3">

                    {/* Icon */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${step.color} text-lg font-bold text-white`}
                    >
                      {step.icon}
                    </div>

                    <h3 className="text-sm font-bold text-white sm:text-base">
                      {step.title}
                    </h3>

                  </div>

                  {/* Description */}
                  <p className="mb-4 text-xs leading-6 text-slate-400 sm:text-sm">
                    {step.description}
                  </p>

                  {/* Duration */}
                  <div className="flex items-center gap-2 text-[11px] font-medium text-emerald-400">

                    <span className="text-sm">◷</span>

                    <span>{step.duration}</span>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= TECH STACK SECTION ================= */}
      <section className="bg-black px-4 py-16 sm:py-20">

        {/* Heading */}
        <div className="mb-10 text-center">

          <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[9px] font-medium text-emerald-400">
            Tech Stack
          </span>

          <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
            Technologies We Master
          </h2>

          <p className="mt-3 text-xs text-slate-400 sm:text-sm">
            Cutting-edge tools and frameworks for modern solutions
          </p>

        </div>

        {/* Technology Grid */}
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6">

          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group flex min-h-[105px] flex-col items-center justify-center gap-3 rounded-xl border border-slate-800/70 bg-[#080b17] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-[#101b25]"
            >

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-xl font-bold text-emerald-400 transition-all group-hover:bg-emerald-500/20">
                {tech.icon}
              </div>

              <h3 className="text-xs font-semibold text-white">
                {tech.name}
              </h3>

            </div>
          ))}

        </div>

      </section>

      {/* ================= WHY CHOOSE US SECTION ================= */}
      <section className="bg-[#090d1c] px-4 py-16 sm:py-20">

        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}
          <div>

            <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[9px] font-medium text-emerald-400">
              Why Choose Us
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              What Makes Us{" "}
              <span className="text-emerald-400">
                Different
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-xs leading-6 text-slate-400 sm:text-sm">
              We combine technical excellence with business acumen to deliver
              solutions that drive real results.
            </p>

            {/* Reasons */}
            <div className="mt-7 space-y-6">

              {reasons.map((reason) => (
                <div
                  key={reason.title}
                  className="flex items-start gap-4"
                >

                  {/* Icon */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-lg font-bold text-emerald-400">
                    {reason.icon}
                  </div>

                  {/* Text */}
                  <div>

                    <h3 className="text-sm font-bold text-white">
                      {reason.title}
                    </h3>

                    <p className="mt-1 text-xs leading-6 text-slate-400">
                      {reason.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">

            <div className="absolute -inset-3 rounded-2xl bg-emerald-500/10 blur-xl" />

            <div className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-[#111a2c] p-3 shadow-xl">

              <img
                src="/images/services/whychooseus.jpg"
                className="h-[260px] w-full rounded-xl object-cover sm:h-[350px]"
              />

            </div>

          </div>

        </div>

      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="bg-black px-4 py-16 sm:py-24">

        {/* Heading */}
        <div className="mb-10 text-center">

          <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-950/70 px-3 py-1 text-[10px] font-medium text-emerald-400">
            Common Questions
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-2 text-xs text-slate-400 sm:text-sm">
            Everything you need to know about working with us
          </p>

        </div>

        {/* Accordion List */}
        <div className="mx-auto max-w-3xl space-y-3">

          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-lg border border-slate-800/80 bg-[#070b14] transition-colors hover:border-slate-700"
              >

                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-xs font-medium text-slate-100 sm:text-sm"
                >
                  <span>{faq.question}</span>

                  <span
                    className={`shrink-0 text-xs text-slate-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-400" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-800/70 px-5 pb-4 pt-3 text-xs leading-6 text-slate-400 sm:text-sm">
                    {faq.answer}
                  </div>
                )}

              </div>
            );
          })}

        </div>

      </section>

      {/* ================= CTA BANNER SECTION ================= */}
      <section className="bg-[#09b865] px-4 py-14 text-center sm:py-16">

        <div className="mx-auto max-w-3xl">

          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to Transform Your Business?
          </h2>

          <p className="mt-3 text-xs text-emerald-50/95 sm:text-sm">
            Let&apos;s discuss your project and find the perfect solution for your needs.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">

            <a
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
            >
              <span>Start Your Project</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="/demo"
              className="inline-flex items-center justify-center rounded-md bg-[#20c97a] px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/20 transition hover:bg-[#19b86e]"
            >
              Request a Demo
            </a>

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
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 text-[11px] font-semibold text-slate-300 transition hover:bg-emerald-500/20 hover:text-emerald-400"
                >
                  f
                </a>

                <a
                  href="#tiktok"
                  aria-label="TikTok"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 text-[11px] font-semibold text-slate-300 transition hover:bg-emerald-500/20 hover:text-emerald-400"
                >
                  ♪
                </a>

                <a
                  href="#linkedin"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 text-[11px] font-semibold text-slate-300 transition hover:bg-emerald-500/20 hover:text-emerald-400"
                >
                  in
                </a>

                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 text-[11px] font-semibold text-slate-300 transition hover:bg-emerald-500/20 hover:text-emerald-400"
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
                          className="block text-xs leading-5 text-slate-400 transition hover:text-white"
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

              {/* Left Contact Info (2 rows on left side) */}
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