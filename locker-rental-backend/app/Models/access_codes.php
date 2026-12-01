<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class access_codes extends Model
{
    use HasFactory;
    use HasApiTokens;

    protected $table = 'access_codes';

    protected $fillable = [
        'code',
        'locker_id',
        'rental_id',
        'expires_at',
    ];
}
