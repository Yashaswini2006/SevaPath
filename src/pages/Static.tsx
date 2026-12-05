import React from 'react';
import { LuCompass } from 'react-icons/lu';
import { useStore } from '../state/store';
import { ButtonLink, EmptyState } from '../components/ui';
import { DATASET_INFO } from '../../shared/schemes';

function Prose({ children }: { children: React.ReactNode }) {
  return <div className="card max-w-3xl space-y-4 p-6 text-[0.98rem] leading-relaxed [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc">{children}</div>;
}

export function About() {
  const { t } = useStore();
  return (
    <div className="container-page py-10">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{t('about.title')}</h1>
      <Prose>
        <p>{t('about.body')}</p>
        <p className="text-sm text-muted">{t('app.independent')}</p>
        <h2>{t('about.how')}</h2>
        <p>{t('about.howBody')}</p>
        <ul>
          <li>Potentially applicable: every condition we can check appears satisfied <em>and</em> every condition is backed by a verified source.</li>
          <li>More information required: something is unknown, your answer sits on a boundary (for example an income range that straddles a limit), or a condition still needs re-verification.</li>
          <li>Probably not applicable: at least one condition appears unmet based on your answers.</li>
        </ul>
        <h2>{t('about.limits')}</h2>
        <ul>
          <li>{DATASET_INFO.mode}: {DATASET_INFO.count} services checked on {DATASET_INFO.checkedOn}. It is not fetched live from government websites, and rules can change after that date.</li>
          <li>Several conditions and documents are marked “Requires re-verification” because we only found them in older documents, in copies hosted by other bodies, or in news reports.</li>
          <li>No housing service is included yet because we could not verify one to the same standard.</li>
          <li>SevaPath never submits applications and cannot see application status. “Journey” tracking is your own checklist.</li>
          <li>Interface translations were prepared for this prototype and need review by native speakers; scheme wording is kept in English on purpose.</li>
          <li>The optional “Check official links” button only checks that a page responds; it does not re-read its contents.</li>
        </ul>
        <h2 id="contact">{t('about.contact')}</h2>
        <p>{t('about.contactBody')}</p>
      </Prose>
    </div>
  );
}

export function Privacy() {
  const { t } = useStore();
  return (
    <div className="container-page py-10">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{t('privacy.title')}</h1>
      <Prose>
        <p>SevaPath is designed to collect as little as possible.</p>
        <h2>What we ask and why</h2>
        <p>We only ask questions that change which services may apply to you, and we explain why each question is asked. Sensitive questions (category, disability) are optional. We never ask for your name, phone number, Aadhaar number, bank details or documents.</p>
        <h2>Where your answers are stored</h2>
        <ul>
          <li>By default, your answers, checklist ticks and settings are stored only in your browser on this device.</li>
          <li>When you type a description, it is sent to the SevaPath server to be understood. If the operator has configured an AI key, the text is forwarded to Google Gemini for that purpose only. It is not stored by SevaPath.</li>
          <li>If you turn on “Save my progress”, your answers and checklist ticks (not the chat transcript) are stored on the SevaPath server under a random resume code. Anyone with the code can read that data, so keep it private.</li>
          <li>“Delete all my data” removes the data from this device and from the server.</li>
        </ul>
        <h2>No government affiliation</h2>
        <p>{t('app.independent')}</p>
      </Prose>
    </div>
  );
}

export function Accessibility() {
  const { t } = useStore();
  return (
    <div className="container-page py-10">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">{t('a11y.title')}</h1>
      <Prose>
        <ul>
          <li>Larger text, high contrast and low-bandwidth modes are available in Settings.</li>
          <li>All interactive elements can be used with a keyboard and show a clear focus outline. A “Skip to main content” link appears first.</li>
          <li>Icons have text labels or screen-reader descriptions; status changes in the assistant are announced.</li>
          <li>Voice input is available where the browser supports it, and is always optional.</li>
          <li>Pages are lightweight (no web fonts or third-party scripts) for slower connections.</li>
        </ul>
        <p>If something does not work for you, please tell the team so we can fix it.</p>
      </Prose>
    </div>
  );
}

export default function NotFound() {
  const { t } = useStore();
  return (
    <div className="container-page py-16">
      <EmptyState icon={<LuCompass />} title={t('common.notFound')} action={<ButtonLink to="/" variant="primary">{t('common.goHome')}</ButtonLink>} />
    </div>
  );
}
