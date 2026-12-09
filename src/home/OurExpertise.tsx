import Image from "next/image";
import Link from "next/link";

interface ExpertiseItem {
  title: string;
  description: string;
  image: string;
  href: string;
}

const expertiseItems: ExpertiseItem[] = [
  {
    title: "Data Analytics & Business Intelligence",
    description:
      "We help executives make data-backed operational decisions through clean data aggregation and real-time visualization.",
    image: "/images/analytics.jpg",
    href: "/services#analytics",
  },
  {
    title: "IT Consulting & Maintenance Support",
    description:
      "We act as your extended engineering team, ensuring that enterprise systems stay secure, updated, and fault-tolerant.",
    image: "/images/itsupport.jpg",
    href: "/services#it-consulting",
  },
  {
    title: "Graphic Design & Branding Solutions",
    description:
      "We create coherent, memorable visual identities that align with your business values and appeal to your target market.",
    image: "/images/graphic.jpg",
    href: "/services#branding",
  },
  {
    title: "Cloud Computing & DevOps Solutions",
    description:
      "We help businesses eliminate server downtime, accelerate feature deployment, and cut cloud hosting overheads.",
    image: "/images/devop.jpg",
    href: "/services#devops",
  },
];

export default function OurExpertise() {
  return (
    <section className="bg-[#050811] px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
              OUR <span className="text-emerald-400">EXPERTISE.</span>
            </h2>
            <p className="mt-3 text-sm text-gray-300 sm:text-base">
              Precision engineering for complex technical challenges.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-1.5 border-b-2 border-emerald-400 pb-1 text-sm font-semibold text-white transition hover:text-emerald-400"
          >
            View All Services <span aria-hidden="true">&gt;</span>
          </Link>
        </div>

        {/* 4-Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expertiseItems.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#090e1a] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#0d1424]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug text-white">
                  {item.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>
              </div>

              <Link
                href={item.href}
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 transition group-hover:gap-3 group-hover:text-emerald-300"
              >
                EXPLORE <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}