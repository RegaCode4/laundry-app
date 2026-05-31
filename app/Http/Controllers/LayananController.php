<?php

namespace App\Http\Controllers;

use App\Http\Requests\LayananRequest;
use App\Models\Layanan;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class LayananController extends Controller
{
    public function index(): Response
    {
        $layanan = Layanan::orderBy('id')->get();

        return Inertia::render('Layanan/Index', [
            'layanan' => $layanan,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Layanan/Form');
    }

    public function store(LayananRequest $request): RedirectResponse
    {
        Layanan::create($request->validated());

        return redirect()->route('layanan.index')
            ->with('success', 'Layanan berhasil ditambahkan.');
    }

    public function edit(Layanan $layanan): Response
    {
        return Inertia::render('Layanan/Form', [
            'layanan' => $layanan,
        ]);
    }

    public function update(LayananRequest $request, Layanan $layanan): RedirectResponse
    {
        $layanan->update($request->validated());

        return redirect()->route('layanan.index')
            ->with('success', 'Layanan berhasil diperbarui.');
    }

    public function destroy(Layanan $layanan): RedirectResponse
    {
        $layanan->delete();

        return redirect()->route('layanan.index')
            ->with('success', 'Layanan berhasil dihapus.');
    }
}
