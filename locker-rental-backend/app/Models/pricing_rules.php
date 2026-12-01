<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class pricing_rules extends Model
{
    use HasFactory;
    use HasApiTokens;

    protected $table = 'pricing_rules';

    protected $fillable = [
        'locker_type_id',
        'duration',
        'duration_unit',
        'price',
    ];
}
