<?php

use App\Http\Controllers\TransactionController;
use App\Http\Controllers\CalendarEventController;
use App\Http\Controllers\TripController;
use Illuminate\Support\Facades\Route;

// API Routes - Transactions
Route::get('/transactions', [TransactionController::class, 'index']);
Route::post('/transactions', [TransactionController::class, 'store']);
Route::put('/transactions/{id}', [TransactionController::class, 'update']);
Route::delete('/transactions/{id}', [TransactionController::class, 'destroy']);
Route::get('/transactions/summary', [TransactionController::class, 'getSummary']);
Route::get('/charts/data', [TransactionController::class, 'getChartData']);

// API Routes - Calendar Events
Route::get('/events', [CalendarEventController::class, 'index']);
Route::post('/events', [CalendarEventController::class, 'store']);
Route::put('/events/{id}', [CalendarEventController::class, 'update']);
Route::delete('/events/{id}', [CalendarEventController::class, 'destroy']);

// API Routes - Trips
Route::get('/trips', [TripController::class, 'index']);
Route::post('/trips', [TripController::class, 'store']);
Route::put('/trips/{id}', [TripController::class, 'update']);
Route::delete('/trips/{id}', [TripController::class, 'destroy']);
