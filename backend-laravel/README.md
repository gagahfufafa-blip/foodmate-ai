# FoodMate AI Laravel Backend

Folder ini berisi source backend Laravel yang bisa dipindahkan ke project Laravel ketika Composer/PHP tersedia.

## Variabel `.env`

Jika file `.env` kamu hanya berisi API key mentah tanpa nama variabel, ubah menjadi:

```env
GEMINI_API_KEY=isi_api_key_kamu
GEMINI_MODEL=gemini-1.5-flash
DB_DATABASE=foodmate_ai
DB_USERNAME=root
DB_PASSWORD=
```

## Endpoint

- `POST /api/register`
- `POST /api/login`
- `GET /api/restaurants`
- `GET /api/restaurants/{restaurant}`
- `POST /api/restaurants/{restaurant}/reviews`
- `POST /api/chat`

Install package yang dibutuhkan di Laravel:

```bash
composer require guzzlehttp/guzzle
```
