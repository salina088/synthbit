"use client";

import Link from "next/link";
import type { BlogPost } from "../../data/blogPosts";

interface FeaturedArticleCardProps {
  post: BlogPost;
}

export default function FeaturedArticleCard({
  post,
}: FeaturedArticleCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-[#076848] via-[#0a525c] to-[#0f3f82] p-6 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/35 hover:shadow-emerald-950/50 sm:p-8 lg:p-9">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Badge, Title, Excerpt, Meta & CTA */}
        <div className="text-left lg:col-span-5">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-medium text-white/95 backdrop-blur-sm">
            {post.badge}
          </span>

          <h2 className="mt-3.5 text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl lg:text-[26px]">
            {post.title}
          </h2>

          <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-emerald-50/90">
            {post.excerpt}
          </p>

          {/* Date, Read Time, Author */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-emerald-50/85">
            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-emerald-200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                <line x1="16" x2="16" y1="2" y2="6" />
                <line x1="8" x2="8" y1="2" y2="6" />
                <line x1="3" x2="21" y1="10" y2="10" />
              </svg>
              <span>{post.date}</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-emerald-200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{post.readTime}</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-emerald-200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{post.author}</span>
            </span>
          </div>

          {/* Read Featured Story Button */}
          <div className="mt-5">
            <Link
              href={`/blog/${post.slug}`}
              className="group/btn inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-slate-900"
            >
              <span>Read Featured Story</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/btn:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Right Column: Image Card */}
        <div className="lg:col-span-7">
          <div className="relative flex h-[205px] w-full items-center justify-center overflow-hidden rounded-xl bg-white shadow-lg transition-transform duration-300 group-hover:scale-[1.01] sm:h-[230px] lg:h-[245px]">
            <img
              src={post.image || "/images/blog/synthbit.jpg"}
              alt={post.title}
              className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </article>
  );
}