import http from 'node:http';
import fs from 'node:fs';

const PORT = Number(process.env.PORT || 8000);

function readGeminiKey() {
  const envText = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8').trim() : '';
  const named = envText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.startsWith('GEMINI_API_KEY='));

  if (named) return named.slice('GEMINI_API_KEY='.length).trim();
  return envText.includes('=') ? '' : envText;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': 'http://127.0.0.1:5173',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error('Body terlalu besar.'));
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function extractJson(text) {
  const clean = text.replace(/```json|```/g, '').trim();
  try {
    return JSON.parse(clean);
  } catch {
    const match = clean.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    return match ? JSON.parse(match[0]) : null;
  }
}

function geminiErrorReply(errorMessage, profile = {}) {
  const name = profile.nama || 'teman FoodMate';
  const message = String(errorMessage || '').toLowerCase();

  if (message.includes('high demand') || message.includes('overloaded') || message.includes('busy')) {
    return `${name}, AI FoodMate sedang ramai dipakai, jadi jawabannya belum bisa muncul sekarang. Coba kirim pertanyaan yang sama lagi beberapa detik lagi.`;
  }

  if (message.includes('not found') || message.includes('not supported')) {
    return `${name}, model AI yang dipakai belum tersedia di akun ini. Coba ganti GEMINI_MODEL di file .env ke model Gemini lain yang tersedia.`;
  }

  return `${name}, FoodMate AI sedang belum bisa menjawab. Coba beberapa saat lagi ya.`;
}

function wantsNearbyFood(message) {
  return /terdekat|dekat|sekitar|lokasi|maps|google maps/i.test(message);
}

function wantsRecommendation(message) {
  return /rekomendasi|rekomdasi|rekomen|rekomendasikan|carikan|cari|tempat|restoran|warung|terdekat|dekat|sekitar|maps|google maps|makanan.*murah|makanan.*pedas|makanan.*sehat|di bawah|budget/i.test(message);
}

function nearbyFallbackReply(message, profile = {}, location = null) {
  const name = profile.nama || 'teman FoodMate';

  if (!location?.latitude || !location?.longitude || !wantsNearbyFood(message)) {
    return null;
  }

  const coordinate = `${location.latitude},${location.longitude}`;
  const ideas = [
    { title: 'Ayam Geprek terdekat', price: 'Rp18.000', priceRange: 'Rp15.000 - Rp28.000', rating: 4.6, distance: 'sekitar 1-3 km' },
    { title: 'Mie Ayam terdekat', price: 'Rp15.000', priceRange: 'Rp12.000 - Rp22.000', rating: 4.5, distance: 'sekitar 1-4 km' },
    { title: 'Bakso terdekat', price: 'Rp18.000', priceRange: 'Rp15.000 - Rp25.000', rating: 4.5, distance: 'sekitar 1-4 km' },
    { title: 'Nasi Padang terdekat', price: 'Rp20.000', priceRange: 'Rp18.000 - Rp35.000', rating: 4.6, distance: 'sekitar 1-5 km' },
  ];

  return ideas.map((item) => ({
    ...item,
    address: `sekitar lokasi kamu (${coordinate})`,
    reason: `${name}, Gemini sedang ramai, jadi FoodMate pakai pencarian Google Maps langsung dari lokasi kamu.`,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title} near ${coordinate}`)}`,
  }));
}

function recommendationFallbackReply(message, profile = {}, location = null) {
  const nearby = nearbyFallbackReply(message, profile, location);

  if (nearby) {
    return nearby;
  }

  const name = profile.nama || 'teman FoodMate';
  const text = message.toLowerCase();
  const wantsHealthy = /sehat|diet|sayur|protein|rendah minyak|fit/i.test(text);
  const wantsSpicy = /pedas|sambal|geprek|seblak/i.test(text);
  const wantsCheap = /murah|hemat|budget|di bawah/i.test(text);

  if (wantsHealthy) {
    return [
      {
        title: 'Chicken Salad Bowl',
        address: 'Cari restoran salad atau healthy bowl terdekat',
        price: 'Rp28.000',
        priceRange: 'Rp22.000 - Rp35.000',
        distance: location?.latitude ? 'sekitar lokasi kamu' : 'Aktifkan lokasi',
        rating: 4.7,
        reason: `${name}, ini enak dan lebih sehat karena ada protein ayam, sayuran, dan porsinya biasanya tidak terlalu berminyak.`,
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=chicken%20salad%20bowl%20terdekat',
      },
      {
        title: 'Nasi Ayam Panggang + Sayur',
        address: 'Cari ayam panggang sehat terdekat',
        price: 'Rp25.000',
        priceRange: 'Rp20.000 - Rp35.000',
        distance: location?.latitude ? 'sekitar lokasi kamu' : 'Aktifkan lokasi',
        rating: 4.6,
        reason: 'Rasanya tetap gurih, tapi lebih aman dibanding gorengan karena minyaknya biasanya lebih sedikit.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ayam%20panggang%20sehat%20terdekat',
      },
      {
        title: 'Gado-gado',
        address: 'Cari gado-gado terdekat',
        price: 'Rp18.000',
        priceRange: 'Rp15.000 - Rp25.000',
        distance: location?.latitude ? 'sekitar lokasi kamu' : 'Aktifkan lokasi',
        rating: 4.5,
        reason: 'Banyak sayur, ada protein dari telur/tahu/tempe, dan tetap enak karena bumbu kacangnya kuat.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=gado-gado%20terdekat',
      },
    ];
  }

  return [
    {
      title: wantsSpicy ? 'Ayam Geprek Sambal Ijo' : 'Mie Ayam Bakso',
      address: 'Cari tempat makan terdekat',
      price: wantsCheap ? 'Rp18.000' : 'Rp22.000',
      priceRange: wantsCheap ? 'Rp15.000 - Rp25.000' : 'Rp18.000 - Rp30.000',
      distance: location?.latitude ? 'sekitar lokasi kamu' : 'Aktifkan lokasi',
      rating: 4.6,
      reason: `${name}, pilihan ini biasanya populer karena rasanya kuat, porsinya aman, dan gampang ditemukan.`,
      mapsUrl: wantsSpicy
        ? 'https://www.google.com/maps/search/?api=1&query=ayam%20geprek%20terdekat'
        : 'https://www.google.com/maps/search/?api=1&query=mie%20ayam%20bakso%20terdekat',
    },
    {
      title: 'Nasi Padang',
      address: 'Cari nasi padang terdekat',
      price: 'Rp22.000',
      priceRange: 'Rp18.000 - Rp35.000',
      distance: location?.latitude ? 'sekitar lokasi kamu' : 'Aktifkan lokasi',
      rating: 4.7,
      reason: 'Cocok kalau mau makanan yang rasanya kaya, mengenyangkan, dan banyak pilihan lauk.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=nasi%20padang%20terdekat',
    },
  ];
}

async function askGemini(message, profile = {}, location = null) {
  const apiKey = readGeminiKey();

  if (!apiKey) {
    return {
      source: 'server',
      reply: [],
      note: 'GEMINI_API_KEY belum ditemukan di file .env.',
    };
  }

  const recommendationMode = wantsRecommendation(message);
  const prompt = recommendationMode ? `
Kamu adalah FoodMate AI, asisten rekomendasi makanan Indonesia.
Nama user adalah ${profile.nama || 'teman FoodMate'}.
${location?.latitude && location?.longitude
  ? `Lokasi user tersedia: latitude ${location.latitude}, longitude ${location.longitude}, akurasi sekitar ${location.accuracy || '-'} meter. Jika user meminta makanan terdekat, rekomendasikan tempat sekitar koordinat ini.`
  : 'Lokasi user belum tersedia. Jika user meminta makanan terdekat, minta user klik tombol Kirim lokasi dulu.'}

Balas hanya JSON valid, tanpa markdown, format:
{
  "type": "recommendation",
  "items": [
    {
      "title": "nama menu - restoran",
      "address": "Jl. Contoh No. 1, Nama Area",
      "price": "Rp18.000",
      "priceRange": "Rp15.000 - Rp25.000",
      "distance": "1.2 km",
      "rating": 4.8,
      "reason": "alasan singkat",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=nama%20restoran%20kota"
    }
  ]
}

Aturan rekomendasi:
- Maksimal 4 item.
- Untuk mapsUrl, jangan pernah pakai short link maps.app.goo.gl.
- Selalu buat URL Google Maps Search yang bisa diklik dengan format https://www.google.com/maps/search/?api=1&query=...
- Jika lokasi user tersedia, isi mapsUrl dengan pencarian sekitar koordinat, contoh: https://www.google.com/maps/search/?api=1&query=ayam%20geprek%20near%20-6.200000%2C106.816666
- Jika lokasi user tersedia, isi distance dengan perkiraan jarak dari koordinat user, misalnya 450 m, 1.2 km, atau 20 km. Jika lokasi belum tersedia, isi distance dengan "Aktifkan lokasi".
- Isi priceRange dengan rentang harga menu/restoran, misalnya "Rp12.000 - Rp25.000".
- Isi address dengan alamat atau area restoran yang paling masuk akal.
- Pada reason, boleh panggil user dengan namanya secara natural, tapi jangan berlebihan.

Pertanyaan user: ${message}
` : `
Kamu adalah Gemini yang sedang menjadi FoodMate AI di web rekomendasi makanan.
Nama user adalah ${profile.nama || 'teman FoodMate'}.
Jawab pertanyaan user secara natural dalam bahasa Indonesia, seperti AI sungguhan yang diajak ngobrol.
Jangan balas JSON. Jangan membuat format daftar restoran kecuali user memang meminta rekomendasi tempat.
Kalau user bertanya apakah makanan enak, sehat, populer, aman dimakan, atau bahan makanan masih layak makan, jawab langsung dengan penjelasan praktis.
Kalau terkait makanan lama/basi/kedaluwarsa, jelaskan tanda tidak aman seperti bau asam/busuk, lendir, jamur, perubahan warna, rasa aneh, dan sarankan jangan dimakan jika ragu.
Panggil nama user sesekali secara natural, jangan di setiap kalimat.

Pertanyaan user: ${message}
`;

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  const payload = await response.json();

  if (!response.ok) {
    const fallback = recommendationMode ? recommendationFallbackReply(message, profile, location) : null;

    if (fallback) {
      return {
        source: 'fallback',
        reply: fallback,
        note: 'Gemini sedang ramai, jadi FoodMate menampilkan rekomendasi cadangan dulu.',
      };
    }

    return {
      source: 'gemini',
      reply: geminiErrorReply(payload?.error?.message, profile),
    };
  }

  const text = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';

  if (!recommendationMode) {
    return {
      source: 'gemini',
      reply: text,
    };
  }

  const parsed = extractJson(text);

  if (parsed?.type === 'answer') {
    return {
      source: 'gemini',
      reply: parsed.message || text,
    };
  }

  if (parsed?.type === 'recommendation' && Array.isArray(parsed.items)) {
    return {
      source: 'gemini',
      reply: parsed.items,
    };
  }

  return {
    source: 'gemini',
    reply: Array.isArray(parsed)
      ? parsed
      : text,
  };
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  if (req.method === 'POST' && req.url === '/api/chat') {
    try {
      const body = await readBody(req);
      const data = JSON.parse(body || '{}');

      if (!data.message) {
        sendJson(res, 422, { message: 'Message wajib diisi.' });
        return;
      }

      sendJson(res, 200, await askGemini(data.message, data.profile || {}, data.location || null));
    } catch (error) {
      sendJson(res, 500, {
        source: 'server',
        reply: [],
        note: error.message || 'Server error.',
      });
    }
    return;
  }

  sendJson(res, 404, { message: 'Endpoint tidak ditemukan.' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`FoodMate AI API running at http://127.0.0.1:${PORT}`);
});
