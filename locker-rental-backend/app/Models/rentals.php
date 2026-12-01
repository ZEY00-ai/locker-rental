<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class rentals extends Model
{
    use HasFactory;
    use HasApiTokens;

    protected $table = 'rentals';

    protected $fillable = [
        'user_id',
        'locker_id',
        'start_time',
        'end_time',
        'actual_return_time',
        'total_price',
        'late_fee',
        'status',
    ];
}
