<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function courseList()
    {
        $courses = Course::orderBy('id')->get();

        $courses = $courses->map(function ($course) {
            return [
                'id' => $course->id,
                'name' => $course->title,
                'description' => $course->description,
                'image' => $course->image_url,
            ];
        });

        return Inertia::render('dashboard', [
            'courses' => $courses,
        ]);
    }
}
