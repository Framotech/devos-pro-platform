'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  EXPLORE_SECTION_META,
  PALETTE_ORDER,
  PALETTE_STYLES,
  STUDIO_SPOTLIGHT_SLIDES,
  type PaletteKey,
  type SpotlightSlide,
} from '@/data/landing';

interface ProjectRecord {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
  category?: string;
  featured?: boolean;
}

const DECK_TRANSITION =
  'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)';

function StudioStageArtwork({ palette }: { palette: PaletteKey }) {
  if (palette === 'cobalt') {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-8 h-48 w-48 rounded-full bg-blue-300/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-8 h-44 w-44 rounded-full bg-sky-300/30 blur-2xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-52 w-52 rounded-full border border-white/80 bg-gradient-to-br from-white/50 via-sky-100/25 to-blue-200/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-[2px]" />
          <div className="absolute h-36 w-36 rounded-full border border-white/85 bg-gradient-to-br from-white/65 via-sky-100/35 to-blue-300/25 shadow-[0_12px_28px_-10px_rgba(37,99,235,0.24),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xs" />
          <div className="absolute h-20 w-20 rotate-12 rounded-2xl border border-white/95 bg-gradient-to-br from-white/90 via-sky-100/60 to-blue-300/35 shadow-[0_12px_26px_-8px_rgba(37,99,235,0.28)]" />
          <div className="absolute h-4 w-4 rounded-full bg-blue-500/85 ring-4 ring-white/90 shadow-[0_0_18px_rgba(37,99,235,0.6)]" />
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 360 360"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="spotlight-cobalt-arc"
              x1="56"
              y1="60"
              x2="304"
              y2="300"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <circle
            cx="180"
            cy="180"
            r="122"
            stroke="url(#spotlight-cobalt-arc)"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />
          <path
            d="M52 180H126L144 152L164 210L184 146L202 198L218 180H308"
            stroke="url(#spotlight-cobalt-arc)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
          />
        </svg>
      </>
    );
  }

  if (palette === 'indigo') {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-6 h-48 w-48 rounded-full bg-indigo-300/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-10 h-44 w-44 rounded-full bg-violet-300/35 blur-2xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="absolute h-28 w-40 -translate-x-10 -translate-y-7 rounded-2xl border border-white/85 bg-gradient-to-br from-white/70 via-indigo-100/35 to-violet-200/25 shadow-[0_12px_28px_-12px_rgba(99,102,241,0.28),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xs" />
          <div className="absolute h-28 w-40 translate-x-9 translate-y-8 rounded-2xl border border-white/85 bg-gradient-to-br from-white/65 via-violet-100/40 to-purple-200/25 shadow-[0_12px_28px_-12px_rgba(124,58,237,0.25),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xs" />
          <div className="relative flex h-24 w-44 flex-col justify-center gap-2.5 rounded-2xl border border-white/95 bg-white/75 px-5 shadow-[0_16px_36px_-14px_rgba(79,70,229,0.28)] backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-500/80 ring-2 ring-indigo-100" />
              <span className="h-2 w-20 rounded-full bg-indigo-200/80" />
            </div>
            <div className="h-2 w-28 rounded-full bg-violet-200/70" />
            <div className="h-2 w-16 rounded-full bg-indigo-100/90" />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-8 h-48 w-48 rounded-full bg-teal-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 -bottom-10 h-44 w-44 rounded-full bg-cyan-300/35 blur-2xl"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 380 360"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="spotlight-teal-wave-1"
            x1="0"
            y1="120"
            x2="380"
            y2="270"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.58" />
          </linearGradient>
          <linearGradient
            id="spotlight-teal-wave-2"
            x1="20"
            y1="150"
            x2="360"
            y2="300"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#2DD4BF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M-10 212C54 148 122 142 188 188C254 234 318 220 390 156V300C318 336 248 330 186 286C122 242 54 248 -10 296V212Z"
          fill="url(#spotlight-teal-wave-1)"
        />
        <path
          d="M-10 212C54 148 122 142 188 188C254 234 318 220 390 156"
          stroke="#FFFFFF"
          strokeOpacity="0.9"
          strokeWidth="1.6"
        />
        <path
          d="M-10 248C58 286 130 252 196 202C262 152 322 154 390 206V360H-10V248Z"
          fill="url(#spotlight-teal-wave-2)"
        />
        <path
          d="M-10 248C58 286 130 252 196 202C262 152 322 154 390 206"
          stroke="#FFFFFF"
          strokeOpacity="0.95"
          strokeWidth="1.75"
        />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-[28%] h-12 w-12 rounded-full border border-white/90 bg-gradient-to-br from-white/80 via-teal-100/50 to-cyan-300/30 shadow-[0_10px_24px_-8px_rgba(13,148,136,0.3)] backdrop-blur-xs"
      >
        <div className="absolute inset-3.5 rounded-full bg-teal-500/80 ring-2 ring-white/85" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[44%] right-[24%] h-10 w-10 rounded-full border border-white/90 bg-gradient-to-br from-white/80 via-cyan-100/50 to-teal-200/30 shadow-[0_8px_20px_-8px_rgba(6,182,212,0.3)] backdrop-blur-xs"
      >
        <div className="absolute inset-3 rounded-full bg-cyan-500/80 ring-2 ring-white/85" />
      </div>
    </>
  );
}

function SpotlightStage({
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
  const { stageGradient } = PALETTE_STYLES[palette];

  return (
    <div className={`relative h-28 w-full overflow-hidden sm:h-full ${stageGradient}`}>
      {showImage ? (
        <Image
          src={image!}
          alt={title}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 540px"
          onError={() => setFailed(true)}
          className="object-cover"
        />
      ) : (
        <StudioStageArtwork palette={palette} />
      )}
    </div>
  );
}

function SpotlightSkeleton() {
  return (
    <div className="mx-auto mt-10 max-w-6xl pr-6 sm:pr-8">
      <div className="grid min-h-[400px] overflow-hidden rounded-3xl border border-slate-200/80 bg-white sm:min-h-[440px] sm:grid-cols-[1.08fr_0.92fr]">
        <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-14">
          <div>
            <div className="h-6 w-36 animate-pulse rounded-full bg-slate-200/60" />
            <div className="mt-5 h-9 w-3/4 animate-pulse rounded-lg bg-slate-200/60" />
            <div className="mt-4 h-4 w-full max-w-md animate-pulse rounded-lg bg-slate-200/60" />
            <div className="mt-2.5 h-4 w-5/6 max-w-md animate-pulse rounded-lg bg-slate-200/60" />
          </div>
          <div className="mt-8 h-11 w-44 animate-pulse rounded-full bg-slate-200/60" />
        </div>
        <div className="h-28 animate-pulse bg-slate-200/60 sm:h-full" />
      </div>
    </div>
  );
}

export default function ExploreSection() {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const exitTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;

    fetch('/api/projects/published')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!active) return;
        const list: ProjectRecord[] = Array.isArray(data) ? data : [];
        const ordered = [
          ...list.filter((item) => item && item.featured),
          ...list.filter((item) => item && !item.featured),
        ];
        setProjects(ordered.slice(0, 5));
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const slides = useMemo<readonly SpotlightSlide[]>(() => {
    if (projects.length === 0) return STUDIO_SPOTLIGHT_SLIDES;

    return projects.map((project, index) => ({
      id: project._id,
      badge: project.category || 'Selected Solution',
      title: project.name,
      description:
        project.description ||
        'Thoughtful software crafted to support clearer, faster real-world decisions.',
      ctaLabel: `Explore ${project.name}`,
      href: `/projects/${project.slug || project._id}`,
      palette: PALETTE_ORDER[index % PALETTE_ORDER.length],
      image: project.image,
    }));
  }, [projects]);

  const slideCount = slides.length;
  const safeActiveIndex = slideCount > 0 ? activeIndex % slideCount : 0;

  const goToSlide = useCallback(
    (nextRaw: number) => {
      if (slideCount <= 1) return;
      const next = ((nextRaw % slideCount) + slideCount) % slideCount;
      setActiveIndex((current) => {
        const normalizedCurrent = current % slideCount;
        if (normalizedCurrent === next) return normalizedCurrent;

        if (exitTimerRef.current !== null) {
          window.clearTimeout(exitTimerRef.current);
        }
        setExitingIndex(normalizedCurrent);
        exitTimerRef.current = window.setTimeout(() => {
          setExitingIndex(null);
          exitTimerRef.current = null;
        }, 650);

        return next;
      });
    },
    [slideCount],
  );

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (loading || slideCount <= 1 || isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      goToSlide(safeActiveIndex + 1);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [loading, slideCount, isPaused, safeActiveIndex, goToSlide]);

  return (
    <section className="overflow-x-clip border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent)] sm:text-[15px]">
            {EXPLORE_SECTION_META.eyebrow}
          </p>

          <Link
            href={EXPLORE_SECTION_META.action.href}
            prefetch
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-sm font-semibold text-slate-700 no-underline shadow-xs transition-all duration-200 hover:border-blue-300/90 hover:text-[var(--accent)] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:min-h-0"
          >
            <span>{EXPLORE_SECTION_META.action.label}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>

        {loading ? (
          <SpotlightSkeleton />
        ) : (
          <div
            className="mx-auto mt-8 max-w-6xl pr-5 sm:mt-10 sm:pr-8"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsPaused(false);
              }
            }}
            onTouchStart={(event) => {
              touchStartXRef.current = event.touches[0]?.clientX ?? null;
              setIsPaused(true);
            }}
            onTouchEnd={(event) => {
              const startX = touchStartXRef.current;
              const endX = event.changedTouches[0]?.clientX ?? null;
              touchStartXRef.current = null;
              setIsPaused(false);
              if (startX !== null && endX !== null) {
                const diff = endX - startX;
                if (Math.abs(diff) > 40) {
                  goToSlide(diff < 0 ? safeActiveIndex + 1 : safeActiveIndex - 1);
                }
              }
            }}
          >
            <div className="relative min-h-[380px] sm:min-h-[440px]">
              {slides.map((slide, index) => {
                const isActive = index === safeActiveIndex;
                const isExiting = index === exitingIndex && !isActive;
                const offset = (index - safeActiveIndex + slideCount) % slideCount;
                const paletteStyle = PALETTE_STYLES[slide.palette];

                let transform = 'translate3d(34px, 0, 0) scale(0.936)';
                let opacity = 0;
                let zIndex = 5;

                if (isActive) {
                  transform = 'translate3d(0px, 0, 0) scale(1)';
                  opacity = 1;
                  zIndex = 30;
                } else if (isExiting) {
                  transform = 'translate3d(-28px, 0, 0) scale(0.96)';
                  opacity = 0;
                  zIndex = 25;
                } else if (offset === 1) {
                  transform = 'translate3d(18px, 0, 0) scale(0.968)';
                  opacity = 0.8;
                  zIndex = 20;
                } else if (offset === 2) {
                  transform = 'translate3d(34px, 0, 0) scale(0.936)';
                  opacity = 0.55;
                  zIndex = 10;
                }

                return (
                  <article
                    key={slide.id}
                    aria-hidden={!isActive}
                    style={{
                      transform,
                      opacity,
                      zIndex,
                      transition: DECK_TRANSITION,
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                    className="absolute inset-0 grid min-h-[380px] grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_22px_50px_-24px_rgba(15,23,42,0.16)] will-change-transform sm:min-h-[440px] sm:grid-cols-[1.08fr_0.92fr]"
                  >
                    <div className="flex flex-col justify-between p-6 sm:p-12 lg:p-14">
                      <div>
                        <span
                          className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${paletteStyle.badgeClass}`}
                        >
                          {slide.badge}
                        </span>

                        <h3 className="mt-5 text-2xl font-bold leading-[1.14] tracking-[-0.025em] text-slate-900 sm:text-3xl lg:text-[34px]">
                          {slide.title}
                        </h3>

                        <p className="mt-4 max-w-md text-base leading-[1.65] text-slate-600 sm:text-[17px]">
                          {slide.description}
                        </p>
                      </div>

                      <div className="mt-6 sm:mt-8">
                        <Link
                          href={slide.href}
                          prefetch
                          tabIndex={isActive ? 0 : -1}
                          className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold no-underline transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${paletteStyle.ctaClass}`}
                        >
                          <span>{slide.ctaLabel}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>

                    <SpotlightStage
                      image={slide.image}
                      title={slide.title}
                      palette={slide.palette}
                    />
                  </article>
                );
              })}
            </div>

            {slideCount > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Featured spotlight slides"
                >
                  {slides.map((slide, index) => {
                    const active = index === safeActiveIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Show ${slide.title}`}
                        onClick={() => goToSlide(index)}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                          active ? 'w-8 bg-[var(--accent)]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous spotlight slide"
                    onClick={() => goToSlide(safeActiveIndex - 1)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-700 shadow-xs transition-all duration-200 hover:border-blue-300/90 hover:text-[var(--accent)] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:h-9 sm:w-9"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next spotlight slide"
                    onClick={() => goToSlide(safeActiveIndex + 1)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-700 shadow-xs transition-all duration-200 hover:border-blue-300/90 hover:text-[var(--accent)] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:h-9 sm:w-9"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
