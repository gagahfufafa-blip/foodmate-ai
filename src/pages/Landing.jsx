import { Link } from 'react-router-dom';
import { FiArrowRight, FiMessageCircle, FiShuffle } from 'react-icons/fi';
import BrandLogo from '../components/BrandLogo.jsx';

export default function Landing() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-4 py-8 sm:py-12 lg:grid-cols-[1fr_0.95fr] lg:gap-10">
        <div>
          <div className="mb-5 inline-flex max-w-full rounded-md bg-green-50 px-3 py-2 sm:px-4 sm:py-3">
            <BrandLogo size="md" />
          </div>
          <h1 className="font-display text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-6xl">
            Rekomendasi makanan yang ngerti mood, budget, dan selera.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Cari tempat makan, tanya AI, lihat menu, cek rating, atau pakai spin wheel saat kamu benar-benar bingung mau makan apa.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/login" className="inline-flex items-center gap-2 rounded-md bg-food-green px-5 py-3 font-bold text-white transition hover:bg-green-700">
              Login <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/register" className="rounded-md border border-slate-300 px-5 py-3 font-bold text-slate-800 transition hover:bg-slate-100">
              Register
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
            alt="Pilihan makanan di meja"
            className="h-64 w-full rounded-lg object-cover shadow-sm sm:h-80 lg:h-[360px]"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <FiMessageCircle className="text-2xl text-food-green" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold">Chat AI</h2>
              <p className="mt-1 text-sm text-slate-500">Tanya makanan sehat, murah, pedas, atau sesuai mood.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <FiShuffle className="text-2xl text-food-green" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-bold">Spin Wheel</h2>
              <p className="mt-1 text-sm text-slate-500">Bakso, mie ayam, seblak, ayam geprek, dan lainnya.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
