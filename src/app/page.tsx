import Link from "next/link";
import Image from "next/image";
import OurExpertise from "../home/OurExpertise";
import TestimonialItem from "../components/TestimonialItem";
import TypewriterWord from "../components/TypeWriterWord"
const partners = [
  "BHATTRAI FURNITURE",
  "GRACE CONSULTANCY",
  "SIYA STEELS",
  "OMKARA TRAVELS",
  "LIVO FURNITURE",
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

      {/* OUR EXPERTISE COMPONENT */}
      <OurExpertise />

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

      {/* TESTIMONIALS COMPONENT */}
      <TestimonialItem />

      {/* ERP */}
      <section className="px-6 py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-3xl border border-white/10 bg-[#080d18] p-8 md:grid-cols-12 md:p-16">
          <div className="md:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-400">
              ENTERPRISE
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-[1.08] tracking-tight sm:text-5xl">
              <span className="text-emerald-400">ERP SOLUTIONS</span>
              <br />
              REDEFINED.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-gray-300 sm:text-base">
              Our flagship ERP system is designed for the modern era.
              Real-time data, AI-driven insights, and seamless
              multi-platform integration.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Request Live Demo
            </Link>
          </div>

          {/* Image Slot (add your image src in public/images/...) */}
          <div className="md:col-span-7">
            <div className="relative aspect-[16/10] min-h-[300px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#12161f] sm:min-h-[360px]">
              <Image
                src="/images/erp.jpg"
                alt="Enterprise ERP dashboard analytics"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a6847] md:grid-cols-12">
          <div className="flex flex-col justify-center p-8 md:col-span-5 md:p-16">
            <h2 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl">
              READY TO
              <br />
              EVOLVE?
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-emerald-50/90 sm:text-base">
              Don&apos;t let legacy systems hold you back. Let&apos;s build
              something extraordinary together.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-emerald-50"
              >
                <span>Contact Our Team</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Image Slot (add your image src in public/images/...) */}
          <div className="relative aspect-[16/10] min-h-[300px] w-full overflow-hidden bg-[#12161f] md:col-span-7 md:aspect-auto md:min-h-[420px]">
            <Image
              src="/images/cta.jpg"
              alt="Team collaborating around laptops"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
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