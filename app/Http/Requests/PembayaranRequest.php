<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PembayaranRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'id_transaksi' => ['required', 'exists:transaksi,id'],
            'metode'       => ['required', 'string', 'max:50'],
            'tanggal_bayar'=> ['required', 'date'],
            'bukti'        => ['nullable', 'file', 'image', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'id_transaksi.required'  => 'Transaksi wajib dipilih.',
            'id_transaksi.exists'    => 'Transaksi tidak ditemukan.',
            'metode.required'        => 'Metode pembayaran wajib diisi.',
            'tanggal_bayar.required' => 'Tanggal bayar wajib diisi.',
            'bukti.image'            => 'Bukti harus berupa gambar.',
            'bukti.max'              => 'Ukuran gambar maksimal 2MB.',
        ];
    }
}
