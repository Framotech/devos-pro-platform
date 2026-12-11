'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface SiteConfigSummary {
  email?: string;
  location?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Studio', href: '/studio' },
  { label: 'Academy', href: '/academy' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Community', href: '/community' },
] as const;

const WORK_LINKS = [
  { label: 'Featured Projects', href: '/projects' },
  { label: 'Design Studio', href: '/studio' },
  { label: 'Engineering Academy', href: '/academy' },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();
  const [config, setConfig] = useState<SiteConfigSummary | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data === 'object') {
          setConfig(data as SiteConfigSummary);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const email = config?.email?.trim() || 'hello@willfortlabs.com';
  const location = config?.location?.trim() || 'Accra, Ghana';
  const githubUrl = config?.github?.trim() || 'https://github.com/Framotech';

  const connectLinks: { label: string; href: string; external?: boolean }[] = [
    { label: 'Start a Project', href: '/contact' },
    { label: 'GitHub', href: githubUrl, external: true },
    ...(config?.linkedin?.trim()
      ? [{ label: 'LinkedIn', href: config.linkedin.trim(), external: true }]
      : []),
    ...(config?.twitter?.trim()
      ? [{ label: 'Twitter / X', href: config.twitter.trim(), external: true }]
      : []),
    { label: email, href: `mailto:${email}` },
  ];

  return (
    <footer className="border-t border-border-subtle bg-elevated px-10 pt-12 pb-8">
      <div className="site-footer__grid mx-auto mb-12 grid max-w-[1200px] grid-cols-[2fr_1fr_1fr_1fr] gap-12">
        <div>
          <Link
            href="/"
            className="mb-4 inline-flex shrink-0 items-center no-underline"
            aria-label="Willfort Labs home"
          >
            <Image
              src="/logo.png"
              alt="Willfort Labs"
              width={152}
              height={34}
              className="h-[34px] w-auto shrink-0 object-contain"
            />
          </Link>
          <p className="mb-5 max-w-[280px] text-sm leading-relaxed text-ink-secondary">
            Production-grade software engineering, cloud infrastructure, and modern web platforms.
          </p>
          <div className="inline-flex items-center gap-2 font-mono text-[0.68rem] text-ink-muted">
            <span
              className="h-1.5 w-1.5 rounded-full bg-secondary"
              style={{ animation: 'pulse 2s infinite' }}
            />
            All systems operational
          </div>
        </div>

        <div>
          <div className="mb-4 font-mono text-[0.65rem] tracking-[0.15em] text-ink-muted uppercase">
            Navigation
          </div>
          <div className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink-secondary no-underline transition-colors duration-200 hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 font-mono text-[0.65rem] tracking-[0.15em] text-ink-muted uppercase">
            Explore
          </div>
          <div className="flex flex-col gap-2.5">
            {WORK_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-ink-secondary no-underline transition-colors duration-200 hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 font-mono text-[0.65rem] tracking-[0.15em] text-ink-muted uppercase">
            Connect
          </div>
          <div className="flex flex-col gap-2.5">
            {connectLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                className="text-sm text-ink-secondary no-underline transition-colors duration-200 hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-8">
        <div className="font-mono text-[0.68rem] text-ink-muted">
          © {year} Willfort Labs. All rights reserved.
        </div>
        <div className="flex items-center gap-2 font-mono text-[0.68rem] text-ink-muted">
          <span
            className="h-1.5 w-1.5 rounded-full bg-secondary"
            style={{ animation: 'pulse 2s infinite' }}
          />
          {location}
        </div>
      </div>
    </footer>
  );
}
