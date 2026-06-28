import { Link } from 'react-router-dom';
import { FiMapPin, FiStar } from 'react-icons/fi';

export default function RestaurantCard({ restaurant }) {
  const cheapest = Math.min(...restaurant.menus.map((menu) => menu.harga));

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <img src={restaurant.image} alt={restaurant.nama} className="h-44 w-full object-cover" />
      <div className="space-y-3 p-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">{restaurant.nama}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
            <FiMapPin aria-hidden="true" /> {restaurant.alamat}
          </p>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 font-semibold text-amber-600">
            <FiStar aria-hidden="true" /> {restaurant.rating}
          </span>
          <span className="font-semibold text-slate-700">Mulai Rp{cheapest.toLocaleString('id-ID')}</span>
        </div>
        <Link
          to={`/restaurants/${restaurant.id}`}
          className="block rounded-md bg-food-green px-4 py-2 text-center text-sm font-bold text-white transition hover:bg-green-700"
        >
          Detail Restoran
        </Link>
      </div>
    </article>
  );
}
