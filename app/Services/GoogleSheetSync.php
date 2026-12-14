<?php

namespace App\Services;

use Illuminate\Contracts\Cache\LockProvider;
use Illuminate\Support\Facades\Cache;
use Illuminate\Validation\ValidationException;
use Throwable;

class GoogleSheetSync
{
    public const LAST_RUN_KEY = 'google-sheet-sync-last-run';

    public function __construct(private GoogleSheetReader $reader, private GoogleSheetRequestImporter $importer) {}

    public function run(): array
    {
        // Serialize browser, scheduled and seeder syncs on this local installation.
        $lock = $this->fileLocks()->lock('google-sheet-sync-'.hash('sha256', (string) config('google-sheets.spreadsheet_id')), 600);
        if (!$lock->get()) {
            throw ValidationException::withMessages(['sync' => 'Another Google Sheet sync is running. Try again after it finishes.']);
        }

        try {
            $result = $this->importer->import($this->reader->rows());
            $this->remember(['result' => $result, 'error' => null]);
            return $result;
        } catch (ValidationException $exception) {
            $this->remember(['result' => null, 'error' => collect($exception->errors())->flatten()->first()]);
            throw $exception;
        } catch (Throwable $exception) {
            $this->remember(['result' => null, 'error' => 'The sync failed unexpectedly. Check storage/logs/laravel.log.']);
            throw $exception;
        } finally {
            $lock->release();
        }
    }

    /** Last automatic or manual sync, for display on the Requested page. */
    public function lastRun(): ?array
    {
        return Cache::store('file')->get(self::LAST_RUN_KEY);
    }

    private function remember(array $run): void
    {
        Cache::store('file')->forever(self::LAST_RUN_KEY, [...$run, 'at' => now()->toIso8601String()]);
    }

    /** The file cache store supports locks; typed so editors know `lock()` exists. */
    private function fileLocks(): LockProvider
    {
        /** @var LockProvider $store */
        $store = Cache::store('file')->getStore();
        return $store;
    }
}
