import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import AuthShell from '../components/AuthShell.jsx';
import { getStored, setStored } from '../lib/storage.js';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ nama: '', email: '', password: '', confirm: '' });

  function submit(event) {
    event.preventDefault();
    if (form.password !== form.confirm) {
      Swal.fire('Password berbeda', 'Konfirmasi password harus sama.', 'warning');
      return;
    }
    const users = getStored('foodmate_users', []);
    if (users.some((user) => user.email === form.email)) {
      Swal.fire('Email sudah terdaftar', 'Silakan login dengan akun tersebut.', 'info');
      return;
    }
    const user = { id: Date.now(), nama: form.nama, email: form.email, password: form.password };
    setStored('foodmate_users', [...users, user]);
    setStored('foodmate_user', user);
    navigate('/home');
  }

  return (
    <AuthShell title="Register" subtitle="Buat akun FoodMate AI kamu." switchText="Sudah punya akun?" switchTo="/login" switchLabel="Login">
      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block text-sm font-semibold text-slate-700">
          Nama
          <input className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-food-green" required value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Email
          <input className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-food-green" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Password
          <input className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-food-green" type="password" required minLength="6" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Konfirmasi Password
          <input className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-food-green" type="password" required minLength="6" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
        </label>
        <button className="w-full rounded-md bg-food-green px-4 py-3 font-bold text-white transition hover:bg-green-700">Register</button>
      </form>
    </AuthShell>
  );
}
