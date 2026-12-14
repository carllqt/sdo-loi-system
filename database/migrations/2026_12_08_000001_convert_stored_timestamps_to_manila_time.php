<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * The app previously ran in UTC and stored UTC wall-clock times.
 * It now runs in Asia/Manila (UTC+8), so shift existing values by 8 hours.
 */
return new class extends Migration
{
    private array $columns = [
        'loi_requests' => ['created_at', 'updated_at', 'processed_email_sent_at'],
        'users' => ['created_at', 'updated_at', 'email_verified_at'],
        'schools' => ['created_at', 'updated_at'],
        'positions' => ['created_at', 'updated_at'],
        'password_reset_tokens' => ['created_at'],
    ];

    public function up(): void
    {
        $this->shift(8);
    }

    public function down(): void
    {
        $this->shift(-8);
    }

    private function shift(int $hours): void
    {
        // Only existing MySQL/MariaDB data needs shifting (tests use a fresh, empty SQLite database).
        if (!in_array(DB::getDriverName(), ['mysql', 'mariadb'], true)) {
            return;
        }
        foreach ($this->columns as $table => $columns) {
            if (!Schema::hasTable($table)) {
                continue;
            }
            foreach ($columns as $column) {
                if (Schema::hasColumn($table, $column)) {
                    DB::table($table)->whereNotNull($column)->update([
                        $column => DB::raw("DATE_ADD(`{$column}`, INTERVAL {$hours} HOUR)"),
                    ]);
                }
            }
        }
    }
};
