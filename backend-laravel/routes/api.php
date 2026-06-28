<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\GeminiChatController;
use App\Http\Controllers\RestaurantController;
use App\Http\Controllers\ReviewController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/restaurants', [RestaurantController::class, 'index']);
Route::get('/restaurants/{restaurant}', [RestaurantController::class, 'show']);
Route::post('/restaurants/{restaurant}/reviews', [ReviewController::class, 'store']);

Route::post('/chat', [GeminiChatController::class, 'chat']);
