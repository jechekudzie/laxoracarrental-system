<?php

namespace Tests\Feature;

use App\Enums\VehicleStatus;
use App\Models\Vehicle;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class HomePageTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_renders_without_any_vehicles(): void
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->has('fleet', 0));
    }

    public function test_fleet_is_grouped_by_model_with_the_lowest_daily_rate(): void
    {
        Vehicle::factory()->create(['make' => 'Toyota', 'model' => 'Fortuner', 'seats' => 7, 'daily_rate' => 100]);
        Vehicle::factory()->create(['make' => 'Toyota', 'model' => 'Fortuner', 'seats' => 7, 'daily_rate' => 95]);
        Vehicle::factory()->create(['make' => 'Honda', 'model' => 'Fit', 'seats' => 5, 'daily_rate' => 40]);

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('fleet', 2)
                ->where('fleet.0.name', 'Honda Fit')
                ->where('fleet.0.daily_rate', 40)
                ->where('fleet.1.name', 'Toyota Fortuner')
                ->where('fleet.1.daily_rate', 95)
                ->where('fleet.1.units', 2)
                ->where('fleet.1.seats', 7));
    }

    public function test_decommissioned_vehicles_are_not_listed(): void
    {
        Vehicle::factory()->create(['make' => 'Toyota', 'model' => 'Coaster', 'status' => VehicleStatus::Decommissioned]);

        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page->has('fleet', 0));
    }

    public function test_home_page_does_not_expose_private_vehicle_details(): void
    {
        Vehicle::factory()->create(['make' => 'Toyota', 'model' => 'Hilux']);

        $this->get(route('home'))
            ->assertInertia(fn (Assert $page) => $page
                ->missing('fleet.0.reg_plate')
                ->missing('fleet.0.vin'));
    }
}
