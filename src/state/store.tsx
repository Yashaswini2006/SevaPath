import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Lang, Profile, ProfileField } from '../../shared/types';
import { translate, loadLang, isLangLoaded, type TFn } from '../i18n';
import type { QAResult, Topic } from '../../shared/qa';

export interface ChatMessage {
  id: string;
  from: 'bot' | 'user';
  text?: string;
  key?: string; // i18n key, rendered in the current language
  vars?: Record<string, string | number>;
  field?: ProfileField; // bot question awaiting an answer
  meta?: string;
  /** A grounded answer to the citizen's question (rendered from the dataset). */
  qa?: QAResult;
  /** For a profile question asked to settle an eligibility answer: the topic to re-check afterwards. */
  qaTopic?: Topic;
  /** The citizen's own words that led to this answer (used to pre-fill a complaint draft). */
  userText?: string;
}

export interface Settings {
  lang: Lang;
  largeText: boolean;
  contrast: boolean;
  lowBw: boolean;
}

export interface AppData {
  version: 1;
  profile: Profile;
  asked: ProfileField[];
  askDisability: boolean;
  chat: ChatMessage[];
  saved: string[];
  checklists: Record<string, Record<string, boolean>>;
  journeys: Record<string, Record<string, boolean>>;
  recent: string[];
  /** Life-event answers and completed steps, e.g. lifeEvents.baby = { answers: { 'ev.birthDate': '2026-11-30' }, done: { 'service:birth-registration': true } } */
  lifeEvents: Record<string, { answers: Record<string, string | number | null>; done: Record<string, boolean> }>;
  compare: string[];
  settings: Settings;
  consent: boolean;
  syncId: string | null;
  lastPath: string | null;
  updatedAt: number;
}

const KEY = 'sevapath:v1';

const defaultData = (): AppData => ({
  version: 1,
  profile: {},
  asked: [],
  askDisability: false,
  chat: [],
  saved: [],
  checklists: {},
  journeys: {},
  recent: [],
  lifeEvents: {},
  compare: [],
  settings: { lang: 'en', largeText: false, contrast: false, lowBw: false },
  consent: false,
  syncId: null,
  lastPath: null,
  updatedAt: Date.now(),
});

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    return { ...defaultData(), ...parsed, settings: { ...defaultData().settings, ...(parsed.settings || {}) } };
  } catch {
    return defaultData();
  }
}

/** Data sent to the server when the citizen opts in: no chat transcript, no settings. */
export function syncPayload(d: AppData) {
  return {
    profile: d.profile,
    asked: d.asked,
    saved: d.saved,
    checklists: d.checklists,
    journeys: d.journeys,
    recent: d.recent,
    lifeEvents: d.lifeEvents,
    updatedAt: d.updatedAt,
  };
}

interface StoreCtx {
  data: AppData;
  t: TFn;
  update: (fn: (d: AppData) => AppData) => void;
  setProfileField: (f: ProfileField, v: unknown) => void;
  toggleSaved: (id: string) => void;
  toggleCompare: (id: string) => void;
  markViewed: (id: string) => void;
  resetAll: () => void;
  syncState: 'off' | 'saving' | 'saved' | 'error';
}

const Ctx = createContext<StoreCtx>(null as unknown as StoreCtx);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(load);
  const [langTick, setLangTick] = useState(0);
  const [syncState, setSyncState] = useState<'off' | 'saving' | 'saved' | 'error'>('off');
  const timer = useRef<number | undefined>(undefined);

  // Persist locally
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* storage can be unavailable (private mode); app still works in memory */
    }
  }, [data]);

  // Optional server sync (only with explicit consent)
  useEffect(() => {
    if (!data.consent || !data.syncId) {
      setSyncState('off');
      return;
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      setSyncState('saving');
      try {
        const res = await fetch(`/api/progress/${data.syncId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(syncPayload(data)),
        });
        setSyncState(res.ok ? 'saved' : 'error');
      } catch {
        setSyncState('error');
      }
    }, 800);
  }, [data]);

  // Load the selected language dictionary on demand, then re-render
  useEffect(() => {
    const l = data.settings.lang;
    if (!isLangLoaded(l)) loadLang(l).then(() => setLangTick((n) => n + 1)).catch(() => {});
  }, [data.settings.lang]);

  // Apply accessibility settings to <html>
  useEffect(() => {
    const el = document.documentElement;
    el.lang = data.settings.lang;
    el.classList.toggle('a11y-large', data.settings.largeText);
    el.classList.toggle('a11y-contrast', data.settings.contrast);
    el.classList.toggle('low-bw', data.settings.lowBw);
  }, [data.settings]);

  const update = useCallback((fn: (d: AppData) => AppData) => {
    setData((d) => ({ ...fn(d), updatedAt: Date.now() }));
  }, []);

  const api = useMemo<StoreCtx>(() => {
    const t: TFn = (key, vars) => translate(data.settings.lang, key, vars);
    return {
      data,
      t,
      update,
      syncState,
      setProfileField: (f, v) => update((d) => ({ ...d, profile: { ...d.profile, [f]: v } })),
      toggleSaved: (id) =>
        update((d) => ({ ...d, saved: d.saved.includes(id) ? d.saved.filter((x) => x !== id) : [...d.saved, id] })),
      toggleCompare: (id) =>
        update((d) => ({
          ...d,
          compare: d.compare.includes(id) ? d.compare.filter((x) => x !== id) : [...d.compare, id].slice(-3),
        })),
      markViewed: (id) => update((d) => ({ ...d, recent: [id, ...d.recent.filter((x) => x !== id)].slice(0, 6) })),
      resetAll: () => {
        const keep = data.settings;
        try {
          localStorage.removeItem(KEY);
        } catch {}
        setData({ ...defaultData(), settings: keep });
      },
    };
  }, [data, update, syncState, langTick]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
