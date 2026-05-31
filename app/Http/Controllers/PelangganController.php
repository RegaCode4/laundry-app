<?php

namespace App\Http\Controllers;

use App\Http\Requests\PelangganRequest;
use App\Models\Pelanggan;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class PelangganController extends Controller
{
    public function index(): Response
    {
        $pelanggan = Pelanggan::latest('id')->get();

        return Inertia::render('Pelanggan/Index', [
            'pelanggan' => $pelanggan,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Pelanggan/Form');
    }

    public function store(PelangganRequest $request): RedirectResponse
    {
        Pelanggan::create($request->validated());

        return redirect()->route('pelanggan.index')
            ->with('success', 'Pelanggan berhasil ditambahkan.');
    }

    public function edit(Pelanggan $pelanggan): Response
    {
        return Inertia::render('Pelanggan/Form', [
            'pelanggan' => $pelanggan,
        ]);
    }

    public function update(PelangganRequest $request, Pelanggan $pelanggan): RedirectResponse
    {
        $pelanggan->update($request->validated());

        return redirect()->route('pelanggan.index')
            ->with('success', 'Pelanggan berhasil diperbarui.');
    }

    public function destroy(Pelanggan $pelanggan): RedirectResponse
    {
        $pelanggan->delete();

        return redirect()->route('pelanggan.index')
            ->with('success', 'Pelanggan berhasil dihapus.');
    }
}
