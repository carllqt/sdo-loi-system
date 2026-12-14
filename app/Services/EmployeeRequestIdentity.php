<?php

namespace App\Services;

use App\Models\LoiRequest;
use Illuminate\Contracts\Cache\LockProvider;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class EmployeeRequestIdentity
{
    public function key(array $data): string
    {
        return json_encode([
            Str::lower(Str::squish($data['first_name'])),
            Str::lower(mb_substr(Str::squish($data['middle_name'] ?? ''), 0, 1)),
            Str::lower(Str::squish($data['last_name'])),
        ], JSON_THROW_ON_ERROR);
    }

    /** Name keys of all requests, optionally leaving one request out (when editing it). */
    public function existingKeys(?int $exceptId = null): array
    {
        $keys = [];
        $query = LoiRequest::query()->select(['first_name', 'middle_name', 'last_name']);
        if ($exceptId !== null) {
            $query->whereKeyNot($exceptId);
        }
        foreach ($query->cursor() as $request) {
            $keys[$this->key($request->getAttributes())] = true;
        }
        return $keys;
    }

    public function exclusively(callable $callback, string $errorField = 'sync'): mixed
    {
        // Manual entry and Sheet imports share one lock on this local installation.
        $lock = $this->fileLocks()->lock('employee-request-creation', 600);
        if (!$lock->get()) {
            throw ValidationException::withMessages([$errorField => 'Another request is being saved. Please try again shortly.']);
        }
        try {
            return DB::transaction($callback);
        } finally {
            $lock->release();
        }
    }

    /** The file cache store supports locks; typed so editors know `lock()` exists. */
    private function fileLocks(): LockProvider
    {
        /** @var LockProvider $store */
        $store = Cache::store('file')->getStore();
        return $store;
    }
}
