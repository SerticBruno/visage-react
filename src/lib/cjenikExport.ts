/**
 * Digitalni cjenik – machine-readable price lists.
 *
 * Built against Pravilnik o načinu objave cjenika proizvoda (NN 132/2026, br. 1584)
 * and Pravilnik o isticanju bazne cijene proizvoda (NN 132/2026, br. 1583),
 * both in force since 17.11.2026:
 *   - file name: OIB_prodajno mjesto_adresa_oznaka_ROBA|USLUGE_broj pohrane_GGGGMMDD_SSMM (čl. 6 st. 3)
 *   - UTF-8, columns separated by ";" (čl. 6 st. 6–7)
 *   - fixed column order for roba (10 fields) and usluge (3 fields) (čl. 3 st. 2–4)
 *   - archive available 15 days after replacement (čl. 3 st. 6)
 */
import { businessData } from '@/data/business';
import {
  DEFAULT_ANCHOR_DATE,
  PRODUCT_ANCHOR_DATE,
  parsePriceAmount,
} from '@/lib/anchorPrice';
import type { Product } from '@/data/products';
import type { PricingItem } from '@/data/pricing';
import type { ComboPackage } from '@/data/comboPackages';

/** Strip diacritics and turn spaces into hyphens so file names stay URL-safe. */
function toFilenameSegment(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const CJENIK_FACILITY = {
  /** OIB (trgovac – pravna osoba). */
  oib: businessData.oib,
  /** Prodajno mjesto (vrsta). */
  prodajnoMjesto: 'salon',
  /** Address of the prodajno mjesto, URL-safe. */
  adresa: toFilenameSegment(
    `${businessData.address.streetAddress} ${businessData.address.addressLocality}`
  ),
  /** Oznaka prodajnog mjesta (single location). */
  oznaka: 'U-01',
} as const;

/** Days an archived cjenik stays available after it was replaced (čl. 3 st. 6). */
export const ARCHIVE_DAYS_AFTER_REPLACEMENT = 15;

export const CSV_SEPARATOR = ';';

export type CjenikKind = 'products' | 'services';

export const CJENIK_KIND_LABEL: Record<CjenikKind, 'ROBA' | 'USLUGE'> = {
  products: 'ROBA',
  services: 'USLUGE',
};

export type CjenikManifestEntry = {
  kind: CjenikKind;
  filename: string;
  generatedAt: string;
  storageNumber: number;
};

export type CjenikManifest = {
  updatedAt: string;
  nextStorageNumber: number;
  entries: CjenikManifestEntry[];
  latestProducts: string | null;
  latestServices: string | null;
};

export function createEmptyManifest(): CjenikManifest {
  return {
    updatedAt: new Date().toISOString(),
    nextStorageNumber: 1,
    entries: [],
    latestProducts: null,
    latestServices: null,
  };
}

/** Format amount for CSV (e.g. 40 → "40.00"). Empty string stays empty. */
export function formatCsvAmount(price: string | undefined | null): string {
  if (price == null || String(price).trim() === '') return '';
  const n = parsePriceAmount(String(price));
  if (Number.isNaN(n)) return String(price).replace(/[^\d.,]/g, '').replace(',', '.');
  return n.toFixed(2);
}

/**
 * Split volume into neto + unit.
 * "200 ml" / "50ml" → 200 ml; "15 ampula x 2 ml" → 30 ml (total content).
 */
export function parseNetQuantity(volume?: string): { neto: string; jedinica: string } {
  if (!volume?.trim()) return { neto: '', jedinica: '' };
  const v = volume.trim();

  const multi = v.match(/^(\d+)\s*[^\dx×]*\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*([a-zA-Z]+)$/);
  if (multi) {
    const total = parseInt(multi[1], 10) * parseFloat(multi[2].replace(',', '.'));
    return { neto: String(Number(total.toFixed(3))), jedinica: multi[3].toLowerCase() };
  }

  const m = v.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
  if (!m) return { neto: '', jedinica: v };
  return { neto: m[1].replace(',', '.'), jedinica: m[2].trim() };
}

/**
 * Unit price per 1 l (for ml) or 1 kg (for g), as required for cijena za jedinicu mjere.
 * Other units: price per 1 unit.
 */
export function formatUnitPrice(price: string, neto: string, jedinica = ''): string {
  const p = parsePriceAmount(price);
  const q = parseFloat(neto.replace(',', '.'));
  if (Number.isNaN(p) || Number.isNaN(q) || q === 0) return '';
  const unit = jedinica.toLowerCase();
  const factor = unit === 'ml' || unit === 'g' ? 1000 : 1;
  return ((p / q) * factor).toFixed(2);
}

function csvEscape(value: string): string {
  if (/[";\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function toCsvRow(cells: string[]): string {
  return cells.map(csvEscape).join(CSV_SEPARATOR);
}

function toCsv(rows: string[][]): string {
  return `${rows.map(toCsvRow).join('\n')}\n`;
}

/** Zagreb wall-clock parts for file name timestamp. */
export function getZagrebDateParts(date: Date = new Date()): {
  dd: string;
  mm: string;
  yyyy: string;
  HH: string;
  mmTime: string;
} {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Zagreb',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = Object.fromEntries(
    fmt.formatToParts(date).filter((p) => p.type !== 'literal').map((p) => [p.type, p.value])
  );
  return {
    dd: parts.day,
    mm: parts.month,
    yyyy: parts.year,
    HH: parts.hour,
    mmTime: parts.minute,
  };
}

/**
 * e.g. 89642044123_salon_Ulica-Stjepana-i-Antuna-Radica-49-Sisak_U-01_ROBA_063_20261219_0745.csv
 */
export function buildCjenikFilename(
  kind: CjenikKind,
  storageNumber: number,
  date: Date = new Date()
): string {
  const { oib, prodajnoMjesto, adresa, oznaka } = CJENIK_FACILITY;
  const { dd, mm, yyyy, HH, mmTime } = getZagrebDateParts(date);
  const broj = String(storageNumber).padStart(3, '0');
  return [
    oib,
    prodajnoMjesto,
    adresa,
    oznaka,
    CJENIK_KIND_LABEL[kind],
    broj,
    `${yyyy}${mm}${dd}`,
    `${HH}${mmTime}`,
  ].join('_') + '.csv';
}

/** "DA" when the price is a posebni oblik prodaje (akcija, sniženje), else "NE". */
function specialSaleFlag(onSale: boolean): string {
  return onSale ? 'DA' : 'NE';
}

/**
 * Cjenik ROBE – čl. 3 st. 2, in this exact order:
 * naziv, šifra, marka, neto količina, jedinica mjere, maloprodajna cijena (+ posebni oblik prodaje),
 * cijena za jedinicu mjere, barkod, EAN barkod, bazna cijena.
 */
export function buildProductsCsv(products: Product[]): string {
  const header = [
    'NAZIV ROBE',
    'ŠIFRA ROBE',
    'MARKA ROBE',
    'NETO KOLIČINA',
    'JEDINICA MJERE',
    'MALOPRODAJNA CIJENA (EUR)',
    'POSEBNI OBLIK PRODAJE (DA/NE)',
    'CIJENA ZA JEDINICU MJERE (EUR/l, EUR/kg)',
    'BARKOD',
    'EAN BARKOD',
    'BAZNA CIJENA (EUR)',
  ];

  const rows = products.map((p) => {
    const onSale = Boolean(p.isOnSale && p.oldPrice);
    const { neto, jedinica } = parseNetQuantity(p.volume);
    return [
      p.title,
      p.id,
      p.marka ?? '',
      neto,
      jedinica,
      formatCsvAmount(p.price),
      specialSaleFlag(onSale),
      formatUnitPrice(p.price, neto, jedinica),
      '', // barkod – nemamo
      '', // EAN barkod – nemamo
      formatCsvAmount(p.anchorPrice),
    ];
  });

  return toCsv([header, ...rows]);
}

/**
 * Cjenik USLUGA – čl. 3 st. 3, in this exact order:
 * naziv usluge, maloprodajna cijena (+ posebni oblik prodaje), bazna cijena.
 * Category is part of the name because the same title exists in several categories.
 */
export function buildServicesCsv(
  pricingItems: PricingItem[],
  comboPackages: ComboPackage[] = []
): string {
  const header = [
    'NAZIV USLUGE',
    'MALOPRODAJNA CIJENA (EUR)',
    'POSEBNI OBLIK PRODAJE (DA/NE)',
    'BAZNA CIJENA (EUR)',
  ];

  const serviceRows = pricingItems.map((item) => {
    const desc = item.packageDetails ?? item.duration;
    const base = item.title === item.category ? item.title : `${item.category} – ${item.title}`;
    const name = `${base}${desc ? ` (${desc})` : ''}`;
    return [
      name,
      formatCsvAmount(item.price),
      specialSaleFlag(Boolean(item.isOnSale)),
      formatCsvAmount(item.anchorPrice),
    ];
  });

  const pricingIds = new Set(pricingItems.map((i) => i.id));
  const comboRows = comboPackages
    .filter((c) => !pricingIds.has(c.id))
    .map((c) => [
      `Kombinirani Paketi – ${c.title}`,
      formatCsvAmount(c.price),
      'NE',
      formatCsvAmount(c.anchorPrice),
    ]);

  return toCsv([header, ...serviceRows, ...comboRows]);
}

export { DEFAULT_ANCHOR_DATE, PRODUCT_ANCHOR_DATE };
