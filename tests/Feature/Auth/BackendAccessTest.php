<?php

namespace Tests\Feature\Auth;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class BackendAccessTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        foreach (UserRole::cases() as $role) {
            Role::findOrCreate($role->value, 'web');
        }
    }

    public function test_customer_only_users_cannot_log_in_to_the_backend(): void
    {
        $customer = User::factory()->create();

        $this->assertTrue($customer->hasRole(UserRole::Customer->value));

        $response = $this->post(route('login.store'), [
            'email' => $customer->email,
            'password' => 'password',
        ]);

        $response->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_staff_users_can_log_in_to_the_backend(): void
    {
        $staff = User::factory()->create();
        $staff->assignRole(UserRole::BookingAgent->value);

        $response = $this->post(route('login.store'), [
            'email' => $staff->email,
            'password' => 'password',
        ]);

        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertAuthenticatedAs($staff);
    }

    public function test_staff_users_cannot_log_in_with_a_wrong_password(): void
    {
        $staff = User::factory()->create();
        $staff->assignRole(UserRole::SuperAdmin->value);

        $this->post(route('login.store'), [
            'email' => $staff->email,
            'password' => 'wrong-password',
        ])->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_customer_only_session_is_signed_out_of_the_backend(): void
    {
        $customer = User::factory()->create();

        $response = $this->actingAs($customer)->get(route('dashboard'));

        $response->assertRedirect(route('login'));
        $this->assertGuest();
    }

    public function test_customer_only_session_cannot_reach_settings(): void
    {
        $customer = User::factory()->create();

        $this->actingAs($customer)
            ->get(route('profile.edit'))
            ->assertRedirect(route('login'));
    }

    public function test_staff_session_can_reach_the_dashboard(): void
    {
        $staff = User::factory()->create();
        $staff->assignRole(UserRole::Finance->value);

        $this->actingAs($staff)->get(route('dashboard'))->assertOk();
    }

    public function test_customers_can_still_log_in_through_the_mobile_api(): void
    {
        $customer = User::factory()->create();

        $this->postJson('/api/v1/auth/login', [
            'email' => $customer->email,
            'password' => 'password',
            'device_name' => 'mobile',
        ])->assertOk()->assertJsonStructure(['token']);
    }
}
