import React from 'react';
import { LuArrowRight, LuShieldCheck, LuScale, LuBadgeCheck, LuLanguages, LuMessageCircle, LuSearch, LuListChecks, LuRoute } from 'react-icons/lu';
import { useStore } from '../state/store';
import { Link } from '../lib/router';
import { ButtonLink, cn } from '../components/ui';
import { CATEGORIES } from '../lib/display';
import { SCHEMES } from '../../shared/schemes';
import { LifeEventTiles } from './LifeEvents';

function HeroIllustration() {
  // Original illustration: a citizen with a phone, a path of steps leading to a government building.
  return (
    <svg viewBox="0 0 520 440" className="h-auto w-full" role="img" aria-label="Illustration: a citizen using a phone, following a path of steps to a public service building">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3e9f3" />
          <stop offset="1" stopColor="#faf8f4" />
        </linearGradient>
      </defs>
      <rect x="10" y="20" width="500" height="400" rx="36" fill="url(#sky)" />
      {/* building */}
      <g transform="translate(300 70)">
        <rect x="0" y="70" width="170" height="120" rx="6" fill="#fff" stroke="#c9d3e3" />
        <polygon points="-8,72 85,18 178,72" fill="#0b1f3a" />
        <circle cx="85" cy="52" r="10" fill="#2dd4bf" />
        {[18, 52, 86, 120, 150].map((x) => (
          <rect key={x} x={x} y="88" width="10" height="86" rx="3" fill="#dfe6f1" />
        ))}
        <rect x="68" y="140" width="34" height="50" rx="4" fill="#0f766e" />
        <rect x="-10" y="188" width="190" height="10" rx="3" fill="#c9d3e3" />
      </g>
      {/* path */}
      <path d="M70 380 C 160 380, 170 300, 250 300 S 330 270, 385 262" stroke="#e8590c" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" fill="none" />
      {[
        [110, 378],
        [200, 322],
        [300, 290],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="17" fill="#fff" stroke="#0f766e" strokeWidth="3" />
          <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">{i + 1}</text>
        </g>
      ))}
      {/* person */}
      <g transform="translate(70 190)">
        <circle cx="42" cy="28" r="22" fill="#8a5a3c" />
        <path d="M20 22c4-18 40-20 46 2-8-6-30-8-46-2z" fill="#1b2433" />
        <path d="M6 150c0-50 14-90 36-90s36 40 36 90z" fill="#0f766e" />
        <path d="M18 92c10 8 30 8 48 0" stroke="#e6f4f1" strokeWidth="4" fill="none" />
        <rect x="60" y="84" width="30" height="48" rx="6" fill="#0b1f3a" transform="rotate(-12 75 108)" />
        <rect x="65" y="90" width="20" height="30" rx="3" fill="#2dd4bf" transform="rotate(-12 75 108)" />
      </g>
      {/* floating cards */}
      <g transform="translate(160 70)">
        <rect width="150" height="64" rx="14" fill="#fff" stroke="#e6e1d6" />
        <circle cx="26" cy="32" r="12" fill="#e6f4f1" />
        <path d="M20 32l4 4 8-8" stroke="#0f766e" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="46" y="22" width="84" height="8" rx="4" fill="#0b1f3a" opacity=".85" />
        <rect x="46" y="36" width="60" height="7" rx="3.5" fill="#c9d3e3" />
      </g>
      <g transform="translate(36 96)">
        <rect width="112" height="52" rx="12" fill="#fff" stroke="#e6e1d6" />
        <rect x="14" y="16" width="20" height="20" rx="5" fill="#fde2cf" />
        <rect x="42" y="18" width="56" height="7" rx="3.5" fill="#0b1f3a" opacity=".8" />
        <rect x="42" y="30" width="40" height="6" rx="3" fill="#c9d3e3" />
      </g>
    </svg>
  );
}

export default function Landing() {
  const { t } = useStore();
  const counts = (id: string) => SCHEMES.filter((s) => s.category === id).length;

  const how = [
    { icon: <LuMessageCircle />, title: t('how.1'), body: t('how.1d') },
    { icon: <LuSearch />, title: t('how.2'), body: t('how.2d') },
    { icon: <LuListChecks />, title: t('how.3'), body: t('how.3d') },
    { icon: <LuRoute />, title: t('how.4'), body: t('how.4d') },
  ];
  const trust = [
    { icon: <LuShieldCheck />, title: t('trust.1'), body: t('trust.1d') },
    { icon: <LuScale />, title: t('trust.2'), body: t('trust.2d') },
    { icon: <LuBadgeCheck />, title: t('trust.3'), body: t('trust.3d') },
    { icon: <LuLanguages />, title: t('trust.4'), body: t('trust.4d') },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-10 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-16 lg:gap-16">
          <div className="fade-in">
            <p className="eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-brand-soft px-3 py-1 normal-case tracking-normal">
              <LuShieldCheck aria-hidden /> {t('trust.1')}
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">{t('hero.title')}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{t('hero.sub')}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/assistant" variant="action" size="lg" iconRight={<LuArrowRight aria-hidden />}>
                {t('hero.cta1')}
              </ButtonLink>
              <ButtonLink to="/explore" variant="secondary" size="lg">
                {t('hero.cta2')}
              </ButtonLink>
            </div>
            <p className="mt-5 text-sm text-muted">{t('hero.note')}</p>
          </div>
          <div className="mx-auto w-full max-w-lg" data-decorative>
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Life events */}
      <section className="container-page mb-16" aria-labelledby="le-title">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="le-title" className="text-2xl font-bold">{t('le.landingTitle')}</h2>
            <p className="mt-1 max-w-2xl text-muted">{t('le.landingSub')}</p>
          </div>
          <Link to="/life-events" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">{t('nav.lifeEvents')} <LuArrowRight aria-hidden /></Link>
        </div>
        <div className="mt-6"><LifeEventTiles /></div>
      </section>

      {/* Categories */}
      <section className="container-page" aria-labelledby="cat-title">
        <h2 id="cat-title" className="text-2xl font-bold">{t('cat.title')}</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.map((c) => {
            const n = counts(c.id);
            return (
              <Link key={c.id} to={`/explore?category=${c.id}`} className="card card-hover group flex flex-col gap-3 p-4 no-underline">
                <span className={cn('flex h-11 w-11 items-center justify-center rounded-xl text-xl', c.tint)} aria-hidden>{c.icon}</span>
                <span className="font-semibold leading-snug text-navy-900">{t(`cat.${c.id}`)}</span>
                <span className="text-xs text-muted">{n ? t('cat.count', { n }) : t('cat.none')}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="container-page mt-20 scroll-mt-24" aria-labelledby="how-title">
        <h2 id="how-title" className="text-2xl font-bold">{t('how.title')}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {how.map((h, i) => (
            <li key={i} className="card relative p-5">
              <span className="absolute right-4 top-4 text-sm font-bold text-line">0{i + 1}</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-lg text-white" aria-hidden>{h.icon}</span>
              <h3 className="mt-4 font-semibold">{h.title}</h3>
              <p className="mt-1 text-sm text-muted">{h.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Trust */}
      <section className="mt-20 bg-navy-900 py-16 text-white" aria-labelledby="trust-title">
        <div className="container-page">
          <h2 id="trust-title" className="text-2xl font-bold text-white">{t('trust.title')}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((x, i) => (
              <div key={i}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lg text-teal-300" aria-hidden>{x.icon}</span>
                <h3 className="mt-4 font-semibold text-white">{x.title}</h3>
                <p className="mt-1 text-sm text-navy-100/80">{x.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-navy-100">
            {t('app.demo')}
          </div>
        </div>
      </section>
    </>
  );
}
