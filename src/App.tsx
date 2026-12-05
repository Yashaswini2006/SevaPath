import React from 'react';
import { createRoot } from 'react-dom/client';
import { LuColumns3, LuX } from 'react-icons/lu';
import { RouterProvider, useRouter, match } from './lib/router';
import { StoreProvider, useStore } from './state/store';
import { Navbar, Footer, TrustBar } from './components/Shell';
import { ButtonLink } from './components/ui';
import { SCHEME_MAP } from '../shared/schemes';
import Landing from './pages/Landing';
import Explore from './pages/Explore';
import Assistant from './pages/Assistant';
import Results from './pages/Results';
import SchemeDetail from './pages/SchemeDetail';
import Eligibility from './pages/Eligibility';
import Checklist from './pages/Checklist';
import Journey from './pages/Journey';
import Dashboard from './pages/Dashboard';
import Saved from './pages/Saved';
import Compare from './pages/Compare';
import Settings from './pages/Settings';
import { LifeEventsHub, LifeEventPage } from './pages/LifeEvents';
import NotFound, { About, Privacy, Accessibility } from './pages/Static';

function Routes() {
  const { path } = useRouter();
  const simple: Record<string, React.ComponentType> = {
    '/': Landing,
    '/explore': Explore,
    '/assistant': Assistant,
    '/results': Results,
    '/dashboard': Dashboard,
    '/saved': Saved,
    '/compare': Compare,
    '/settings': Settings,
    '/life-events': LifeEventsHub,
    '/about': About,
    '/privacy': Privacy,
    '/accessibility': Accessibility,
  };
  const Simple = simple[path.replace(/\/+$/, '') || '/'];
  if (Simple) return <Simple />;
  const withId: [string, React.ComponentType<{ id: string }>][] = [
    ['/services/:id', SchemeDetail],
    ['/eligibility/:id', Eligibility],
    ['/checklist/:id', Checklist],
    ['/journey/:id', Journey],
    ['/life-events/:id', LifeEventPage],
  ];
  for (const [pattern, C] of withId) {
    const m = match(pattern, path);
    if (m) return <C key={m.id} id={m.id} />;
  }
  return <NotFound />;
}

function CompareTray() {
  const { data, t, update } = useStore();
  const { path } = useRouter();
  if (data.compare.length === 0 || path === '/compare') return null;
  return (
    <div className="fixed inset-x-0 bottom-4 z-40 px-4 no-print">
      <div className="mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-[var(--shadow-lift)] fade-in">
        <LuColumns3 aria-hidden className="shrink-0 text-brand" />
        <p className="min-w-0 flex-1 truncate text-sm text-navy-900">{data.compare.map((id) => SCHEME_MAP[id]?.shortName).filter(Boolean).join(' · ')}</p>
        <button onClick={() => update((d) => ({ ...d, compare: [] }))} aria-label={t('common.close')} className="cursor-pointer rounded-lg p-2 text-muted hover:bg-navy-50"><LuX aria-hidden /></button>
        <ButtonLink to={`/compare?ids=${data.compare.join(',')}`} size="sm" variant="primary">{t('common.compareN', { n: data.compare.length })}</ButtonLink>
      </div>
    </div>
  );
}

function App() {
  return (
    <StoreProvider>
      <RouterProvider>
        <div className="flex min-h-screen flex-col">
          <TrustBar />
          <Navbar />
          <main id="main" className="flex-1" tabIndex={-1}>
            <Routes />
          </main>
          <Footer />
          <CompareTray />
        </div>
      </RouterProvider>
    </StoreProvider>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
