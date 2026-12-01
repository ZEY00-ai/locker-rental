<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class locations extends Model
{
    use HasFactory;
    use HasApiTokens;

    protected $table = 'locations';

    protected $fillable = [
        'name',
        'address',
        'city',
        'state',
        'zip_code',
    ];
}
