<?php

namespace App\Http\Controllers;

use App\Models\CalendarEvent;
use Illuminate\Http\Request;

class CalendarEventController extends Controller
{
    public function index(Request $request)
    {
        $query = CalendarEvent::with('transaction');

        if ($request->filled('start')) {
            $query->where('start_date', '>=', $request->start);
        }

        if ($request->filled('end')) {
            $query->where('start_date', '<=', $request->end);
        }

        $events = $query->orderBy('start_date')->get();

        $formatted = $events->map(function ($event) {
            return [
                'id' => $event->id,
                'title' => $event->title,
                'description' => $event->description,
                'start' => $event->start_date->format('Y-m-d'),
                'end' => $event->end_date ? $event->end_date->format('Y-m-d') : null,
                'color' => $event->color,
                'event_type' => $event->event_type,
                'transaction' => $event->transaction,
            ];
        });

        return response()->json($formatted);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date',
            'color' => 'nullable|string|max:7',
            'transaction_id' => 'nullable|exists:transactions,id',
            'event_type' => 'nullable|in:general,income,expense,trip',
        ]);

        $event = CalendarEvent::create($validated);

        return response()->json([
            'id' => $event->id,
            'title' => $event->title,
            'description' => $event->description,
            'start' => $event->start_date->format('Y-m-d'),
            'end' => $event->end_date ? $event->end_date->format('Y-m-d') : null,
            'color' => $event->color,
            'event_type' => $event->event_type,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $event = CalendarEvent::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'sometimes|date',
            'end_date' => 'nullable|date',
            'color' => 'nullable|string|max:7',
            'event_type' => 'nullable|in:general,income,expense,trip',
        ]);

        $event->update($validated);

        return response()->json([
            'id' => $event->id,
            'title' => $event->title,
            'description' => $event->description,
            'start' => $event->start_date->format('Y-m-d'),
            'end' => $event->end_date ? $event->end_date->format('Y-m-d') : null,
            'color' => $event->color,
            'event_type' => $event->event_type,
        ]);
    }

    public function destroy($id)
    {
        $event = CalendarEvent::findOrFail($id);
        $event->delete();

        return response()->json(['message' => 'ลบกิจกรรมสำเร็จ']);
    }
}
