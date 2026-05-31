<?php

namespace App\Http\Controllers;

use App\Http\Requests\TransaksiRequest;
use App\Models\Layanan;
use App\Models\Pelanggan;
use App\Models\Transaksi;
use App\Models\TransaksiDetail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class TransaksiController extends Controller
{
    public function index(): Response
    {
        $transaksi = Transaksi::with('pelanggan')
            ->latest('id')
            ->get()
            ->map(fn ($t) => [
                'id'        => $t->id,
                'pelanggan' => $t->pelanggan?->nama ?? '-',
                'no_hp'     => $t->pelanggan?->no_hp ?? null,
                'tanggal'   => $t->tanggal?->format('d M Y'),
                'total'     => $t->total,
                'status'    => $t->status,
            ]);

        return Inertia::render('Transaksi/Index', [
            'transaksi' => $transaksi,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Transaksi/Form', [
            'pelanggan' => Pelanggan::orderBy('nama')->get(['id', 'nama']),
            'layanan'   => Layanan::orderBy('nama_layanan')->get(['id', 'nama_layanan', 'harga']),
        ]);
    }

    public function store(TransaksiRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request) {
            $transaksi = Transaksi::create([
                'id_pelanggan' => $request->id_pelanggan,
                'tanggal'      => $request->tanggal,
                'total'        => 0,
                'status'       => 'diproses',
            ]);

            $total = 0;
            foreach ($request->items as $item) {
                $layanan  = Layanan::findOrFail($item['id_layanan']);
                $subtotal = (int) round((float) $item['berat'] * $layanan->harga);
                $total   += $subtotal;

                TransaksiDetail::create([
                    'id_transaksi' => $transaksi->id,
                    'id_layanan'   => $layanan->id,
                    'berat'        => $item['berat'],
                    'subtotal'     => $subtotal,
                ]);
            }

            $transaksi->update(['total' => $total]);
        });

        return redirect()->route('transaksi.index')
            ->with('success', 'Transaksi berhasil disimpan.');
    }

    public function show(Transaksi $transaksi): Response
    {
        $transaksi->load(['pelanggan', 'detail.layanan', 'pembayaran']);

        return Inertia::render('Transaksi/Show', [
            'transaksi' => [
                'id'        => $transaksi->id,
                'pelanggan' => $transaksi->pelanggan?->nama ?? '-',
                'no_hp'     => $transaksi->pelanggan?->no_hp ?? null,
                'tanggal'   => $transaksi->tanggal?->format('d M Y'),
                'total'     => $transaksi->total,
                'status'    => $transaksi->status,
                'detail'    => $transaksi->detail->map(fn ($d) => [
                    'id'           => $d->id,
                    'nama_layanan' => $d->layanan?->nama_layanan ?? '-',
                    'berat'        => $d->berat,
                    'subtotal'     => $d->subtotal,
                ]),
                'pembayaran' => $transaksi->pembayaran ? [
                    'metode'       => $transaksi->pembayaran->metode,
                    'tanggal_bayar'=> $transaksi->pembayaran->tanggal_bayar?->format('d M Y'),
                    'bukti'        => $transaksi->pembayaran->bukti
                        ? asset('storage/bukti/' . $transaksi->pembayaran->bukti)
                        : null,
                ] : null,
            ],
        ]);
    }

    public function updateStatus(Request $request, Transaksi $transaksi): RedirectResponse
    {
        $request->validate([
            'status' => ['required', 'in:diproses,dicuci,disetrika,selesai,diambil'],
        ]);

        $transaksi->update(['status' => $request->status]);

        return redirect()->route('transaksi.show', $transaksi->id)
            ->with('success', 'Status berhasil diperbarui.');
    }

    public function destroy(Transaksi $transaksi): RedirectResponse
    {
        $transaksi->delete();

        return redirect()->route('transaksi.index')
            ->with('success', 'Transaksi berhasil dihapus.');
    }
}
