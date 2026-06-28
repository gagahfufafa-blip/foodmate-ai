import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';

export default function AuthShell({ title, subtitle, children, switchText, switchTo, switchLabel }) {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <Link to="/" aria-label="FoodMate AI">
          <BrandLogo />
        </Link>
        <h1 className="mt-6 font-display text-3xl font-bold text-slate-950">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
        {children}
        <p className="mt-5 text-center text-sm text-slate-500">
          {switchText}{' '}
          <Link to={switchTo} className="font-bold text-food-green hover:text-green-700">
            {switchLabel}
          </Link>
        </p>
      </section>
    </main>
  );
}
