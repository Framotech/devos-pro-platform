import type { RefObject } from 'react';
import { ArrowUpRight, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { StudioChapter } from '@/data/landing';
import { STUDIO_RING_CIRCUMFERENCE, STUDIO_RING_RADIUS } from '@/hooks/useTwoPartReel';

export function StudioChapterIcon({ id }: { id: StudioChapter['id'] }) {
  if (id === 'expo') {
    return (
      <svg
        className="h-4 w-4 shrink-0"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.75" y="2.75" width="5.5" height="5.5" rx="1.25" />
        <rect x="11.75" y="2.75" width="5.5" height="5.5" rx="1.25" />
        <rect x="2.75" y="11.75" width="5.5" height="5.5" rx="1.25" />
        <rect x="11.75" y="11.75" width="5.5" height="5.5" rx="1.25" />
      </svg>
    );
  }

  if (id === 'clinical') {
    return (
      <svg
        className="h-4 w-4 shrink-0"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2.25 10h3.25l1.8-4.5 2.8 9 1.95-4.5h5.7" />
      </svg>
    );
  }

  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 2.5 16.25 5.2v4.65c0 3.7-2.6 6.75-6.25 7.65-3.65-.9-6.25-3.95-6.25-7.65V5.2L10 2.5Z" />
      <circle cx="10" cy="9.75" r="1.75" />
    </svg>
  );
}

interface StudioVideoOverlayProps {
  chapterLabel: string;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onExpand: () => void;
}

export function StudioVideoOverlay({
  chapterLabel,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
  onExpand,
}: StudioVideoOverlayProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-950/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/35 to-transparent"
      />

      <div
        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-500 ease-in-out ${
          isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/90 bg-white/90 text-slate-900 shadow-[0_16px_38px_-10px_rgba(15,23,42,0.32)] backdrop-blur-md sm:h-16 sm:w-16">
          <Play className="ml-1 h-5 w-5 fill-current sm:h-6 sm:w-6" aria-hidden="true" />
        </span>
      </div>

      <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md sm:px-3.5">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          <span>{chapterLabel}</span>
        </span>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onExpand();
          }}
          aria-label="Expand widescreen studio film"
          className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-white/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-colors duration-300 ease-in-out hover:bg-white hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:inline-flex"
        >
          <span>Expand</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>

      <div
        className={`absolute bottom-4 left-4 z-20 hidden items-center gap-2 transition-opacity duration-500 ease-in-out sm:bottom-5 sm:left-5 sm:flex ${
          isPlaying ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onTogglePlay();
          }}
          aria-label="Pause studio film"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/90 bg-white/90 text-slate-900 shadow-md backdrop-blur-md transition-colors duration-300 ease-in-out hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleMute();
          }}
          aria-label="Mute or unmute studio film"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-slate-950/45 text-white backdrop-blur-md transition-colors duration-300 ease-in-out hover:bg-slate-950/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}

interface StudioChapterRailProps {
  chapters: readonly StudioChapter[];
  activeIndex: number;
  isPlaying: boolean;
  isMuted: boolean;
  onRegisterRing: (index: number, el: SVGCircleElement | null) => void;
  onSelect: (index: number) => void;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onExpand: () => void;
}

export function StudioChapterRail({
  chapters,
  activeIndex,
  isPlaying,
  isMuted,
  onRegisterRing,
  onSelect,
  onTogglePlay,
  onToggleMute,
  onExpand,
}: StudioChapterRailProps) {
  return (
    <div className="flex w-full flex-col gap-3 lg:w-14 lg:shrink-0 lg:items-center lg:gap-4">
      <div
        className="grid grid-cols-3 gap-2 lg:flex lg:flex-col lg:items-center lg:gap-4"
        role="tablist"
        aria-label="Studio chapters"
      >
        {chapters.map((chapter, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={chapter.label}
              title={chapter.label}
              onClick={() => onSelect(index)}
              className={`relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-2.5 transition-colors duration-300 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:flex-row sm:px-3 lg:h-12 lg:w-12 lg:min-h-0 lg:rounded-full lg:border-0 lg:p-0 ${
                isActive
                  ? 'border-blue-200/90 bg-white text-[var(--accent)] shadow-[0_10px_24px_-10px_rgba(37,99,235,0.3)]'
                  : 'border-slate-200/80 bg-white/75 text-slate-600 hover:bg-white hover:text-slate-900'
              }`}
            >
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center lg:h-12 lg:w-12">
                <svg
                  viewBox="0 0 48 48"
                  className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="24"
                    r={STUDIO_RING_RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-slate-200/90"
                  />
                  <circle
                    ref={(el) => {
                      onRegisterRing(index, el);
                    }}
                    cx="24"
                    cy="24"
                    r={STUDIO_RING_RADIUS}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={STUDIO_RING_CIRCUMFERENCE}
                    strokeDashoffset={STUDIO_RING_CIRCUMFERENCE}
                    className="transition-[stroke-dashoffset] duration-150 ease-linear"
                  />
                </svg>
                <span className="relative">
                  <StudioChapterIcon id={chapter.id} />
                </span>
              </span>
              <span className="truncate text-[11px] font-semibold tracking-tight sm:text-xs lg:sr-only">
                {chapter.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 sm:hidden">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause studio film' : 'Play studio film'}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition-colors hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute studio film' : 'Mute studio film'}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition-colors hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onExpand}
          aria-label="Expand widescreen studio film"
          className="ml-auto inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-slate-900 px-5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <span>Expand</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

interface StudioCinemaModalProps {
  chapters: readonly StudioChapter[];
  cinemaIndex: number;
  cinemaChapter: StudioChapter;
  videoRef: RefObject<HTMLVideoElement | null>;
  onClose: () => void;
  onSelectChapter: (index: number) => void;
  onLoadedMetadata: () => void;
  onTimeUpdate: () => void;
  onEnded: () => void;
}

export default function StudioCinemaModal({
  chapters,
  cinemaIndex,
  cinemaChapter,
  videoRef,
  onClose,
  onSelectChapter,
  onLoadedMetadata,
  onTimeUpdate,
  onEnded,
}: StudioCinemaModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Willfort Labs Studio Film"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-md sm:p-8 print:hidden"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl sm:rounded-3xl sm:p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:gap-3 sm:px-1">
          <div className="flex flex-wrap items-center gap-2">
            {chapters.map((chapter, index) => {
              const active = index === cinemaIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onSelectChapter(index)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:min-h-0 sm:py-1.5 ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <StudioChapterIcon id={chapter.id} />
                  <span>{chapter.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Close studio film"
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950 sm:rounded-2xl">
          <video
            ref={videoRef}
            key={`cinema-${cinemaChapter.src}`}
            src={cinemaChapter.src}
            autoPlay
            controls
            playsInline
            onLoadedMetadata={onLoadedMetadata}
            onTimeUpdate={onTimeUpdate}
            onEnded={onEnded}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
