import { useMemo, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import RestaurantCard from '../components/RestaurantCard.jsx';
import SpinFoodWheel from '../components/SpinFoodWheel.jsx';
import { categories, restaurants } from '../lib/restaurants.js';

export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');

  const filtered = useMemo(() => restaurants.filter((restaurant) => {
    const matchesQuery = `${restaurant.nama} ${restaurant.alamat} ${restaurant.menus.map((menu) => menu.nama_menu).join(' ')}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'Semua' || restaurant.menus.some((menu) => menu.kategori === category);
    return matchesQuery && matchesCategory;
  }), [query, category]);

  const recommended = restaurants
    .flatMap((restaurant) => restaurant.menus.map((menu) => ({ restaurant, menu })))
    .sort((a, b) => b.restaurant.rating - a.restaurant.rating)
    .slice(0, 4);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="rounded-lg bg-food-dark p-6 text-white">
        <p className="text-sm font-bold text-green-300">FoodMate AI</p>
        <h1 className="mt-2 font-display text-3xl font-bold">Mau makan apa hari ini?</h1>
        <div className="mt-5 flex items-center gap-3 rounded-md bg-white px-4 py-3 text-slate-700">
          <FiSearch aria-hidden="true" />
          <input
            className="w-full bg-transparent outline-none"
            placeholder="Search makanan, restoran, atau alamat..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </section>

      <section className="mt-6">
        <div className="flex flex-wrap gap-2">
          {['Semua', ...categories].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-md px-4 py-2 text-sm font-bold transition ${
                category === item ? 'bg-food-green text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-950">Daftar Restoran</h2>
              <p className="text-sm text-slate-500">{filtered.length} restoran ditemukan.</p>
            </div>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {filtered.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}
          </div>
        </div>
        <div className="space-y-6">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-xl font-bold text-slate-950">Rekomendasi Makanan</h2>
            <div className="mt-4 space-y-3">
              {recommended.map(({ restaurant, menu }) => (
                <div key={menu.id} className="rounded-md bg-slate-50 p-3">
                  <p className="font-bold text-slate-900">{menu.nama_menu}</p>
                  <p className="text-sm text-slate-500">{restaurant.nama} - Rp{menu.harga.toLocaleString('id-ID')} - {restaurant.rating}</p>
                </div>
              ))}
            </div>
          </section>
          <SpinFoodWheel />
        </div>
      </section>
    </main>
  );
}
