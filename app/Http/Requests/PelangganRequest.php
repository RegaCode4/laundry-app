<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PelangganRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama'   => ['required', 'string', 'max:100'],
            'no_hp'  => ['required', 'string', 'max:20'],
            'alamat' => ['required', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'nama.required'   => 'Nama pelanggan wajib diisi.',
            'no_hp.required'  => 'Nomor HP wajib diisi.',
            'alamat.required' => 'Alamat wajib diisi.',
        ];
    }
}
