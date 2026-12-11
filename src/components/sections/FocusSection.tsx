'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FOCUS_PORTALS, FOCUS_SECTION_META, type FocusPortalItem } from '@/data/landing';

function FocusPortalVisual({ id }: { id: FocusPortalItem['id'] }) {
  if (id === 'clinical') {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -left-10 h-52 w-52 rounded-full bg-blue-300/35 blur-3xl transition-transform duration-700 ease-out group-hover:scale-115"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 -bottom-10 h-40 w-40 rounded-full bg-sky-300/30 blur-2xl transition-transform duration-700 ease-out group-hover:translate-x-2 group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-44 w-44 rounded-full border border-white/80 bg-gradient-to-br from-white/45 via-sky-100/25 to-blue-200/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] backdrop-blur-[2px] transition-transform duration-700 ease-out group-hover:scale-112" />
          <div className="absolute h-30 w-30 rounded-full border border-white/85 bg-gradient-to-br from-white/60 via-sky-100/35 to-blue-300/25 shadow-[0_8px_24px_-8px_rgba(37,99,235,0.22),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xs transition-transform duration-700 ease-out group-hover:scale-108 group-hover:-translate-y-1" />
          <div className="absolute h-16 w-16 rounded-full border border-white/95 bg-gradient-to-br from-white/85 via-sky-100/70 to-blue-400/35 shadow-[0_6px_20px_-4px_rgba(37,99,235,0.32)] transition-transform duration-500 ease-out group-hover:scale-115 group-hover:-translate-y-1.5" />
          <div className="absolute h-3.5 w-3.5 rounded-full bg-blue-500/80 shadow-[0_0_16px_rgba(37,99,235,0.65)] ring-4 ring-white/80 transition-transform duration-500 ease-out group-hover:scale-125 group-hover:-translate-y-1.5" />
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 360 208"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        >
          <defs>
            <radialGradient id="focus-pulse-ring" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#2563EB" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </radialGradient>
            <linearGradient
              id="focus-pulse-arc"
              x1="90"
              y1="30"
              x2="270"
              y2="180"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <circle cx="180" cy="104" r="96" fill="url(#focus-pulse-ring)" />
          <circle
            cx="180"
            cy="104"
            r="84"
            stroke="url(#focus-pulse-arc)"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />
          <path
            d="M68 104H132L147 84L164 126L180 78L196 116L210 104H292"
            stroke="url(#focus-pulse-arc)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
          />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/45 to-transparent"
        />
      </>
    );
  }

  if (id === 'research') {
    return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-8 h-48 w-48 rounded-full bg-indigo-300/35 blur-3xl transition-transform duration-700 ease-out group-hover:translate-x-2 group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-violet-300/35 blur-2xl transition-transform duration-700 ease-out group-hover:-translate-x-2 group-hover:scale-110"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 360 208"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-1"
        >
          <defs>
            <linearGradient
              id="focus-constellation-line"
              x1="60"
              y1="36"
              x2="290"
              y2="168"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <g stroke="url(#focus-constellation-line)" strokeWidth="1.35">
            <line x1="74" y1="128" x2="136" y2="74" />
            <line x1="136" y1="74" x2="206" y2="108" />
            <line x1="206" y1="108" x2="274" y2="62" />
            <line x1="136" y1="74" x2="220" y2="48" />
            <line x1="206" y1="108" x2="262" y2="148" />
            <line x1="74" y1="128" x2="166" y2="152" />
            <line x1="166" y1="152" x2="206" y2="108" />
          </g>
          <circle
            cx="220"
            cy="48"
            r="4"
            fill="#FFFFFF"
            fillOpacity="0.9"
            stroke="#818CF8"
            strokeWidth="1.25"
          />
          <circle
            cx="166"
            cy="152"
            r="4.5"
            fill="#FFFFFF"
            fillOpacity="0.88"
            stroke="#A78BFA"
            strokeWidth="1.25"
          />
          <circle cx="262" cy="148" r="3.5" fill="#C4B5FD" fillOpacity="0.9" />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-11 left-[31%] h-14 w-14 rounded-full border border-white/90 bg-gradient-to-br from-white/75 via-indigo-100/45 to-violet-300/30 shadow-[0_10px_24px_-8px_rgba(99,102,241,0.34),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xs transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:translate-x-1"
        >
          <div className="absolute inset-4 rounded-full bg-indigo-500/75 shadow-[0_0_12px_rgba(99,102,241,0.65)] ring-2 ring-white/85" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[43%] left-[52%] h-11 w-11 rounded-full border border-white/90 bg-gradient-to-br from-white/75 via-violet-100/50 to-indigo-300/35 shadow-[0_10px_22px_-8px_rgba(124,58,237,0.3),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xs transition-transform duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-1.5"
        >
          <div className="absolute inset-3.5 rounded-full bg-violet-500/75 ring-2 ring-white/85" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[54%] left-[16%] h-9 w-9 rounded-full border border-white/85 bg-gradient-to-br from-white/70 via-indigo-100/45 to-indigo-300/25 shadow-[0_8px_18px_-6px_rgba(99,102,241,0.24)] backdrop-blur-[2px] transition-transform duration-700 ease-out group-hover:-translate-x-1.5 group-hover:translate-y-1"
        >
          <div className="absolute inset-3 rounded-full bg-indigo-400/80 ring-2 ring-white/80" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-[18%] h-8 w-8 rounded-full border border-white/85 bg-gradient-to-br from-white/75 via-violet-100/50 to-indigo-200/30 shadow-[0_8px_18px_-6px_rgba(124,58,237,0.24)] backdrop-blur-[2px] transition-transform duration-700 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-2"
        >
          <div className="absolute inset-2.5 rounded-full bg-violet-400/80 ring-2 ring-white/80" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/45 to-transparent"
        />
      </>
    );
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-8 h-48 w-48 rounded-full bg-teal-300/35 blur-3xl transition-transform duration-700 ease-out group-hover:translate-x-3 group-hover:scale-110"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 -bottom-10 h-44 w-44 rounded-full bg-cyan-300/35 blur-2xl transition-transform duration-700 ease-out group-hover:-translate-x-2 group-hover:scale-110"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 380 208"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-6 inset-y-0 h-full w-[calc(100%+3rem)] transition-transform duration-700 ease-out group-hover:-translate-x-2.5 group-hover:-translate-y-0.5"
      >
        <defs>
          <linearGradient
            id="focus-ribbon-back"
            x1="0"
            y1="60"
            x2="380"
            y2="165"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0.22" />
            <stop offset="52%" stopColor="#06B6D4" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path
          d="M-10 124C48 64 114 58 178 102C242 146 310 132 390 72V162C312 198 238 194 176 154C114 114 48 122 -10 176V124Z"
          fill="url(#focus-ribbon-back)"
        />
        <path
          d="M-10 124C48 64 114 58 178 102C242 146 310 132 390 72"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 380 208"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-6 inset-y-0 h-full w-[calc(100%+3rem)] transition-transform duration-700 ease-out group-hover:translate-x-3 group-hover:-translate-y-1"
      >
        <defs>
          <linearGradient
            id="focus-ribbon-mid"
            x1="20"
            y1="84"
            x2="360"
            y2="170"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#2DD4BF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M-10 144C56 178 126 150 192 106C258 62 320 64 390 112V168C322 128 256 124 192 162C128 200 56 206 -10 182V144Z"
          fill="url(#focus-ribbon-mid)"
        />
        <path
          d="M-10 144C56 178 126 150 192 106C258 62 320 64 390 112"
          stroke="#FFFFFF"
          strokeOpacity="0.92"
          strokeWidth="1.75"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 380 208"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-6 inset-y-0 h-full w-[calc(100%+3rem)] transition-transform duration-700 ease-out group-hover:translate-x-1.5 group-hover:translate-y-0.5"
      >
        <defs>
          <linearGradient
            id="focus-ribbon-front"
            x1="0"
            y1="120"
            x2="380"
            y2="195"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <path
          d="M-10 164C70 114 146 118 220 150C284 178 338 168 390 134V208H-10V164Z"
          fill="url(#focus-ribbon-front)"
        />
        <path
          d="M-10 164C70 114 146 118 220 150C284 178 338 168 390 134"
          stroke="#FFFFFF"
          strokeOpacity="0.9"
          strokeWidth="1.4"
        />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/45 to-transparent"
      />
    </>
  );
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export default function FocusSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flashTimerRef = useRef<number | null>(null);

  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.opacity = '1';
        card.style.transform = 'none';
      });
      return;
    }

    let rafId = 0;

    const applyScrollProgress = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const vh = window.innerHeight || 1;
      const sectionTop = section.getBoundingClientRect().top;
      const raw = clamp((vh * 0.88 - sectionTop) / Math.max(vh * 0.48, 1), 0, 1);

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const cardProgress = clamp((raw - index * 0.18) / 0.55, 0, 1);
        const eased = 1 - Math.pow(1 - cardProgress, 3);
        const translateY = (1 - eased) * 40;

        card.style.opacity = eased.toFixed(3);
        card.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      });
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyScrollProgress);
      }
    };

    applyScrollProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  const triggerClickFlash = (index: number) => {
    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    setClickedIndex(index);
    flashTimerRef.current = window.setTimeout(() => {
      setClickedIndex(null);
      flashTimerRef.current = null;
    }, 220);
  };

  return (
    <section
      id="focus"
      ref={sectionRef}
      className="scroll-mt-20 border-t border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--accent)] sm:text-[15px]">
            {FOCUS_SECTION_META.eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[var(--text)] sm:text-4xl lg:text-[42px]">
            {FOCUS_SECTION_META.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-[1.6] text-slate-600 sm:text-lg">
            {FOCUS_SECTION_META.subheadline}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
          {FOCUS_PORTALS.map((portal, index) => {
            const isFlashing = clickedIndex === index;

            return (
              <div
                key={portal.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="flex flex-col will-change-transform"
              >
                <Link
                  href={portal.href}
                  onPointerDown={() => triggerClickFlash(index)}
                  onClick={() => triggerClickFlash(index)}
                  className={`group relative flex min-h-[360px] flex-1 cursor-pointer select-none flex-col justify-between overflow-hidden rounded-3xl border bg-white no-underline transition-all duration-300 ease-out hover:-translate-y-1.5 focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-400/55 focus-visible:outline-none active:scale-[0.985] active:border-blue-500 active:ring-4 active:ring-blue-400/55 active:shadow-[0_0_32px_rgba(37,99,235,0.5)] active:duration-75 sm:min-h-[420px] ${
                    isFlashing
                      ? 'border-blue-500 ring-4 ring-sky-400/70 shadow-[0_0_36px_rgba(56,189,248,0.6)] duration-75'
                      : 'border-slate-200/90 hover:border-blue-300/90 hover:shadow-[0_20px_44px_-16px_rgba(15,23,42,0.12)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/70 bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white"
                  >
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2.2}
                    />
                  </span>

                  <div className={`relative h-52 w-full overflow-hidden ${portal.stageClassName}`}>
                    <FocusPortalVisual id={portal.id} />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-8 pt-6">
                    <div>
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-slate-900">
                        {portal.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-slate-600">
                        {portal.description}
                      </p>
                    </div>

                    <p className="mt-6 text-xs font-medium tracking-wide text-slate-400">
                      {portal.kicker}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
