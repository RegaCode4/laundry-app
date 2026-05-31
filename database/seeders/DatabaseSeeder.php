<?php

namespace Database\Seeders;

use App\Models\Layanan;
use App\Models\Pelanggan;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin user
        User::firstOrCreate(
            ['username' => 'admin'],
            [
                'name'     => 'Admin',
                'username' => 'admin',
                'email'    => null,
                'password' => Hash::make('admin123'),
                'role'     => 'admin',
            ]
        );

        // Kasir user
        User::firstOrCreate(
            ['username' => 'kasir'],
            [
                'name'     => 'Kasir',
                'username' => 'kasir',
                'email'    => null,
                'password' => Hash::make('kasir123'),
                'role'     => 'kasir',
            ]
        );

        // Layanan default
        $layanan = [
            ['nama_layanan' => 'Kiloan',          'harga' => 8000],
            ['nama_layanan' => 'Express',          'harga' => 12000],
            ['nama_layanan' => 'Satuan - Sepatu',  'harga' => 15000],
        ];
        foreach ($layanan as $l) {
            Layanan::firstOrCreate(['nama_layanan' => $l['nama_layanan']], $l);
        }

        // Sample pelanggan
        $pelanggan = [
            ['nama' => 'Budi',  'no_hp' => '08123456789', 'alamat' => 'Padang'],
            ['nama' => 'Siti',  'no_hp' => '08234567890', 'alamat' => 'Padang'],
        ];
        foreach ($pelanggan as $p) {
            Pelanggan::firstOrCreate(['no_hp' => $p['no_hp']], $p);
        }
    }
}
