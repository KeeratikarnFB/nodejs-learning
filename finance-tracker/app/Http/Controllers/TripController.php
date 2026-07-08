<?php

namespace App\Http\Controllers;

use App\Models\Trip;
use App\Models\CalendarEvent;
use Illuminate\Http\Request;

class TripController extends Controller
{
    public function index()
    {
        $trips = Trip::orderBy('start_date', 'desc')->get();
        return response()->json($trips);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'destination' => 'required|string|max:255',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'budget' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $trip = Trip::create($validated);

        // สร้าง calendar event อัตโนมัติสำหรับการเดินทาง
        CalendarEvent::create([
            'title' => "✈️ " . $trip->title . " → " . $trip->destination,
            'description' => $trip->notes,
            'start_date' => $trip->start_date,
            'end_date' => $trip->end_date,
            'color' => '#F59E0B',
            'event_type' => 'trip',
        ]);

        return response()->json($trip, 201);
    }

    public function update(Request $request, $id)
    {
        $trip = Trip::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'destination' => 'sometimes|string|max:255',
            'start_date' => 'sometimes|date',
            'end_date' => 'sometimes|date|after_or_equal:start_date',
            'budget' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $trip->update($validated);

        return response()->json($trip);
    }

    public function destroy($id)
    {
        $trip = Trip::findOrFail($id);

        // ลบ calendar event ที่เกี่ยวข้อง
        CalendarEvent::where('title', "✈️ " . $trip->title . " → " . $trip->destination)
            ->where('start_date', $trip->start_date)
            ->delete();

        $trip->delete();

        return response()->json(['message' => 'ลบการเดินทางสำเร็จ']);
    }
}
