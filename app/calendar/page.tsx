'use client';

import { useState } from 'react';
import Calendar, { CalendarEvent } from '../../components/Calendar';

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: '1',
      title: 'Team Meeting',
      date: new Date().toISOString().split('T')[0],
      startTime: '10:00',
      endTime: '11:00',
      description: 'Weekly team sync',
      color: 'blue',
    },
    {
      id: '2',
      title: 'Project Deadline',
      date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      startTime: '17:00',
      endTime: '18:00',
      description: 'Submit project',
      color: 'red',
    },
  ]);

  const handleAddEvent = (event: CalendarEvent) => {
    setEvents([...events, event]);
    console.log('Event added:', event);
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter((e) => e.id !== eventId));
    console.log('Event deleted:', eventId);
  };

  const handleUpdateEvent = (event: CalendarEvent) => {
    setEvents(events.map((e) => (e.id === event.id ? event : e)));
    console.log('Event updated:', event);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Calendar
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your events and schedule
          </p>
        </div>

        <Calendar
          events={events}
          onEventAdd={handleAddEvent}
          onEventDelete={handleDeleteEvent}
          onEventUpdate={handleUpdateEvent}
        />
      </div>
    </div>
  );
}
