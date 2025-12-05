<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\URL;
use Inertia\Inertia; 

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Only force HTTPS in production environment
        if (app()->environment('production')) {
            URL::forceScheme('https');
        }

        Inertia::share([
            'app' => [
                'contact_email' => env('MAIL_FROM_ADDRESS', config('mail.from.address')),
                ],
        ]);
    }
}
