<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class actual_return_time extends Model
{
    use HasFactory;
    use HasApiTokens;

    protected $table = 'actual_return_time';

    protected $fillable = [
        'rental_id',
        'actual_return_time',
    ];
}
