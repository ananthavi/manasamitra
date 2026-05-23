/**
 * Long-form introductions for the reader companion page.
 *
 * Three kinds of content:
 *   1. overview        — the text as a whole, its place in the tradition
 *   2. bhumika         — Sureśvara's prefatory matter (MS_C00, 48 paras)
 *      with a thematic index that deep-links into the reader
 *   3. ullasa (×10)    — one card per ullāsa with the mūla śloka of the
 *      Dakṣiṇāmūrti-stotra it commentates on
 *
 * Every long-form body carries both English and Malayalam draft text.
 * These drafts are prepared in-house; a scholarly review is pending
 * before they should be considered authoritative.
 */

export interface IntroIndexEntry {
  /** Display order in the bhūmikā table-of-contents. */
  ordinal: number;
  /** English short title for the thematic group. */
  titleEn: string;
  /** Malayalam short title. */
  titleMl: string;
  /** Paragraph range covered, e.g. "P01" or "P02–P05". */
  range: string;
  /** Anchor target in the reader, e.g. "MS_C00_P01". */
  unitId: string;
  /** One-line English description. */
  descEn: string;
  /** One-line Malayalam description. */
  descMl: string;
}

export interface UllasaIntro {
  /** Ullāsa number, 1 through 10. */
  ordinal: number;
  /** Reader anchor for the first verse of this ullāsa. */
  unitId: string;
  /** Devanāgarī title, e.g. "प्रथमोल्लासः". */
  titleSa: string;
  /** IAST title. */
  titleIast: string;
  /** Short English caption — the philosophical theme. */
  themeEn: string;
  /** Short Malayalam caption. */
  themeMl: string;
  /** Devanāgarī mūla śloka of the Dakṣiṇāmūrti-stotra for this ullāsa. */
  mulaSa: string;
  /** IAST transliteration of the mūla. */
  mulaIast: string;
  /** Long-form English introduction (~1 paragraph). */
  bodyEn: string;
  /** Long-form Malayalam introduction (~1 paragraph). */
  bodyMl: string;
}

export interface OverviewIntro {
  /** Long-form English overview of the whole text. */
  bodyEn: string;
  /** Long-form Malayalam overview. */
  bodyMl: string;
}

export interface BhumikaIntro {
  /** Long-form English introduction to the bhūmikā as a whole. */
  bodyEn: string;
  /** Long-form Malayalam introduction. */
  bodyMl: string;
  /** Thematic outline of the 48 paragraphs, deep-linked into reader. */
  index: IntroIndexEntry[];
}

// ─────────────────────────────────────────────────────────────────────
// OVERVIEW — the text as a whole
// ─────────────────────────────────────────────────────────────────────

export const OVERVIEW: OverviewIntro = {
  bodyEn: `The *Mānasollāsa-vārttika* is a vārttika in verse composed by Sureśvarācārya, the direct disciple of Ādi Śaṅkarācārya, on Śaṅkarācārya's own *Dakṣiṇāmūrti-stotra*. The stotra itself is brief — ten ślokas in praise of Lord Dakṣiṇāmūrti — but it compresses, in a hymn to a silent teacher seated under the banyan tree, the whole metaphysics of non-dual Vedānta: the world as a reflection within consciousness, the *jīva* as none other than the *para-brahman*, and the awakening that comes through the silent transmission of the guru.

Sureśvara takes each of these ten ślokas as the seed of an *ullāsa* — literally a "blossoming" or "manifestation" — and unfolds it into a sustained, argumentative meditation on advaita. Where the stotra gestures, the vārttika argues; where the stotra hints at a doctrine, the vārttika defends it against the standard objections of the rival schools. The work thus functions both as a *parāyaṇa* (a recitative meditation) and as a *prakaraṇa* (a topic-by-topic introduction to advaita-siddhānta).

This reader presents the Sanskrit mūla (the stotra and the vārttika) together with the *Mānasollāsa-vardhinī* ṭīkā of Mahāmahopādhyāya Ananta-Kṛṣṇa Śāstrī, an in-house draft of English and Malayalam renderings, and the tools needed to study every word: thirteen-script transliteration, full-text search, and a tap-a-word morphological analyser linked to the major Sanskrit lexicons. The intent is that a serious reader — whether a parāyaṇa-kartṛ, a sādhaka, or a scholar — can study, recite, and meditate upon the text without the friction of separate books.

The framework is the same one used for the larger prasthāna-trayī project: the corpus alone differs. The full Sanskrit text, the search index, and the bundled lexicons ship inside the app, so it works offline immediately after install.`,

  bodyMl: `*മാനസോല്ലാസവാർത്തികം* — ആദി ശങ്കരാചാര്യരുടെ സാക്ഷാത് ശിഷ്യനായ ശ്രീ സുരേശ്വരാചാര്യർ, ശങ്കരാചാര്യരുടെ തന്നെ *ദക്ഷിണാമൂർത്തിസ്തോത്രത്തിന്മേൽ* രചിച്ച ഒരു പദ്യവാർത്തികമാണ്. സ്തോത്രം തന്നെ ഹ്രസ്വമാണ് — ദക്ഷിണാമൂർത്തി ഭഗവാനെ സ്തുതിക്കുന്ന പത്തു ശ്ലോകങ്ങൾ — എങ്കിലും, ന്യഗ്രോധവൃക്ഷത്തിന് കീഴിൽ മൗനമായിരുന്ന് ഉപദേശിക്കുന്ന ഗുരുവിന്റെ സ്തോത്രരൂപത്തിൽ, അദ്വൈതവേദാന്തത്തിന്റെ മുഴുവൻ തത്ത്വവും അതിൽ സംഗ്രഹിച്ചിരിക്കുന്നു: ജഗത്ത് ചൈതന്യത്തിലെ പ്രതിബിംബമെന്നതും, ജീവൻ പരബ്രഹ്മത്തിൽ നിന്നന്യനല്ലെന്നതും, ഗുരുവിന്റെ മൗനോപദേശത്താൽ ഉണ്ടാകുന്ന ജ്ഞാനോദയവും.

ഈ പത്തു ശ്ലോകങ്ങളിൽ ഓരോന്നിനെയും സുരേശ്വരർ ഒരു *ഉല്ലാസത്തിന്റെ* — "പ്രകാശം", "വികാസം" എന്നർത്ഥം — ബീജമായി സ്വീകരിച്ച്, അദ്വൈതത്തെപ്പറ്റിയുള്ള സുദീർഘമായ, യുക്തിയുക്തമായ ധ്യാനമായി വികസിപ്പിക്കുന്നു. സ്തോത്രം സൂചിപ്പിക്കുന്നിടത്ത് വാർത്തികം വാദിക്കുന്നു; സ്തോത്രം ഒരു സിദ്ധാന്തത്തെ കുറിക്കുന്നിടത്ത് വാർത്തികം പ്രതിപക്ഷ-മതങ്ങളിൽ നിന്നുള്ള ആക്ഷേപങ്ങൾക്കെതിരെ അതിനെ സ്ഥാപിക്കുന്നു. അങ്ങനെ ഈ ഗ്രന്ഥം *പാരായണവും* (പാരായണാത്മക ധ്യാനം) *പ്രകരണവും* (വിഷയക്രമത്തിലുള്ള അദ്വൈത-സിദ്ധാന്ത പ്രവേശം) ഒരുപോലെ ആകുന്നു.

ഈ പാരായണ പ്രയോഗത്തിൽ, സംസ്കൃത മൂലവും (സ്തോത്രവും വാർത്തികവും) മഹാമഹോപാധ്യായ അനന്തകൃഷ്ണ ശാസ്ത്രികളുടെ *മാനസോല്ലാസവർദ്ധിനീ* ടീകയും, ഇംഗ്ലീഷ്-മലയാളം കരടു വിവർത്തനവും, ഓരോ പദത്തെയും പഠിക്കാൻ വേണ്ടി പതിമൂന്ന് ലിപികളിലുള്ള പരിവർത്തനവും, പൂർണ്ണ-വാചക തിരച്ചിലും, പ്രധാന സംസ്കൃത നിഘണ്ടുക്കളുമായി ബന്ധിപ്പിച്ച ഒരു റൂപാന്വേഷണ-സംവിധാനവും ഉൾപ്പെടുത്തിയിരിക്കുന്നു. പാരായണ-കർത്താവായാലും സാധകനായാലും വിദ്വാനായാലും — വേറെ പുസ്തകങ്ങളുടെ ആവശ്യമില്ലാതെ ഈ ഗ്രന്ഥം പഠിക്കാനും ഉരുവിടാനും ധ്യാനിക്കാനും കഴിയണം എന്നതാണ് ഉദ്ദേശ്യം.

പ്രസ്ഥാനത്രയീ-ഭാഷ്യങ്ങൾക്കു വേണ്ടി രൂപപ്പെടുത്തിയ അതേ സാങ്കേതിക ചട്ടക്കൂടാണ് — കോർപ്പസ് മാത്രമേ വ്യത്യാസമുള്ളൂ. പൂർണ്ണ സംസ്കൃത പാഠവും, തിരച്ചിൽ-സൂചികയും, നിഘണ്ടുക്കളും ആപ്പിനുള്ളിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്നതിനാൽ ഇൻസ്റ്റാൾ ചെയ്ത ഉടനെ ഓഫ്‌ലൈൻ ആയി പ്രവർത്തിക്കും.`,
};

// ─────────────────────────────────────────────────────────────────────
// BHUMIKA — Sureśvara's prefatory matter
// ─────────────────────────────────────────────────────────────────────

export const BHUMIKA: BhumikaIntro = {
  bodyEn: `The bhūmikā is the longest single section of the *Mānasollāsa-vārttika* — forty-eight prose paragraphs in which Sureśvara prepares the ground before turning to the first śloka of the *Dakṣiṇāmūrti-stotra*. It is not a perfunctory preface: it is a self-contained essay in defence of advaita-siddhānta, structured as a sustained dialectic between the advaitin and his opponents — most centrally, the *Viśiṣṭādvaita* critique of Śaṅkara's advaita-upadeśa as it appears in Rāmānuja's *Gītā-bhāṣya* and Vedānta Deśika's *Tātparya-candrikā*.

The bhūmikā opens with maṅgala and dhyāna ślokas in praise of Dakṣiṇāmūrti and the guru-paramparā. It then draws a parallel between Śrī Kṛṣṇa as the guru of Arjuna and Dakṣiṇāmūrti as the silent guru of the four ṛṣis (Sanaka, Sanandana, Sanātana, Sanatkumāra) — establishing that both the Bhagavad-gītā and the Dakṣiṇāmūrti-stotra teach the same non-dual ātma-tattva.

From there Sureśvara takes up the standard objections to advaita-upadeśa — the *upadeśānupapatti* — and answers them one by one. The bhūmikā closes by arriving at the doctrine of *adhyāsa* (the mutual superimposition of self and not-self) as the philosophical foundation that makes upadeśa possible in the first place — the same foundation that Śaṅkara lays at the opening of his *Brahma-sūtra-bhāṣya*.

For the reader new to this material, the bhūmikā is dense — it presupposes familiarity with the standard Mīmāṁsā-Vedānta vocabulary. The thematic index below groups its forty-eight paragraphs into six movements; tap any title to jump straight into the reader at that paragraph.`,

  bodyMl: `*ദക്ഷിണാമൂർത്തിസ്തോത്രത്തിന്റെ* ആദ്യ ശ്ലോകത്തിലേക്ക് കടക്കുന്നതിന് മുമ്പ് സുരേശ്വരാചാര്യർ ഭൂമികയിൽ — *മാനസോല്ലാസവാർത്തികത്തിലെ* ഏറ്റവും ദീർഘമായ ഒറ്റ ഖണ്ഡത്തിൽ — അദ്വൈത-സിദ്ധാന്തത്തിന് വേണ്ടി പശ്ചാത്തലം ഒരുക്കുന്നു. നാല്പത്തിയെട്ടു ഗദ്യ ഖണ്ഡികകൾ. ഇത് ഔപചാരികമായ ഒരു മുഖവുരയല്ല: അദ്വൈതിയും അദ്ദേഹത്തിന്റെ പ്രതിപക്ഷങ്ങളും തമ്മിലുള്ള ദീർഘമായ വാദപ്രതിവാദ ശൈലിയിൽ ക്രമീകരിച്ച, അദ്വൈത-സിദ്ധാന്തത്തെ പ്രതിരോധിക്കുന്ന ഒരു സ്വയം-സമ്പൂർണ്ണമായ പ്രബന്ധമാണ്. പ്രതിപക്ഷങ്ങളിൽ പ്രധാനം *വിശിഷ്ടാദ്വൈത* പക്ഷം — ശങ്കരാചാര്യരുടെ അദ്വൈത-ഉപദേശത്തിനെതിരെ ശ്രീ രാമാനുജാചാര്യരുടെ *ഗീതാഭാഷ്യത്തിലും* ശ്രീ വേദാന്ത ദേശികരുടെ *താത്പര്യചന്ദ്രികയിലും* വരുന്ന വിമർശനങ്ങൾ.

മംഗളാചരണവും ദക്ഷിണാമൂർത്തിയുടെയും ഗുരുപരമ്പരയുടെയും ധ്യാന ശ്ലോകങ്ങളും കൊണ്ടാണ് ഭൂമിക തുടങ്ങുന്നത്. അനന്തരം, അർജ്ജുനന്റെ ഗുരുവായ ശ്രീ കൃഷ്ണനും, സനക-സനന്ദ-സനാതന-സനത്കുമാരന്മാർക്കു ഗുരുവായ ദക്ഷിണാമൂർത്തിയും തമ്മിലുള്ള സമാന്തരം വരച്ചുകാട്ടുന്നു — അങ്ങനെ ഭഗവദ്ഗീതയും ദക്ഷിണാമൂർത്തിസ്തോത്രവും ഒരേ അദ്വൈത-ആത്മതത്ത്വം ഉപദേശിക്കുന്നു എന്ന് സ്ഥാപിക്കുന്നു.

തുടർന്ന്, അദ്വൈത-ഉപദേശത്തിനെതിരെയുള്ള പ്രമുഖ ആക്ഷേപങ്ങൾ — *ഉപദേശാനുപപത്തി* — ഓരോന്നായി എടുത്ത് സുരേശ്വരർ മറുപടി പറയുന്നു. അവസാനം, ഉപദേശത്തെ തന്നെ സാധ്യമാക്കുന്ന തത്ത്വശാസ്ത്ര അടിത്തറയായി *അദ്ധ്യാസ-സിദ്ധാന്തത്തിലെത്തി* ഭൂമിക സമാപിക്കുന്നു — ശങ്കരാചാര്യർ *ബ്രഹ്മസൂത്രഭാഷ്യത്തിന്റെ* തുടക്കത്തിൽ വയ്ക്കുന്ന അതേ അടിത്തറ.

ഈ വിഷയം ആദ്യമായി പഠിക്കുന്നവർക്ക് ഭൂമിക സാന്ദ്രമാണ് — സാധാരണ മീമാംസാ-വേദാന്ത ശബ്ദാവലിയുമായുള്ള പരിചയം മുൻകൂട്ടി കരുതുന്നു. താഴെയുള്ള വിഷയ-സൂചിക നാല്പത്തിയെട്ട് ഖണ്ഡികകളെ ആറു ചലനങ്ങളായി ഗ്രൂപ്പ് ചെയ്യുന്നു; ഓരോ തലക്കെട്ടും തൊട്ടാൽ വായനക്കാരൻ ആ ഖണ്ഡികയിലേക്ക് നേരെ കടക്കും.`,

  index: [
    {
      ordinal: 1,
      titleEn: 'Maṅgala & dhyāna of Dakṣiṇāmūrti',
      titleMl: 'മംഗളവും ദക്ഷിണാമൂർത്തിയുടെ ധ്യാനവും',
      range: 'P01',
      unitId: 'MS_C00_P01',
      descEn: 'Opening invocations; the three dhyāna ślokas of Dakṣiṇāmūrti as Īśvara, guru and ātman.',
      descMl: 'ആരംഭ പ്രണാമം; ഈശ്വരൻ-ഗുരു-ആത്മാ എന്നീ മൂന്നു രൂപങ്ങളിലുള്ള ദക്ഷിണാമൂർത്തിയുടെ ധ്യാന ശ്ലോകങ്ങൾ.',
    },
    {
      ordinal: 2,
      titleEn: 'Kṛṣṇa-Dakṣiṇāmūrti parallel',
      titleMl: 'കൃഷ്ണ-ദക്ഷിണാമൂർത്തി സമാന്തരം',
      range: 'P02',
      unitId: 'MS_C00_P02',
      descEn: 'Why the same non-dual tattva is taught by Kṛṣṇa to Arjuna and by Dakṣiṇāmūrti to the four ṛṣis.',
      descMl: 'അർജ്ജുനന് കൃഷ്ണനും സനകാദികൾക്ക് ദക്ഷിണാമൂർത്തിയും അതേ അദ്വൈത-തത്ത്വം ഉപദേശിക്കുന്നതെങ്ങനെ.',
    },
    {
      ordinal: 3,
      titleEn: 'Scope of the work: Gītā and stotra as one upadeśa',
      titleMl: 'ഗ്രന്ഥത്തിന്റെ വ്യാപ്തി: ഗീതയും സ്തോത്രവും ഏക ഉപദേശമായി',
      range: 'P03',
      unitId: 'MS_C00_P03',
      descEn: 'The two streams — jñāna-yoga of the Gītā and yoga of the stotra — converge on ātma-sākṣātkāra.',
      descMl: 'രണ്ടു ധാരകൾ — ഗീതയിലെ ജ്ഞാന-യോഗവും സ്തോത്രത്തിലെ യോഗ-മാർഗവും — ആത്മ-സാക്ഷാത്കാരത്തിൽ ഒന്നുചേരുന്നു.',
    },
    {
      ordinal: 4,
      titleEn: 'Rāmānuja’s objection: upadeśānupapatti',
      titleMl: 'രാമാനുജരുടെ ആക്ഷേപം: ഉപദേശാനുപപത്തി',
      range: 'P04–P10',
      unitId: 'MS_C00_P04',
      descEn: 'The Viśiṣṭādvaita critique — if Brahman is nirviśeṣa, upadeśa is impossible. Vedānta Deśika’s sharpening in Tātparya-candrikā.',
      descMl: 'വിശിഷ്ടാദ്വൈത വിമർശം — ബ്രഹ്മം നിർവിശേഷമെങ്കിൽ ഉപദേശം അസാധ്യം. വേദാന്ത ദേശികർ താത്പര്യചന്ദ്രികയിൽ ഈ വാദത്തെ മൂർച്ചയാക്കുന്നു.',
    },
    {
      ordinal: 5,
      titleEn: 'Adhyāsa as the foundation of upadeśa',
      titleMl: 'ഉപദേശത്തിന്റെ അടിത്തറയായ അദ്ധ്യാസം',
      range: 'P11–P25',
      unitId: 'MS_C00_P11',
      descEn: 'Sureśvara invokes Śaṅkara’s adhyāsa-bhāṣya: superimposition of self and not-self is precisely what makes pramāṇa-vyavahāra and upadeśa possible at the empirical level.',
      descMl: 'ശങ്കരാചാര്യരുടെ അദ്ധ്യാസ-ഭാഷ്യത്തെ സുരേശ്വരർ ആശ്രയിക്കുന്നു: ആത്മ-അനാത്മ-അന്യോന്യാദ്ധ്യാസമാണ് വ്യാവഹാരിക തലത്തിൽ പ്രമാണ-വ്യവഹാരവും ഉപദേശവും സാധ്യമാക്കുന്നത്.',
    },
    {
      ordinal: 6,
      titleEn: 'Siddhānta & transition to Ullāsa 1',
      titleMl: 'സിദ്ധാന്ത സ്ഥാപനവും പ്രഥമോല്ലാസത്തിലേക്ക് സംക്രമണവും',
      range: 'P26–P48',
      unitId: 'MS_C00_P26',
      descEn: 'Closing arguments establishing nirviśeṣa-citsvarūpa as the doctrine of the stotra, leading into the first śloka of Dakṣiṇāmūrti-stotra.',
      descMl: 'നിർവിശേഷ-ചിത്-സ്വരൂപമാണ് സ്തോത്രത്തിന്റെ സിദ്ധാന്തമെന്നു സ്ഥാപിക്കുന്ന സമാപന വാദങ്ങൾ — ദക്ഷിണാമൂർത്തി സ്തോത്രത്തിന്റെ പ്രഥമ ശ്ലോകത്തിലേക്ക് നയിക്കുന്നു.',
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────
// ULLĀSA INTROS — one card per śloka of the Dakṣiṇāmūrti-stotra
// ─────────────────────────────────────────────────────────────────────

export const ULLASAS: UllasaIntro[] = [
  {
    ordinal: 1,
    unitId: 'MS_C01_V01',
    titleSa: 'प्रथमोल्लासः',
    titleIast: 'Prathama-ullāsa',
    themeEn: 'The world as a reflection within consciousness',
    themeMl: 'ചൈതന്യത്തിലെ പ്രതിബിംബമായി ലോകം',
    mulaSa: `विश्वं दर्पणदृश्यमाननगरीतुल्यं निजान्तर्गतं
पश्यन्नात्मनि मायया बहिरिवोद्भूतं यथा निद्रया ।
यः साक्षात्कुरुते प्रबोधसमये स्वात्मानमेवाद्वयं
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `viśvaṁ darpaṇa-dṛśyamāna-nagarī-tulyaṁ nijāntargataṁ
paśyann ātmani māyayā bahir ivodbhūtaṁ yathā nidrayā |
yaḥ sākṣāt-kurute prabodha-samaye svātmānam evādvayaṁ
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `The first śloka of the *Dakṣiṇāmūrti-stotra* establishes the central metaphor of the entire stotra: the world is to consciousness as a city seen in a mirror is to the mirror. The mirror's surface is not divided by the city; the city is not "in" the mirror in any locative sense; yet the city undeniably *appears*. So too the world — the entire field of subject, object, and the relation between them — appears within the self, "outside" only in the sense that a dream-world appears outside the dreamer.

Sureśvara takes this metaphor as the seed of his first ullāsa and develops it into a sustained treatment of the *dṛk-dṛśya-viveka* — the discrimination between the seer (which is consciousness) and the seen (which is everything else). The pivot of the ullāsa is the word *prabodha-samaya* — "at the moment of awakening". On waking from a dream, the dreamer realises that the dream-city was never anywhere but in himself; on awakening from the long dream of saṁsāra, the *jīva* realises that the world too is none other than the non-dual self.`,
    bodyMl: `*ദക്ഷിണാമൂർത്തിസ്തോത്രത്തിന്റെ* പ്രഥമ ശ്ലോകം മുഴുവൻ സ്തോത്രത്തിന്റെയും കേന്ദ്ര ഉപമ സ്ഥാപിക്കുന്നു: കണ്ണാടിയിൽ കാണുന്ന നഗരം കണ്ണാടിക്കെങ്ങനെയോ, അതുപോലെയാണ് ചൈതന്യത്തിന് ജഗത്ത്. കണ്ണാടിയുടെ ഉപരിതലത്തെ നഗരം വിഭജിക്കുന്നില്ല; നഗരം എവിടെയും കണ്ണാടിയിൽ ഇല്ല; എങ്കിലും നഗരം *പ്രതീയിക്കുന്നു*. അതുപോലെ ജഗത്ത് — സർവ്വ വിഷയ-വിഷയി-സംബന്ധ-ക്ഷേത്രം — ആത്മാവിൽ പ്രതീയിക്കുന്നു, സ്വപ്നലോകം സ്വപ്നം കാണുന്നയാളിന് "പുറത്ത്" പ്രതീയിക്കുന്നതുപോലെ "പുറത്ത്" മാത്രമാണ്.

ഈ ഉപമയെ പ്രഥമോല്ലാസത്തിന്റെ ബീജമായി സ്വീകരിച്ച് സുരേശ്വരർ *ദൃക്-ദൃശ്യ-വിവേകത്തെ* — ദ്രഷ്ടാവ് (ചൈതന്യം) ദൃശ്യം (മറ്റെല്ലാം) എന്നിവ തമ്മിലുള്ള വിവേചനത്തെ — സുദീർഘമായി വികസിപ്പിക്കുന്നു. ഉല്ലാസത്തിന്റെ കാതലായ പദം *പ്രബോധ-സമയം* — "ഉണരുന്ന നിമിഷം". സ്വപ്നത്തിൽ നിന്ന് ഉണരുമ്പോൾ, സ്വപ്നത്തിലെ നഗരം തന്നിലല്ലാതെ മറ്റെവിടെയും ഉണ്ടായിരുന്നില്ലെന്ന് സ്വപ്നം കാണുന്നയാൾ തിരിച്ചറിയുന്നു; സംസാരത്തിന്റെ ദീർഘ-സ്വപ്നത്തിൽ നിന്ന് ഉണരുമ്പോൾ, ജഗത്തും അദ്വയ-ആത്മാവിൽ നിന്നന്യമല്ലെന്ന് ജീവൻ തിരിച്ചറിയുന്നു.`,
  },
  {
    ordinal: 2,
    unitId: 'MS_C02_V01',
    titleSa: 'द्वितीयोल्लासः',
    titleIast: 'Dvitīya-ullāsa',
    themeEn: 'The world pre-existing in seed-form within the self',
    themeMl: 'ആത്മാവിൽ ബീജരൂപത്തിൽ പൂർവ്വസ്ഥിതമായ ജഗത്ത്',
    mulaSa: `बीजस्यान्तरिवाङ्कुरो जगदिदं प्राङ्निर्विकल्पं पुनः
मायाकल्पितदेशकालकलनावैचित्र्यचित्रीकृतम् ।
मायावीव विजृम्भयत्यपि महायोगीव यः स्वेच्छया
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `bījasyāntar ivāṅkuro jagad idaṁ prāṅ nirvikalpaṁ punaḥ
māyā-kalpita-deśa-kāla-kalanā-vaicitrya-citrīkṛtam |
māyāvīva vijṛmbhayaty api mahā-yogīva yaḥ svecchayā
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `Where the first ullāsa established the *that* of the world's appearance in consciousness, the second turns to the *how*. The metaphor shifts from the mirror to the seed: as the sprout pre-exists within the seed before any external germination, so the entire articulated world pre-exists in a *nirvikalpa* — undifferentiated — condition within the self, before the play of *māyā* spreads it out as the variegated drama of space, time and causation.

Sureśvara argues that this is not a temporal creation: there is no moment before which the world *was not* and after which it *is*. The "before" and "after" are themselves part of the variegation. The proper analogy is to the magician (*māyāvī*) or to the great yogin (*mahā-yogin*) who, by his own will, unfolds appearances that have no independent reality apart from him.`,
    bodyMl: `പ്രഥമോല്ലാസം ജഗത്തിന്റെ ചൈതന്യത്തിലുള്ള പ്രതീതിയുടെ *എന്ത്* സ്ഥാപിച്ചെങ്കിൽ, ദ്വിതീയ ഉല്ലാസം അതിന്റെ *എങ്ങനെ* വിശദമാക്കുന്നു. ഉപമ കണ്ണാടിയിൽ നിന്ന് ബീജത്തിലേക്ക് മാറുന്നു: ബാഹ്യ മുളയ്ക്കലിന് മുമ്പ് അങ്കുരം ബീജത്തിനുള്ളിൽ പൂർവ്വസ്ഥിതമായിരിക്കുന്നതുപോലെ, *മായ* ദേശ-കാല-കാര്യ-കാരണത്തിന്റെ വൈചിത്ര്യ-നാടകമായി ജഗത്തിനെ വ്യാപിപ്പിക്കുന്നതിന് മുമ്പ്, വൈഭിന്ന്യ-വ്യഞ്ജിതമായ ഈ മുഴുവൻ ജഗത്തും *നിർവികല്പമായ* — അവിഭാജ്യമായ — അവസ്ഥയിൽ ആത്മാവിൽ പൂർവ്വസ്ഥിതമാണ്.

ഇത് കാലികമായ ഒരു സൃഷ്ടിയല്ലെന്ന് സുരേശ്വരർ വാദിക്കുന്നു: ജഗത്ത് *ഇല്ലാതിരുന്ന* ഒരു നിമിഷവും *ഉള്ള* ഒരു നിമിഷവും തമ്മിൽ വിഭജനമില്ല. "മുമ്പും" "ശേഷവും" തന്നെ വൈചിത്ര്യത്തിന്റെ ഭാഗമാണ്. ഉചിതമായ ഉപമ *മായാവിയോ* *മഹായോഗിയോ* ആണ് — സ്വന്തം ഇച്ഛയാൽ, തന്നിൽ നിന്ന് സ്വതന്ത്രമായ യാഥാർത്ഥ്യമൊന്നുമില്ലാത്ത പ്രതീതികളെ വിടർത്തുന്നയാൾ.`,
  },
  {
    ordinal: 3,
    unitId: 'MS_C03_V01',
    titleSa: 'तृतीयोल्लासः',
    titleIast: 'Tṛtīya-ullāsa',
    themeEn: 'Sphuraṇa — the self-revealing nature of consciousness',
    themeMl: 'സ്ഫുരണം — സ്വയം-പ്രകാശ ചൈതന്യ-സ്വരൂപം',
    mulaSa: `यस्यैव स्फुरणं सदात्मकमसत्कल्पार्थकं भासते
साक्षात्तत्त्वमसीति वेदवचसा यो बोधयत्याश्रितान् ।
यत्साक्षात्करणाद्भवेन्न पुनरावृत्तिर्भवाम्भोनिधौ
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `yasyaiva sphuraṇaṁ sadātmakam asat-kalpārthakaṁ bhāsate
sākṣāt tat tvam asīti veda-vacasā yo bodhayaty āśritān |
yat sākṣāt-karaṇād bhaven na punar āvṛttir bhavāmbho-nidhau
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `The third ullāsa takes up *sphuraṇa* — the self-revealing pulsation of consciousness by which everything else is known. Objects, by themselves, are *asat-kalpa* — as if non-existent — until they shine within the field of consciousness. They borrow their *bhāti* (their "shining") from the *sphuraṇa* of the self, just as a clay pot is illumined by a lamp.

The ullāsa weaves this metaphysical claim together with the soteriological one: the *mahā-vākya* *tat tvam asi* (Chānd. 6.8.7) is the means by which the guru, like Dakṣiṇāmūrti, awakens the disciple to the identity between his own self-luminous consciousness and the ground of all appearance. Sākṣātkāra — the direct realisation of this — is, on Śaṅkara's view, the sole cause of liberation from the ocean of saṁsāra.`,
    bodyMl: `തൃതീയ ഉല്ലാസം *സ്ഫുരണത്തെ* — സ്വയം-പ്രകാശിതമായ ചൈതന്യ-സ്പന്ദനത്തെ, അതുവഴി ബാക്കിയെല്ലാം അറിയപ്പെടുന്നു — സ്വീകരിക്കുന്നു. ചൈതന്യ-ക്ഷേത്രത്തിൽ പ്രകാശിക്കുന്നതുവരെ വസ്തുക്കൾ തനിയെ *അസത്-കല്പങ്ങളാണ്* — ഇല്ലാത്തതുപോലെ. കളിമൺ കുടം വിളക്കിനാൽ പ്രകാശിതമാകുന്നതുപോലെ, അവ തങ്ങളുടെ *ഭാതി* — "പ്രകാശം" — ആത്മാവിന്റെ *സ്ഫുരണത്തിൽ* നിന്ന് കടം വാങ്ങുന്നു.

ഈ തത്ത്വശാസ്ത്ര വാദത്തെ ഉല്ലാസം മോക്ഷ-വാദത്തോട് ഇഴചേർക്കുന്നു: *തത് ത്വം അസി* (ഛാന്ദോ. 6.8.7) എന്ന *മഹാവാക്യമാണ്* ദക്ഷിണാമൂർത്തിയെപ്പോലുള്ള ഗുരു ശിഷ്യനെ — സ്വന്തം സ്വയം-പ്രകാശ ചൈതന്യവും സർവ്വ-പ്രതീതിയുടെ അടിത്തറയും ഒന്നുതന്നെയെന്ന് — ഉണർത്തുന്ന ഉപകരണം. ഇതിന്റെ സാക്ഷാത്കാരം — നേരിട്ടുള്ള തിരിച്ചറിവ് — ശങ്കരാചാര്യരുടെ പക്ഷത്തിൽ സംസാര-സാഗരത്തിൽ നിന്നുള്ള മോക്ഷത്തിന്റെ ഏക കാരണമാണ്.`,
  },
  {
    ordinal: 4,
    unitId: 'MS_C04_V01',
    titleSa: 'चतुर्थोल्लासः',
    titleIast: 'Caturtha-ullāsa',
    themeEn: 'One consciousness shining through many minds',
    themeMl: 'പല മനസ്സുകളിലൂടെ പ്രകാശിക്കുന്ന ഏക ചൈതന്യം',
    mulaSa: `नानाच्छिद्रघटोदरस्थितमहादीपप्रभाभास्वरं
ज्ञानं यस्य तु चक्षुरादिकरणद्वारा बहिः स्पन्दते ।
जानामीति तमेव भान्तमनुभात्येतत्समस्तं जगत्
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `nānā-cchidra-ghaṭodara-sthita-mahā-dīpa-prabhā-bhāsvaraṁ
jñānaṁ yasya tu cakṣur-ādi-karaṇa-dvārā bahiḥ spandate |
jānāmīti tam eva bhāntam anubhāty etat samastaṁ jagat
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `The fourth śloka offers one of the most cited images in advaita: a single great lamp placed inside a pot pierced with many holes. The lamp is one; the rays that escape through the holes are many. Each ray, taken in isolation, looks like a separate light — but the source is undivided.

Sureśvara's ullāsa develops this as a model of how a single *kūṭastha-caitanya* — the unchanging witness-consciousness — appears as many discrete cognising minds through the various sense organs (*cakṣur-ādi-karaṇa*). The cognition "I know" (*jānāmi*) that arises in each mind is not a new light kindled in that mind: it is the same one consciousness shining out through that particular aperture. The plurality is in the apertures, never in the light.`,
    bodyMl: `അദ്വൈതത്തിലെ ഏറ്റവുമധികം ഉദ്ധരിക്കപ്പെടുന്ന ഒരു ചിത്രമാണ് നാലാം ശ്ലോകം നൽകുന്നത്: പല ദ്വാരങ്ങളുള്ള ഒരു കുടത്തിനുള്ളിൽ വച്ച ഒരു മഹാദീപം. വിളക്ക് ഒന്നാണ്; ദ്വാരങ്ങളിലൂടെ പുറത്തേക്ക് വരുന്ന കിരണങ്ങൾ പലതാണ്. ഓരോ കിരണവും വേറിട്ടെടുത്താൽ ഒരു സ്വതന്ത്ര വെളിച്ചമായി തോന്നുന്നു — പക്ഷേ ഉറവിടം അവിഭക്തമാണ്.

സുരേശ്വരരുടെ ഉല്ലാസം ഇതിനെ ഒരു മാതൃകയായി വികസിപ്പിക്കുന്നു: ഏക *കൂടസ്ഥ-ചൈതന്യം* — അപരിണാമിയായ സാക്ഷി-ചൈതന്യം — വിവിധ ഇന്ദ്രിയങ്ങളിലൂടെ (*ചക്ഷുര്-ആദി-കരണം*) പല സ്വതന്ത്ര അറിയുന്ന മനസ്സുകളായി പ്രതീയിക്കുന്നു. ഓരോ മനസ്സിലും ഉദിക്കുന്ന "ഞാൻ അറിയുന്നു" (*ജാനാമി*) എന്ന ജ്ഞാനം ആ മനസ്സിൽ പുതുതായി കത്തിച്ച വെളിച്ചമല്ല: അതേ ഏക ചൈതന്യം ആ പ്രത്യേക ദ്വാരത്തിലൂടെ പുറത്തേക്ക് പ്രകാശിക്കുന്നതാണ്. ബഹുത്വം ദ്വാരങ്ങളിലാണ്, വെളിച്ചത്തിലല്ല.`,
  },
  {
    ordinal: 5,
    unitId: 'MS_C05_V01',
    titleSa: 'पञ्चमोल्लासः',
    titleIast: 'Pañcama-ullāsa',
    themeEn: 'Negation of body, prāṇa, sense, intellect and void as the self',
    themeMl: 'ശരീരം-പ്രാണൻ-ഇന്ദ്രിയം-ബുദ്ധി-ശൂന്യം ഇവയെ ആത്മാവായി നിഷേധിക്കൽ',
    mulaSa: `देहं प्राणमपीन्द्रियाण्यपि चलां बुद्धिं च शून्यं विदुः
स्त्रीबालान्धजडोपमास्त्वहमिति भ्रान्ता भृशं वादिनः ।
मायाशक्तिविलासकल्पितमहाव्यामोहसंहारिणे
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `dehaṁ prāṇam apīndriyāṇy api calāṁ buddhiṁ ca śūnyaṁ viduḥ
strī-bālāndha-jaḍopamās tv aham iti bhrāntā bhṛśaṁ vādinaḥ |
māyā-śakti-vilāsa-kalpita-mahā-vyāmoha-saṁhāriṇe
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `The fifth ullāsa is the *neti-neti* movement: a systematic rejection of the candidates that successive philosophical schools have proposed as the self. The Cārvākas identify the self with the *deha* (body); the Prāṇavādins with the vital breath; the *indriyavādins* with the senses; the Yogācāra Buddhists (here generalised under "fluctuating intellect", *calā-buddhi*) with the stream of cognitions; the Mādhyamikas with *śūnya*. Each of these is shown to require, behind it, a stable witness who notices its presence, its absence, and its variation — and that witness is the self.

The śloka characterises these candidates' advocates as *strī-bāla-andha-jaḍa-upama* — "comparable to women, children, the blind, and the inert" — not as personal abuse but as a rhetorical figure for those who have not yet exercised the discriminative reflection (*viveka*) that the ullāsa is here demonstrating.`,
    bodyMl: `പഞ്ചമോല്ലാസം *നേതി-നേതി* ചലനമാണ്: വിവിധ തത്ത്വശാസ്ത്ര വിദ്യാലയങ്ങൾ ആത്മാവായി നിർദ്ദേശിച്ച സ്ഥാനാർത്ഥികളെ വ്യവസ്ഥാപിതമായി നിരാകരിക്കൽ. ചാർവാകർ ആത്മാവിനെ *ദേഹവുമായി* (ശരീരം) തുല്യപ്പെടുത്തുന്നു; പ്രാണവാദികൾ പ്രാണവായുവുമായി; *ഇന്ദ്രിയവാദികൾ* ഇന്ദ്രിയങ്ങളുമായി; യോഗാചാര ബൗദ്ധർ ("ചഞ്ചല ബുദ്ധി", *ചലാ-ബുദ്ധി*) ജ്ഞാന-പ്രവാഹവുമായി; മാധ്യമികർ *ശൂന്യവുമായി*. ഇവയോരോന്നിനും, അവയുടെ ഉണ്മ-ഇല്ലായ്മ-വ്യതിയാനങ്ങൾ ശ്രദ്ധിക്കുന്ന ഒരു സ്ഥിര സാക്ഷി — ആത്മാവ് — പിന്നിൽ ആവശ്യമാണെന്ന് ഉല്ലാസം കാട്ടുന്നു.

ഈ സ്ഥാനാർത്ഥികളുടെ വക്താക്കളെ ശ്ലോകം *സ്ത്രീ-ബാല-അന്ധ-ജഡ-ഉപമം* — "സ്ത്രീ, ബാലൻ, അന്ധൻ, ജഡം ഇവയ്ക്ക് താരതമ്യം" — എന്ന് വിശേഷിപ്പിക്കുന്നു. ഇത് വ്യക്തിപരമായ അവമാനനയല്ല; ഉല്ലാസം ഇവിടെ പ്രദർശിപ്പിക്കുന്ന വിവേചക പ്രതിഫലനം (*വിവേകം*) ഇതുവരെ പ്രയോഗിക്കാത്തവർക്കുള്ള ഒരു അലങ്കാര പ്രയോഗമാണ്.`,
  },
  {
    ordinal: 6,
    unitId: 'MS_C06_V01',
    titleSa: 'षष्ठोल्लासः',
    titleIast: 'Ṣaṣṭha-ullāsa',
    themeEn: 'The self in deep sleep — eclipsed but never destroyed',
    themeMl: 'സുഷുപ്തിയിലെ ആത്മാവ് — ആവൃതം, ഒരിക്കലും നശിക്കാത്തത്',
    mulaSa: `राहुग्रस्तदिवाकरेन्द्रसदृशो मायासमाच्छादनात्
सन्मात्रः करणोपसंहरणतो योऽभूत्सुषुप्तः पुमान् ।
प्रागस्वाप्समिति प्रबोधसमये यः प्रत्यभिज्ञायते
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `rāhu-grasta-divākarendra-sadṛśo māyā-samācchādanāt
san-mātraḥ karaṇopasaṁharaṇato yo ’bhūt suṣuptaḥ pumān |
prāg asvāpsam iti prabodha-samaye yaḥ pratyabhijñāyate
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `Where the fifth ullāsa rejected wrong candidates for the self by attending to the waking state, the sixth turns to *suṣupti* — dreamless deep sleep. In suṣupti the sense organs are withdrawn, cognitions of object and not-self subside, and only *sat-mātra* — pure existence — remains. The metaphor is the sun in eclipse: not destroyed by Rāhu, only veiled.

Sureśvara's ullāsa makes the recollection on waking — "I slept happily; I was aware of nothing" (*sukham aham asvāpsam, na kiñcid avediṣam*) — into a pramāṇa for the persistence of the witness-consciousness through suṣupti. There is no perception of objects in deep sleep, but there is an unbroken experiential trace: the same witness who reports "I knew nothing" is the witness who was present through the not-knowing.`,
    bodyMl: `പഞ്ചമോല്ലാസം ജാഗ്രദവസ്ഥയിലൂടെ ആത്മാവിന്റെ തെറ്റായ സ്ഥാനാർത്ഥികളെ നിരാകരിച്ചെങ്കിൽ, ആറാം ഉല്ലാസം *സുഷുപ്തിയിലേക്ക്* — സ്വപ്നരഹിത ഗാഢനിദ്രയിലേക്ക് — തിരിയുന്നു. സുഷുപ്തിയിൽ ഇന്ദ്രിയങ്ങൾ ഉപസംഹരിക്കപ്പെടുന്നു, വിഷയ-അനാത്മ ജ്ഞാനങ്ങൾ അടങ്ങുന്നു, *സത്-മാത്രം* — കേവല സത്ത — മാത്രം ശേഷിക്കുന്നു. ഉപമ ഗ്രഹണത്തിലെ സൂര്യനാണ്: രാഹുവിനാൽ നശിച്ചതല്ല, ആവൃതം മാത്രം.

ഉണരുമ്പോഴുള്ള സ്മരണം — "ഞാൻ സുഖമായി ഉറങ്ങി; ഒന്നും അറിഞ്ഞില്ല" (*സുഖം അഹം അസ്വാപ്സം, ന കിഞ്ചിത് അവേദിഷം*) — സുഷുപ്തിയിലൂടെ സാക്ഷി-ചൈതന്യത്തിന്റെ തുടർച്ചയ്ക്കുള്ള *പ്രമാണമായി* സുരേശ്വരരുടെ ഉല്ലാസം മാറ്റുന്നു. ഗാഢനിദ്രയിൽ വിഷയ-പ്രത്യക്ഷം ഇല്ല, പക്ഷേ ഒരു അവിച്ഛിന്ന അനുഭവ-രേഖയുണ്ട്: "ഒന്നും അറിഞ്ഞില്ല" എന്ന് റിപ്പോർട്ട് ചെയ്യുന്ന അതേ സാക്ഷിയാണ് ആ അ-ജ്ഞാനത്തിലൂടെ ഹാജരായിരുന്ന സാക്ഷിയും.`,
  },
  {
    ordinal: 7,
    unitId: 'MS_C07_V01',
    titleSa: 'सप्तमोल्लासः',
    titleIast: 'Saptama-ullāsa',
    themeEn: 'The unchanging self through childhood, age, and all states',
    themeMl: 'ബാല്യം മുതൽ വാർദ്ധക്യം വരെ, എല്ലാ അവസ്ഥകളിലൂടെയും അപരിണാമിയായ ആത്മാവ്',
    mulaSa: `बाल्यादिष्वपि जाग्रदादिषु तथा सर्वास्ववस्थास्वपि
व्यावृत्तास्वनुवर्तमानमहमित्यन्तः स्फुरन्तं सदा ।
स्वात्मानं प्रकटीकरोति भजतां यो मुद्रया भद्रया
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `bālyādiṣv api jāgrad-ādiṣu tathā sarvāsv avasthāsv api
vyāvṛttāsv anuvartamānam aham ity antaḥ sphurantaṁ sadā |
svātmānaṁ prakaṭīkaroti bhajatāṁ yo mudrayā bhadrayā
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `The sixth ullāsa established the self through the *avasthā-traya* — the three states of waking, dream and deep sleep. The seventh extends the same argument across the *vayas-traya* — childhood, youth, and old age — and indeed across every transient state the body and mind pass through. Everything else changes; the "I" (*aham*) that pulses unchanged within (*antaḥ sphurantam*) does not.

This is the *anvaya-vyatireka* — the joint method of agreement and difference. What persists through all the variations is the self; what is shed in any one variation cannot be the self. The guru "reveals" (*prakaṭīkaroti*) this ever-present self to those who turn to him in devotion — and the means of revealing, in the iconography of Dakṣiṇāmūrti, is the *cin-mudrā*, the auspicious silent gesture.`,
    bodyMl: `ഷഷ്ഠോല്ലാസം *അവസ്ഥാ-ത്രയത്തിലൂടെ* — ജാഗ്രത്, സ്വപ്ന, സുഷുപ്ത — ആത്മാവിനെ സ്ഥാപിച്ചു. സപ്തമ ഉല്ലാസം അതേ വാദത്തെ *വയസ്സ്-ത്രയത്തിലേക്കും* — ബാല്യം, യൗവനം, വാർദ്ധക്യം — അതുപോലെ ശരീരവും മനസ്സും കടന്നുപോകുന്ന ഏതു ക്ഷണിക അവസ്ഥയിലേക്കും — വ്യാപിപ്പിക്കുന്നു. മറ്റെല്ലാം മാറുന്നു; ഉള്ളിൽ അപരിണാമിയായി സ്ഫുരിക്കുന്ന (*അന്തഃ സ്ഫുരന്തം*) "ഞാൻ" (*അഹം*) മാറുന്നില്ല.

ഇത് *അന്വയ-വ്യതിരേക* — സമ്മേളന-ഭേദ സംയുക്ത മാർഗം. എല്ലാ വ്യതിയാനങ്ങളിലൂടെയും തുടരുന്നതെന്തോ അത് ആത്മാവാണ്; ഏതെങ്കിലും ഒരു വ്യതിയാനത്തിൽ കൈവിടുന്നതെന്തോ അത് ആത്മാവായിരിക്കാൻ കഴിയില്ല. ഭക്തിയോടെ തന്നോട് അഭയം പ്രാപിക്കുന്നവർക്ക് ഈ സദാ ഹാജരായ ആത്മാവിനെ ഗുരു "വെളിപ്പെടുത്തുന്നു" (*പ്രകടീകരോതി*) — ദക്ഷിണാമൂർത്തിയുടെ ഇക്കണോഗ്രാഫിയിൽ വെളിപ്പെടുത്തലിന്റെ ഉപാധി *ചിൻ-മുദ്ര*, ശുഭമായ മൗന മുദ്ര.`,
  },
  {
    ordinal: 8,
    unitId: 'MS_C08_V01',
    titleSa: 'अष्टमोल्लासः',
    titleIast: 'Aṣṭama-ullāsa',
    themeEn: 'The self appearing as the cosmic relational matrix',
    themeMl: 'പ്രപഞ്ച-ബന്ധ-ജാലമായി പ്രതീയിക്കുന്ന ആത്മാവ്',
    mulaSa: `विश्वं पश्यति कार्यकारणतया स्वस्वामिसम्बन्धतः
शिष्याचार्यतया तथैव पितृपुत्राद्यात्मना भेदतः ।
स्वप्ने जाग्रति वा य एष पुरुषो मायापरिभ्रामितः
तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `viśvaṁ paśyati kārya-kāraṇatayā sva-svāmi-sambandhataḥ
śiṣya-ācāryatayā tathaiva pitṛ-putrādy-ātmanā bhedataḥ |
svapne jāgrati vā ya eṣa puruṣo māyā-paribhrāmitaḥ
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `The eighth ullāsa returns to the *vyāvahārika* — the empirical level — and asks how the same non-dual self appears, in our ordinary experience, as the entire web of relations: cause and effect, owner and owned, teacher and disciple, father and son. Each pole of these relations is taken to be a different entity by the ordinary perceiver, and the relations themselves are taken to be real connectors between them.

Sureśvara argues that this is *māyā-paribhrāmita* — "spun about by māyā" — and that the apparent multiplicity of relata is no more real than the multiplicity of figures and connections that arise in a dream. The world's relational matrix is not denied (the empirical level is preserved); it is contextualised as a play that the non-dual self enters into without thereby becoming many.`,
    bodyMl: `അഷ്ടമോല്ലാസം *വ്യാവഹാരിക* — അനുഭവ-തലത്തിലേക്ക് — മടങ്ങുന്നു, ഒപ്പം ചോദിക്കുന്നു: അദ്വയ ആത്മാവ് സാധാരണ അനുഭവത്തിൽ എങ്ങനെ മുഴുവൻ ബന്ധ-ജാലമായി — കാര്യ-കാരണം, സ്വ-സ്വാമി, ശിക്ഷക-ശിഷ്യൻ, പിതാ-പുത്രൻ — പ്രതീയിക്കുന്നു? ഈ ബന്ധങ്ങളുടെ ഓരോ ധ്രുവവും ഒരു വ്യത്യസ്ത വസ്തുവായി സാധാരണ കാഴ്ചക്കാരൻ കാണുന്നു, ബന്ധങ്ങൾ തന്നെ അവയ്ക്കിടയിലെ യഥാർത്ഥ കണ്ണികളായും.

ഇത് *മായാ-പരിഭ്രാമിതം* — "മായ ചുറ്റിത്തിരിക്കുന്നത്" — ആണെന്ന് സുരേശ്വരർ വാദിക്കുന്നു. സ്വപ്നത്തിൽ ഉദിക്കുന്ന രൂപങ്ങളുടെയും ബന്ധങ്ങളുടെയും ബഹുത്വത്തെക്കാൾ ഇല്ലാത്ത യാഥാർത്ഥ്യമാണ് ഈ പ്രതീയമാന ബന്ധ-ബഹുത്വം. ജഗത്തിന്റെ ബന്ധ-ജാലം നിഷേധിക്കപ്പെടുന്നില്ല (വ്യാവഹാരിക തലം സംരക്ഷിക്കപ്പെടുന്നു); അദ്വയ ആത്മാവ് താൻ പലതാകാതെ പ്രവേശിക്കുന്ന ഒരു ലീലയായി അത് സന്ദർഭീകരിക്കപ്പെടുന്നു.`,
  },
  {
    ordinal: 9,
    unitId: 'MS_C09_V01',
    titleSa: 'नवमोल्लासः',
    titleIast: 'Navama-ullāsa',
    themeEn: 'The eight-fold cosmic form (aṣṭa-mūrti) of Śiva',
    themeMl: 'ശിവന്റെ അഷ്ടമൂർത്തി — എട്ടു-ഭാവ പ്രപഞ്ച രൂപം',
    mulaSa: `भूरम्भांस्यनलोऽनिलोऽम्बरमहर्नाथो हिमांशुः पुमान्
इत्याभाति चराचरात्मकमिदं यस्यैव मूर्त्यष्टकम् ।
नान्यत्किञ्चन विद्यते विमृशतां यस्मात्परस्माद्विभो-
स्तस्मै श्रीगुरुमूर्तये नम इदं श्रीदक्षिणामूर्तये ॥`,
    mulaIast: `bhūr ambhāṁsy analo ’nilo ’mbaram ahar-nātho himāṁśuḥ pumān
ity ābhāti carācarātmakam idaṁ yasyaiva mūrty-aṣṭakam |
nānyat kiñcana vidyate vimṛśatāṁ yasmāt parasmād vibhor
tasmai śrī-guru-mūrtaye nama idaṁ śrī-dakṣiṇāmūrtaye ||`,
    bodyEn: `The ninth śloka invokes the classical *aṣṭa-mūrti* (eight-fold form) of Śiva drawn from the Vedic substratum and the Śaiva-āgamas: earth, water, fire, air, ether, the sun (*ahar-nātha*), the moon (*himāṁśu*), and the *puruṣa* — the conscious being. The whole moving-and-non-moving (*carācara*) world is, in this register, none other than these eight modes of Dakṣiṇāmūrti himself.

For Sureśvara's ullāsa this is the consummation of the previous arguments: the negation of body-mind as self (Ullāsa 5), the persistence of the witness through sleep (Ullāsa 6) and ageing (Ullāsa 7), and the appearance of relational multiplicity (Ullāsa 8) are now retold positively — what *does* exist is exactly this one *vibhu* (all-pervading reality), of which the perceived universe is only an aspectual showing.`,
    bodyMl: `ഒൻപതാം ശ്ലോകം വൈദിക അടിത്തറയും ശൈവ-ആഗമങ്ങളും അവലംബിക്കുന്ന ശിവന്റെ ശാസ്ത്രീയ *അഷ്ടമൂർത്തി*യെ (എട്ടു-ഭാവ രൂപം) ആഹ്വാനം ചെയ്യുന്നു: ഭൂമി, ജലം, അഗ്നി, വായു, ആകാശം, സൂര്യൻ (*അഹർ-നാഥൻ*), ചന്ദ്രൻ (*ഹിമാംശു*), *പുരുഷൻ* — ചൈതന്യ-സത്ത. ഈ കാഴ്ചപ്പാടിൽ, ചര-അചര (*ചരാചര*) ജഗത്തു മുഴുവൻ ഈ എട്ടു ദക്ഷിണാമൂർത്തി-ഭാവങ്ങളല്ലാതെ മറ്റൊന്നുമല്ല.

സുരേശ്വരരുടെ ഉല്ലാസത്തിന് ഇത് മുൻ വാദങ്ങളുടെ പര്യവസാനമാണ്: ശരീര-മനസ്സിനെ ആത്മാവായി നിരാകരിക്കൽ (ഉല്ലാസം 5), നിദ്രയിലൂടെ (ഉല്ലാസം 6) വാർദ്ധക്യത്തിലൂടെ (ഉല്ലാസം 7) സാക്ഷിയുടെ തുടർച്ച, ബന്ധ-ബഹുത്വത്തിന്റെ പ്രതീതി (ഉല്ലാസം 8) — ഇവയെല്ലാം ഇപ്പോൾ വാസ്തവ-രൂപത്തിൽ പുനഃപറയപ്പെടുന്നു — *ഉള്ളത്* കൃത്യമായി ഈ ഏക *വിഭു* (സർവ്വ-വ്യാപി യാഥാർത്ഥ്യം) ആണ്, പ്രതീയിക്കുന്ന പ്രപഞ്ചം അതിന്റെ ഒരു ഭാവ-പ്രദർശനം മാത്രമാണ്.`,
  },
  {
    ordinal: 10,
    unitId: 'MS_C10_V01',
    titleSa: 'दशमोल्लासः',
    titleIast: 'Daśama-ullāsa',
    themeEn: 'Phala-śruti: hearing this stotra confers identity with all',
    themeMl: 'ഫല-ശ്രുതി: ഈ സ്തോത്രം കേൾക്കുന്നതുകൊണ്ട് സർവ്വാത്മത്വം ലഭിക്കുന്നു',
    mulaSa: `सर्वात्मत्वमिति स्फुटीकृतमिदं यस्मादमुष्मिन् स्तवे
तेनास्य श्रवणात्तदर्थमननाद्ध्यानाच्च सङ्कीर्तनात् ।
सर्वात्मत्वमहाविभूतिसहितं स्यादीश्वरत्वं स्वतः
सिद्ध्येत्तत्पुनरष्टधा परिणतं चैश्वर्यमव्याहतम् ॥`,
    mulaIast: `sarvātmatvam iti sphuṭīkṛtam idaṁ yasmād amuṣmin stave
tenāsya śravaṇāt tad-artha-mananād dhyānāc ca saṅkīrtanāt |
sarvātmatva-mahā-vibhūti-sahitaṁ syād īśvaratvaṁ svataḥ
siddhyet tat punar aṣṭadhā pariṇataṁ caiśvaryam avyāhatam ||`,
    bodyEn: `The tenth and final śloka of the *Dakṣiṇāmūrti-stotra* is the *phala-śruti* — the declaration of the fruit. The doctrine that has been made explicit (*sphuṭī-kṛta*) in the preceding nine ślokas is *sarvātmatva* — the recognition that the self is the self of all. By hearing this stotra (*śravaṇa*), by reflecting on its meaning (*manana*), by meditating on it (*dhyāna*), and by reciting it (*saṅkīrtana*), the listener attains, of its own accord, the great glory of all-self-hood — *īśvaratva* — itself unfolding into the eight-fold cosmic sovereignty (the *aiśvarya* of the *aṣṭa-mūrti* declared in the previous śloka).

Sureśvara's final ullāsa accordingly takes up the soteriology of *śravaṇa-manana-nididhyāsana* — the threefold discipline that Śaṅkara, following the Bṛhadāraṇyaka, takes to be the means to liberation. The vārttika closes by integrating this with the bhakti-register of *saṅkīrtana*: recitation is itself a form of contemplation, and contemplation of Dakṣiṇāmūrti is itself the means of awakening.`,
    bodyMl: `*ദക്ഷിണാമൂർത്തിസ്തോത്രത്തിന്റെ* പത്താമത്തെയും അവസാനത്തെയും ശ്ലോകം *ഫല-ശ്രുതി* — ഫല-പ്രഖ്യാപനമാണ്. മുൻ ഒൻപതു ശ്ലോകങ്ങളിൽ വ്യക്തമാക്കിയ (*സ്ഫുടീ-കൃതം*) സിദ്ധാന്തമാണ് *സർവ്വാത്മത്വം* — ആത്മാവ് സർവ്വരുടെയും ആത്മാവെന്ന തിരിച്ചറിവ്. ഈ സ്തോത്രം കേൾക്കുന്നതുകൊണ്ടും (*ശ്രവണം*), അതിന്റെ അർത്ഥം ധ്യാനിക്കുന്നതുകൊണ്ടും (*മനനം*), ധ്യാനിക്കുന്നതുകൊണ്ടും (*ധ്യാനം*), ഉരുവിടുന്നതുകൊണ്ടും (*സങ്കീർത്തനം*), ശ്രോതാവിന് സർവ്വാത്മത്വത്തിന്റെ മഹാ-വിഭൂതി — *ഈശ്വരത്വം* — സ്വയം ലഭിക്കുന്നു, അത് മുൻ ശ്ലോകത്തിലെ *അഷ്ടമൂർത്തിയുടെ* എട്ടു-ഭാവ പ്രപഞ്ച ഐശ്വര്യമായി വികസിക്കുന്നു.

സുരേശ്വരരുടെ അവസാന ഉല്ലാസം അനുസരണയായി *ശ്രവണ-മനന-നിദിധ്യാസന* മോക്ഷ-വാദത്തെ — ബൃഹദാരണ്യകത്തെ പിന്തുടർന്ന് ശങ്കരാചാര്യർ മോക്ഷത്തിന്റെ ഉപാധിയായി പരിഗണിക്കുന്ന ത്രി-വിധ ശിക്ഷണത്തെ — സ്വീകരിക്കുന്നു. *സങ്കീർത്തനത്തിന്റെ* ഭക്തി-സ്വരവുമായി ഇതിനെ സംയോജിപ്പിച്ച് വാർത്തികം സമാപിക്കുന്നു: പാരായണം തന്നെ ഒരു ധ്യാന-രൂപമാണ്, ദക്ഷിണാമൂർത്തിയുടെ ധ്യാനം തന്നെ ജ്ഞാനോദയത്തിന്റെ ഉപാധിയാണ്.`,
  },
];
