import 'dotenv/config';
import { chromium } from 'playwright';
import { MongoClient } from 'mongodb';

const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.MONGO_DB || 'Polypept';
const COLL_NAME = process.env.MONGO_COLLECTION || 'products';

console.log('[scraper] URI =', MONGO_URI ? MONGO_URI.replace(/:[^:@]+@/, ':***@') : 'MISSING');
console.log('[scraper] DB  =', DB_NAME, '| COLL =', COLL_NAME);

async function scrapeShop() {
  const products = [];

  const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const context = browser.contexts()[0];

  let page = context.pages().find((p) => p.url().includes('crypto-roids.co'));
  if (!page) {
    page = await context.newPage();
    await page.goto('https://crypto-roids.co/shop/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  }

  console.log(`[+] Connecté à : ${page.url()}`);

  await page.waitForLoadState('domcontentloaded').catch(() => {});
  await page
    .waitForSelector('li.product, .product, .products .product-item', { timeout: 30000 })
    .catch(() => console.log('[!] Sélecteur non trouvé'));

  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(2000);

  const raw = await page.evaluate(() => {
    const cards = document.querySelectorAll('li.product, .product, .products .product-item');
    return Array.from(cards).map((card) => {
      const linkEl = card.querySelector('a');
      const titleEl = card.querySelector('h2, h3, .woocommerce-loop-product__title, .product-title');
      const priceEl = card.querySelector('.price, .amount, .woocommerce-Price-amount');
      const imgEl = card.querySelector('img');
      return {
        name: titleEl ? titleEl.innerText.trim() : null,
        url: linkEl ? linkEl.href : null,
        price_raw: priceEl ? priceEl.innerText.trim() : null,
        image: imgEl ? imgEl.src || imgEl.dataset.src : null,
      };
    });
  });

  console.log(`[+] ${raw.length} produits extraits`);

  for (const item of raw) {
    if (!item.url) continue;

    let priceNum = null;
    if (item.price_raw) {
      const cleaned = item.price_raw
        .replace(/\s/g, '')
        .replace(',', '.')
        .replace(/[^\d.]/g, '');
      const m = cleaned.match(/\d+(\.\d+)?/);
      if (m) priceNum = parseFloat(m[0]);
    }

    const priceStr = priceNum !== null ? String(priceNum) : '';

    products.push({
      // PAS de _id → Mongo génère un ObjectId (comme les produits manuels)

      name: item.name || 'Sans nom',
      category: 'Non classé',
      price: priceStr,
      oldPrice: null,
      discount: null,
      purity: '99.8%',
      rating: 4.8,
      reviews: 0,
      likes: 0,
      tags: [],
      badge: '',
      badgeColor: 'bg-brand-red text-white',
      shortDesc: '',
      description: '',
      specs: {
        molecularWeight: undefined,
        purity: undefined,
        form: undefined,
        sterility: undefined,
        storage: undefined,
      },
      highlights: [],
      image: item.image || '',

      url: item.url,
      price_raw: item.price_raw,
      price_num: priceNum,
      source: 'crypto-roids.co/shop',
      scraped_at: new Date(),
    });
  }

  return products;
}

async function ensureUrlIndex(coll) {
  const wanted = {
    unique: true,
    partialFilterExpression: { url: { $type: 'string' } },
  };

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
    await coll.createIndex({ url: 1 }, { ...wanted, name: 'url_1' });
    console.log('[+] Index url_1 (unique, partiel) créé');
  } else {
    console.log('[=] Index url_1 déjà compatible');
  }
}

async function saveToMongo(products) {
  const client = new MongoClient(MONGO_URI, {
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 45000,
  });
  await client.connect();

  try {
    const coll = client.db(DB_NAME).collection(COLL_NAME);

    await ensureUrlIndex(coll);

    // Nettoyage one-shot : supprime les anciens docs scraper à _id SHA1 (non-ObjectId)
    // pour éviter les doublons avec les nouveaux docs ObjectId.
    const del = await coll.deleteMany({
      source: 'crypto-roids.co/shop',
      _id: { $not: { $type: 'objectId' } },
    });
    if (del.deletedCount) {
      console.log(`[i] ${del.deletedCount} anciens docs scraper (SHA1) supprimés`);
    }

    // Upsert par url (pas par _id, puisque _id est maintenant généré par Mongo)
    const ops = products.map((p) => ({
      updateOne: {
        filter: { url: p.url },
        update: { $set: p },
        upsert: true,
      },
    }));

    if (ops.length) {
      const result = await coll.bulkWrite(ops);
      console.log(
        `[+] MongoDB : ${result.upsertedCount} insérés, ${result.modifiedCount} mis à jour`
      );
    }

    const total = await coll.countDocuments();
    const scraperDocs = await coll.countDocuments({ source: 'crypto-roids.co/shop' });
    console.log(`[debug] total = ${total} | scraper = ${scraperDocs}`);
  } finally {
    await client.close();
  }
}

async function main() {
  const products = await scrapeShop();
  if (products.length) {
    await saveToMongo(products);
    console.log(`[✓] Terminé — ${products.length} produits`);
  } else {
    console.log('[✗] Aucun produit extrait');
  }
}

main().catch((err) => {
  console.error('[✗] Erreur :', err);
  process.exit(1);
});