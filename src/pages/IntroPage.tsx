import { useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { OVERVIEW, BHUMIKA, ULLASAS } from '@/data/intros';

type Lang = 'en' | 'ml' | 'both';

/**
 * Long-form reader companion. Three blocks:
 *   1. Overview of the text as a whole
 *   2. Bhūmikā introduction + thematic index of its 48 paragraphs,
 *      each deep-linked into the reader at the appropriate paragraph
 *   3. Ten ullāsa cards, one per śloka of the Dakṣiṇāmūrti-stotra,
 *      each linking into the reader at the first verse of that ullāsa
 *
 * Every long-form passage carries English and Malayalam draft text.
 * A language toggle at the top lets the reader pick one or both.
 */
export function IntroPage(): JSX.Element {
  const [lang, setLang] = useState<Lang>('both');

  return (
    <div className="py-2 space-y-8">
      <header className="text-center pt-2 pb-2 space-y-1">
        <div className="text-xs uppercase tracking-widest opacity-70">
          Reader companion
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          Introduction
        </h1>
        <p className="text-sm opacity-80 px-2 leading-relaxed">
          Long-form context for the <em>Mānasollāsa-vārttika</em>, its
          bhūmikā, and each of its ten ullāsas. Draft text — pending
          scholarly review.
        </p>
        <div className="pt-3">
          <LangToggle value={lang} onChange={setLang} />
        </div>
      </header>

      <Section title="The text as a whole">
        <Body en={OVERVIEW.bodyEn} ml={OVERVIEW.bodyMl} lang={lang} />
      </Section>

      <Section
        title="The bhūmikā"
        subtitle="Sureśvara's prefatory matter — 48 prose paragraphs"
      >
        <Body en={BHUMIKA.bodyEn} ml={BHUMIKA.bodyMl} lang={lang} />

        <div className="mt-6">
          <div className="text-xs uppercase tracking-widest opacity-70 mb-2 px-1">
            Bhūmikā · thematic index
          </div>
          <ol className="space-y-2">
            {BHUMIKA.index.map((entry) => (
              <li key={entry.unitId}>
                <Link
                  to={`/read/manasollasa#${entry.unitId}`}
                  className="surface rounded-lg p-3 block hover:bg-[color:var(--surface-2)] transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="font-medium text-sm">
                      <span className="opacity-60 mr-2">§{entry.ordinal}.</span>
                      <IndexTitle entry={entry} lang={lang} />
                    </div>
                    <span className="text-xs opacity-70 shrink-0 chip">
                      {entry.range}
                    </span>
                  </div>
                  <IndexDesc entry={entry} lang={lang} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section
        title="The ten ullāsas"
        subtitle="One per śloka of the Dakṣiṇāmūrti-stotra"
      >
        <div className="space-y-4">
          {ULLASAS.map((u) => (
            <UllasaCard key={u.unitId} u={u} lang={lang} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}): JSX.Element {
  return (
    <section className="space-y-3">
      <div className="px-1">
        <h2 className="text-base font-semibold tracking-tight">{title}</h2>
        {subtitle && (
          <div className="text-xs opacity-70 mt-0.5 iast-text">{subtitle}</div>
        )}
      </div>
      {children}
    </section>
  );
}

function LangToggle({
  value,
  onChange,
}: {
  value: Lang;
  onChange: (l: Lang) => void;
}): JSX.Element {
  const opts: Array<{ k: Lang; label: string }> = [
    { k: 'en', label: 'English' },
    { k: 'ml', label: 'മലയാളം' },
    { k: 'both', label: 'Both' },
  ];
  return (
    <div className="inline-flex rounded-full surface p-0.5 text-xs">
      {opts.map((o) => (
        <button
          key={o.k}
          type="button"
          onClick={() => onChange(o.k)}
          className={clsx(
            'px-3 py-1 rounded-full transition-colors',
            value === o.k
              ? 'bg-[color:var(--accent)] text-[color:var(--bg)]'
              : 'opacity-80 hover:bg-[color:var(--surface-2)]',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Body({
  en,
  ml,
  lang,
}: {
  en: string;
  ml: string;
  lang: Lang;
}): JSX.Element {
  const showEn = lang === 'en' || lang === 'both';
  const showMl = lang === 'ml' || lang === 'both';
  return (
    <div className="space-y-4">
      {showEn && (
        <div className="surface rounded-xl p-4">
          <Prose text={en} lang="en" />
        </div>
      )}
      {showMl && (
        <div className="surface rounded-xl p-4">
          <Prose text={ml} lang="ml" />
        </div>
      )}
    </div>
  );
}

/**
 * Render long-form text as paragraphs with a few inline conventions:
 *   *text*  — italic
 *   **text** — bold
 * No nested formatting; lightweight on purpose.
 */
function Prose({ text, lang }: { text: string; lang: 'en' | 'ml' }): JSX.Element {
  const paras = text.split(/\n\s*\n/);
  return (
    <div
      className={clsx(
        'space-y-3 leading-relaxed text-sm sm:text-[15px]',
        lang === 'ml' ? 'script-malayalam' : 'iast-text',
      )}
    >
      {paras.map((p, i) => (
        <p key={i} dangerouslySetInnerHTML={{ __html: inlineFormat(p) }} />
      ))}
    </div>
  );
}

// Minimal inline formatter: **bold**, *italic*. Escapes HTML first.
function inlineFormat(s: string): string {
  const esc = s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return esc
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

function IndexTitle({
  entry,
  lang,
}: {
  entry: (typeof BHUMIKA.index)[number];
  lang: Lang;
}): JSX.Element {
  if (lang === 'ml') return <span className="script-malayalam">{entry.titleMl}</span>;
  if (lang === 'en') return <span className="iast-text">{entry.titleEn}</span>;
  return (
    <span>
      <span className="iast-text">{entry.titleEn}</span>
      <span className="script-malayalam opacity-80 ml-1.5">· {entry.titleMl}</span>
    </span>
  );
}

function IndexDesc({
  entry,
  lang,
}: {
  entry: (typeof BHUMIKA.index)[number];
  lang: Lang;
}): JSX.Element {
  return (
    <div className="mt-1 text-xs opacity-80 leading-relaxed space-y-0.5">
      {(lang === 'en' || lang === 'both') && (
        <div className="iast-text">{entry.descEn}</div>
      )}
      {(lang === 'ml' || lang === 'both') && (
        <div className="script-malayalam">{entry.descMl}</div>
      )}
    </div>
  );
}

function UllasaCard({
  u,
  lang,
}: {
  u: (typeof ULLASAS)[number];
  lang: Lang;
}): JSX.Element {
  return (
    <article className="surface rounded-xl p-4 space-y-3">
      <header className="space-y-1">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <div className="script-devanagari text-base mantra-emphasis">
              {u.titleSa}
            </div>
            <div className="iast-text text-xs opacity-70">{u.titleIast}</div>
          </div>
          <Link
            to={`/read/manasollasa#${u.unitId}`}
            className="text-xs chip whitespace-nowrap shrink-0"
          >
            Read →
          </Link>
        </div>
        <div className="text-xs italic opacity-80 pt-1 iast-text">
          {u.themeEn}
        </div>
        <div className="text-xs italic opacity-80 script-malayalam">
          {u.themeMl}
        </div>
      </header>

      <div className="rounded-md bg-[color:var(--surface-2)] p-3">
        <div className="script-devanagari text-sm whitespace-pre-line leading-loose">
          {u.mulaSa}
        </div>
        <div className="iast-text text-xs opacity-75 mt-2 whitespace-pre-line leading-relaxed">
          {u.mulaIast}
        </div>
      </div>

      <Body en={u.bodyEn} ml={u.bodyMl} lang={lang} />
    </article>
  );
}
