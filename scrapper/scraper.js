import 'dotenv/config';
import { chromium } from 'playwright';
import { MongoClient } from 'mongodb';

const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.MONGO_DB || 'Polypept';
const COLL_NAME = process.env.MONGO_COLLECTION || 'products';
const SOURCE = 'crypto-roids.co/shop';
const START = 'https://crypto-roids.co/shop/';
const MAX_PAGES = 80;

const DEFAULT_SHORT_DESC =
  ' Estimated Delivery : Up to 4 business days\n Free Shipping: On all orders over €400';

const TAG_POOL = ['best-seller', 'new', 'deal', 'favorite', 'top-rated'];

console.log('[scraper] URI =', MONGO_URI ? MONGO_URI.replace(/:[^:@]+@/, ':***@') : 'MISSING');
console.log('[scraper] DB  =', DB_NAME, '| COLL =', COLL_NAME);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function parsePrice(raw) {
  if (!raw) return null;
  const cleaned = raw.replace(/\s/g, '').replace(',', '.');
  const m = cleaned.match(/\d+(\.\d{1,2})?/);
  return m ? parseFloat(m[0]) : null;
}

function randomLikes() {
  return Math.floor(Math.random() * (231 - 50 + 1)) + 50;
}

function randomTags() {
  const count = Math.random() < 0.5 ? 1 : 2;
  const shuffled = [...TAG_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Retire le suffixe de taille WordPress : -300x200, -300x300, etc.
function stripImageSize(url) {
  if (!url) return url;
  return url.replace(/-\d+x\d+(?=\.\w+$)/, '');
}

async function extractCards(page) {
  return page.evaluate(() => {
    const cards = document.querySelectorAll('li.product, .product, .products .product-item');
    return Array.from(cards)
      .map((card) => {
        const linkEl = card.querySelector('a');
        const titleEl = card.querySelector('h2, h3, .woocommerce-loop-product__title, .product-title');
        const priceEl = card.querySelector('.price, .amount, .woocommerce-Price-amount');
        const imgEl = card.querySelector('img');
        const name = titleEl ? titleEl.innerText.trim() : null;
        const url = linkEl ? linkEl.href : null;

        let box = card;
        let catClass = null;
        while (box && !catClass) {
          catClass = Array.from(box.classList).find((c) => c.startsWith('product_cat-'));
          box = box.parentElement;
        }
        let category = catClass
          ? catClass
              .replace('product_cat-', '')
              .split('-')
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(' ')
          : null;

        if (!category && url) {
          const m = url.match(/\/shop\/([^/]+)\//);
          if (m) {
            category = m[1]
              .split('-')
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(' ');
          }
        }

        const rawImage = imgEl ? imgEl.src || imgEl.dataset.src : null;

        return {
          category,
          name,
          url,
          price_raw: priceEl ? priceEl.innerText.trim() : null,
          image: rawImage,
        };
      })
      .filter((item) => item.name && item.url);
  });
}

async function fetchDetails(page, url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      if (res?.status() === 403) {
        const wait = 5000 * attempt;
        console.log(`[!] 403 sur ${url} → attente ${wait}ms (tentative ${attempt}/${retries})`);
        await sleep(wait);
        continue;
      }
      if (!res?.ok()) throw new Error(`HTTP ${res?.status()}`);
      return await page.evaluate(() => {
        const extract = (el) => {
          if (!el) return '';
          el.querySelectorAll('script, style').forEach((n) => n.remove());
          return el.innerText.trim();
        };
        return {
          description: extract(document.querySelector('.woocommerce-Tabs-panel--description')),
          shortDesc: extract(document.querySelector('.woocommerce-product-details__short-description')),
        };
      });
    } catch (err) {
      console.log(`[!] Détail impossible ${url} (tentative ${attempt}/${retries}) : ${err.message}`);
      await sleep(3000 * attempt);
    }
  }
  return {};
}

async function saveOne(coll, product) {
  const { url, category, ...rest } = product;
  if (!url) return;

  const update = Object.fromEntries(
    Object.entries({ ...rest, url, category }).filter(
      ([, v]) => v !== null && v !== undefined && v !== ''
    )
  );
  update.scraped_at = new Date();
  update.source = SOURCE;
  if (!update.shortDesc) update.shortDesc = DEFAULT_SHORT_DESC;

  // On retire le suffixe de taille pour toutes les images
  if (update.image) update.image = stripImageSize(update.image);

  const defaults = {
    oldPrice: null,
    discount: null,
    purity: '99.8%',
    rating: 4.8,
    reviews: randomLikes(),
    likes: randomLikes(),
    tags: randomTags(),
    badge: '',
    badgeColor: 'bg-brand-red text-white',
    specs: {},
    highlights: [],
  };

  if (category === 'Non classé') {
    delete update.category;
    defaults.category = category;
  }

  await coll.updateOne(
    { url },
    { $set: update, $setOnInsert: defaults },
    { upsert: true }
  );
}

async function collectAndSave(listPage, detailPage, coll, existingUrls) {
  const seen = new Set();
  let saved = 0;
  let skipped = 0;
  let lastCount = 0;
  let stableRounds = 0;
  let pageCount = 0;

  while (true) {
    const cards = await extractCards(listPage);
    console.log(`[+] ${cards.length} cartes sur la page (${listPage.url()})`);

    for (const item of cards) {
      if (!item.url || seen.has(item.url)) continue;
      if (!/\/shop\/[^/]+\//.test(item.url)) continue;
      seen.add(item.url);

      // ✅ Sauter les produits déjà complets en base (description_ok: true)
      if (existingUrls.has(item.url)) {
        skipped++;
        continue;
      }

      const priceNum = parsePrice(item.price_raw);
      const details = await fetchDetails(detailPage, item.url);
      const hasDesc = Boolean(details.description || details.shortDesc);

      await saveOne(coll, {
        name: item.name || 'Sans nom',
        category: item.category || 'Non classé',
        price: priceNum !== null ? String(priceNum) : '',
        price_raw: item.price_raw,
        price_num: priceNum,
        image: item.image || '',
        url: item.url,
        description: details.description || '',
        shortDesc: details.shortDesc || DEFAULT_SHORT_DESC,
        description_ok: hasDesc,
      });

      saved++;
      if (saved % 10 === 0) {
        console.log(`[+] ${saved} produits enregistrés jusqu'ici`);
      }

      await sleep(1000 + Math.random() * 2000);
    }

    console.log(`[+] ${seen.size} produits uniques accumulés (${skipped} déjà complets sautés)`);

    const loadMore = listPage
      .locator(
        'button.load-more, .load-more, button:has-text("Load more"), button:has-text("Voir plus"), button:has-text("Afficher plus"), button:has-text("Show more"), a:has-text("Load more"), a:has-text("Voir plus")'
      )
      .first();
    if (await loadMore.isVisible().catch(() => false)) {
      console.log('[+] Bouton "Voir plus" → clic');
      await loadMore.scrollIntoViewIfNeeded().catch(() => {});
      await loadMore.click().catch(() => {});
      await listPage.waitForTimeout(2000);
      continue;
    }

    const nextLink = listPage.locator('a.next.page-numbers, a.next, a[rel="next"]').first();
    if (await nextLink.isVisible().catch(() => false)) {
      console.log('[+] Lien "Suivant" → navigation');
      await nextLink.click().catch(() => {});
      await listPage.waitForLoadState('domcontentloaded').catch(() => {});
      await listPage.waitForTimeout(2000);
      pageCount++;
      if (pageCount > MAX_PAGES) {
        console.log('[!] Limite de pages atteinte');
        break;
      }
      continue;
    }

    if (seen.size === lastCount) {
      stableRounds++;
      if (stableRounds >= 2) {
        console.log('[+] Plus de nouveaux produits → fin');
        break;
      }
    } else {
      stableRounds = 0;
    }
    lastCount = seen.size;
    await listPage.waitForTimeout(1000);
  }

  return { saved, skipped, seen };
}

async function ensureCategories(categoriesColl, products) {
  const names = [...new Set(products.map((p) => p.category).filter((c) => c && c !== 'Non classé'))];
  for (const name of names) {
    await categoriesColl.updateOne(
      { name },
      { $setOnInsert: { name, image: '', desc: '' } },
      { upsert: true }
    );
  }
  console.log(`[+] ${names.length} catégories vérifiées/créées`);
}

async function main() {
  const client = new MongoClient(MONGO_URI, {
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 60000,
  });

  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const coll = db.collection(COLL_NAME);
    const categoriesColl = db.collection('categories');

    const indexes = await coll.indexes();
    const urlIndexes = indexes.filter(
      (i) => i.key && i.key.url === 1 && Object.keys(i.key).length === 1
    );
    const isCompatible = (idx) =>
      idx.unique === true && idx.partialFilterExpression?.url?.$type === 'string';
    let hasCompatible = false;
    for (const idx of urlIndexes) {
      if (isCompatible(idx)) {
        hasCompatible = true;
        continue;
      }
      console.log(`[i] Index incompatible détecté (${idx.name}) → suppression`);
      await coll.dropIndex(idx.name);
    }
    if (!hasCompatible) {
      await coll.createIndex(
        { url: 1 },
        { unique: true, partialFilterExpression: { url: { $type: 'string' } }, name: 'url_1' }
      );
      console.log('[+] Index url_1 (unique, partiel) créé');
    } else {
      console.log('[=] Index url_1 déjà compatible');
    }

    // ✅ Charger les URLs des produits déjà complets (description_ok: true)
    const existing = await coll
      .find({ source: SOURCE, description_ok: true })
      .project({ url: 1 })
      .toArray();
    const existingUrls = new Set(existing.map((p) => p.url));
    console.log(`[i] ${existingUrls.size} produits déjà complets en base (seront sautés)`);

    // ❌ Pas de deleteMany : on conserve les produits existants

    const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
    const context = browser.contexts()[0];

    let listPage = context.pages().find((p) => p.url().includes('crypto-roids.co/shop')) || (await context.newPage());
    await listPage.goto(START, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await listPage
      .waitForSelector('li.product, .product, .products .product-item', { timeout: 30000 })
      .catch(() => {});

    const detailPage = await context.newPage();

    const { saved, skipped, seen } = await collectAndSave(listPage, detailPage, coll, existingUrls);
    console.log(`\n[✓] Terminé — ${saved} produits traités, ${skipped} sautés, ${seen.size} uniques parcourus`);

    const scraperProducts = await coll.find({ source: SOURCE }).toArray();
    await ensureCategories(categoriesColl, scraperProducts);

    const fix = await coll.updateMany(
      { source: SOURCE, id: { $exists: false } },
      [{ $set: { id: { $toString: '$_id' } } }]
    );
    console.log(`[+] ${fix.modifiedCount} produits ont reçu un id`);

    const total = await coll.countDocuments();
    const scraperDocs = await coll.countDocuments({ source: SOURCE });
    console.log(`[debug] total = ${total} | scraper = ${scraperDocs}`);

    await detailPage.close().catch(() => {});
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('[✗] Erreur :', err);
  process.exitCode = 1;
});