<?php

namespace App\Http\Controllers;

use App\Models\Pelanggan;
use App\Models\Transaksi;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $totalPelanggan = Pelanggan::count();
        $totalTransaksi = Transaksi::count();

        $omzetHariIni = Transaksi::whereDate('tanggal', today())
            ->where('status', 'selesai')
            ->sum('total');

        $transaksiTerakhir = Transaksi::with('pelanggan')
            ->latest('id')
            ->limit(5)
            ->get()
            ->map(fn ($t) => [
                'id'         => $t->id,
                'pelanggan'  => $t->pelanggan?->nama ?? '-',
                'tanggal'    => $t->tanggal?->format('d M Y'),
                'total'      => $t->total,
                'status'     => $t->status,
            ]);

        return Inertia::render('Dashboard', [
            'stats' => [
                'total_pelanggan' => $totalPelanggan,
                'total_transaksi' => $totalTransaksi,
                'omzet_hari_ini'  => $omzetHariIni,
            ],
            'transaksi_terakhir' => $transaksiTerakhir,
        ]);
    }
}
