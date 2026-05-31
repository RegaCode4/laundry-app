<?php

namespace App\Http\Controllers;

use App\Models\Pelanggan;
use App\Models\Transaksi;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PortalController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Portal/Index');
    }

    public function cari(Request $request): Response
    {
        $request->validate([
            'phone' => ['required', 'string'],
        ]);

        $inputDigits = preg_replace('/\D/', '', $request->phone);
        $pelanggan   = null;

        if (!empty($inputDigits)) {
            // Coba cocokkan nomor lengkap dulu
            $semua = Pelanggan::all();
            foreach ($semua as $p) {
                $rowDigits = preg_replace('/\D/', '', $p->no_hp);
                if ($rowDigits === $inputDigits) {
                    $pelanggan = $p;
                    break;
                }
            }

            // Fallback: 4 digit terakhir
            if (!$pelanggan && strlen($inputDigits) >= 4) {
                $last = substr($inputDigits, -4);
                foreach ($semua as $p) {
                    $rowDigits = preg_replace('/\D/', '', $p->no_hp);
                    if (substr($rowDigits, -4) === $last) {
                        $pelanggan = $p;
                        break;
                    }
                }
            }
        }

        $transaksi = [];
        if ($pelanggan) {
            $transaksi = Transaksi::where('id_pelanggan', $pelanggan->id)
                ->latest('id')
                ->get()
                ->map(fn ($t) => [
                    'id'      => $t->id,
                    'tanggal' => $t->tanggal?->format('d M Y'),
                    'total'   => $t->total,
                    'status'  => $t->status,
                ]);
        }

        return Inertia::render('Portal/Index', [
            'phone'     => $request->phone,
            'pelanggan' => $pelanggan ? [
                'nama'   => $pelanggan->nama,
                'no_hp'  => $pelanggan->no_hp,
                'alamat' => $pelanggan->alamat,
            ] : null,
            'transaksi' => $transaksi,
        ]);
    }

    public function detail(int $id): Response
    {
        $transaksi = Transaksi::with(['pelanggan', 'detail.layanan'])
            ->findOrFail($id);

        return Inertia::render('Portal/Detail', [
            'transaksi' => [
                'id'        => $transaksi->id,
                'pelanggan' => $transaksi->pelanggan?->nama ?? '-',
                'tanggal'   => $transaksi->tanggal?->format('d M Y'),
                'total'     => $transaksi->total,
                'status'    => $transaksi->status,
                'detail'    => $transaksi->detail->map(fn ($d) => [
                    'nama_layanan' => $d->layanan?->nama_layanan ?? '-',
                    'berat'        => $d->berat,
                    'subtotal'     => $d->subtotal,
                ]),
            ],
        ]);
    }
}
