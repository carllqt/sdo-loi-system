<?php

use App\Services\GoogleSheetSync;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Validation\ValidationException;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('loi:sync-google', function (GoogleSheetSync $sync) {
    try {
        $result = $sync->run();
    } catch (ValidationException $exception) {
        $this->error(collect($exception->errors())->flatten()->first());
        return 1;
    }
    $this->info("{$result['imported']} added, {$result['skipped']} skipped, {$result['invalid']} need correction.");
    foreach ($result['issues'] as $issue) {
        $this->warn($issue);
    }
    return 0;
})->purpose('Import new Google Form responses from the configured Sheet');
