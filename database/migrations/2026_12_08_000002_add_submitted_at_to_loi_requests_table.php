<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('loi_requests', function (Blueprint $table) {
            // Exact Google Form submission time, or entry time for manual requests (Manila time).
            $table->dateTime('submitted_at')->nullable()->after('request_date');
        });

        // Manual entries were created when entered. Google rows get their exact time on the next sync.
        DB::table('loi_requests')->whereNull('google_source_key')->update(['submitted_at' => DB::raw('created_at')]);
    }

    public function down(): void
    {
        Schema::table('loi_requests', function (Blueprint $table) {
            $table->dropColumn('submitted_at');
        });
    }
};
