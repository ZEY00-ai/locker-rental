<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class locker_types extends Model
{
    use HasFactory;
    use HasApiTokens;

    protected $table = 'locker_types';

    protected $fillable = [
        'name',
        'description',
        'size',
        'price_per_hour',
    ];
}
