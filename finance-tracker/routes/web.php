<?php

use Illuminate\Support\Facades\Route;

// Pages
Route::get('/', fn() => view('dashboard'));
Route::get('/calendar', fn() => view('calendar'));
Route::get('/charts', fn() => view('charts'));
Route::get('/calculator', fn() => view('calculator'));
Route::get('/trips', fn() => view('trips'));
