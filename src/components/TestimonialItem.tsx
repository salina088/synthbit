interface TestimonialItem {
  initial: string;
  avatarBg: string;
  name: string;
  role: string;
  quote: string;
  badge: string;
}

const testimonials: TestimonialItem[] = [
  {
    initial: "S",
    avatarBg: "bg-teal-600 text-white",
    name: "Sujata Bhandari",
    role: "Marketing Manager",
    quote:
      "We are very satisfied with the quality of work delivered by SynthBit. Their team combines good design, strong technical knowledge, and professional customer service.",
    badge: "client",
  },
  {
    initial: "A",
    avatarBg: "bg-sky-600 text-white",
    name: "Anita Poudel",
    role: "Business Consultant",
    quote:
      "Our experience with SynthBit has been very positive. From planning to development and deployment, everything was handled professionally. I would definitely recommend them for software and IT solutions.",
    badge: "client",
  },
  {
    initial: "R",
    avatarBg: "bg-cyan-600 text-white",
    name: "Roshan Adhikari",
    role: "Entrepreneur",
    quote:
      "The best thing about SynthBit is their ability to understand the actual business problem before suggesting a solution. Their approach is practical, professional, and result-oriented.",
    badge: "client",
  },
  {
    initial: "N",
    avatarBg: "bg-teal-600 text-white",
    name: "Nisha Karki",
    role: "client",
    quote:
      "We were looking for a reliable IT company, and SynthBit exceeded our expectations. They delivered the project on time and provided excellent technical support even after completion.",
    badge: "client",
  },
  {
    initial: "P",
    avatarBg: "bg-emerald-600 text-white",
    name: "Prabin Gautam",
    role: "client",
    quote:
      "SynthBit helped us improve our digital presence with a professional website and smooth system integration. Their team is technically strong, responsive, and easy to work with",
    badge: "client",
  },
  {
    initial: "S",
    avatarBg: "bg-teal-600 text-white",
    name: "Sagar Shrestha",
    role: "client",
    quote:
      "Working with SynthBit was a great experience. Their team understood our business needs clearly and delivered a modern and reliable solution. The communication and support were excellent throughout the project.",
    badge: "client",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#080c15] px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
          CLIENT TESTIMONIALS
        </p>
        <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
          Trusted by <span className="text-emerald-400">clients</span>
        </h2>
        <p className="mt-3 text-sm text-gray-400 sm:text-base">
          Real feedback from clients who have used our services.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={`${item.name}-${item.quote.slice(0, 12)}`}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#12161f] p-7 transition duration-300 hover:border-emerald-400/40"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${item.avatarBg}`}
                    >
                      {item.initial}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-400">{item.role}</p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="select-none font-serif text-2xl leading-none text-emerald-500/45"
                  >
                    ”
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <div
                    aria-label="5 out of 5 stars"
                    className="flex items-center gap-1 text-xs text-amber-400"
                  >
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                    VERIFIED FEEDBACK
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-gray-300">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6">
                <span className="inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  {item.badge}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}