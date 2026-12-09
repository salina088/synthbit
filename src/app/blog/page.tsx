"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import BlogCard from "../../components/blog/BlogCard";
import FeaturedArticleCard from "../../components/blog/FeaturedArticalCard";
import { blogPosts } from "../../data/blogPosts";

const productLinks = [
  { label: "Services", href: "/services" },
  {
    label: "Data Analytics & Business Intelligence",
    href: "/services/data-analytics",
  },
  {
    label: "IT Consulting & Maintenance Support",
    href: "/services/it-consulting",
  },
  {
    label: "Graphic Design & Branding Solutions",
    href: "/services/graphic-design",
  },
  {
    label: "Cloud Computing & DevOps Solutions",
    href: "/services/cloud-devops",
  },
  {
    label: "AI & Machine Learning (AI/ML)",
    href: "/services/ai-ml",
  },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const resourceLinks = [
  { label: "Blog", href: "/blog", active: true },
  { label: "Training", href: "/training" },
  { label: "Request Demo", href: "/request-demo" },
  { label: "Get a Quote", href: "/get-a-quote" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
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
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const featuredPost = blogPosts[0];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(blogPosts.map((post) => post.category)));
    return ["All", ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const popularPosts = useMemo(() => {
    return [...blogPosts]
      .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
      .slice(0, 3);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* ================= INSIGHTS & TRENDS HERO + FEATURED ARTICLE ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#050b18] via-[#071124] to-black px-4 pb-12 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.09),transparent_65%)]" />

        <div className="relative mx-auto max-w-5xl">
          <RevealOnScroll immediate delay={0} className="text-center">
            <span className="inline-block rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-400">
              Latest Updates
            </span>

            <h1 className="mt-4 text-4xl font-black uppercase leading-tight tracking-tight text-white sm:text-5xl md:text-[54px]">
              INSIGHTS &amp;{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500 bg-clip-text text-transparent">
                TRENDS
              </span>
            </h1>

            <p className="mx-auto mt-3.5 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
              Stay updated with the latest in technology, business growth, and
              industry insights from our expert team.
            </p>

            <a
              href="#articles-section"
              className="group mt-5 inline-flex flex-col items-center gap-1 text-[9px] font-medium uppercase tracking-[0.18em] text-slate-400 transition-colors duration-300 hover:text-emerald-400"
            >
              <span>EXPLORE ARTICLES</span>
              <span
                aria-hidden="true"
                className="text-xs text-slate-400 transition-transform duration-300 group-hover:translate-y-1 group-hover:text-emerald-400"
              >
                ↓
              </span>
            </a>
          </RevealOnScroll>

          <RevealOnScroll
            id="featured-article"
            immediate
            delay={150}
            className="mt-9 sm:mt-10"
          >
            {featuredPost && <FeaturedArticleCard post={featuredPost} />}
          </RevealOnScroll>
        </div>
      </section>

      {/* ================= FILTER BAR + 2-COLUMN GRID + SIDEBAR ================= */}
      <section
        id="articles-section"
        className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Main Column: Search + Category Dropdown + 2-Col Cards */}
          <div className="lg:col-span-8">
            <RevealOnScroll className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <svg
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  className="w-full rounded-lg border border-slate-800 bg-[#070b14] py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-400 transition focus:border-emerald-400/60 focus:outline-none sm:text-sm"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter articles by category"
                className="w-full rounded-lg border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-xs text-slate-200 transition focus:border-emerald-400/60 focus:outline-none sm:w-40 sm:text-sm"
              >
                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                    className="bg-[#070b14]"
                  >
                    {category}
                  </option>
                ))}
              </select>
            </RevealOnScroll>

            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {filteredPosts.map((post, index) => (
                  <RevealOnScroll
                    key={post.id}
                    delay={index * 70}
                    className="h-full"
                  >
                    <BlogCard post={post} />
                  </RevealOnScroll>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-slate-800/80 bg-[#070b14] p-10 text-center">
                <p className="text-sm font-semibold text-white">
                  No matching articles found
                </p>
                <p className="mt-1.5 text-xs text-slate-400">
                  Try clearing your search term or selecting another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  className="mt-4 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/20"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>

          {/* Right Sidebar: Categories + Popular Posts */}
          <aside className="space-y-6 lg:col-span-4">
            <RevealOnScroll delay={80}>
              <div className="rounded-xl border border-slate-800/90 bg-[#070b14] p-5 shadow-lg">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <svg
                    className="h-4 w-4 text-emerald-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.432 0l6.568-6.568a2.426 2.426 0 0 0 0-3.432z" />
                    <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
                  </svg>
                  <span>Categories</span>
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  aria-label="Sidebar category filter"
                  className="mt-4 w-full rounded-lg border border-slate-800 bg-[#050811] px-3.5 py-2.5 text-xs text-slate-200 transition focus:border-emerald-400/60 focus:outline-none sm:text-sm"
                >
                  {categories.map((category) => (
                    <option
                      key={category}
                      value={category}
                      className="bg-[#070b14]"
                    >
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={140}>
              <div className="rounded-xl border border-slate-800/90 bg-[#070b14] p-5 shadow-lg">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <svg
                    className="h-4 w-4 text-emerald-400"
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
                  <span>Popular Posts</span>
                </div>

                <div className="mt-4 space-y-4">
                  {popularPosts.map((item) => (
                    <Link
                      key={item.id}
                      href={`/blog/${item.slug}`}
                      className="group flex items-start gap-3 rounded-lg p-1.5 transition hover:bg-slate-900/60"
                    >
                      <div className="flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-1">
                        <img
                          src={item.image || "/images/blog/synthbit.jpg"}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="line-clamp-2 text-xs font-semibold leading-snug text-white transition-colors group-hover:text-emerald-400">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {item.date}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </aside>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-slate-900 bg-black px-4 pb-8 pt-14 text-slate-300 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex flex-col leading-none">
                <span className="text-2xl font-black tracking-tight text-white">
                  SYNTH<span className="text-emerald-500">8</span>1T
                </span>
                <span className="mt-1 text-[9px] font-semibold tracking-[0.28em] text-slate-300">
                  GROUP PVT. LTD.
                </span>
              </Link>

              <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-400">
                Building high-performance software, secure infrastructure, and
                digital systems for ambitious businesses.
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 bg-[#0b101b] text-slate-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.3H7.5v3.2h2.7V22h3.3z" />
                  </svg>
                </a>

                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 bg-[#0b101b] text-slate-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 bg-[#0b101b] text-slate-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 13.02c0-2.74-1.46-4.01-3.41-4.01-1.57 0-2.27.86-2.66 1.47V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.27-.66.88-1.35 1.9-1.35 1.34 0 1.87 1.02 1.87 2.52V19.5h3.38v-6.48z" />
                  </svg>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 bg-[#0b101b] text-slate-300 transition hover:border-emerald-400/50 hover:text-emerald-400"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Product Column */}
            <div className="lg:col-span-3">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-400">
                PRODUCT
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {productLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="leading-relaxed text-slate-300 transition hover:text-emerald-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div className="lg:col-span-2">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-400">
                COMPANY
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-slate-300 transition hover:text-emerald-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div className="lg:col-span-2">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-400">
                RESOURCES
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {resourceLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={
                        item.active
                          ? "border-b border-emerald-400 pb-0.5 font-medium text-emerald-400"
                          : "text-slate-300 transition hover:text-emerald-400"
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Column */}
            <div className="lg:col-span-1">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-400">
                LEGAL
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {legalLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="whitespace-nowrap text-slate-300 transition hover:text-emerald-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Contact & Copyright Row */}
          <div className="mt-12 border-t border-slate-800/90 pt-6">
            <div className="flex flex-col justify-between gap-4 text-xs text-slate-300 sm:flex-row sm:items-end">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      className="h-3.5 w-3.5 text-emerald-400"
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
                  </span>

                  <a
                    href="tel:+9779857086391"
                    className="inline-flex items-center gap-1.5 transition hover:text-emerald-400"
                  >
                    <svg
                      className="h-3.5 w-3.5 text-emerald-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>+977 9857086391</span>
                  </a>
                </div>

                <div>
                  <a
                    href="mailto:synthbitgroup@gmail.com"
                    className="inline-flex items-center gap-1.5 transition hover:text-emerald-400"
                  >
                    <svg
                      className="h-3.5 w-3.5 text-emerald-400"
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

              <p className="text-[11px] text-slate-400">
                © 2026 Synthbit Technologies. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}