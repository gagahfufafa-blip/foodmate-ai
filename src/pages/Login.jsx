import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import AuthShell from '../components/AuthShell.jsx';
import { getStored, setStored } from '../lib/storage.js';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  function submit(event) {
    event.preventDefault();
    const users = getStored('foodmate_users', []);
    const found = users.find((user) => user.email === form.email && user.password === form.password);
    if (!found) {
      Swal.fire('Login gagal', 'Email atau password belum sesuai.', 'error');
      return;
    }
    setStored('foodmate_user', found);
    navigate('/home');
  }

  return (
    <AuthShell title="Login" subtitle="Masuk untuk mulai mencari rekomendasi makanan." switchText="Belum punya akun?" switchTo="/register" switchLabel="Register">
      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block text-sm font-semibold text-slate-700">
          Email
          <input className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-food-green" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Password
          <input className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-food-green" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button className="w-full rounded-md bg-food-green px-4 py-3 font-bold text-white transition hover:bg-green-700">Login</button>
      </form>
    </AuthShell>
  );
}
