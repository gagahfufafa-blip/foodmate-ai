import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiHome, FiLogOut, FiMessageCircle, FiShuffle, FiUser } from 'react-icons/fi';
import BrandLogo from './BrandLogo.jsx';
import { currentUser } from '../lib/storage.js';

const navItems = [
  { to: '/home', label: 'Home', icon: FiHome },
  { to: '/chat', label: 'Chat AI', icon: FiMessageCircle },
  { to: '/spin', label: 'Spin', icon: FiShuffle },
  { to: '/profile', label: 'Profil', icon: FiUser },
];

export default function NavBar() {
  const navigate = useNavigate();
  const user = currentUser();

  function logout() {
    localStorage.removeItem('foodmate_user');
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-4 sm:py-3">
        <Link to="/home" aria-label="FoodMate AI" className="min-w-0 shrink">
          <BrandLogo size="sm" hideTextOnMobile />
        </Link>
        <nav className="flex shrink-0 items-center gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-md text-sm font-semibold transition sm:w-auto sm:px-3 ${
                  isActive ? 'bg-green-50 text-food-green' : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <item.icon aria-hidden="true" />
              <span className="hidden sm:inline">{item.label}</span>
            </NavLink>
          ))}
          <button
            type="button"
            onClick={logout}
            className="ml-1 grid h-10 w-10 shrink-0 place-items-center rounded-md text-slate-600 transition hover:bg-slate-100"
            title={`Keluar${user?.nama ? ` dari ${user.nama}` : ''}`}
          >
            <FiLogOut aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  );
}
