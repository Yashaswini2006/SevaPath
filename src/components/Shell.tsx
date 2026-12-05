import React, { useEffect, useState } from 'react';
import { LuMenu, LuX, LuLanguages, LuInfo, LuLayoutDashboard, LuBookmark, LuSettings, LuMessageCircle } from 'react-icons/lu';
import { Link, useRouter } from '../lib/router';
import { useStore } from '../state/store';
import { LANGS } from '../i18n';
import { ButtonLink, cn } from './ui';
import type { Lang } from '../../shared/types';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-bold text-navy-900', className)}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="9" fill="#0b1f3a" />
        <path d="M9 21c3.5 0 4-10 7.5-10S20 21 23.5 21" stroke="#2dd4bf" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <circle cx="23.5" cy="21" r="2.3" fill="#e8590c" />
        <circle cx="9" cy="21" r="2.3" fill="#fff" />
      </svg>
      <span className="text-lg tracking-tight">SevaPath</span>
    </span>
  );
}

function LanguageSelect({ compact }: { compact?: boolean }) {
  const { data, update, t } = useStore();
  return (
    <label className="relative inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-2.5 h-10 text-sm text-navy-800 hover:border-navy-600/40">
      <LuLanguages aria-hidden className="shrink-0" />
      <span className="sr-only">{t('nav.language')}</span>
      <select
        value={data.settings.lang}
        onChange={(e) => update((d) => ({ ...d, settings: { ...d.settings, lang: e.target.value as Lang } }))}
        className={cn('cursor-pointer appearance-none bg-transparent pr-1 font-medium outline-none', compact && 'max-w-[6.5rem]')}
        aria-label={t('nav.language')}
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Navbar() {
  const { t } = useStore();
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  const primary = [
    { to: '/', label: t('nav.home') },
    { to: '/explore', label: t('nav.explore') },
    { to: '/life-events', label: t('nav.lifeEvents') },
    { to: '/#how', label: t('nav.how') },
    { to: '/about', label: t('nav.about') },
  ];
  const secondary = [
    { to: '/assistant', label: t('nav.assistant'), icon: <LuMessageCircle /> },
    { to: '/dashboard', label: t('nav.dashboard'), icon: <LuLayoutDashboard /> },
    { to: '/saved', label: t('nav.saved'), icon: <LuBookmark /> },
    { to: '/settings', label: t('nav.settings'), icon: <LuSettings /> },
  ];
  const active = (to: string) => (to === '/' ? path === '/' : path.startsWith(to.split('#')[0]) && to !== '/#how');

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2">
        {t('nav.skip')}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="no-underline" aria-label="SevaPath home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {primary.map((l) => (
            <Link key={l.to} to={l.to} className={cn('rounded-lg px-3 py-2 text-sm font-medium no-underline transition-colors', active(l.to) ? 'text-navy-900 bg-navy-50' : 'text-muted hover:text-navy-900')}>
              {l.label}
            </Link>
          ))}
          <span className="mx-1 h-5 w-px bg-line" />
          {secondary.slice(1, 3).map((l) => (
            <Link key={l.to} to={l.to} className={cn('inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium no-underline', active(l.to) ? 'text-navy-900 bg-navy-50' : 'text-muted hover:text-navy-900')}>
              {l.icon}
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSelect />
          </div>
          <ButtonLink to="/assistant" variant="action" size="sm" className="hidden h-10 sm:inline-flex">
            {t('nav.getStarted')}
          </ButtonLink>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={t('nav.menu')}>
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="border-t border-line bg-white lg:hidden fade-in" aria-label="Mobile">
          <div className="container-page grid gap-1 py-3">
            {[...primary, ...secondary].map((l) => (
              <Link key={l.to} to={l.to} className="rounded-lg px-3 py-3 font-medium text-navy-900 no-underline hover:bg-navy-50">
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 px-3 pt-2 sm:hidden">
              <LanguageSelect compact />
              <ButtonLink to="/assistant" variant="action" size="sm" className="h-10 flex-1">
                {t('nav.getStarted')}
              </ButtonLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

export function TrustBar() {
  const { t } = useStore();
  return (
    <div className="border-b border-line bg-navy-900 text-[0.8rem] text-navy-100 no-print">
      <div className="container-page flex items-center gap-2 py-1.5">
        <LuInfo aria-hidden className="shrink-0 text-teal-300" />
        <p className="truncate sm:whitespace-normal">
          {t('app.independent')} <span className="hidden md:inline text-navy-100/70">· {t('app.demo')}</span>
        </p>
      </div>
    </div>
  );
}

export function Footer() {
  const { t } = useStore();
  const official = [
    { label: 'india.gov.in', url: 'https://www.india.gov.in/' },
    { label: 'services.india.gov.in', url: 'https://services.india.gov.in/' },
    { label: 'myscheme.gov.in', url: 'https://www.myscheme.gov.in/' },
    { label: 'scholarships.gov.in', url: 'https://scholarships.gov.in/' },
    { label: 'digitalindia.gov.in', url: 'https://www.digitalindia.gov.in/' },
    { label: 'sevasindhu.karnataka.gov.in', url: 'https://sevasindhu.karnataka.gov.in/' },
  ];
  return (
    <footer className="mt-20 border-t border-line bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">{t('app.tagline')}</p>
          <p className="mt-3 max-w-sm text-xs text-muted">{t('app.independent')}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-2 text-sm">
            <li><Link to="/about" className="text-navy-800 hover:text-brand">{t('footer.about')}</Link></li>
            <li><Link to="/privacy" className="text-navy-800 hover:text-brand">{t('footer.privacy')}</Link></li>
            <li><Link to="/accessibility" className="text-navy-800 hover:text-brand">{t('footer.accessibility')}</Link></li>
            <li><Link to="/about#contact" className="text-navy-800 hover:text-brand">{t('footer.contact')}</Link></li>
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-navy-900">{t('footer.official')}</p>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
            {official.map((o) => (
              <li key={o.url}>
                <a href={o.url} target="_blank" rel="noopener noreferrer" className="text-navy-700 hover:text-brand">
                  {o.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-muted">{t('footer.rights')}</div>
    </footer>
  );
}
