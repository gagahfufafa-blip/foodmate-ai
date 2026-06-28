import { currentUser, getStored } from '../lib/storage.js';

export default function Profile() {
  const user = currentUser();
  const chats = getStored(`foodmate_chats_${user.id}`, []);

  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8 lg:grid-cols-[320px_1fr]">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid h-20 w-20 place-items-center rounded-lg bg-green-50 font-display text-3xl font-bold text-food-green">
          {user.nama?.charAt(0)?.toUpperCase() ?? 'U'}
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-slate-950">{user.nama}</h1>
        <p className="mt-1 text-slate-500">{user.email}</p>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-display text-2xl font-bold text-slate-950">Riwayat Chat</h2>
        <div className="mt-4 space-y-3">
          {chats.length === 0 && <p className="text-slate-500">Belum ada riwayat chat.</p>}
          {chats.slice(-8).reverse().map((chat, index) => (
            <div key={index} className="rounded-md bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase text-slate-400">{chat.role === 'user' ? 'Kamu' : 'FoodMate AI'}</p>
              <p className="mt-1 text-sm text-slate-700">
                {Array.isArray(chat.content) ? chat.content.map((item) => item.title).join(', ') : chat.content}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
