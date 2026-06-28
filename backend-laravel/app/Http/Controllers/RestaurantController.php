<?php

namespace App\Http\Controllers;

use App\Models\Restaurant;

class RestaurantController extends Controller
{
    public function index()
    {
        return Restaurant::with(['menus', 'reviews'])->latest()->get();
    }

    public function show(Restaurant $restaurant)
    {
        return $restaurant->load(['menus', 'reviews.user:id,nama,email']);
    }
}
