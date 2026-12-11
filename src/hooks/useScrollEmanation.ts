import { useEffect, type RefObject } from 'react';

interface ScrollEmanationOptions {
  /** Viewport height multiplier where emanation begins (default: 0.82). */
  startRatio?: number;
  /** Viewport height multiplier where emanation settles at 1 (default: -0.14). */
  endRatio?: number;
  /** Critically-damped per-frame lerp factor in (0, 1] (default: 0.12). */
  damping?: number;
}

/**
 * Drives a 60fps, non-bouncy scroll-emanation CSS variable (`--emanate-p`) directly
 * on `stageRef` using a passive scroll listener and critically-damped `requestAnimationFrame`
 * interpolation. Respects `prefers-reduced-motion`, triggers zero React re-renders on scroll,
 * and stops the animation loop as soon as progress settles.
 */
export function useScrollEmanation(
  containerRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLElement | null>,
  options: ScrollEmanationOptions = {},
): void {
  const { startRatio = 0.82, endRatio = -0.14, damping = 0.12 } = options;

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage.style.setProperty('--emanate-p', '1');
      return;
    }

    let rafId = 0;
    let currentP = -1;

    const computeTarget = () => {
      const vh = window.innerHeight || 1;
      const rect = container.getBoundingClientRect();
      const startY = vh * startRatio;
      const endY = vh * endRatio;
      const span = Math.max(startY - endY, 1);

      const raw = Math.min(Math.max((startY - rect.top) / span, 0), 1);
      return 0.5 * (1 - Math.cos(Math.PI * raw));
    };

    const tick = () => {
      rafId = 0;
      const targetP = computeTarget();

      if (currentP < 0) {
        currentP = targetP;
      } else {
        const delta = targetP - currentP;
        if (Math.abs(delta) < 0.0006) {
          currentP = targetP;
        } else {
          currentP += delta * damping;
          rafId = window.requestAnimationFrame(tick);
        }
      }

      stage.style.setProperty('--emanate-p', currentP.toFixed(4));
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', scheduleFrame, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', scheduleFrame);
    };
  }, [containerRef, stageRef, startRatio, endRatio, damping]);
}
