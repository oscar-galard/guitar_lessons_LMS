<?php

namespace App\Http\Controllers;

use App\Models\Plan;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $plans = Plan::all();
        return Inertia::render('welcome', [
            'plans' => $plans,
        ]);
    }
}
