import React from 'react';
import { Link } from '../lib/router';
import { LuBadgeCheck, LuTriangleAlert, LuCircleHelp, LuExternalLink, LuCircleCheck, LuCircleX, LuCircle } from 'react-icons/lu';
import type { CriterionResult, Source, VerificationStatus } from '../../shared/types';
import { useStore } from '../state/store';

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

type Variant = 'primary' | 'action' | 'secondary' | 'ghost' | 'link';
const variants: Record<Variant, string> = {
  primary: 'bg-navy-900 text-white hover:bg-navy-800 shadow-sm',
  action: 'bg-action text-white hover:bg-action-dark shadow-sm',
  secondary: 'bg-white text-navy-900 border border-line hover:border-navy-600/40 hover:bg-navy-50',
  ghost: 'text-navy-800 hover:bg-navy-50',
  link: 'text-brand underline-offset-4 hover:underline px-0',
};
const sizes = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-4 text-[0.95rem]', lg: 'h-12 px-6 text-base' };

interface BtnBase {
  variant?: Variant;
  size?: keyof typeof sizes;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export function Button({ variant = 'primary', size = 'md', icon, iconRight, className, children, ...rest }: BtnBase & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer', variants[variant], sizes[size], className)}
      {...rest}
    >
      {icon}
      {children}
      {iconRight}
    </button>
  );
}

export function ButtonLink({ to, variant = 'primary', size = 'md', icon, iconRight, className, children, ...rest }: BtnBase & { to: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      to={to}
      className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors no-underline', variants[variant], sizes[size], className)}
      {...rest}
    >
      {icon}
      {children}
      {iconRight}
    </Link>
  );
}

export function Badge({ tone = 'neutral', children, className }: { tone?: 'neutral' | 'green' | 'amber' | 'red' | 'navy' | 'teal'; children: React.ReactNode; className?: string }) {
  const tones = {
    neutral: 'bg-surface text-muted border-line',
    green: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    amber: 'bg-amber-50 text-amber-900 border-amber-200',
    red: 'bg-rose-50 text-rose-800 border-rose-200',
    navy: 'bg-navy-50 text-navy-800 border-navy-100',
    teal: 'bg-brand-soft text-brand border-teal-200',
  };
  return <span className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap', tones[tone], className)}>{children}</span>;
}

export function Progress({ value, label, className }: { value: number; label?: string; className?: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={className}>
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

export function ProgressRing({ value, size = 64, label }: { value: number; size?: number; label?: string }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }} role="img" aria-label={label ?? `${v}%`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth="6" className="fill-none stroke-surface" />
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth="6" strokeLinecap="round" className="fill-none stroke-brand transition-all duration-700" strokeDasharray={c} strokeDashoffset={c - (v / 100) * c} />
      </svg>
      <span className="absolute text-sm font-bold text-navy-900">{v}%</span>
    </div>
  );
}

export function VerificationBadge({ status, compact }: { status: VerificationStatus; compact?: boolean }) {
  const { t } = useStore();
  const map = {
    verified: { tone: 'green' as const, icon: <LuBadgeCheck aria-hidden />, label: t('ver.verified') },
    reverify: { tone: 'amber' as const, icon: <LuTriangleAlert aria-hidden />, label: t('ver.reverify') },
    unavailable: { tone: 'red' as const, icon: <LuCircleHelp aria-hidden />, label: t('ver.unavailable') },
  }[status];
  return (
    <Badge tone={map.tone} className={compact ? 'px-1.5' : ''}>
      {map.icon}
      {compact ? <span className="sr-only">{map.label}</span> : map.label}
    </Badge>
  );
}

/** Small clickable citation chip placed next to a claim. */
export function Cite({ source, n }: { source?: Source; n?: number }) {
  if (!source) {
    return <VerificationBadge status="unavailable" compact />;
  }
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      title={`${source.title} — ${source.publisher}`}
      className="inline-flex items-center gap-1 rounded-md border border-line bg-white px-1.5 py-0.5 text-[0.72rem] font-medium text-navy-700 hover:border-brand hover:text-brand align-middle no-underline"
    >
      {n !== undefined ? `[${n}]` : 'Source'} <LuExternalLink aria-hidden className="h-3 w-3" />
      <span className="sr-only">Opens official source: {source.title}</span>
    </a>
  );
}

export function ResultIcon({ result, className }: { result: CriterionResult; className?: string }) {
  if (result === 'met') return <LuCircleCheck className={cn('text-emerald-600', className)} aria-hidden />;
  if (result === 'unmet') return <LuCircleX className={cn('text-rose-600', className)} aria-hidden />;
  return <LuCircle className={cn('text-amber-500', className)} aria-hidden />;
}

export function EmptyState({ icon, title, body, action }: { icon: React.ReactNode; title: string; body?: string; action?: React.ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-12 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-2xl text-brand">{icon}</div>
      <h3 className="text-lg font-semibold">{title}</h3>
      {body && <p className="mt-1 max-w-md text-muted">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, sub, actions }: { eyebrow?: string; title: string; sub?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-muted">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2 no-print">{actions}</div>}
    </div>
  );
}

export function Toggle({ checked, onChange, label, description, id }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string; id: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <label htmlFor={id} className="cursor-pointer">
        <span className="block font-medium text-navy-900">{label}</span>
        {description && <span className="block text-sm text-muted">{description}</span>}
      </label>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn('relative mt-1 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors', checked ? 'bg-brand' : 'bg-slate-300')}
      >
        <span className={cn('inline-block h-5 w-5 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-5' : 'translate-x-0.5')} />
      </button>
    </div>
  );
}

export function Notice({ tone = 'info', icon, children, className }: { tone?: 'info' | 'warn' | 'success'; icon?: React.ReactNode; children: React.ReactNode; className?: string }) {
  const tones = {
    info: 'bg-navy-50 border-navy-100 text-navy-800',
    warn: 'bg-amber-50 border-amber-200 text-amber-900',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  };
  return (
    <div className={cn('flex gap-3 rounded-xl border px-4 py-3 text-sm', tones[tone], className)} role={tone === 'warn' ? 'note' : undefined}>
      {icon && <span className="mt-0.5 shrink-0 text-base">{icon}</span>}
      <div>{children}</div>
    </div>
  );
}
