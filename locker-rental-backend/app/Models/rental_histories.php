<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class rental_histories extends Model
{
    use HasFactory;
    use HasApiTokens;

    protected $table = 'rental_histories';

    protected $fillable = [
        'rental_id',
        'user_id',
        'locker_id',
        'action',
        'description',
    ];
}
