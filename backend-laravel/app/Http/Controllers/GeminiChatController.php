<?php

namespace App\Http\Controllers;

use GuzzleHttp\Client;
use Illuminate\Http\Request;

class GeminiChatController extends Controller
{
    public function chat(Request $request)
    {
        $data = $request->validate([
            'message' => ['required', 'string', 'max:1000'],
            'profile' => ['nullable', 'array'],
        ]);

        $apiKey = env('GEMINI_API_KEY');

        if (! $apiKey) {
            return response()->json([
                'reply' => [],
                'note' => 'GEMINI_API_KEY belum ditemukan di .env.',
            ], 422);
        }

        $prompt = <<<PROMPT
Kamu adalah FoodMate AI, asisten rekomendasi makanan Indonesia.
Pahami budget, jenis makanan, selera, kesehatan, dan mood user.
Balas JSON array saja, maksimal 4 item, format:
[{"title":"nama menu - restoran","price":"Rp18.000","rating":4.8,"reason":"alasan singkat"}]

Pertanyaan user: {$data['message']}
PROMPT;

        $model = env('GEMINI_MODEL', 'gemini-1.5-flash');
        $client = new Client(['timeout' => 20]);
        $response = $client->post("https://generativelanguage.googleapis.com/v1beta/models/{$model}:generateContent", [
            'query' => ['key' => $apiKey],
            'json' => [
                'contents' => [
                    ['parts' => [['text' => $prompt]]],
                ],
            ],
        ]);

        $payload = json_decode((string) $response->getBody(), true);
        $text = $payload['candidates'][0]['content']['parts'][0]['text'] ?? '[]';
        $clean = trim(str_replace(['```json', '```'], '', $text));
        $reply = json_decode($clean, true);

        return response()->json([
            'source' => 'gemini',
            'reply' => is_array($reply) ? $reply : [[
                'title' => 'Rekomendasi FoodMate',
                'price' => '-',
                'rating' => '-',
                'reason' => $text,
            ]],
        ]);
    }
}
