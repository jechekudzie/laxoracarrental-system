<?php

declare(strict_types=1);

namespace App\Http\Controllers\Web;

use App\Enums\VehicleStatus;
use App\Http\Controllers\Controller;
use App\Models\Vehicle;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Public home page. The fleet is grouped by make and model so visitors
     * see one entry per vehicle type with its lowest daily rate.
     */
    public function __invoke(): Response
    {
        $fleet = Vehicle::query()
            ->where('status', '!=', VehicleStatus::Decommissioned)
            ->orderBy('daily_rate')
            ->get()
            ->groupBy(fn (Vehicle $vehicle): string => $vehicle->make.' '.$vehicle->model)
            ->map(fn (Collection $vehicles, string $name): array => [
                'name' => $name,
                'category' => $vehicles->first()->category?->label(),
                'seats' => $vehicles->max('seats'),
                'transmission' => $vehicles->first()->transmission?->value,
                'fuel_type' => $vehicles->first()->fuel_type?->value,
                'daily_rate' => (float) $vehicles->min('daily_rate'),
                'currency' => $vehicles->first()->currency?->value ?? 'USD',
                'km_per_day_limit' => $vehicles->first()->km_per_day_limit,
                'units' => $vehicles->count(),
            ])
            ->values();

        return Inertia::render('welcome', [
            'fleet' => $fleet,
        ]);
    }
}
