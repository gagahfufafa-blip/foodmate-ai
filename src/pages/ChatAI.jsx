import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiNavigation, FiPlusCircle, FiSend, FiShuffle } from 'react-icons/fi';
import Swal from 'sweetalert2';
import { askGemini } from '../lib/api.js';
import { currentUser, getStored, removeStored, setStored } from '../lib/storage.js';

function linkify(text) {
  if (!text) return null;

  return String(text).split(/(https?:\/\/[^\s]+)/g).map((part, index) => {
    if (!part.startsWith('http')) return part;

    return (
      <a key={`${part}-${index}`} href={part} target="_blank" rel="noreferrer" className="break-all font-bold text-food-green underline">
        {part}
      </a>
    );
  });
}

function formatPriceRange(item) {
  const value = item.priceRange || item.range || item.price_range || item.price;
  const [start, end] = String(value).split(/\s*-\s*/);

  if (start && end) {
    return `Harga mulai dari ${start} sampai ${end}`;
  }

  return `Harga mulai dari ${value}`;
}

export default function ChatAI() {
  const navigate = useNavigate();
  const user = currentUser();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState(getStored(`foodmate_location_${user.id}`, null));
  const [chats, setChats] = useState(getStored(`foodmate_chats_${user.id}`, []));
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [chats, loading]);

  async function submit(event) {
    event.preventDefault();
    await sendMessage(message, location);
  }

  async function sendMessage(text, userLocation = location) {
    if (!text.trim()) return;

    const userMessage = { role: 'user', content: text };
    const nextChats = [...chats, userMessage];
    setChats(nextChats);
    setMessage('');
    setLoading(true);

    const result = await askGemini(text, { nama: user.nama }, userLocation);
    const aiMessage = {
      role: 'ai',
      content: result.reply,
      note: result.note,
    };
    const saved = [...nextChats, aiMessage];
    setChats(saved);
    setStored(`foodmate_chats_${user.id}`, saved);
    setLoading(false);
  }

  function getBrowserLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Browser kamu belum mendukung fitur lokasi.'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: Math.round(position.coords.accuracy),
        }),
        () => reject(new Error('Izin lokasi ditolak atau lokasi belum tersedia.')),
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 },
      );
    });
  }

  async function sendWithCurrentLocation(text) {
    try {
      setLoading(true);
      const currentLocation = await getBrowserLocation();
      setLocation(currentLocation);
      setStored(`foodmate_location_${user.id}`, currentLocation);
      setLoading(false);
      await sendMessage(text, currentLocation);
    } catch (error) {
      setLoading(false);
      Swal.fire('Lokasi belum aktif', error.message, 'warning');
    }
  }

  function startNewChat() {
    setChats([]);
    removeStored(`foodmate_chats_${user.id}`);
  }

  const quickReplies = [
    {
      label: 'Cari terdekat',
      icon: FiMapPin,
      text: `${user.nama}, carikan rekomendasi makanan terdekat dari lokasiku dan sertakan link Google Maps.`,
      needsLocation: true,
    },
    {
      label: 'Kirim lokasi',
      icon: FiNavigation,
      text: `${user.nama}, aku mau kirim lokasiku. Tolong rekomendasikan makanan berdasarkan area terdekat.`,
      needsLocation: true,
    },
    {
      label: 'Coba spin wheel',
      icon: FiShuffle,
      text: `${user.nama}, aku masih bingung pilih makanan. Bantu aku pilih menu seperti spin wheel.`,
      action: () => navigate('/spin'),
    },
  ];

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-4 px-3 py-4 sm:px-4 sm:py-6 lg:grid-cols-[280px_1fr] lg:gap-6 lg:py-8">
      <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <h1 className="font-display text-xl font-bold text-slate-950 sm:text-2xl">Chat AI</h1>
        <p className="mt-2 text-sm text-slate-500">Contoh: Aku mau makanan pedas di bawah 20 ribu.</p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-600 lg:mt-5 lg:block lg:space-y-2">
          <p className="rounded-md bg-slate-50 p-3">Budget</p>
          <p className="rounded-md bg-slate-50 p-3">Jenis makanan</p>
          <p className="rounded-md bg-slate-50 p-3">Selera dan mood</p>
          <p className="rounded-md bg-slate-50 p-3">Kesehatan</p>
        </div>
      </aside>

      <section className="flex h-[calc(100dvh-190px)] min-h-[560px] flex-col rounded-lg border border-slate-200 bg-white shadow-sm sm:h-[calc(100dvh-170px)] lg:h-[calc(100vh-156px)] lg:min-h-[620px]">
        <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-slate-950 sm:text-xl">Percakapan</h2>
            <p className="text-sm text-slate-500">Mulai chat baru kapan saja supaya pembahasannya segar.</p>
          </div>
          <button
            type="button"
            onClick={startNewChat}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-100 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-200 sm:w-auto"
          >
            <FiPlusCircle aria-hidden="true" /> Chat baru
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {chats.length === 0 && (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="font-display text-xl font-bold text-slate-950 sm:text-2xl">Mau makan apa?</p>
                <p className="mt-2 text-slate-500">FoodMate akan bantu pilih berdasarkan budget, rasa, dan mood kamu.</p>
              </div>
            </div>
          )}
          {chats.map((chat, index) => (
            <div key={index} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[92%] break-words rounded-lg px-4 py-3 sm:max-w-[82%] ${chat.role === 'user' ? 'bg-food-green text-white' : 'bg-slate-100 text-slate-800'}`}>
                {Array.isArray(chat.content) ? (
                  <div className="space-y-3">
                    {chat.content.map((item) => (
                      <div key={item.title}>
                        <p className="font-bold">{item.title}</p>
                        <p className="text-sm">Alamat: {item.address || item.alamat || item.location || 'Lihat di Google Maps'}</p>
                        <p className="text-sm">Harga: {item.price}</p>
                        <p className="text-sm">{formatPriceRange(item)}</p>
                        <p className="text-sm">Jarak: {item.distance || item.jarak || 'Aktifkan lokasi'}</p>
                        <p className="text-sm">Rating: {item.rating}</p>
                        <p className="text-sm">{linkify(item.reason)}</p>
                        {(item.mapsUrl || item.maps_link || item.map) && (
                          <a
                            href={item.mapsUrl || item.maps_link || item.map}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex rounded-md bg-white px-3 py-2 text-xs font-bold text-food-green ring-1 ring-green-200 transition hover:bg-green-50"
                          >
                            Buka Google Maps
                          </a>
                        )}
                      </div>
                    ))}
                    {chat.note && <p className="border-t border-slate-200 pt-3 text-xs text-slate-500">{chat.note}</p>}
                    <div className="border-t border-slate-200 pt-3">
                      <p className="text-xs font-semibold text-slate-500">
                        {user.nama}, apakah kamu ingin mencari yang terdekat, kirim lokasi, atau coba spin wheel?
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {quickReplies.map((reply) => (
                          <button
                            key={reply.label}
                            type="button"
                            onClick={() => reply.action ? reply.action() : reply.needsLocation ? sendWithCurrentLocation(reply.text) : sendMessage(reply.text)}
                            className="inline-flex items-center gap-1 rounded-md bg-white px-3 py-2 text-xs font-bold text-food-green ring-1 ring-green-200 transition hover:bg-green-50"
                          >
                            <reply.icon aria-hidden="true" /> {reply.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>{chat.content}</p>
                )}
              </div>
            </div>
          ))}
          {loading && <p className="text-sm font-semibold text-slate-500">FoodMate sedang memilih rekomendasi...</p>}
          <div ref={bottomRef} />
        </div>
        <form onSubmit={submit} className="flex flex-col gap-3 border-t border-slate-200 p-3 sm:flex-row sm:p-4">
          <input
            className="min-w-0 flex-1 rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-food-green"
            placeholder="Aku mau makanan sehat dan murah..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-food-green px-5 py-3 font-bold text-white transition hover:bg-green-700">
            <FiSend aria-hidden="true" /> Kirim
          </button>
        </form>
      </section>
    </main>
  );
}
