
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

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080b12]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-black tracking-tight">
            SYNTH<span className="text-cyan-400">BIT</span>
            <span className="ml-1 text-xs text-gray-500">GROUP</span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-gray-300 md:flex">
            <a href="/" className="text-cyan-400">Home</a>
            <a href="/about" className="hover:text-cyan-400">About</a>
            <a href="/services" className="hover:text-cyan-400">Services</a>
            <a href="/training" className="hover:text-cyan-400">Training</a>
            <a href="/blog" className="hover:text-cyan-400">Blog</a>
            <a href="/careers" className="hover:text-cyan-400">Careers</a>
          </div>

          <a
            href="/contact"
            className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-cyan-300"
          >
            Let's Talk ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-32 md:py-44">
        <div className="absolute right-0 top-0 -z-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="mb-8 text-sm font-semibold tracking-[0.3em] text-cyan-400">
            TECHNOLOGY · INNOVATION · EXCELLENCE
          </p>

          <h1 className="max-w-5xl text-6xl font-black leading-[1.05] tracking-tight md:text-8xl">
            WE BUILD
            <br />
            DIGITAL <span className="text-cyan-400">EMPIRES.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            High-performance software and secure infrastructures
            for the modern enterprise.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/contact"
              className="rounded-full bg-cyan-400 px-8 py-4 font-bold text-black hover:bg-cyan-300"
            >
              Start Your Project ↗
            </a>
            <a
              href="/services"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold hover:border-cyan-400"
            >
              Our Expertise →
            </a>
          </div>

          <div className="mt-24 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 md:grid-cols-4">
            {[
              ["150+", "Projects Delivered"],
              ["50+", "Expert Engineers"],
              ["99.9%", "Client Satisfaction"],
              ["24/7", "Technical Support"],
            ].map(([number, label]) => (
              <div key={label}>
                <h3 className="text-3xl font-bold text-cyan-400">{number}</h3>
                <p className="mt-2 text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#0d121d] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[0.3em] text-cyan-400">
            WHAT WE DO
          </p>
          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-5xl font-bold">
              OUR <span className="text-cyan-400">EXPERTISE.</span>
            </h2>
            <p className="max-w-md leading-7 text-gray-400">
              Precision engineering for complex technical challenges.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-2xl border border-white/10 bg-[#111827] p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
              >
                <div className="flex justify-between">
                  <span className="text-sm text-cyan-400">
                    / {service.number}
                  </span>
                  <span className="text-2xl text-gray-500 group-hover:text-cyan-400">
                    ↗
                  </span>
                </div>
                <h3 className="mt-12 text-2xl font-bold">
                  {service.title}
                </h3>
                <p className="mt-5 leading-7 text-gray-400">
                  {service.description}
                </p>
                <p className="mt-8 text-xs tracking-widest text-cyan-400">
                  {service.tags}
                </p>
              </article>
            ))}
          </div>
          <a href="/services" className="mt-10 inline-block text-cyan-400">
            Explore all services →
          </a>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-xs font-bold tracking-[0.3em] text-cyan-400">
            TRUSTED PARTNERSHIPS
          </p>
          <h2 className="mt-5 text-center text-4xl font-bold">
            Built with our clients.
          </h2>
          <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-5">
            {partners.map((partner) => (
              <div
                key={partner}
                className="flex min-h-24 items-center justify-center rounded-xl border border-white/10 p-5 text-center text-sm font-bold tracking-wider text-gray-400"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#0d121d] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[0.3em] text-cyan-400">
            CLIENT TESTIMONIALS
          </p>
          <h2 className="mt-5 text-5xl font-bold">
            Trusted by <span className="text-cyan-400">clients.</span>
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-white/10 bg-[#111827] p-8"
              >
                <div className="text-3xl text-cyan-400">“</div>
                <p className="mt-4 leading-8 text-gray-300">
                  {item.quote}
                </p>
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
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#122536] to-[#0d121d] p-8 md:grid-cols-2 md:p-16">
          <div>
            <p className="font-bold tracking-[0.3em] text-cyan-400">
              ENTERPRISE
            </p>
            <h2 className="mt-5 text-5xl font-black leading-tight">
              ERP SOLUTIONS
              <br />
              REDEFINED.
            </h2>
            <p className="mt-7 leading-8 text-gray-400">
              Our flagship ERP system is designed for the modern era.
              Real-time data, AI-driven insights, and seamless
              multi-platform integration.
            </p>
            <a
              href="/contact"
              className="mt-9 inline-block rounded-full bg-cyan-400 px-7 py-4 font-bold text-black"
            >
              Request Live Demo ↗
            </a>
          </div>
          <div className="flex min-h-72 items-center justify-center rounded-2xl border border-cyan-400/20 bg-[#080b12] p-8">
            <div className="w-full rounded-xl border border-white/10 bg-[#111827] p-6">
              <p className="text-sm text-gray-400">Enterprise Dashboard</p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {["Analytics", "Operations", "Reports", "Performance"].map(
                  (item, index) => (
                    <div key={item} className="rounded-lg bg-[#1b2938] p-5">
                      <div className="h-2 w-12 rounded bg-cyan-400/70" />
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
      <section className="bg-[#0d121d] px-6 py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm font-bold tracking-[0.3em] text-cyan-400">
            OUR PEOPLE
          </p>
          <h2 className="mt-5 text-5xl font-bold">
            The people behind Synthbit
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            A quick look at our leadership, core team, and rising talent.
          </p>
          <a
            href="/about"
            className="mt-9 inline-block rounded-full border border-cyan-400 px-7 py-4 text-cyan-400 hover:bg-cyan-400 hover:text-black"
          >
            Meet the SynthBit team →
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28 text-center">
        <p className="font-bold tracking-[0.3em] text-cyan-400">
          THE NEXT STEP STARTS HERE
        </p>
        <h2 className="mt-6 text-6xl font-black md:text-8xl">
          READY TO
          <br />
          <span className="text-cyan-400">EVOLVE?</span>
        </h2>
        <p className="mx-auto mt-7 max-w-lg leading-7 text-gray-400">
          Don't let legacy systems hold you back. Let's build something
          extraordinary together.
        </p>
        <a
          href="/contact"
          className="mt-10 inline-block rounded-full bg-cyan-400 px-9 py-4 font-bold text-black hover:bg-cyan-300"
        >
          Contact Our Team ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#05070c] px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <a href="/" className="text-2xl font-black">
              SYNTH<span className="text-cyan-400">BIT</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-500">
              Building high-performance software, secure infrastructure,
              and digital systems for ambitious businesses.
            </p>
          </div>
          <div>
            <h3 className="font-bold">Explore</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
              <a href="/about">About Us</a>
              <a href="/services">Services</a>
              <a href="/training">Training</a>
              <a href="/blog">Blog</a>
              <a href="/careers">Careers</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold">Contact</h3>
            <p className="mt-4 text-sm text-gray-400">Butwal-06, Amarpath, Rupandehi</p>
            <p className="mt-3 text-sm text-gray-400">+977 9857086391</p>
            <p className="mt-3 text-sm text-gray-400">synthbitgroup@gmail.com</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-gray-600">
          © {new Date().getFullYear()} SynthBit Group. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
