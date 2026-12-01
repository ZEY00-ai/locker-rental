<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class payments extends Model
{
    protected $table = 'payments';

    protected $fillable = [
        'rental_id',
        'payment_method',
        'transaction_id',
        'amount',
        'paid_at',
    ];
}
