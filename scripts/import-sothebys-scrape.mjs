// Merge Sotheby's lot cards scraped from a logged-in browser session into sothebys-data.json.
// Usage: node scripts/import-sothebys-scrape.mjs <dir-with-scraped-json>
// Sotheby's hides results for anonymous requests, so the cards come from a signed-in page.
import fs from 'node:fs';
import path from 'node:path';

const DIR = process.argv[2];
if (!DIR) throw new Error('usage: import-sothebys-scrape.mjs <dir>');
const DATA_PATH = new URL('../src/lib/sothebys-data.json', import.meta.url);
const FX_TO_USD = { EUR: 1.08, GBP: 1.27, USD: 1, HKD: 0.128, CHF: 1.1 };
const PREMIUM_RATIO = 1.28; // matches the existing hammer/premium convention in this dataset

const SALES = {
  'nov-ny-modern-evening': { name: 'Modern Evening Auction', city: 'New York', date: '2026-11-18', category: 'Modern', currency: 'USD' },
  'nov-ny-blaquier-evening': { name: 'Legendary: The Blaquier-Arrieta Collection Evening Auction', city: 'New York', date: '2026-11-18', category: 'Modern', currency: 'USD' },
  'nov-ny-modern-day': { name: 'Modern Day Auction', city: 'New York', date: '2026-11-19', category: 'Modern', currency: 'USD' },
  'nov-ny-contemporary-day': { name: 'Contemporary Day Auction', city: 'New York', date: '2026-11-17', category: 'Contemporary', currency: 'USD' },
  'jun-lon-mc-evening': { name: 'Modern & Contemporary Evening Auction', city: 'London', date: '2026-06-24', category: 'Contemporary', currency: 'GBP' },
  'jun-lon-contemporary-day': { name: 'Contemporary Day Auction', city: 'London', date: '2026-06-25', category: 'Contemporary', currency: 'GBP' },
  'jun-lon-modern-day': { name: 'Modern Day Auction', city: 'London', date: '2026-06-25', category: 'Modern', currency: 'GBP' },
  'nov-mil-mc': { name: 'Modern & Contemporary Art', city: 'Milan', date: '2026-11-25', category: 'Contemporary', currency: 'EUR' },
  'nov-hk-discoveries': { name: 'Modern & Contemporary Discoveries', city: 'Hong Kong', date: '2026-11-24', category: 'Contemporary', currency: 'HKD' },
  'jun-lon-lewis': { name: 'Masterpieces from the Lewis Collection', city: 'London', date: '2026-06-24', category: 'Impressionist', currency: 'GBP' },
};

const num = (s) => Number(String(s).replace(/,/g, ''));
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
const artistByName = new Map(data.artists.map(a => [norm(a.name), a]));
let nextArtist = data.artists.reduce((m, a) => Math.max(m, Number(String(a.id).match(/^sa(\d+)$/)?.[1] || 0)), 0) + 1;

for (const [key, sale] of Object.entries(SALES)) {
  const file = path.join(DIR, `${key}.json`);
  if (!fs.existsSync(file)) continue;
  const scraped = JSON.parse(fs.readFileSync(file, 'utf8'));
  const eventId = `sot-${key}`;
  data.saleEvents = data.saleEvents.filter(e => e.id !== eventId);
  data.lots = data.lots.filter(l => l.saleEventId !== eventId);
  data.saleEvents.push({
    id: eventId, auctionHouseId: 'sothebys', name: sale.name, city: sale.city,
    date: sale.date, category: sale.category, url: scraped.url,
  });

  let kept = 0;
  for (const card of scraped.cards) {
    const parts = card.text.split(' | ').map(s => s.trim()).filter(Boolean);
    while (parts.length && !/^\d+\./.test(parts[0])) parts.shift(); // drop badges such as "No reserve"
    const head = parts[0].match(/^(\d+)\.\s*(.*)$/);
    if (!head) continue;
    const lotNumber = Number(head[1]);
    const artistName = head[2].replace(/\s*[\u3400-\u9fff\uff00-\uffef].*$/, '').trim() || head[2]; // drop appended CJK names
    const title = parts[1] || 'Untitled';
    const est = card.text.match(/([\d,]+)\s*-\s*([\d,]+)\s*([A-Z]{3})/);
    const soldMatch = card.text.match(/LOT SOLD:\s*\|\s*([\d,]+)\s*([A-Z]{3})/);
    const premium = soldMatch ? num(soldMatch[1]) : 0;
    const estimateLow = est ? num(est[1]) : premium;
    const estimateHigh = est ? num(est[2]) : premium;
    if (!estimateHigh && !premium) continue;

    let artist = artistByName.get(norm(artistName));
    if (!artist) {
      artist = { id: `sa${nextArtist++}`, name: artistName, nationality: '', birthYear: null, deathYear: null, category: sale.category };
      data.artists.push(artist);
      artistByName.set(norm(artistName), artist);
    }

    const lotId = `${eventId}-${lotNumber}`;
    const sold = premium > 0;
    data.lots.push({
      id: lotId, saleEventId: eventId, auctionHouseId: 'sothebys', artistId: artist.id, lotNumber,
      title: title.slice(0, 120), medium: 'Unknown', year: null, dimensions: null,
      estimateLow, estimateHigh, currency: sale.currency,
      lotUrl: scraped.url,
      ...(card.img ? { imageUrl: card.img } : {}),
      result: {
        id: `sres-${lotId}`, lotId,
        hammerPrice: sold ? Math.round(premium / PREMIUM_RATIO) : null,
        premiumPrice: sold ? premium : null,
        currency: sale.currency,
        usdEquivalent: sold ? Math.round(premium * (FX_TO_USD[sale.currency] || 1)) : null,
        sold, saleDate: sale.date,
      },
    });
    kept += 1;
  }
  console.log(`${sale.name} (${sale.city} ${sale.date}): ${kept}/${scraped.cards.length} lots`);
}

fs.writeFileSync(DATA_PATH, JSON.stringify(data));
console.log(`Sotheby's lots: ${data.lots.length} (${data.lots.filter(l => l.result.sold).length} sold)`);
