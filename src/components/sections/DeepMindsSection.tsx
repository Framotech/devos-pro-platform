'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  DEEPMINDS_SECTION_META,
  PALETTE_ORDER,
  STUDIO_RESEARCH_NOTES,
  type PaletteKey,
  type ResearchArticle,
} from '@/data/landing';

interface PostRecord {
  _id: string;
  title: string;
  slug: string;
  body?: string;
  excerpt?: string;
  coverImage?: string;
  category?: string;
  published?: boolean;
  readTime?: number;
}

function stripMarkdown(input: string) {
  return input
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~>-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveReadMinutes(post: PostRecord) {
  if (post.readTime && post.readTime > 0) return Math.round(post.readTime);
  const words = stripMarkdown(post.body || '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(3, Math.ceil(words / 220));
}

function ResearchLeadVisual({ image, title }: { image?: string; title: string }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(image && image.trim() && !failed);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-blue-100/90 via-sky-50 to-indigo-100/70 sm:aspect-[2/1]">
      {showImage ? (
        <Image
          src={image!}
          alt={title}
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 58vw"
          onError={() => setFailed(true)}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        >
          <div className="pointer-events-none absolute -top-16 -left-12 h-64 w-64 rounded-full bg-blue-300/35 blur-3xl" />
          <div className="pointer-events-none absolute right-6 -bottom-16 h-60 w-60 rounded-full bg-indigo-300/35 blur-3xl" />
          <div className="pointer-events-none absolute top-1/3 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-sky-200/45 blur-2xl" />

          <svg
            viewBox="0 0 720 405"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient
                id="research-lead-wave-back"
                x1="0"
                y1="110"
                x2="720"
                y2="340"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.18" />
                <stop offset="50%" stopColor="#6366F1" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient
                id="research-lead-wave-mid"
                x1="40"
                y1="150"
                x2="680"
                y2="375"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
                <stop offset="48%" stopColor="#38BDF8" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#818CF8" stopOpacity="0.24" />
              </linearGradient>
              <linearGradient
                id="research-lead-wave-front"
                x1="0"
                y1="230"
                x2="720"
                y2="405"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.14" />
                <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0.18" />
              </linearGradient>
            </defs>

            <path
              d="M-20 226C95 130 225 126 355 204C485 282 605 260 740 156V320C605 384 475 376 350 304C225 232 95 242 -20 330V226Z"
              fill="url(#research-lead-wave-back)"
            />
            <path
              d="M-20 226C95 130 225 126 355 204C485 282 605 260 740 156"
              stroke="#FFFFFF"
              strokeOpacity="0.92"
              strokeWidth="2"
            />
            <path
              d="M-20 274C108 334 242 280 370 202C498 124 612 128 740 218V366C612 292 492 282 368 350C244 418 108 416 -20 356V274Z"
              fill="url(#research-lead-wave-mid)"
            />
            <path
              d="M-20 274C108 334 242 280 370 202C498 124 612 128 740 218"
              stroke="#FFFFFF"
              strokeOpacity="0.95"
              strokeWidth="2.2"
            />
            <path
              d="M-20 326C136 244 284 252 426 310C548 360 648 342 740 282V415H-20V326Z"
              fill="url(#research-lead-wave-front)"
            />
            <path
              d="M-20 326C136 244 284 252 426 310C548 360 648 342 740 282"
              stroke="#FFFFFF"
              strokeOpacity="0.9"
              strokeWidth="1.6"
            />
          </svg>

          <div className="pointer-events-none absolute top-[26%] left-[24%] h-14 w-14 rounded-full border border-white/90 bg-gradient-to-br from-white/80 via-sky-100/50 to-blue-300/30 shadow-[0_12px_28px_-10px_rgba(37,99,235,0.3)] backdrop-blur-xs transition-transform duration-700 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-2">
            <div className="absolute inset-4 rounded-full bg-blue-500/80 ring-2 ring-white/90" />
          </div>
          <div className="pointer-events-none absolute top-[34%] right-[22%] h-11 w-11 rounded-full border border-white/90 bg-gradient-to-br from-white/80 via-indigo-100/55 to-blue-200/35 shadow-[0_10px_24px_-10px_rgba(99,102,241,0.3)] backdrop-blur-xs transition-transform duration-700 ease-out group-hover:-translate-x-1.5 group-hover:translate-y-1.5">
            <div className="absolute inset-3.5 rounded-full bg-indigo-500/80 ring-2 ring-white/85" />
          </div>
        </div>
      )}
    </div>
  );
}

function ResearchRowThumbnail({
  image,
  title,
  palette,
}: {
  image?: string;
  title: string;
  palette: PaletteKey;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(image && image.trim() && !failed);

  const bgByPalette: Record<PaletteKey, string> = {
    cobalt: 'bg-gradient-to-br from-blue-100/90 via-sky-50 to-white',
    indigo: 'bg-gradient-to-br from-indigo-100/90 via-violet-50 to-white',
    teal: 'bg-gradient-to-br from-teal-100/90 via-cyan-50 to-white',
  };

  return (
    <div
      className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24 ${bgByPalette[palette]}`}
    >
      {showImage ? (
        <Image
          src={image!}
          alt={title}
          fill
          unoptimized
          sizes="96px"
          onError={() => setFailed(true)}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full items-center justify-center transition-transform duration-500 group-hover:scale-105"
        >
          {palette === 'cobalt' && (
            <>
              <div className="absolute -top-3 -right-3 h-14 w-14 rounded-full bg-blue-300/35 blur-lg" />
              <div className="h-14 w-14 rounded-full border border-white/85 bg-white/40 backdrop-blur-[2px]" />
              <div className="absolute h-8 w-8 rounded-full border border-white/95 bg-gradient-to-br from-white/85 via-sky-100/70 to-blue-300/40 shadow-xs" />
              <div className="absolute h-2.5 w-2.5 rounded-full bg-blue-500/80 ring-2 ring-white/90" />
            </>
          )}

          {palette === 'indigo' && (
            <>
              <div className="absolute -bottom-3 -left-3 h-14 w-14 rounded-full bg-violet-300/40 blur-lg" />
              <div className="absolute h-10 w-10 -translate-x-2 -translate-y-2 rounded-xl border border-white/85 bg-white/55 shadow-xs backdrop-blur-[2px]" />
              <div className="absolute h-10 w-10 translate-x-2 translate-y-2 rounded-xl border border-white/95 bg-gradient-to-br from-white/85 via-indigo-100/60 to-violet-300/40 shadow-xs" />
              <div className="absolute h-2.5 w-2.5 rounded-full bg-indigo-500/80 ring-2 ring-white/90" />
            </>
          )}

          {palette === 'teal' && (
            <>
              <div className="absolute -top-3 -left-3 h-14 w-14 rounded-full bg-teal-300/35 blur-lg" />
              <svg viewBox="0 0 96 96" fill="none" className="absolute inset-0 h-full w-full">
                <path
                  d="M-8 60C14 38 36 38 54 54C72 70 86 64 104 44V96H-8V60Z"
                  fill="#14B8A6"
                  fillOpacity="0.2"
                />
                <path
                  d="M-8 60C14 38 36 38 54 54C72 70 86 64 104 44"
                  stroke="#FFFFFF"
                  strokeOpacity="0.92"
                  strokeWidth="1.6"
                />
                <path
                  d="M-8 72C18 82 40 68 60 52C76 40 90 42 104 54V96H-8V72Z"
                  fill="#FFFFFF"
                  fillOpacity="0.58"
                />
              </svg>
              <div className="relative h-7 w-7 rounded-full border border-white/90 bg-gradient-to-br from-white/85 via-teal-100/60 to-cyan-300/40 shadow-xs">
                <div className="absolute inset-2 rounded-full bg-teal-500/80 ring-2 ring-white/85" />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function ResearchSkeleton() {
  return (
    <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-slate-200/60 sm:aspect-[2/1]" />
        <div className="mt-5 h-3.5 w-40 animate-pulse rounded bg-slate-200/60" />
        <div className="mt-3 h-7 w-4/5 animate-pulse rounded-lg bg-slate-200/60" />
        <div className="mt-3 h-4 w-full max-w-xl animate-pulse rounded bg-slate-200/60" />
        <div className="mt-2 h-4 w-3/4 max-w-xl animate-pulse rounded bg-slate-200/60" />
      </div>
      <div className="divide-y divide-slate-200/80 lg:col-span-5">
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="flex items-start gap-5 py-6 first:pt-0 last:pb-0">
            <div className="h-20 w-20 shrink-0 animate-pulse rounded-2xl bg-slate-200/60 sm:h-24 sm:w-24" />
            <div className="flex-1">
              <div className="h-5 w-5/6 animate-pulse rounded bg-slate-200/60" />
              <div className="mt-2 h-3.5 w-28 animate-pulse rounded bg-slate-200/60" />
              <div className="mt-2.5 h-3.5 w-full animate-pulse rounded bg-slate-200/60" />
              <div className="mt-1.5 h-3.5 w-4/5 animate-pulse rounded bg-slate-200/60" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DeepMindsSection() {
  const [posts, setPosts] = useState<PostRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;

    fetch('/api/posts')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!active) return;
        const published = Array.isArray(data)
          ? data.filter((post: PostRecord) => post && post.published).slice(0, 7)
          : [];
        setPosts(published);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = 0;
    let revealed = false;

    const checkVisibility = () => {
      rafId = 0;
      if (revealed) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.88) {
        revealed = true;
        setIsVisible(true);
        window.removeEventListener('scroll', scheduleCheck);
        window.removeEventListener('resize', scheduleCheck);
        observer.disconnect();
      }
    };

    const scheduleCheck = () => {
      if (!rafId && !revealed) {
        rafId = window.requestAnimationFrame(checkVisibility);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) scheduleCheck();
      },
      { threshold: 0.08 },
    );

    observer.observe(el);
    scheduleCheck();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  const articles = useMemo<readonly ResearchArticle[]>(() => {
    if (posts.length === 0) return STUDIO_RESEARCH_NOTES;

    return posts.map((post, index) => ({
      id: post._id,
      title: post.title,
      category: post.category || 'Research',
      readMinutes: resolveReadMinutes(post),
      excerpt: post.excerpt?.trim() || stripMarkdown(post.body || ''),
      href: `/blog/${post.slug || post._id}`,
      image: post.coverImage,
      palette: index === 0 ? 'cobalt' : PALETTE_ORDER[(index - 1) % PALETTE_ORDER.length],
    }));
  }, [posts]);

  const leadArticle = articles[0];
  const secondaryArticles = articles.slice(1, 7);

  return (
    <section ref={sectionRef} className="border-t border-slate-200/70 bg-white/75 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-6 sm:gap-4">
          <h2 className="text-xl font-bold tracking-[-0.025em] text-[var(--accent)] sm:text-2xl">
            {DEEPMINDS_SECTION_META.heading}
          </h2>

          <Link
            href={DEEPMINDS_SECTION_META.action.href}
            prefetch
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-sm font-medium text-slate-700 no-underline transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:min-h-0 sm:px-5 sm:py-2.5"
          >
            <span>{DEEPMINDS_SECTION_META.action.label}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>

        {loading ? (
          <ResearchSkeleton />
        ) : (
          <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {leadArticle && (
              <div
                className="will-change-transform lg:col-span-7"
                style={{
                  transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 28px, 0)',
                  opacity: isVisible ? 1 : 0,
                  transition:
                    'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <Link
                  href={leadArticle.href}
                  prefetch
                  className="group block no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <ResearchLeadVisual image={leadArticle.image} title={leadArticle.title} />

                  <div className="mt-5 font-sans antialiased">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-semibold text-[var(--accent)]">
                        {leadArticle.category}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span>{leadArticle.readMinutes} min read</span>
                    </div>

                    <h3 className="mt-3 font-sans text-2xl font-semibold leading-[1.22] tracking-[-0.025em] text-slate-900 transition-colors group-hover:text-[var(--accent)] sm:text-[28px]">
                      {leadArticle.title}
                    </h3>

                    {leadArticle.excerpt && (
                      <p className="mt-2.5 line-clamp-2 max-w-xl font-sans text-[15px] font-normal leading-[1.65] text-slate-600">
                        {leadArticle.excerpt}
                      </p>
                    )}

                    <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[var(--accent)]">
                      <span>Read article</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </div>
            )}

            {secondaryArticles.length > 0 && (
              <div
                className="will-change-transform lg:col-span-5"
                style={{
                  transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 28px, 0)',
                  opacity: isVisible ? 1 : 0,
                  transition:
                    'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: '110ms',
                }}
              >
                <div className="group/feed relative h-[400px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-y-auto motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none] sm:h-[490px] lg:h-[520px]">
                  <div className="minds-vertical-feed flex flex-col will-change-transform group-focus-within/feed:[animation-play-state:paused] group-hover/feed:[animation-play-state:paused] motion-reduce:animate-none">
                    {[0, 1].map((copyIndex) => (
                      <div
                        key={copyIndex}
                        aria-hidden={copyIndex === 1}
                        className={`flex flex-col ${copyIndex === 1 ? 'motion-reduce:hidden' : ''}`}
                      >
                        {secondaryArticles.map((article, index) => {
                          const rowPalette = PALETTE_ORDER[index % PALETTE_ORDER.length];

                          return (
                            <div
                              key={`${copyIndex}-${article.id}`}
                              className="border-b border-slate-200/80 py-5"
                            >
                              <Link
                                href={article.href}
                                prefetch
                                tabIndex={copyIndex === 1 ? -1 : 0}
                                className="group flex items-start gap-5 no-underline transition-all duration-300 ease-out hover:translate-x-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                              >
                                <ResearchRowThumbnail
                                  image={article.image}
                                  title={article.title}
                                  palette={rowPalette}
                                />

                                <div className="min-w-0 flex-1 font-sans antialiased">
                                  <div className="flex items-start justify-between gap-2">
                                    <h3 className="font-sans text-[16px] font-semibold leading-snug tracking-[-0.015em] text-slate-900 transition-colors group-hover:text-[var(--accent)]">
                                      {article.title}
                                    </h3>
                                    <ArrowRight
                                      className="mt-1 h-4 w-4 shrink-0 -translate-x-1.5 text-[var(--accent)] opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                                      strokeWidth={2.2}
                                      aria-hidden="true"
                                    />
                                  </div>

                                  <p className="mt-1 text-xs font-medium text-slate-400">
                                    {article.category} · {article.readMinutes} min read
                                  </p>

                                  {article.excerpt && (
                                    <p className="mt-1.5 line-clamp-2 text-sm font-normal leading-[1.55] text-slate-600">
                                      {article.excerpt}
                                    </p>
                                  )}
                                </div>
                              </Link>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes mindsVerticalFeed {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(0, -50%, 0);
          }
        }
        .minds-vertical-feed {
          animation: mindsVerticalFeed 26s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .minds-vertical-feed {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
