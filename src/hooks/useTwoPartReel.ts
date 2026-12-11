import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import type { StudioChapter } from '@/data/landing';

export const STUDIO_RING_RADIUS = 21;
export const STUDIO_RING_CIRCUMFERENCE = 2 * Math.PI * STUDIO_RING_RADIUS;

/**
 * Coordinates seamless two-clip chapter playback (`/media/lab-expo.mp4` followed by
 * `/media/about-lab.mp4` split across two halves) with strict user-initiated play,
 * single-pass completion, automatic off-screen pause, direct SVG ring progress updates,
 * and synchronized widescreen cinema modal playback.
 */
export function useTwoPartReel(
  chapters: readonly StudioChapter[],
  containerRef: RefObject<HTMLElement | null>,
  inlineVideoRef: RefObject<HTMLVideoElement | null>,
  cinemaVideoRef: RefObject<HTMLVideoElement | null>,
) {
  const ringRefs = useRef<(SVGCircleElement | null)[]>([]);
  const pendingInlineFractionRef = useRef<number | null>(null);
  const pendingCinemaFractionRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [isVideoFading, setIsVideoFading] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const [isCinemaOpen, setIsCinemaOpen] = useState(false);
  const [cinemaIndex, setCinemaIndex] = useState(0);

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  const cinemaChapter = chapters[cinemaIndex] ?? chapters[0];

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && !entry.isIntersecting && isPlayingRef.current) {
          inlineVideoRef.current?.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef, inlineVideoRef]);

  useEffect(() => {
    const video = inlineVideoRef.current;
    if (!video) return;

    if (isPlaying && !isCinemaOpen) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying, isCinemaOpen, activeChapter.src, inlineVideoRef]);

  useEffect(() => {
    if (!isCinemaOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCinemaOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCinemaOpen]);

  const setRingProgress = useCallback((chapterIdx: number, ratio: number, instantReset = false) => {
    const clamped = Math.min(Math.max(ratio, 0), 1);
    ringRefs.current.forEach((ring, idx) => {
      if (!ring) return;
      const offset =
        idx === chapterIdx ? STUDIO_RING_CIRCUMFERENCE * (1 - clamped) : STUDIO_RING_CIRCUMFERENCE;
      if (instantReset) {
        ring.style.transition = 'none';
        ring.style.strokeDashoffset = offset.toFixed(2);
        void ring.getBoundingClientRect();
        ring.style.transition = '';
      } else {
        ring.style.strokeDashoffset = offset.toFixed(2);
      }
    });
  }, []);

  const selectInlineChapter = useCallback(
    (targetIdx: number, shouldPlay = true) => {
      const target = chapters[targetIdx];
      if (!target) return;

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }

      const current = chapters[activeIndex] ?? chapters[0];
      const video = inlineVideoRef.current;

      setHasEnded(false);
      setRingProgress(targetIdx, 0, true);
      setIsVideoFading(true);

      if (current.src === target.src && video) {
        transitionTimerRef.current = window.setTimeout(() => {
          transitionTimerRef.current = null;
          setActiveIndex(targetIdx);
          if (video.duration && !Number.isNaN(video.duration)) {
            video.currentTime = video.duration * target.startFraction;
          }
          isPlayingRef.current = shouldPlay;
          setIsPlaying(shouldPlay);
          if (shouldPlay) {
            void video.play().catch(() => {});
          }
          setIsVideoFading(false);
        }, 200);
        return;
      }

      transitionTimerRef.current = window.setTimeout(() => {
        transitionTimerRef.current = null;
        pendingInlineFractionRef.current = target.startFraction;
        isPlayingRef.current = shouldPlay;
        setActiveIndex(targetIdx);
        setIsPlaying(shouldPlay);
      }, 220);
    },
    [activeIndex, chapters, inlineVideoRef, setRingProgress],
  );

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }

    if (hasEnded) {
      selectInlineChapter(0, true);
      return;
    }

    setIsPlaying(true);
  }, [hasEnded, isPlaying, selectInlineChapter]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const handleInlineLoadedMetadata = useCallback(() => {
    const video = inlineVideoRef.current;
    if (!video) return;

    if (
      pendingInlineFractionRef.current !== null &&
      video.duration &&
      !Number.isNaN(video.duration)
    ) {
      video.currentTime = video.duration * pendingInlineFractionRef.current;
      pendingInlineFractionRef.current = null;
    } else if (!isPlayingRef.current && video.currentTime === 0) {
      video.currentTime = 0.01;
    }

    if (isPlayingRef.current && !isCinemaOpen) {
      void video.play().catch(() => {});
    }
  }, [isCinemaOpen, inlineVideoRef]);

  const handleInlineReady = useCallback(() => {
    setIsVideoFading(false);
  }, []);

  const handleInlineTimeUpdate = useCallback(() => {
    const video = inlineVideoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    if (!isPlayingRef.current && !hasEnded) return;

    const frac = video.currentTime / video.duration;
    let currentIdx = activeIndex;

    if (activeChapter.src === '/media/about-lab.mp4') {
      if (frac >= 0.5 && activeIndex === 1) {
        currentIdx = 2;
        setActiveIndex(2);
      } else if (frac < 0.5 && activeIndex === 2) {
        currentIdx = 1;
        setActiveIndex(1);
      }
    }

    const chapter = chapters[currentIdx];
    if (!chapter) return;
    const span = Math.max(chapter.endFraction - chapter.startFraction, 0.01);
    setRingProgress(currentIdx, (frac - chapter.startFraction) / span);
  }, [activeChapter.src, activeIndex, chapters, hasEnded, inlineVideoRef, setRingProgress]);

  const handleInlineEnded = useCallback(() => {
    if (activeIndex === 0) {
      selectInlineChapter(1, true);
      return;
    }

    setRingProgress(activeIndex, 1);
    setIsPlaying(false);
    setHasEnded(true);
  }, [activeIndex, selectInlineChapter, setRingProgress]);

  const openCinema = useCallback(() => {
    setIsPlaying(false);
    const startIdx = hasEnded ? 0 : activeIndex;
    pendingCinemaFractionRef.current = chapters[startIdx]?.startFraction ?? 0;
    setCinemaIndex(startIdx);
    setIsCinemaOpen(true);
  }, [activeIndex, chapters, hasEnded]);

  const closeCinema = useCallback(() => {
    setIsCinemaOpen(false);
  }, []);

  const selectCinemaChapter = useCallback(
    (targetIdx: number) => {
      const target = chapters[targetIdx];
      if (!target) return;
      const current = chapters[cinemaIndex] ?? chapters[0];
      const video = cinemaVideoRef.current;

      setCinemaIndex(targetIdx);

      if (current.src === target.src && video) {
        if (video.duration && !Number.isNaN(video.duration)) {
          video.currentTime = video.duration * target.startFraction;
        }
        void video.play().catch(() => {});
        return;
      }

      pendingCinemaFractionRef.current = target.startFraction;
    },
    [chapters, cinemaIndex, cinemaVideoRef],
  );

  const handleCinemaLoadedMetadata = useCallback(() => {
    const video = cinemaVideoRef.current;
    if (!video) return;
    if (
      pendingCinemaFractionRef.current !== null &&
      video.duration &&
      !Number.isNaN(video.duration)
    ) {
      video.currentTime = video.duration * pendingCinemaFractionRef.current;
      pendingCinemaFractionRef.current = null;
    }
    void video.play().catch(() => {});
  }, [cinemaVideoRef]);

  const handleCinemaTimeUpdate = useCallback(() => {
    const video = cinemaVideoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    if (cinemaChapter.src === '/media/about-lab.mp4') {
      const frac = video.currentTime / video.duration;
      if (frac >= 0.5 && cinemaIndex === 1) {
        setCinemaIndex(2);
      } else if (frac < 0.5 && cinemaIndex === 2) {
        setCinemaIndex(1);
      }
    }
  }, [cinemaChapter.src, cinemaIndex, cinemaVideoRef]);

  const handleCinemaEnded = useCallback(() => {
    if (cinemaIndex === 0) {
      pendingCinemaFractionRef.current = chapters[1]?.startFraction ?? 0;
      setCinemaIndex(1);
    }
  }, [chapters, cinemaIndex]);

  const registerRing = useCallback((index: number, el: SVGCircleElement | null) => {
    ringRefs.current[index] = el;
  }, []);

  return {
    registerRing,
    activeIndex,
    activeChapter,
    isPlaying,
    hasEnded,
    isVideoFading,
    isMuted,
    isCinemaOpen,
    cinemaIndex,
    cinemaChapter,
    selectInlineChapter,
    togglePlay,
    toggleMute,
    handleInlineLoadedMetadata,
    handleInlineReady,
    handleInlineTimeUpdate,
    handleInlineEnded,
    openCinema,
    closeCinema,
    selectCinemaChapter,
    handleCinemaLoadedMetadata,
    handleCinemaTimeUpdate,
    handleCinemaEnded,
  };
}
