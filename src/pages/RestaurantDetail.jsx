import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { FiArrowLeft, FiMapPin, FiStar } from 'react-icons/fi';
import { restaurants } from '../lib/restaurants.js';
import { currentUser, getStored, setStored } from '../lib/storage.js';

export default function RestaurantDetail() {
  const { id } = useParams();
  const user = currentUser();
  const restaurant = restaurants.find((item) => item.id === Number(id));
  const key = `foodmate_reviews_${id}`;
  const [storedReviews, setStoredReviews] = useState(getStored(key, []));
  const [form, setForm] = useState({ rating: 5, komentar: '' });

  const reviews = useMemo(() => [...(restaurant?.reviews ?? []), ...storedReviews], [restaurant, storedReviews]);

  if (!restaurant) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <p>Restoran tidak ditemukan.</p>
        <Link to="/home" className="text-food-green">Kembali ke Home</Link>
      </main>
    );
  }

  function addReview(event) {
    event.preventDefault();
    const review = { user_id: user.id, nama: user.nama, rating: Number(form.rating), komentar: form.komentar };
    const nextReviews = [review, ...storedReviews];
    setStoredReviews(nextReviews);
    setStored(key, nextReviews);
    setForm({ rating: 5, komentar: '' });
    Swal.fire('Review tersimpan', 'Terima kasih sudah memberi ulasan.', 'success');
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/home" className="inline-flex items-center gap-2 text-sm font-bold text-food-green">
        <FiArrowLeft aria-hidden="true" /> Kembali
      </Link>
      <section className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <img src={restaurant.image} alt={restaurant.nama} className="h-80 w-full object-cover" />
        <div className="grid gap-8 p-6 lg:grid-cols-[1fr_340px]">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-950">{restaurant.nama}</h1>
            <p className="mt-3 flex items-center gap-2 text-slate-500"><FiMapPin aria-hidden="true" /> {restaurant.alamat}</p>
            <p className="mt-2 flex items-center gap-2 font-bold text-amber-600"><FiStar aria-hidden="true" /> {restaurant.rating}</p>
            <a href={restaurant.maps_link} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-md bg-food-green px-5 py-3 font-bold text-white transition hover:bg-green-700">
              Lihat Lokasi
            </a>

            <h2 className="mt-8 font-display text-2xl font-bold">Menu</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {restaurant.menus.map((menu) => (
                <div key={menu.id} className="rounded-md bg-slate-50 p-4">
                  <p className="font-bold text-slate-950">{menu.nama_menu}</p>
                  <p className="text-sm text-slate-500">{menu.kategori}</p>
                  <p className="mt-2 font-bold text-food-green">Rp{menu.harga.toLocaleString('id-ID')}</p>
                </div>
              ))}
            </div>
          </div>

          <aside>
            <h2 className="font-display text-2xl font-bold">Review</h2>
            <form onSubmit={addReview} className="mt-4 space-y-3 rounded-lg bg-slate-50 p-4">
              <label className="block text-sm font-semibold">
                Rating
                <select className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
                  {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating}</option>)}
                </select>
              </label>
              <label className="block text-sm font-semibold">
                Komentar
                <textarea className="mt-2 min-h-24 w-full rounded-md border border-slate-300 px-3 py-2" required value={form.komentar} onChange={(e) => setForm({ ...form, komentar: e.target.value })} />
              </label>
              <button className="w-full rounded-md bg-food-dark px-4 py-2 font-bold text-white">Kirim Review</button>
            </form>
            <div className="mt-4 space-y-3">
              {reviews.map((review, index) => (
                <div key={index} className="rounded-md border border-slate-200 p-4">
                  <p className="font-bold text-amber-600">{review.rating} / 5</p>
                  <p className="mt-1 text-sm text-slate-600">{review.komentar}</p>
                  {review.nama && <p className="mt-2 text-xs font-semibold text-slate-400">{review.nama}</p>}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
