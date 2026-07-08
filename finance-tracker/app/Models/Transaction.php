<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    protected $fillable = [
        'type',
        'title',
        'amount',
        'description',
        'date',
        'category',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'date' => 'date',
    ];

    public function calendarEvent()
    {
        return $this->hasOne(CalendarEvent::class);
    }
}
