<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class maintenance_records extends Model
{
    use HasFactory;
    use HasApiTokens;
    
    protected $table = 'maintenance_records';

    protected $fillable = [
        'locker_id',
        'requested_by_id',
        'description',
        'start_time',
        'end_time',
        'status',
    ];
}
