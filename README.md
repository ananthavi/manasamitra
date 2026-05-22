# Mānasollāsa Pārāyaṇa

An offline-friendly Progressive Web App for *pārāyaṇam* of Sureśvarācārya's
**Mānasollāsa-vārttika** on Ādi Śaṅkarācārya's **Dakṣiṇāmūrti-stotra**,
together with the *Mānasollāsa-vardhinī* ṭīkā of Mahāmahopādhyāya
Ananta-Kṛṣṇa Śāstrī, and bilingual English + Malayalam renderings in the
traditional commentarial style. Installable on Android (and iOS) straight
from the browser.

This is a focused refit of the *Bhāṣya-Pārāyaṇa* framework
(Śaṅkarācārya's prasthāna-trayī commentaries); the UI, search,
13-script transliteration, dictionary popover, and meanings pipeline
are the same — the corpus alone has been changed.

| | |
| --- | --- |
| Text | Mānasollāsa-vārttika of Sureśvarācārya |
| Mūla | Dakṣiṇāmūrti-stotra of Ādi Śaṅkarācārya (10 ślokas) |
| Ṭīkā | Mānasollāsa-vardhinī by Mahāmahopādhyāya Ananta-Kṛṣṇa Śāstrī |
| Structure | 10 Ullāsas (one per stotra-śloka) + Bhūmikā |
| Scripts | Devanāgarī · Malayalam · Tamil · Telugu · Kannada · Bengali · Gurmukhi · Gujarati · Odia · Grantha · IAST · ITRANS · Harvard–Kyoto |
| Offline | Full corpus pre-bundled and cached by the service worker |
| Source | [archive.org · Manasollasa Sanskrit Dakshinamurti Math](https://archive.org/details/manasollasasanskritdakshinamurtimath) |

## Features

- **Library + reader** with large mūla, toggleable vārttika and ṭīkā,
  ullāsa-nested table of contents, deep-linking to any unit by id.
- **13-script transliteration** — source is Devanāgarī; every other script is
  rendered on the fly via `@indic-transliteration/sanscript`.
- **Best-rated reading fonts** per script: Manjari for Malayalam, Noto Serif
  Devanāgarī (with Tiro Sanskrit fallback), Noto Serif Tamil/Telugu/Kannada/
  Bengali/Gujarati, and classical alternatives (Ramaraja, Gubbi, Hind
  Siliguri, Hind Vadodara) as fallbacks.
- **Tap-a-word morphological analysis** with a four-layer chain: exact
  match → inflection-stripped lemma → sandhi reversal → compound
  (samāsa) decomposition. Ships with a seed of ~200 Vedāntic head-words;
  installable Monier-Williams (~160k) and Apte (~50k) JSON dumps via
  *About → Dictionaries* (cached in IndexedDB, then offline forever). See
  [`docs/dictionary.md`](docs/dictionary.md) for sources and format.
- **Bilingual meanings layer** — every śloka and prose block carries
  English and Malayalam renderings in the traditional commentarial
  style (*padaccheda* → *anvaya* → *tātparya*). Source files live under
  `data-source/meanings/manasollasa/`; the runtime JSON is built by
  `npm run build:meanings`.
- **Full-text search** across the corpus, indexed on Devanāgarī; you can
  type your query in any supported script or in IAST/ITRANS/HK and it is
  normalized before matching.
- **Parāyaṇam-first UX**: light/sepia/dark themes, 5 font sizes, compact vs
  spacious density, continuous scroll vs one-mantra-per-screen, auto-scroll
  pacing (0–120 wpm), mūla-only mode for recitation, swipe navigation,
  bookmarks, resume-where-you-left-off.
- **PWA**: installable, fully offline once loaded, Workbox-precached.

## Status

Translation is **in progress**. The repo currently carries:

- The full framework rewiring for Mānasollāsa.
- Mūla Sanskrit of Prathama-Ullāsa verses 1–9 (incl. Maṅgalācaraṇa and the
  embedded Dakṣiṇāmūrti-stotra ślokas) under
  `public/data/bhashya/manasollasa/`.
- Initial bilingual draft renderings under
  `data-source/meanings/manasollasa/draft-{en,ml}.{en,ml}.json`.
- First-pass tesseract OCR of all PDF pages under `data-source/ocr/` for
  manual quality review and downstream transcription. Where OCR quality
  is insufficient (stylized type, mixed-language preface) pages are being
  re-read using Claude's vision OCR and corrected during translation.

The remaining nine Ullāsas and the Bhūmikā are being added incrementally
as OCR pages are vetted and the renderings drafted.

## Quick start

```bash
npm install
npm run dev              # http://localhost:3000
npm run build            # production build → dist/
npm run preview          # serve the built bundle
```

## Install on a phone

The same Vite bundle is wrapped by Capacitor for both Android (APK) and iOS
(IPA), and it can also be installed straight from a browser as a PWA.

### Android

- **As a PWA**: serve `dist/` over HTTPS, open in Chrome on Android,
  *Add to home screen*. Works offline after first load.
- **As an APK**: every push triggers
  [`.github/workflows/build-apk.yml`](.github/workflows/build-apk.yml),
  which builds a debug APK on a Linux runner and uploads it as the
  `manasollasa-debug-apk` artifact. See [`docs/apk.md`](docs/apk.md)
  for sideload + release-signing instructions.
- **Locally** (JDK 21 + Android SDK platform-34): `npm run apk:debug`.

### iPhone / iPad

- **As a PWA**: open in Safari → Share → *Add to Home Screen*. Voice
  follow-along and voice search are unavailable on iOS Safari (Web
  Speech API isn't there); everything else works.
- **As an IPA** (sideloadable): every push also triggers
  [`.github/workflows/build-ios.yml`](.github/workflows/build-ios.yml)
  on a macOS runner and uploads `manasollasa-ios-ipa`. Sideload it
  via Sideloadly / AltStore (free Apple ID, 7-day cert), Xcode (free
  Apple ID, 7-day cert; or paid Apple Developer Program for 1-year
  cert), or TestFlight / Diawi for distribution.
- **Locally** (Mac + Xcode 15 + CocoaPods): `npm run cap:sync && cd
  ios/App && pod install && open App.xcworkspace`. Full instructions
  in [`docs/ios.md`](docs/ios.md).

The bundles ship the full corpus (`public/data/`) inside the app, so
both APK and IPA work offline immediately — no hosted URL and no Digital
Asset Links required.

## Adding new translations

After a fresh ullāsa is transcribed into
`public/data/bhashya/manasollasa/MS_C<NN>.json` and the bilingual entries
land in `data-source/meanings/manasollasa/draft-{en,ml}.{en,ml}.json`,
regenerate the runtime JSON and search index:

```bash
npm run build:meanings   # → public/data/meanings/manasollasa.json
npm run build:index      # → public/data/search/{payload,docs,tokens}.json
```

Both outputs are committed (the bundle ships them).

## Source & attribution

The Sanskrit text is from the edition of *Mānasollāsa* published by
**Śrī Dakṣiṇāmūrti Maṭha, Vārāṇasī** (Saṁvat 2064 / 2008 CE), edited by
Dr. Sacchidānanda Miśra. The mūla — the Dakṣiṇāmūrti-stotra of Ādi
Śaṅkarācārya — and Sureśvarācārya's vārttika are in the public domain.
The English and Malayalam renderings in this reader are an in-house
draft prepared in the traditional commentarial style, and await
bilingual reviewer sign-off before being marked authoritative.

## Licence

MIT for the application code in this repository. The Mānasollāsa and
Dakṣiṇāmūrti-stotra texts themselves are public domain.
