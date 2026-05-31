<?php

namespace App\Http\Controllers;

use App\Http\Requests\PembayaranRequest;
use App\Models\Pembayaran;
use App\Models\Transaksi;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PembayaranController extends Controller
{
    public function index(): Response
    {
        $pembayaran = Pembayaran::with('transaksi.pelanggan')
            ->latest('id')
            ->get()
            ->map(fn ($p) => [
                'id'            => $p->id,
                'id_transaksi'  => $p->id_transaksi,
                'pelanggan'     => $p->transaksi?->pelanggan?->nama ?? '-',
                'total'         => $p->transaksi?->total ?? 0,
                'metode'        => $p->metode,
                'tanggal_bayar' => $p->tanggal_bayar?->format('d M Y'),
                'bukti'         => $p->bukti ? asset('storage/bukti/' . $p->bukti) : null,
            ]);

        return Inertia::render('Pembayaran/Index', [
            'pembayaran' => $pembayaran,
        ]);
    }

    public function create(): Response
    {
        // Hanya transaksi yang belum punya pembayaran
        $transaksi = Transaksi::with('pelanggan')
            ->whereDoesntHave('pembayaran')
            ->latest('id')
            ->get()
            ->map(fn ($t) => [
                'id'        => $t->id,
                'label'     => "#$t->id — " . ($t->pelanggan?->nama ?? '-') . " (Rp " . number_format($t->total, 0, ',', '.') . ")",
                'total'     => $t->total,
            ]);

        return Inertia::render('Pembayaran/Form', [
            'transaksi' => $transaksi,
        ]);
    }

    public function store(PembayaranRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('bukti')) {
            $filename = time() . '_' . $request->file('bukti')->getClientOriginalName();
            $request->file('bukti')->storeAs('bukti', $filename, 'public');
            $data['bukti'] = $filename;
        }

        Pembayaran::create($data);

        return redirect()->route('pembayaran.index')
            ->with('success', 'Pembayaran berhasil dicatat.');
    }
}
