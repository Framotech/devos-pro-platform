'use client';

import { useRef } from 'react';
import { STUDIO_CHAPTERS } from '@/data/landing';
import { useScrollEmanation } from '@/hooks/useScrollEmanation';
import { useTwoPartReel } from '@/hooks/useTwoPartReel';
import StudioCinemaModal, { StudioChapterRail, StudioVideoOverlay } from './StudioCinemaModal';

export default function AboutLabSection() {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inlineVideoRef = useRef<HTMLVideoElement>(null);
  const cinemaVideoRef = useRef<HTMLVideoElement>(null);

  useScrollEmanation(containerRef, stageRef);
  const reel = useTwoPartReel(STUDIO_CHAPTERS, containerRef, inlineVideoRef, cinemaVideoRef);

  const stageLabel = reel.isPlaying
    ? 'Pause Willfort Labs studio film'
    : reel.hasEnded
      ? 'Replay Willfort Labs studio film'
      : 'Play Willfort Labs studio film';

  return (
    <>
      <section
        id="studio"
        ref={containerRef}
        aria-label="Willfort Labs Studio Film"
        className="relative min-h-[115vh] scroll-mt-20 bg-[#F8FAFC] lg:min-h-[150vh]"
      >
        <div
          ref={stageRef}
          className="sticky top-20 mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl items-center px-4 py-8 sm:px-6 lg:top-24 lg:min-h-[calc(100svh-6rem)] lg:py-12"
          style={{ '--emanate-p': '1' } as React.CSSProperties}
        >
          <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
            <div className="relative min-w-0 flex-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-blue-400/50 bg-blue-500/15 backdrop-blur-sm"
                style={{ opacity: 'clamp(0, calc(1 - var(--emanate-p, 1) * 1.4), 1)' }}
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_rgba(37,99,235,0.75)]" />
              </div>

              <div
                className="will-change-transform"
                style={{
                  transformOrigin: '0% 0%',
                  transform:
                    'scale(calc(0.24 + var(--emanate-p, 1) * 0.76)) translate3d(0, calc((1 - var(--emanate-p, 1)) * 14px), 0)',
                  opacity: 'calc(0.22 + var(--emanate-p, 1) * 0.78)',
                }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={stageLabel}
                  onClick={reel.togglePlay}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      reel.togglePlay();
                    }
                  }}
                  style={{ borderRadius: 'calc(32px - var(--emanate-p, 1) * 8px)' }}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl bg-slate-900 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:aspect-[16/9] sm:rounded-3xl"
                >
                  <video
                    ref={inlineVideoRef}
                    key={reel.activeChapter.src}
                    src={reel.activeChapter.src}
                    muted={reel.isMuted}
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={reel.handleInlineLoadedMetadata}
                    onLoadedData={reel.handleInlineReady}
                    onCanPlay={reel.handleInlineReady}
                    onTimeUpdate={reel.handleInlineTimeUpdate}
                    onEnded={reel.handleInlineEnded}
                    className={`h-full w-full object-cover transition-opacity duration-500 ease-in-out ${
                      reel.isVideoFading ? 'opacity-0' : 'opacity-100'
                    }`}
                  />

                  <StudioVideoOverlay
                    chapterLabel={reel.activeChapter.label}
                    isPlaying={reel.isPlaying}
                    isMuted={reel.isMuted}
                    onTogglePlay={reel.togglePlay}
                    onToggleMute={reel.toggleMute}
                    onExpand={reel.openCinema}
                  />
                </div>
              </div>
            </div>

            <StudioChapterRail
              chapters={STUDIO_CHAPTERS}
              activeIndex={reel.activeIndex}
              isPlaying={reel.isPlaying}
              isMuted={reel.isMuted}
              onRegisterRing={reel.registerRing}
              onSelect={(index) => reel.selectInlineChapter(index, true)}
              onTogglePlay={reel.togglePlay}
              onToggleMute={reel.toggleMute}
              onExpand={reel.openCinema}
            />
          </div>
        </div>
      </section>

      {reel.isCinemaOpen && (
        <StudioCinemaModal
          chapters={STUDIO_CHAPTERS}
          cinemaIndex={reel.cinemaIndex}
          cinemaChapter={reel.cinemaChapter}
          videoRef={cinemaVideoRef}
          onClose={reel.closeCinema}
          onSelectChapter={reel.selectCinemaChapter}
          onLoadedMetadata={reel.handleCinemaLoadedMetadata}
          onTimeUpdate={reel.handleCinemaTimeUpdate}
          onEnded={reel.handleCinemaEnded}
        />
      )}
    </>
  );
}
