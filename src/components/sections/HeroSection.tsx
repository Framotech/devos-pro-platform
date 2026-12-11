'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const hasSettledRef = useRef(false);
  const hasLeftHeroRef = useRef(false);

  const [hasSettled, setHasSettled] = useState(false);
  const [isInView, setIsInView] = useState(true);

  // Scroll-linked zoom on video + subtle lift/fade on foreground copy
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const videoEl = videoRef.current;
    const copyEl = copyRef.current;

    if (prefersReducedMotion) {
      if (videoEl) videoEl.style.transform = 'none';
      if (copyEl) {
        copyEl.style.transform = 'none';
        copyEl.style.opacity = '1';
      }
      return;
    }

    let rafId = 0;

    const applyScrollTransform = () => {
      rafId = 0;
      const section = sectionRef.current;
      const video = videoRef.current;
      const copy = copyRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollSpan = Math.max(section.offsetHeight, window.innerHeight * 0.75, 1);
      const progress = Math.min(Math.max(-rect.top / scrollSpan, 0), 1);

      if (video) {
        const scale = 1 + progress * 0.08;
        video.style.transform = `scale(${scale.toFixed(4)})`;
      }

      if (copy) {
        const translateY = -progress * 36;
        const opacity = Math.max(0.15, 1 - progress * 0.9);
        copy.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
        copy.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyScrollTransform);
      }
    };

    applyScrollTransform();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // IntersectionObserver: pause/resume intro off-screen; toggle ambient glow once settled
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!entry) return;

        if (!entry.isIntersecting) {
          hasLeftHeroRef.current = true;
          setIsInView(false);
          if (!hasSettledRef.current) {
            video?.pause();
          }
          return;
        }

        setIsInView(true);

        if (hasLeftHeroRef.current && !hasSettledRef.current && video) {
          void video.play().catch(() => {});
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleVideoEnded = () => {
    videoRef.current?.pause();
    hasSettledRef.current = true;
    setHasSettled(true);
  };

  const handleWatchOverview = () => {
    const nextSection = sectionRef.current?.nextElementSibling;
    if (!nextSection) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nextSection.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-72px)] w-full items-center justify-center overflow-hidden bg-[var(--bg-canvas)]"
    >
      {/* Plays once from start to finish, then freezes cleanly on the final frame */}
      <video
        ref={videoRef}
        src="/media/hero-showcase.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={handleVideoEnded}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Calm luminous breathing glow once settled on the final sphere frame */}
      {hasSettled && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="hero-ambient-glow h-full w-full bg-[radial-gradient(ellipse_44%_44%_at_50%_54%,rgba(56,189,248,0.22)_0%,rgba(37,99,235,0.12)_42%,transparent_74%)]"
            style={{ animationPlayState: isInView ? 'running' : 'paused' }}
          />
        </div>
      )}

      {/* Soft, even light-mode readability overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/65 backdrop-blur-[1px]"
      />

      {/* Subtle radial-masked architectural tech grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(to_right,rgba(15,23,42,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.055)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_18%,#000_25%,transparent_85%)] [-webkit-mask-image:radial-gradient(ellipse_75%_55%_at_50%_18%,#000_25%,transparent_85%)]"
      />

      {/* Subtle bottom edge blend into page canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg-canvas)] to-transparent"
      />

      {/* Foreground copy & CTAs */}
      <div
        ref={copyRef}
        className="relative z-10 mx-auto -mt-4 flex w-full max-w-5xl flex-col items-center px-5 py-12 text-center will-change-transform sm:px-6 sm:py-16 md:-mt-14"
      >
        <h1 className="text-[34px] leading-[1.1] font-bold tracking-[-0.035em] text-[var(--text)] min-[400px]:text-4xl sm:text-5xl md:text-6xl md:leading-[1.06] lg:text-[68px]">
          <span className="block">Smarter tools for</span>
          <span className="block bg-gradient-to-r from-[var(--text)] via-[#1E3A8A] to-[var(--accent)] bg-clip-text pb-1 text-transparent sm:whitespace-nowrap">
            health and modern work.
          </span>
        </h1>

        <p className="mt-5 max-w-md text-base leading-[1.6] font-normal text-slate-600 sm:mt-6 sm:max-w-2xl sm:text-xl md:mt-7 md:text-[21px] md:leading-[1.55]">
          Thoughtful software, clear data insights, and practical learning built to help people and
          organizations make better decisions.
        </p>

        <div className="mt-8 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center sm:gap-4 md:mt-11">
          <Link href="/contact" className="btn btn-primary group w-full sm:w-auto">
            Start a Project
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
          <button
            type="button"
            onClick={handleWatchOverview}
            className="btn btn-secondary w-full sm:w-auto"
          >
            See How We Work
          </button>
        </div>
      </div>

      <style>{`
        @keyframes heroAmbientGlow {
          0%, 100% {
            opacity: 0.35;
          }
          50% {
            opacity: 0.85;
          }
        }
        .hero-ambient-glow {
          animation: heroAmbientGlow 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
