'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { HERO_CONTENT } from '@/data/landing';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerGlowRef = useRef<HTMLDivElement>(null);
  const scrollStageRef = useRef<HTMLDivElement>(null);
  const videoStageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const hasSettledRef = useRef(false);
  const hasLeftHeroRef = useRef(false);

  const [hasSettled, setHasSettled] = useState(false);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollStageEl = scrollStageRef.current;
    const copyEl = copyRef.current;

    if (prefersReducedMotion) {
      if (scrollStageEl) scrollStageEl.style.transform = 'none';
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
      const scrollStage = scrollStageRef.current;
      const copy = copyRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollSpan = Math.max(section.offsetHeight, window.innerHeight * 0.75, 1);
      const progress = Math.min(Math.max(-rect.top / scrollSpan, 0), 1);

      if (scrollStage) {
        const scale = 1 + progress * 0.06;
        scrollStage.style.transform = `scale(${scale.toFixed(4)})`;
      }

      if (copy) {
        const translateY = -progress * 28;
        const opacity = Math.max(0.2, 1 - progress * 0.85);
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

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsHover = window.matchMedia('(hover: hover)').matches;
    if (prefersReducedMotion || !supportsHover) return;

    const section = sectionRef.current;
    const glowLayer = pointerGlowRef.current;
    if (!section || !glowLayer) return;

    let rafId = 0;
    let inside = false;
    let targetX = 50;
    let targetY = 38;
    let currentX = 50;
    let currentY = 38;
    let opacity = 0;
    const pull = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const tick = () => {
      rafId = 0;

      const targetOpacity = inside ? 1 : 0;
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      opacity += (targetOpacity - opacity) * 0.12;
      if (!inside && opacity < 0.01) {
        opacity = 0;
      }

      pull.x += (pull.targetX - pull.x) * 0.1;
      pull.y += (pull.targetY - pull.y) * 0.1;
      if (!inside && Math.abs(pull.x) < 0.002 && Math.abs(pull.y) < 0.002) {
        pull.x = 0;
        pull.y = 0;
      }

      glowLayer.style.setProperty('--pointer-x', `${currentX.toFixed(2)}%`);
      glowLayer.style.setProperty('--pointer-y', `${currentY.toFixed(2)}%`);
      glowLayer.style.opacity = opacity.toFixed(3);

      const videoStage = videoStageRef.current;
      if (videoStage) {
        videoStage.style.transform = `translate3d(${(pull.x * 6).toFixed(2)}px, ${(pull.y * 6).toFixed(2)}px, 0)`;
      }

      const needsMoreFrames =
        Math.abs(targetX - currentX) > 0.05 ||
        Math.abs(targetY - currentY) > 0.05 ||
        Math.abs(targetOpacity - opacity) > 0.01 ||
        Math.abs(pull.targetX - pull.x) > 0.002 ||
        Math.abs(pull.targetY - pull.y) > 0.002;

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const u = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
      const v = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

      targetX = u * 100;
      targetY = v * 100;
      pull.targetX = u * 2 - 1;
      pull.targetY = v * 2 - 1;
      inside = true;

      scheduleFrame();
    };

    const handlePointerLeave = () => {
      inside = false;
      pull.targetX = 0;
      pull.targetY = 0;
      scheduleFrame();
    };

    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const handleVideoEnded = () => {
    videoRef.current?.pause();
    hasSettledRef.current = true;
    setHasSettled(true);
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-72px)] w-full items-center overflow-hidden bg-[#F8FAFC]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.075)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.075)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_78%_64%_at_50%_26%,#000_25%,transparent_86%)] [-webkit-mask-image:radial-gradient(ellipse_78%_64%_at_50%_26%,#000_25%,transparent_86%)]" />
      </div>

      <div
        ref={pointerGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] opacity-0 will-change-[opacity]"
        style={{
          background:
            'radial-gradient(460px circle at var(--pointer-x, 50%) var(--pointer-y, 38%), rgba(56, 189, 248, 0.14), rgba(37, 99, 235, 0.06) 42%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-8 px-4 py-10 sm:px-6 sm:py-12 md:flex-row lg:gap-12 lg:py-16">
        <div ref={copyRef} className="w-full text-left will-change-transform md:w-[52%]">
          <h1 className="text-3xl leading-[1.08] font-bold tracking-[-0.035em] text-[var(--text)] sm:text-5xl lg:text-[60px]">
            {HERO_CONTENT.headlineLead}{' '}
            <span className="bg-gradient-to-r from-[var(--text)] via-[#1E3A8A] to-[var(--accent)] bg-clip-text text-transparent">
              {HERO_CONTENT.headlineAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-[1.6] font-normal text-slate-600 sm:mt-6 sm:text-lg lg:text-[19px]">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href={HERO_CONTENT.primaryCta.href}
              className="btn btn-primary group w-full sm:w-auto"
            >
              {HERO_CONTENT.primaryCta.label}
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
            <Link
              href={HERO_CONTENT.secondaryCta.href}
              className="btn btn-secondary w-full sm:w-auto"
            >
              {HERO_CONTENT.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="flex w-full items-center justify-center md:w-[48%]">
          <div ref={scrollStageRef} className="w-full max-w-[540px] will-change-transform">
            <div ref={videoStageRef} className="relative w-full will-change-transform">
              {hasSettled && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
                    isInView ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div
                    className="hero-ambient-glow h-full w-full bg-[radial-gradient(ellipse_52%_52%_at_50%_50%,rgba(56,189,248,0.24)_0%,rgba(37,99,235,0.12)_42%,transparent_76%)]"
                    style={{ animationPlayState: isInView ? 'running' : 'paused' }}
                  />
                </div>
              )}

              <div
                className="relative aspect-square w-full max-w-[540px] overflow-hidden"
                style={{
                  maskImage: 'radial-gradient(circle at 50% 50%, black 42%, transparent 74%)',
                  WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 42%, transparent 74%)',
                }}
              >
                <video
                  ref={videoRef}
                  src={HERO_CONTENT.videoSrc}
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                  onEnded={handleVideoEnded}
                  aria-hidden="true"
                  className="pointer-events-none h-full w-full scale-105 object-cover brightness-[1.06] contrast-[1.05] will-change-transform"
                />
              </div>
            </div>
          </div>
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
