import Link from "next/link";
import OurExpertise from "../home/OurExpertise";

const services = [
  {
    number: "01",
    title: "Data Analytics & Business Intelligence",
    description:
      "We help executives make data-backed operational decisions through clean data aggregation and real-time visualization.",
    tags: "DATA • ANALYTICS • BI",
  },
  {
    number: "02",
    title: "IT Consulting & Maintenance Support",
    description:
      "We act as your extended engineering team, ensuring that enterprise systems stay secure, updated, and fault-tolerant.",
    tags: "IT • CONSULTING • SUPPORT",
  },
  {
    number: "03",
    title: "Graphic Design & Branding Solutions",
    description:
      "We create coherent, memorable visual identities that align with your business values and appeal to your target market.",
    tags: "DESIGN • BRANDING",
  },
  {
    number: "04",
    title: "Cloud Computing & DevOps Solutions",
    description:
      "We help businesses eliminate server downtime, accelerate feature deployment, and cut cloud hosting overheads.",
    tags: "CLOUD • DEVOPS",
  },
];

const partners = [
  "BHATTRAI FURNITURE",
  "GRACE CONSULTANCY",
  "SIYA STEELS",
  "OMKARA TRAVELS",
  "LIVO FURNITURE",
];

const testimonials = [
  {
    name: "Sujata Bhandari",
    role: "Marketing Manager",
    quote:
      "We are very satisfied with the quality of work delivered by SynthBit. Their team combines good design, strong technical knowledge, and professional customer service.",
  },
  {
    name: "Anita Poudel",
    role: "Business Consultant",
    quote:
      "Our experience with SynthBit has been very positive. From planning to development and deployment, everything was handled professionally.",
  },
  {
    name: "Roshan Adhikari",
    role: "Entrepreneur",
    quote:
      "The best thing about SynthBit is their ability to understand the actual business problem before suggesting a solution.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#060911] text-white">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[calc(100vh-72px)] items-center justify-center overflow-hidden px-6 py-24 text-center">
        {/* Circuit Board SVG Pattern Overlay */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="circuit-grid"
              width="160"
              height="160"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 20 50 L 50 80 L 110 80 M 140 0 L 140 40 L 110 70 M 0 120 L 60 120 L 90 150 L 160 150"
                fill="none"
                stroke="#2563eb"
                strokeWidth="1.2"
              />
              <path
                d="M 80 0 L 80 30 L 100 50 M 0 40 L 35 40 L 55 20 M 120 160 L 120 115 L 145 90"
                fill="none"
                stroke="#10b981"
                strokeWidth="1"
              />
              <circle cx="50" cy="80" r="3" fill="#3b82f6" />
              <circle cx="110" cy="80" r="3" fill="#10b981" />
              <circle cx="100" cy="50" r="2.5" fill="#10b981" />
              <circle cx="55" cy="20" r="2.5" fill="#3b82f6" />
              <rect
                x="68"
                y="108"
                width="24"
                height="24"
                rx="3"
                fill="none"
                stroke="#1d4ed8"
                strokeWidth="1.2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-grid)" />
        </svg>

        {/* Radial Vignette Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.12)_0%,_rgba(6,9,17,0.88)_65%,_#060911_100%)]" />

        {/* Center Hero Content */}
        <div className="relative z-10 mx-auto max-w-5xl">
          <h1 className="text-5xl font-black uppercase leading-[1.02] tracking-tight sm:text-7xl md:text-8xl">
            <span className="inline-flex items-center justify-center text-white">
              WE CREATE
              <span className="ml-1 inline-block h-[0.95em] w-[3px] animate-pulse bg-emerald-400" />
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500 bg-clip-text text-transparent">
              DIGITAL
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500 bg-clip-text text-transparent">
              EMPIRES.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-gray-200 sm:text-xl">
            High-performance software and secure infrastructures for the
            modern enterprise.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-black shadow-lg transition hover:bg-gray-200"
            >
              Start Your Project <span>→</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-emerald-400 hover:bg-white/15"
            >
              Our Expertise
            </Link>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-white/10 bg-[#090d16] px-6 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[
            ["150+", "Projects Delivered"],
            ["50+", "Expert Engineers"],
            ["99.9%", "Client Satisfaction"],
            ["24/7", "Technical Support"],
          ].map(([number, label]) => (
            <div key={label}>
              <h3 className="text-3xl font-extrabold text-emerald-400 md:text-4xl">
                {number}
              </h3>
              <p className="mt-2 text-sm text-gray-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR EXPERTISE COMPONENT */}
      <OurExpertise />

      {/* SERVICES */}
      <section className="bg-[#080c15] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.3em] text-emerald-400">
            WHAT WE DO
          </p>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-4xl font-black sm:text-5xl">
              OUR{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
                EXPERTISE.
              </span>
            </h2>
            <p className="max-w-md leading-7 text-gray-400">
              Precision engineering for complex technical challenges.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-2xl border border-white/10 bg-[#0d1320] p-8 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50"
              >
                <div className="flex justify-between">
                  <span className="text-sm font-semibold text-emerald-400">
                    / {service.number}
                  </span>
                  <span className="text-2xl text-gray-500 transition group-hover:text-emerald-400">
                    ↗
                  </span>
                </div>
                <h3 className="mt-10 text-2xl font-bold">{service.title}</h3>
                <p className="mt-4 leading-7 text-gray-400">
                  {service.description}
                </p>
                <p className="mt-8 text-xs font-semibold tracking-widest text-emerald-400">
                  {service.tags}
                </p>
              </article>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-10 inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300"
          >
            Explore all services →
          </Link>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-xs font-bold tracking-[0.3em] text-emerald-400">
            TRUSTED PARTNERSHIPS
          </p>
          <h2 className="mt-4 text-center text-4xl font-bold">
            Built with our clients.
          </h2>
          <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-5">
            {partners.map((partner) => (
              <div
                key={partner}
                className="flex min-h-24 items-center justify-center rounded-xl border border-white/10 bg-[#0a0f1a] p-5 text-center text-sm font-bold tracking-wider text-gray-400 transition hover:border-emerald-500/40 hover:text-white"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#080c15] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.3em] text-emerald-400">
            CLIENT TESTIMONIALS
          </p>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              clients.
            </span>
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-white/10 bg-[#0d1320] p-8"
              >
                <div className="text-3xl font-bold text-emerald-400">“</div>
                <p className="mt-4 leading-8 text-gray-300">{item.quote}</p>
                <div className="mt-8 border-t border-white/10 pt-5">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ERP */}
      <section className="px-6 py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#0e2629] to-[#090d16] p-8 md:grid-cols-2 md:p-16">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-emerald-400">
              ENTERPRISE
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              ERP SOLUTIONS
              <br />
              REDEFINED.
            </h2>
            <p className="mt-6 leading-8 text-gray-300">
              Our flagship ERP system is designed for the modern era.
              Real-time data, AI-driven insights, and seamless
              multi-platform integration.
            </p>
            <Link
              href="/contact"
              className="mt-9 inline-block rounded-full bg-emerald-500 px-7 py-4 text-sm font-bold text-black transition hover:bg-emerald-400"
            >
              Request Live Demo ↗
            </Link>
          </div>
          <div className="flex min-h-72 items-center justify-center rounded-2xl border border-emerald-400/20 bg-[#060911] p-8">
            <div className="w-full rounded-xl border border-white/10 bg-[#0d1320] p-6">
              <p className="text-sm text-gray-400">Enterprise Dashboard</p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {["Analytics", "Operations", "Reports", "Performance"].map(
                  (item, index) => (
                    <div key={item} className="rounded-lg bg-[#131c2e] p-5">
                      <div className="h-2 w-12 rounded bg-emerald-400/80" />
                      <p className="mt-4 text-sm text-gray-300">{item}</p>
                      <p className="mt-2 text-xl font-bold">
                        {["98%", "24/7", "1.2K", "99%"][index]}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-[#080c15] px-6 py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-emerald-400">
            OUR PEOPLE
          </p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            The people behind SynthBit
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            A quick look at our leadership, core team, and rising talent.
          </p>
          <Link
            href="/about"
            className="mt-9 inline-block rounded-full border border-emerald-400 px-7 py-4 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400 hover:text-black"
          >
            Meet the SynthBit team →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28 text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-emerald-400">
          THE NEXT STEP STARTS HERE
        </p>
        <h2 className="mt-6 text-5xl font-black sm:text-7xl md:text-8xl">
          READY TO
          <br />
          <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
            EVOLVE?
          </span>
        </h2>
        <p className="mx-auto mt-7 max-w-lg leading-7 text-gray-400">
          Don&apos;t let legacy systems hold you back. Let&apos;s build something
          extraordinary together.
        </p>
        <Link
          href="/contact"
          className="mt-10 inline-block rounded-full bg-emerald-500 px-9 py-4 text-sm font-bold text-black transition hover:bg-emerald-400"
        >
          Contact Our Team ↗
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#04060b] px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <Link href="/" className="text-2xl font-black tracking-wider">
              SYNTH<span className="text-emerald-400">B</span>IT
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-500">
              Building high-performance software, secure infrastructure,
              and digital systems for ambitious businesses.
            </p>
          </div>
          <div>
            <h3 className="font-bold">Explore</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
              <Link href="/about">About Us</Link>
              <Link href="/services">Services</Link>
              <Link href="/training">Training</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/careers">Careers</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <h3 className="font-bold">Contact</h3>
            <p className="mt-4 text-sm text-gray-400">
              Butwal-06, Amarpath, Rupandehi
            </p>
            <p className="mt-3 text-sm text-gray-400">+977 9857086391</p>
            <p className="mt-3 text-sm text-gray-400">synthbitgroup@gmail.com</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-gray-600">
          &copy; {new Date().getFullYear()} SynthBit Group Pvt. Ltd. All rights reserved.
        </div>
      </footer>
    </main>
  );
}