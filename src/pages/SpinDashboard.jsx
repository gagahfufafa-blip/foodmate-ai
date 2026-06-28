import { useMemo, useState } from 'react';
import Swal from 'sweetalert2';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import SpinFoodWheel from '../components/SpinFoodWheel.jsx';
import { currentUser, getStored, setStored } from '../lib/storage.js';
import { spinFoods } from '../lib/restaurants.js';

export default function SpinDashboard() {
  const user = currentUser();
  const storageKey = `foodmate_spin_foods_${user.id}`;
  const [menuText, setMenuText] = useState('');
  const [foods, setFoods] = useState(getStored(storageKey, spinFoods));

  const wheelFoods = useMemo(() => foods.filter((item) => item.option.trim()), [foods]);

  function saveFoods(nextFoods) {
    setFoods(nextFoods);
    setStored(storageKey, nextFoods);
  }

  function addMenu(event) {
    event.preventDefault();
    const names = menuText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    if (names.length === 0) {
      Swal.fire('Menu masih kosong', 'Masukkan minimal satu menu makanan.', 'warning');
      return;
    }

    saveFoods([...foods, ...names.map((name) => ({ option: name }))]);
    setMenuText('');
  }

  function removeMenu(index) {
    saveFoods(foods.filter((_, itemIndex) => itemIndex !== index));
  }

  function resetMenus() {
    saveFoods(spinFoods);
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[380px_1fr]">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold text-food-green">Spin Wheel Dashboard</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-950">
          {user.nama}, masukkan pilihan menu makananmu.
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Tulis beberapa menu yang sedang kamu pertimbangkan, pisahkan dengan koma, lalu tekan tambah. Setelah itu klik Spin untuk memilih secara acak.
        </p>

        <form onSubmit={addMenu} className="mt-6 space-y-3">
          <label className="block text-sm font-semibold text-slate-700">
            Menu makanan
            <textarea
              className="mt-2 min-h-28 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-food-green"
              placeholder="Contoh: Bakso, Mie Ayam, Seblak, Ayam Geprek"
              value={menuText}
              onChange={(event) => setMenuText(event.target.value)}
            />
          </label>
          <button className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-food-green px-4 py-3 font-bold text-white transition hover:bg-green-700">
            <FiPlus aria-hidden="true" /> Tambah Menu
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-slate-950">Daftar Menu</h2>
          <button type="button" onClick={resetMenus} className="rounded-md px-3 py-2 text-sm font-bold text-food-green hover:bg-green-50">
            Reset
          </button>
        </div>
        <div className="mt-3 space-y-2">
          {foods.map((food, index) => (
            <div key={`${food.option}-${index}`} className="flex items-center justify-between gap-3 rounded-md bg-slate-50 px-3 py-2">
              <span className="text-sm font-semibold text-slate-700">{food.option}</span>
              <button type="button" onClick={() => removeMenu(index)} className="rounded-md p-2 text-slate-500 hover:bg-white hover:text-red-600" title="Hapus menu">
                <FiTrash2 aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <SpinFoodWheel
        foods={wheelFoods}
        title="Putar pilihanmu"
        subtitle="FoodMate akan memilih satu menu dari daftar yang kamu masukkan."
      />
    </main>
  );
}
