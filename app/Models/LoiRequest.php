<?php

namespace App\Models;

use Database\Factories\LoiRequestFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * Attribute types for editors and static analysis (the casts below apply them at runtime).
 *
 * @property int $id
 * @property string $first_name
 * @property string $middle_name
 * @property string $last_name
 * @property string $gender
 * @property string $position
 * @property string $school
 * @property string $email
 * @property string $status
 * @property Carbon $request_date
 * @property Carbon|null $submitted_at
 * @property Carbon|null $processed_email_sent_at
 * @property string|null $google_source_key
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class LoiRequest extends Model
{
    /** @use HasFactory<LoiRequestFactory> */
    use HasFactory;

    protected $fillable = [
        'first_name',
        'middle_name',
        'last_name',
        'gender',
        'position',
        'school',
        'email',
        'status',
        'request_date',
        'submitted_at',
        'google_source_key',
    ];

    protected $hidden = ['google_source_key'];

    protected function casts(): array
    {
        return [
            // Plain calendar date in JSON (no time zone shift in the browser).
            'request_date' => 'date:Y-m-d',
            'submitted_at' => 'datetime',
            'processed_email_sent_at' => 'datetime',
        ];
    }
}
