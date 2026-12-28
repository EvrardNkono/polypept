import 'dotenv/config';
import { MongoClient } from 'mongodb';

async function main() {
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  const coll = client.db(process.env.MONGO_DB || 'Polypept').collection('products');

  const products = await coll
    .find({ source: 'crypto-roids.co/shop', image: /-\d+x\d+\./ })
    .toArray();

  console.log(`[i] ${products.length} produits avec image suffixée`);

  let updated = 0;
  for (const p of products) {
    const next = p.image.replace(/-\d+x\d+(?=\.\w+$)/, '');
    try {
      const res = await fetch(next, { method: 'HEAD' });
      if (res.ok) {
        await coll.updateOne({ _id: p._id }, { $set: { image: next } });
        updated++;
      } else {
        console.log(`[!] Original introuvable : ${next} (${res.status})`);
      }
    } catch (err) {
      console.log(`[!] Erreur HEAD ${next} : ${err.message}`);
    }
  }
  console.log(`[+] ${updated} images mises à jour`);
  await client.close();
}

main().catch((err) => {
  console.error('[✗] Erreur :', err);
  process.exit(1);
});