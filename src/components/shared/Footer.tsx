'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, Mail } from 'lucide-react';
import BrandLogo from '@/components/ui/BrandLogo';
import { FOOTER_NAVIGATION, STUDIO_BRAND } from '@/data/landing';
import { normalizeExternalUrl, normalizeLinkedinUrl } from '@/lib/social';

interface SiteConfigSummary {
  email?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
  youtube?: string;
}

function LinkedInIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const SOCIAL_BUTTON_CLASS =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 no-underline transition-colors duration-200 hover:border-slate-900 hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

const NAV_LINK_CLASS =
  'text-[15px] leading-relaxed text-slate-600 no-underline transition-colors duration-150 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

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

  const email = config?.email?.trim() || STUDIO_BRAND.defaultEmail;

  const socials = [
    {
      label: `${STUDIO_BRAND.name} on LinkedIn`,
      title: 'LinkedIn',
      href: normalizeLinkedinUrl(config?.linkedin),
      icon: <LinkedInIcon />,
    },
    {
      label: `${STUDIO_BRAND.name} on X`,
      title: 'X',
      href: normalizeExternalUrl(config?.twitter, '#'),
      icon: <XIcon />,
    },
    {
      label: `${STUDIO_BRAND.name} on YouTube`,
      title: 'YouTube',
      href: normalizeExternalUrl(config?.youtube, '#'),
      icon: <YouTubeIcon />,
    },
    {
      label: `${STUDIO_BRAND.name} on GitHub`,
      title: 'GitHub',
      href: normalizeExternalUrl(config?.github, STUDIO_BRAND.defaultGithubUrl),
      icon: <GitHubIcon />,
    },
    {
      label: `Email ${STUDIO_BRAND.name} at ${email}`,
      title: email,
      href: `mailto:${email}`,
      icon: <Mail className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />,
    },
  ];

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white text-slate-600 print:hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 py-14 sm:py-16 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-5">
            <BrandLogo />

            <div className="flex flex-wrap items-center gap-3">
              {socials.map((social) => {
                const isExternal = /^https?:\/\//i.test(social.href);
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.title}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={SOCIAL_BUTTON_CLASS}
                  >
                    {social.icon}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-tight text-slate-900">Explore</h3>
              <ul className="flex list-none flex-col gap-3">
                {FOOTER_NAVIGATION.explore.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={NAV_LINK_CLASS}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-tight text-slate-900">Research</h3>
              <ul className="flex list-none flex-col gap-3">
                {FOOTER_NAVIGATION.research.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={NAV_LINK_CLASS}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="mb-4 text-sm font-semibold tracking-tight text-slate-900">Legal</h3>
              <ul className="flex list-none flex-col gap-3">
                {FOOTER_NAVIGATION.legal.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={NAV_LINK_CLASS}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={handleBackToTop}
                    className="group inline-flex cursor-pointer items-center gap-1.5 text-[15px] leading-relaxed text-slate-600 transition-colors duration-150 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Back to top</span>
                    <ArrowUp
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2.5 border-t border-slate-200/80 py-7 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
          <p>
            © {year} {STUDIO_BRAND.name}. All rights reserved.
          </p>
          <p>{STUDIO_BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
