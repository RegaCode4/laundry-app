<?php

namespace App\Http\Controllers;

use App\Models\Transaksi;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Inertia\Inertia;
use Inertia\Response;

class LaporanController extends Controller
{
    public function index(): Response
    {
        // Omzet 7 hari terakhir
        $chartData = collect(range(6, 0))->map(function ($daysAgo) {
            $date = now()->subDays($daysAgo)->toDateString();
            $omzet = Transaksi::whereDate('tanggal', $date)->sum('total');
            return [
                'tanggal' => now()->subDays($daysAgo)->format('d M'),
                'omzet'   => (int) $omzet,
            ];
        });

        return Inertia::render('Laporan/Index', [
            'chart_data' => $chartData,
        ]);
    }

    public function export(): HttpResponse
    {
        $transaksi = Transaksi::with('pelanggan')
            ->orderByDesc('tanggal')
            ->get();

        $rows = ["ID\tPelanggan\tTanggal\tTotal\tStatus"];
        foreach ($transaksi as $t) {
            $rows[] = implode("\t", [
                $t->id,
                $t->pelanggan?->nama ?? '-',
                $t->tanggal?->format('Y-m-d'),
                $t->total,
                $t->status,
            ]);
        }

        return response(implode("\n", $rows), 200, [
            'Content-Type'        => 'application/vnd.ms-excel',
            'Content-Disposition' => 'attachment; filename=laporan_laundry.xls',
        ]);
    }
}
