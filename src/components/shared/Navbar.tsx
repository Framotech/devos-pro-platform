'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';

const NAV_LINKS = [
  { label: 'Explore', href: '/projects' },
  { label: 'Research', href: '/blog' },
  { label: 'Academy', href: '/academy' },
] as const;

function UserOutlineIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { isLoaded, isSignedIn } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const activeSession = Boolean(isLoaded && isSignedIn);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 print:hidden ${
        scrolled || mobileOpen
          ? 'border-b border-[var(--border)] bg-[var(--bg-canvas)]/88 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="flex h-[72px] w-full items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          onClick={() => setOpenPath(null)}
          className="flex shrink-0 items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          aria-label="Willfort Labs home"
        >
          <Image
            src="/logo.png"
            alt="Willfort Labs"
            width={160}
            height={36}
            priority
            className="h-9 w-auto shrink-0 object-contain"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] tracking-[-0.01em] no-underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:text-base ${
                  active
                    ? 'font-semibold text-[var(--accent)]'
                    : 'font-medium text-[var(--text2)] hover:text-[var(--text)]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="ml-2 flex items-center">
            <Link
              href={activeSession ? '/admin/dashboard' : '/sign-in'}
              aria-label={activeSession ? 'Admin Dashboard' : 'Sign in'}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--text2)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <UserOutlineIcon />
              {activeSession && (
                <span
                  className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg-canvas)]"
                  aria-hidden="true"
                />
              )}
            </Link>
          </div>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--text)] transition-colors duration-150 hover:bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:hidden"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] border-b border-b-[var(--border)] bg-[var(--bg-elevated)] px-6 py-5 shadow-lg md:hidden"
        >
          <ul className="flex list-none flex-col divide-y divide-[var(--border)]">
            {NAV_LINKS.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpenPath(null)}
                    className={`block py-3 text-lg tracking-[-0.01em] no-underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      active
                        ? 'font-semibold text-[var(--accent)]'
                        : 'font-medium text-[var(--text2)] hover:text-[var(--text)]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <Link
              href={activeSession ? '/admin/dashboard' : '/sign-in'}
              onClick={() => setOpenPath(null)}
              aria-label={activeSession ? 'Admin Dashboard' : 'Sign in'}
              className="flex w-full items-center gap-3 rounded-lg py-2 text-lg font-medium text-[var(--text2)] no-underline transition-colors hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[var(--text)]">
                <UserOutlineIcon />
                {activeSession && (
                  <span
                    className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg-elevated)]"
                    aria-hidden="true"
                  />
                )}
              </span>
              {activeSession ? 'Admin Dashboard' : 'Sign in'}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
