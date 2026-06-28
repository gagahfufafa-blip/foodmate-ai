<?php

namespace Database\Seeders;

use App\Models\Restaurant;
use Illuminate\Database\Seeder;

class FoodMateSeeder extends Seeder
{
    public function run(): void
    {
        $restaurants = [
            [
                'nama' => 'Ayam Hijau Sambal Matah',
                'alamat' => 'Jl. Sudirman No. 14, Jakarta',
                'rating' => 4.8,
                'maps_link' => 'https://maps.google.com/?q=Jl.+Sudirman+Jakarta',
                'image' => 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1200&q=80',
                'menus' => [
                    ['nama_menu' => 'Ayam Geprek Sambal Ijo', 'harga' => 18000, 'kategori' => 'Ayam'],
                    ['nama_menu' => 'Ayam Bakar Madu', 'harga' => 24000, 'kategori' => 'Ayam'],
                    ['nama_menu' => 'Ayam Geprek Level 5', 'harga' => 19000, 'kategori' => 'Pedas'],
                ],
            ],
            [
                'nama' => 'Mie Ayam Pak Raka',
                'alamat' => 'Jl. Melati No. 8, Bandung',
                'rating' => 4.7,
                'maps_link' => 'https://maps.google.com/?q=Jl.+Melati+Bandung',
                'image' => 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=1200&q=80',
                'menus' => [
                    ['nama_menu' => 'Mie Ayam Original', 'harga' => 15000, 'kategori' => 'Mie'],
                    ['nama_menu' => 'Mie Yamin Pedas', 'harga' => 17000, 'kategori' => 'Pedas'],
                    ['nama_menu' => 'Bakso Urat', 'harga' => 20000, 'kategori' => 'Mie'],
                ],
            ],
        ];

        foreach ($restaurants as $item) {
            $menus = $item['menus'];
            unset($item['menus']);
            $restaurant = Restaurant::create($item);
            $restaurant->menus()->createMany($menus);
        }
    }
}
