import { useState } from 'react';
import Swal from 'sweetalert2';
import { Wheel } from 'react-custom-roulette';
import { FiRefreshCw } from 'react-icons/fi';
import { spinFoods } from '../lib/restaurants.js';

export default function SpinFoodWheel({ foods = spinFoods, title = 'Masih bingung?', subtitle = 'Coba spin dan biarkan FoodMate memilih.' }) {
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);

  function spin() {
    if (mustSpin || foods.length === 0) return;
    setPrizeNumber(Math.floor(Math.random() * foods.length));
    setMustSpin(true);
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-950">{title}</h2>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={spin}
          className="inline-flex items-center gap-2 rounded-md bg-food-dark px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-950"
        >
          <FiRefreshCw aria-hidden="true" /> Spin
        </button>
      </div>
      <div className="mx-auto mt-5 grid max-w-xs place-items-center">
        <Wheel
          mustStartSpinning={mustSpin}
          prizeNumber={prizeNumber}
          data={foods}
          backgroundColors={['#16a34a', '#1f2937', '#f8fafc']}
          textColors={['#ffffff', '#ffffff', '#1f2937']}
          outerBorderColor="#e2e8f0"
          radiusLineColor="#e2e8f0"
          onStopSpinning={() => {
            setMustSpin(false);
            Swal.fire('Pilihan FoodMate', foods[prizeNumber].option, 'success');
          }}
        />
      </div>
    </section>
  );
}
