<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LayananController;
use App\Http\Controllers\LaporanController;
use App\Http\Controllers\PelangganController;
use App\Http\Controllers\PembayaranController;
use App\Http\Controllers\PortalController;
use App\Http\Controllers\TransaksiController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public routes (landing page & portal pelanggan)
|--------------------------------------------------------------------------
*/
Route::get('/', fn () => Inertia::render('Landing/Index'))->name('home');
Route::get('/portal', [PortalController::class, 'index'])->name('portal.index');
Route::post('/portal/cari', [PortalController::class, 'cari'])->name('portal.cari');
Route::get('/portal/transaksi/{id}', [PortalController::class, 'detail'])->name('portal.detail');

/*
|--------------------------------------------------------------------------
| Authenticated routes (admin panel)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth'])->group(function () {

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Pelanggan
    Route::resource('pelanggan', PelangganController::class)
        ->except(['show']);

    // Layanan
    Route::resource('layanan', LayananController::class)
        ->except(['show']);

    // Transaksi
    Route::resource('transaksi', TransaksiController::class)
        ->except(['edit', 'update']);
    Route::patch('/transaksi/{transaksi}/status', [TransaksiController::class, 'updateStatus'])
        ->name('transaksi.update-status');

    // Pembayaran
    Route::resource('pembayaran', PembayaranController::class)
        ->only(['index', 'create', 'store']);

    // Laporan
    Route::get('/laporan', [LaporanController::class, 'index'])->name('laporan.index');
    Route::get('/laporan/export', [LaporanController::class, 'export'])->name('laporan.export');

    // Users (admin only — gate check inside controller)
    Route::resource('users', UserController::class)
        ->except(['show']);
});

require __DIR__ . '/auth.php';
