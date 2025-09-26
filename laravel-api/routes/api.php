<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ListingController;

// Laravel API routes for listings
Route::get('/laravel/listings', [ListingController::class, 'index']);
Route::get('/laravel/listings/{id}', [ListingController::class, 'show']);
Route::post('/laravel/listings', [ListingController::class, 'store']);
Route::put('/laravel/listings/{id}', [ListingController::class, 'update']);
Route::delete('/laravel/listings/{id}', [ListingController::class, 'destroy']);
