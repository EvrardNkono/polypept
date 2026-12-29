import 'dotenv/config';
import { MongoClient } from 'mongodb';

const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.MONGO_DB || 'Polypept';
const COLL_NAME = process.env.MONGO_COLLECTION || 'products';
const SOURCE = 'crypto-roids.co/shop';
const ADD = 15;

console.log('[add-15] URI =', MONGO_URI ? MONGO_URI.replace(/:[^:@]+@/, ':***@') : 'MISSING');
console.log('[add-15] DB  =', DB_NAME, '| COLL =', COLL_NAME);

async function main() {
  const client = new MongoClient(MONGO_URI, {
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 60000,
  });

  try {
    await client.connect();
    const coll = client.db(DB_NAME).collection(COLL_NAME);

    const products = await coll.find({ source: SOURCE }).toArray();
    console.log(`[i] ${products.length} produits scraper trouvés`);

    let updated = 0;

    for (const p of products) {
      // Calculer le nouveau prix
      const oldPrice = Number(p.price_num ?? p.price ?? 0);
      if (!Number.isFinite(oldPrice) || oldPrice <= 0) {
        console.log(`[!] Prix invalide pour ${p.name} : ${p.price}`);
        continue;
      }

      const newPrice = oldPrice + ADD;

      // Nouvelle valeur de price_raw : "$XX.XX"
      const newPriceRaw = `$${newPrice.toFixed(2)}`;

      await coll.updateOne(
        { _id: p._id },
        {
          $set: {
            price: String(newPrice),
            price_num: newPrice,
            price_raw: newPriceRaw,
          },
        }
      );

      updated++;
      if (updated % 50 === 0) {
        console.log(`[+] ${updated}/${products.length} produits mis à jour`);
      }
    }

    console.log(`[✓] Terminé — ${updated} produits ont reçu +${ADD}$`);

    // Vérification
    const sample = await coll.findOne({ source: SOURCE });
    console.log('[debug] exemple :', {
      name: sample?.name,
      price: sample?.price,
      price_num: sample?.price_num,
      price_raw: sample?.price_raw,
    });
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('[✗] Erreur :', err);
  process.exitCode = 1;
});