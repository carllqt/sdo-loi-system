<?php

namespace App\Http\Controllers;

use App\Models\LoiRequest;
use App\Models\Position;
use App\Models\Schools;
use App\Services\GoogleSheetSync;
use App\Services\EmployeeRequestIdentity;
use Closure;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RequestedController extends Controller
{
    public function index(Request $request, GoogleSheetSync $sync): Response
    {
        return Inertia::render('Requested/Index', [
            'requests' => LoiRequest::query()
                ->where('status', 'Pending')
                ->orderByDesc('id')
                ->paginate(10)
                ->withQueryString(),
            'positions' => Position::orderBy('id')->get(['id', 'name']),
            'schools' => Schools::orderBy('name')->get(['id', 'name']),
            'syncResult' => $request->session()->get('google_sync_result'),
            'lastSync' => fn () => $sync->lastRun(),
        ]);
    }

    public function store(Request $request, EmployeeRequestIdentity $identity): RedirectResponse
    {
        $data = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'middle_name' => ['nullable', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'gender' => ['required', 'in:Male,Female'],
            'position' => ['required', 'string', 'max:255', 'exists:positions,name'],
            'school' => ['required', 'string', 'max:255', 'exists:schools,name'],
            'email' => ['nullable', 'email', 'max:255'],
            'request_date' => ['required', 'date_format:Y-m-d'],
        ]);
        $identity->exclusively(function () use ($identity, $data) {
            if (isset($identity->existingKeys()[$identity->key($data)])) {
                throw ValidationException::withMessages(['first_name' => 'This employee already has a request. Each employee can apply only once.']);
            }
            LoiRequest::create([
                ...$data,
                'middle_name' => $data['middle_name'] ?? '',
                'email' => $data['email'] ?? '',
                'status' => 'Pending',
                'submitted_at' => now(),
            ]);
        }, 'first_name');

        return to_route('requests.requested');
    }

    public function update(Request $request, LoiRequest $loiRequest, EmployeeRequestIdentity $identity): RedirectResponse
    {
        if ($loiRequest->status !== 'Pending') {
            throw ValidationException::withMessages(['request' => 'Only requests still in Requested can be edited. Refresh the page.']);
        }

        // A value already on the request may stay as is (older Google Form answers),
        // but a changed school or position must come from the directory.
        $directory = fn (string $table, string $field) => function (string $attribute, mixed $value, Closure $fail) use ($loiRequest, $table, $field) {
            if ($value !== $loiRequest->{$field} && !DB::table($table)->where('name', $value)->exists()) {
                $fail("Choose a {$field} from the list.");
            }
        };
        $data = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'middle_name' => ['nullable', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'gender' => ['required', 'in:Male,Female'],
            'position' => ['required', 'string', 'max:255', $directory('positions', 'position')],
            'school' => ['required', 'string', 'max:255', $directory('schools', 'school')],
            'email' => ['nullable', 'email', 'max:255'],
            'request_date' => ['required', 'date_format:Y-m-d'],
        ]);

        $identity->exclusively(function () use ($identity, $data, $loiRequest) {
            if (isset($identity->existingKeys($loiRequest->id)[$identity->key($data)])) {
                throw ValidationException::withMessages(['first_name' => 'Another request already uses this name. Each employee can apply only once.']);
            }
            // Status, Google source and submission time are not editable.
            $loiRequest->update([
                ...$data,
                'middle_name' => $data['middle_name'] ?? '',
                'email' => $data['email'] ?? '',
            ]);
        }, 'first_name');

        return back();
    }

    public function syncGoogleSheet(GoogleSheetSync $sync): RedirectResponse
    {
        return to_route('requests.requested')->with('google_sync_result', $sync->run());
    }

    public function moveToProcessing(LoiRequest $loiRequest): RedirectResponse
    {
        $updated = LoiRequest::query()
            ->whereKey($loiRequest->getKey())
            ->where('status', 'Pending')
            ->update(['status' => 'Processing']);

        if (!$updated) {
            return back()->withErrors([
                'request' => 'Only pending requests can be moved to processing.',
            ]);
        }

        return back();
    }
}
