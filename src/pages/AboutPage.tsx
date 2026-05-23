import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadCatalog } from '@/lib/loader';
import type { Catalog } from '@/types';
import { SOURCE_ATTRIBUTION } from '@/data/texts';
import { DictionaryManager } from '@/components/DictionaryManager';

export function AboutPage(): JSX.Element {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  useEffect(() => {
    loadCatalog().then(setCatalog).catch(() => null);
  }, []);

  return (
    <div className="py-4 space-y-6">
      <section className="surface rounded-xl p-4 space-y-2">
        <div className="text-xs uppercase tracking-widest opacity-70">
          About this app
        </div>
        <h1 className="text-xl font-semibold tracking-tight">
          <span className="iast-text mantra-emphasis">Manasollāsa</span>
        </h1>
        <p className="text-sm opacity-85 leading-relaxed">
          An offline-friendly reader and parāyaṇa companion for
          Sureśvarācārya's <em>Mānasollāsa-vārttika</em> — a vārttika in
          verse on Ādi Śaṅkarācārya's <em>Dakṣiṇāmūrti-stotra</em> —
          together with the <em>Mānasollāsa-vardhinī</em> ṭīkā of
          Mahāmahopādhyāya Ananta-Kṛṣṇa Śāstrī and bilingual English +
          Malayalam renderings in the traditional commentarial style.
        </p>
        <p className="text-sm opacity-85 leading-relaxed">
          The full Sanskrit corpus, the search index, the bilingual
          meanings and the dictionaries are bundled inside the app — it
          works offline immediately after install, with no server and no
          account.
        </p>
        <div className="pt-1">
          <Link
            to="/intro"
            className="text-sm underline opacity-90 hover:opacity-100"
          >
            Read the long-form introduction →
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-widest opacity-70 mb-2">Dedication</h2>
        <div className="surface rounded-lg p-4 text-center space-y-1">
          <div className="script-devanagari text-base mantra-emphasis">श्रीगुरुभ्यो नमः ।</div>
          <div className="iast-text opacity-80 text-xs">śrī-gurubhyo namaḥ</div>
          <div className="rule mt-3 pt-3" />
          <div className="script-devanagari text-base">
            श्रीसुरेश्वराचार्यविरचितम्
          </div>
          <div className="script-devanagari text-lg mantra-emphasis">
            मानसोल्लासवार्तिकम्
          </div>
          <div className="iast-text opacity-70 text-xs">
            śrī-sureśvarācārya-viracitam Mānasollāsa-vārttikam
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-widest opacity-70 mb-2">Structure</h2>
        <div className="surface rounded-lg p-4 text-sm opacity-90 leading-relaxed space-y-2">
          <p>
            The mūla is the <em>Dakṣiṇāmūrti-stotra</em> of Ādi
            Śaṅkarācārya — ten ślokas in praise of Lord Dakṣiṇāmūrti as
            the silent guru who awakens the disciple to the non-dual
            self.
          </p>
          <p>
            Sureśvarācārya, Śaṅkara's direct disciple, composed the
            <em> Mānasollāsa-vārttika</em> on this stotra. The vārttika
            is divided into <strong>ten ullāsas</strong> — one per
            stotra-śloka — preceded by a <em>bhūmikā</em> that frames
            the entire commentarial project.
          </p>
          <p>
            The <em>Mānasollāsa-vardhinī</em> ṭīkā by Mahāmahopādhyāya
            Ananta-Kṛṣṇa Śāstrī accompanies each verse of the vārttika
            and unpacks its prose movement.
          </p>
        </div>
      </section>

      {catalog && (
        <section>
          <h2 className="text-sm uppercase tracking-widest opacity-70 mb-2">
            Corpus
          </h2>
          <ul className="text-sm divide-y divide-[color:var(--rule)]">
            {catalog.texts.map((t) => (
              <li key={t.slug} className="py-1.5 flex items-baseline gap-2">
                <span className="script-devanagari grow truncate">{t.titleSa}</span>
                <span className="opacity-70 text-xs whitespace-nowrap">
                  {t.counts.chapters} ullāsas · {t.counts.mantras} units
                </span>
              </li>
            ))}
          </ul>
          <div className="text-xs opacity-60 mt-2">
            Source corpus prepared {new Date(catalog.generatedAt).toLocaleDateString()}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-sm uppercase tracking-widest opacity-70 mb-2">What's in this app</h2>
        <ul className="space-y-1.5 text-sm opacity-90 leading-relaxed list-disc pl-5">
          <li>
            <strong>Reader.</strong> Each ullāsa loads as a tiny
            manifest plus per-chapter chunks fetched on demand. Mūla
            ślokas, the vārttika verses and the ṭīkā render in distinct
            cards; embedded śloka quotations are bolded with their
            source citation as a small chip.
          </li>
          <li>
            <strong>13-script transliteration.</strong> Devanāgarī, Malayalam,
            Tamil, Telugu, Kannada, Bengali, Gurmukhi, Gujarati, Odia,
            Grantha, plus romanised IAST, ITRANS, and Harvard–Kyoto.
            Source-of-truth is Devanāgarī; conversion is done at render
            time via{' '}
            <a
              className="underline"
              href="https://github.com/indic-transliteration/sanscript.js"
              target="_blank"
              rel="noreferrer"
            >
              sanscript
            </a>
            .
          </li>
          <li>
            <strong>Full-text search.</strong> Type in any script or in
            plain ASCII — variants are auto-expanded with sandhi-aware
            substitutions. Multi-token queries find units containing
            all words (with gaps allowed); typo tolerance via
            edit-distance fuzzy. Results show the proper Sanskrit
            reference and a snippet with matched tokens highlighted.
          </li>
          <li>
            <strong>Find within the reader.</strong> 🔍 in the toolbar
            opens an in-text search over the chapters currently loaded —
            useful for tracking a phrase down without leaving the text.
          </li>
          <li>
            <strong>Autocomplete from the corpus itself.</strong>
            Distinct tokens (≥ 2 occurrences) indexed lexically;
            suggestions ranked by frequency. Multi-word: only the
            trailing token is completed.
          </li>
          <li>
            <strong>Tap-a-word analysis.</strong> A four-layer lookup
            chain — direct match, inflectional lemma (with suffix table
            and curated pronoun / irregular-verb table), sandhi
            reversal, and compound (samāsa) decomposition with the
            dictionary as oracle. When all of those miss, a fuzzy
            nearest-lemma fallback returns best-effort guesses tagged
            as <em>approximate</em>.
          </li>
          <li>
            <strong>Bilingual meanings.</strong> English and Malayalam
            renderings of every śloka and prose block in the
            traditional commentarial style (<em>padaccheda</em> →
            <em> anvaya</em> → <em>tātparya</em>). Currently a draft
            edition, refined ullāsa by ullāsa.
          </li>
          <li>
            <strong>Bookmarks &amp; resume.</strong> The reader
            remembers your last position; bookmarks live in IndexedDB
            and survive offline.
          </li>
          <li>
            <strong>Search history &amp; scope.</strong> Recent
            searches saved locally; a 📚 chip lets you scope a search.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-widest opacity-70 mb-2">
          Bundled lexicons
        </h2>
        <DictionaryManager />
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-widest opacity-70 mb-2">Source</h2>
        <div className="surface rounded-lg p-3 text-sm">
          <div className="font-medium">{SOURCE_ATTRIBUTION.name}</div>
          <a
            href={SOURCE_ATTRIBUTION.url}
            target="_blank"
            rel="noreferrer"
            className="underline text-sm opacity-80"
          >
            {SOURCE_ATTRIBUTION.url}
          </a>
          <p className="mt-2 opacity-85 leading-relaxed">{SOURCE_ATTRIBUTION.note}</p>
        </div>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-widest opacity-70 mb-2">Install</h2>
        <p className="text-sm opacity-85 leading-relaxed">
          This is a PWA. On Android (Chrome): three-dot menu →{' '}
          <em>Install app</em> or <em>Add to Home screen</em>. On iOS
          (Safari): share icon → <em>Add to Home Screen</em>. Native APK
          and IPA builds for sideloading are also available — see{' '}
          <code>docs/apk.md</code> and <code>docs/ios.md</code> in the
          source repository.
        </p>
      </section>

      <section>
        <h2 className="text-sm uppercase tracking-widest opacity-70 mb-2">Credits</h2>
        <p className="text-sm opacity-85 leading-relaxed">
          Sanskrit corpus prepared from the edition published by Śrī
          Dakṣiṇāmūrti Maṭha, Vārāṇasī. Lexicons: Cologne digital
          editions of Monier-Williams (1899), Apte (1890), Vāchaspatyam
          (1873–84), and Śabdakalpadruma (1828–58). Script conversion:
          sanscript. Malayalam font: Manjari (SMC). Devanāgarī: Noto
          Serif Devanagari with Tiro Sanskrit fallback. Other scripts:
          Noto Serif family.
        </p>
      </section>
    </div>
  );
}
