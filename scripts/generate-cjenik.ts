/**
 * Generates the digitalni cjenik (CSV) into public/cjenici/.
 *
 * Pravilnik o načinu objave cjenika proizvoda (NN 132/2026): a new cjenik is published
 * only when it changes (by 11:00 on the day of the change), and the replaced one stays
 * available for 15 days. So a kind is written only when its CSV content differs from
 * the current one; otherwise nothing happens.
 *
 * Usage:
 *   npx tsx scripts/generate-cjenik.ts [--type=products|services|all] [--force]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { products } from '../src/data/products';
import { pricingData } from '../src/data/pricing';
import { comboPackages } from '../src/data/comboPackages';
import {
  ARCHIVE_DAYS_AFTER_REPLACEMENT,
  buildCjenikFilename,
  buildProductsCsv,
  buildServicesCsv,
  createEmptyManifest,
  type CjenikKind,
  type CjenikManifest,
  type CjenikManifestEntry,
} from '../src/lib/cjenikExport';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'cjenici');
const MANIFEST_PATH = path.join(OUT_DIR, 'index.json');
const DAY_MS = 24 * 60 * 60 * 1000;

/** Stable "always current" copies, linked from /cjenici. */
const STABLE_NAME: Record<CjenikKind, string> = {
  products: 'proizvodi.csv',
  services: 'usluge.csv',
};

const FORCE = process.argv.includes('--force');

function parseTypeArg(): CjenikKind | 'all' {
  const arg = process.argv.find((a) => a.startsWith('--type='));
  const value = arg?.split('=')[1] ?? 'all';
  if (value === 'products' || value === 'services' || value === 'all') return value;
  console.error(`Unknown --type=${value}. Use products|services|all.`);
  process.exit(1);
}

function readManifest(): CjenikManifest {
  if (!fs.existsSync(MANIFEST_PATH)) return createEmptyManifest();
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as CjenikManifest;
  } catch {
    return createEmptyManifest();
  }
}

function buildContent(kind: CjenikKind): string {
  return kind === 'products' ? buildProductsCsv(products) : buildServicesCsv(pricingData, comboPackages);
}

function currentContent(kind: CjenikKind): string | null {
  const p = path.join(OUT_DIR, STABLE_NAME[kind]);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
}

/**
 * Keep the current cjenik of each kind, and any older one until 15 days after it was
 * replaced (= the generatedAt of the next entry of the same kind).
 */
function pruneArchive(manifest: CjenikManifest, now: Date): CjenikManifest {
  const cutoff = now.getTime() - ARCHIVE_DAYS_AFTER_REPLACEMENT * DAY_MS;
  const byTime = [...manifest.entries].sort((a, b) => a.generatedAt.localeCompare(b.generatedAt));
  const kept: CjenikManifestEntry[] = [];

  for (const entry of byTime) {
    const replacement = byTime.find(
      (e) => e.kind === entry.kind && e.generatedAt > entry.generatedAt
    );
    const replacedAt = replacement ? Date.parse(replacement.generatedAt) : NaN;
    if (Number.isNaN(replacedAt) || replacedAt >= cutoff) {
      kept.push(entry);
    } else {
      const filePath = path.join(OUT_DIR, entry.filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
  }

  return { ...manifest, entries: kept };
}

function generate(
  kind: CjenikKind,
  content: string,
  manifest: CjenikManifest,
  now: Date
): CjenikManifest {
  const storageNumber = manifest.nextStorageNumber;
  const filename = buildCjenikFilename(kind, storageNumber, now);

  fs.writeFileSync(path.join(OUT_DIR, filename), content, 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, STABLE_NAME[kind]), content, 'utf8');

  const entry: CjenikManifestEntry = {
    kind,
    filename,
    generatedAt: now.toISOString(),
    storageNumber,
  };
  const latestKey = kind === 'products' ? 'latestProducts' : 'latestServices';

  return {
    ...manifest,
    updatedAt: now.toISOString(),
    nextStorageNumber: storageNumber + 1,
    entries: [...manifest.entries, entry],
    [latestKey]: filename,
  };
}

function main() {
  const type = parseTypeArg();
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const now = new Date();
  const kinds: CjenikKind[] = type === 'all' ? ['products', 'services'] : [type];

  const changed = kinds
    .map((kind) => ({ kind, content: buildContent(kind) }))
    .filter(({ kind, content }) => {
      const same = currentContent(kind) === content;
      if (same && !FORCE) console.log(`${kind}: unchanged, nothing to publish.`);
      return FORCE || !same;
    });

  const before = readManifest();
  let manifest = pruneArchive(before, now);

  changed.forEach(({ kind, content }, i) => {
    // Distinct timestamps when both kinds are written in one run
    const at = new Date(now.getTime() + i * 60_000);
    manifest = generate(kind, content, manifest, at);
    console.log(`${kind}: published ${manifest[kind === 'products' ? 'latestProducts' : 'latestServices']}`);
  });

  if (changed.length === 0 && manifest.entries.length === before.entries.length) return;

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Manifest updated (${manifest.entries.length} files in archive).`);
}

main();
