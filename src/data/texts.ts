import type { BhashyaText } from '@/types';

/**
 * Catalog of texts hosted in this reader.
 *
 * The framework was originally built for Śaṅkarācārya's thirteen
 * prasthāna-trayī bhāṣyas; this branch repurposes the same UI, search,
 * dictionary and meanings pipeline for Sureśvarācārya's *Mānasollāsa*,
 * a vārttika in verse on Śrī Ādi Śaṅkara's *Dakṣiṇāmūrti-stotra*.
 */
export const BHASHYA_CATALOG: Array<
  Pick<BhashyaText, 'slug' | 'sourceCode' | 'titleSa' | 'titleIast' | 'titleEn' | 'group'>
> = [
  {
    slug: 'manasollasa',
    sourceCode: 'Manasollasa',
    titleSa: 'मानसोल्लासवार्तिकम्',
    titleIast: 'Mānasollāsa-vārttikam',
    titleEn: 'Manasollasa Varttika',
    group: 'stotra-varttika',
  },
];

export const SOURCE_ATTRIBUTION = {
  name: 'Mānasollāsa — Sanskrit edition, Śrī Dakṣiṇāmūrti Maṭha, Vārāṇasī',
  url: 'https://archive.org/details/manasollasasanskritdakshinamurtimath',
  note: 'Sanskrit text of the Mānasollāsa-vārttika of Sureśvarācārya, together with the ṭīkā of Śrī Sacchidānandendra Sarasvatī, is taken from the edition published by Śrī Dakṣiṇāmūrti Maṭha, Vārāṇasī (2008). The mūla — the Dakṣiṇāmūrti-stotra of Ādi Śaṅkarācārya — and the vārttika of Sureśvarācārya are in the public domain. The translations into English and Malayalam in this reader are an in-house draft prepared in the traditional commentarial style.',
} as const;
