<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TransaksiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'id_pelanggan'          => ['required', 'exists:pelanggan,id'],
            'tanggal'               => ['required', 'date'],
            'items'                 => ['required', 'array', 'min:1'],
            'items.*.id_layanan'    => ['required', 'exists:layanan,id'],
            'items.*.berat'         => ['required', 'numeric', 'min:0.01'],
        ];
    }

    public function messages(): array
    {
        return [
            'id_pelanggan.required'       => 'Pelanggan wajib dipilih.',
            'id_pelanggan.exists'         => 'Pelanggan tidak ditemukan.',
            'tanggal.required'            => 'Tanggal wajib diisi.',
            'items.required'              => 'Minimal satu item layanan harus ditambahkan.',
            'items.min'                   => 'Minimal satu item layanan harus ditambahkan.',
            'items.*.id_layanan.required' => 'Layanan wajib dipilih.',
            'items.*.id_layanan.exists'   => 'Layanan tidak ditemukan.',
            'items.*.berat.required'      => 'Berat wajib diisi.',
            'items.*.berat.min'           => 'Berat minimal 0.01 kg.',
        ];
    }
}
