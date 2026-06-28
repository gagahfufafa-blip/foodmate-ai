import { restaurants } from './restaurants.js';

const rupiah = (value) => new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
}).format(value);

export function localAiReply(prompt) {
  const text = prompt.toLowerCase();
  const budgetMatch = text.match(/(\d+)\s*(ribu|rb|k)?/);
  const budget = budgetMatch ? Number(budgetMatch[1]) * (budgetMatch[2] ? 1000 : 1) : null;
  const wantsHealthy = /sehat|diet|protein|sayur/.test(text);
  const wantsSpicy = /pedas|sambal|seblak|geprek/.test(text);
  const wantsCheap = /murah|hemat|irit|budget/.test(text);

  const scored = restaurants
    .flatMap((restaurant) => restaurant.menus.map((menu) => ({ restaurant, menu })))
    .filter(({ menu }) => !budget || menu.harga <= budget)
    .map((item) => {
      let score = item.restaurant.rating;
      if (wantsHealthy && item.menu.kategori === 'Sehat') score += 1.3;
      if (wantsSpicy && item.menu.kategori === 'Pedas') score += 1.3;
      if (wantsCheap && item.menu.harga <= 20000) score += 1;
      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const picks = scored.length ? scored : restaurants.slice(0, 4).map((restaurant) => ({
    restaurant,
    menu: restaurant.menus[0],
  }));

  return {
    source: 'local',
    reply: picks.map(({ restaurant, menu }, index) => ({
      title: `${index + 1}. ${menu.nama_menu} - ${restaurant.nama}`,
      address: restaurant.alamat,
      price: rupiah(menu.harga),
      priceRange: `${rupiah(Math.max(10000, menu.harga - 5000))} - ${rupiah(menu.harga + 7000)}`,
      distance: `${(index + 1) * 1.4 < 10 ? ((index + 1) * 1.4).toFixed(1) : Math.round((index + 1) * 1.4)} km`,
      rating: restaurant.rating,
      reason: `${menu.kategori}, cocok dengan request kamu dan rating restorannya stabil.`,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${restaurant.nama} ${restaurant.alamat}`)}`,
    })),
    note: 'Mode fallback lokal aktif. Hubungkan backend Laravel untuk jawaban Gemini asli.',
  };
}
