<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Layanan extends Model
{
    protected $table = 'layanan';

    protected $fillable = [
        'nama_layanan',
        'harga',
    ];

    public function transaksiDetail(): HasMany
    {
        return $this->hasMany(TransaksiDetail::class, 'id_layanan');
    }
}
