'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Studio', href: '/studio' },
  { label: 'Academy', href: '/academy' },
  { label: 'Blog', href: '/blog' },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`site-nav fixed top-0 left-0 right-0 z-[100] flex h-16 items-center justify-between border-b border-border-subtle px-10 backdrop-blur-xl transition-colors duration-300 ${
        scrolled ? 'bg-elevated/95 shadow-xs' : 'bg-elevated/85'
      }`}
    >
      <Link
        href="/"
        className="flex shrink-0 items-center no-underline"
        aria-label="Willfort Labs home"
      >
        <Image
          src="/logo.png"
          alt="Willfort Labs"
          width={152}
          height={34}
          priority
          className="h-[34px] w-auto shrink-0 object-contain"
        />
      </Link>

      <button
        type="button"
        className="site-nav__toggle"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul
        className={`site-nav__links flex list-none items-center gap-1 ${
          menuOpen ? 'site-nav__links--open' : ''
        }`}
      >
        {NAV_LINKS.map((link) => {
          const active =
            link.href === '/'
              ? pathname === '/'
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`btn btn-ghost btn-sm ${active ? 'bg-accent-tint text-accent' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}

        <li>
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="site-nav__cta btn btn-primary btn-sm ml-2"
          >
            Hire Me →
          </Link>
        </li>
      </ul>
    </nav>
  );
}
