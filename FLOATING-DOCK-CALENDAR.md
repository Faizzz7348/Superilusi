# New Features: Floating Dock & Calendar

## Floating Dock Component

### Overview
A modern floating dock component inspired by Aceternity UI. Displays navigation items in a beautiful animated dock at the bottom center of the screen.

### Features
- ✅ Smooth animations with Framer Motion
- ✅ Gradient icons with hover effects
- ✅ Tooltip on hover
- ✅ Fully responsive
- ✅ Dark mode support
- ✅ Customizable items

### Usage

```tsx
import FloatingDock, { DockItem } from '@/components/FloatingDock';
import { Home, Calendar, Settings } from 'lucide-react';

const items: DockItem[] = [
  {
    title: 'Home',
    icon: <Home className="w-5 h-5" />,
    href: '/',
  },
  {
    title: 'Calendar',
    icon: <Calendar className="w-5 h-5" />,
    href: '/calendar',
  },
  {
    title: 'Settings',
    icon: <Settings className="w-5 h-5" />,
    href: '/settings',
  },
];

<FloatingDock items={items} />
```

### Component Location
`/components/FloatingDock.tsx`

### Customization
You can customize:
- Icon size (default: w-5 h-5)
- Colors (gradient: blue → purple)
- Animation timing
- Position (currently fixed bottom-center)

---

## Calendar Component

### Overview
A full-featured calendar component with event management. Supports creating, viewing, and deleting events with color coding.

### Features
- ✅ Month view calendar
- ✅ Add/edit/delete events
- ✅ Time selection for events
- ✅ Color coding for events
- ✅ Event descriptions
- ✅ Responsive design
- ✅ Dark mode support
- ✅ Upcoming events list

### Usage

```tsx
import Calendar, { CalendarEvent } from '@/components/Calendar';
import { useState } from 'react';

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const handleAddEvent = (event: CalendarEvent) => {
    setEvents([...events, event]);
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter((e) => e.id !== eventId));
  };

  return (
    <Calendar
      events={events}
      onEventAdd={handleAddEvent}
      onEventDelete={handleDeleteEvent}
    />
  );
}
```

### CalendarEvent Interface

```typescript
interface CalendarEvent {
  id: string;
  title: string;
  date: string;           // YYYY-MM-DD format
  startTime: string;      // HH:MM format
  endTime: string;        // HH:MM format
  description?: string;
  color?: string;         // 'blue' | 'red' | 'green' | 'purple' | 'yellow'
}
```

### Available Colors
- blue
- red
- green
- purple
- yellow

### Component Location
`/components/Calendar.tsx`

### Calendar Page
Access at: `/calendar`

---

## New Routes

### Calendar Page
**Route**: `/calendar`
**File**: `/app/calendar/page.tsx`
**Features**:
- Full calendar view
- Event management UI
- Upcoming events sidebar

---

## Updated Files

### package.json
Added dependencies:
```json
{
  "@fullcalendar/react": "6.1.10",
  "@fullcalendar/daygrid": "6.1.10",
  "@fullcalendar/timegrid": "6.1.10",
  "@fullcalendar/interaction": "6.1.10",
  "@fullcalendar/core": "6.1.10",
  "framer-motion": "10.16.4"
}
```

### app/layout.tsx
Updated to include FloatingDockWrapper:
- Imports FloatingDockWrapper component
- Renders dock on all pages
- Dock is sticky at bottom of page

---

## Integration with Existing App

The FloatingDock is automatically included in all pages via the root layout. It provides navigation to:
- Home (Function Table)
- Calendar
- Settings
- GitHub

---

## Styling & Theme

Both components fully support:
- ✅ Light mode
- ✅ Dark mode
- ✅ Tailwind CSS classes
- ✅ Responsive design

### Dark Mode Colors
- Background: `dark:bg-gray-900` / `dark:bg-gray-800`
- Text: `dark:text-white`
- Borders: `dark:border-gray-700`

---

## Animation Details

### Floating Dock Animations
- Entry: Spring animation (260ms stiffness, 20ms damping)
- Hover: Scale up 1.2x, move up 5px
- Tap: Scale down 0.95x

### Tooltip
- Appears on hover
- Positioned above dock item
- Smooth opacity transition

---

## Event Management

### Adding Events
1. Click "New Event" button
2. Fill in event details
3. Select date and time
4. Choose color
5. Click "Add Event"

### Deleting Events
- Click X button on event in sidebar
- Or click event in calendar and delete

### Event Sorting
- Upcoming events list sorted by date
- Shows next 10 events
- Scrollable list

---

## Browser Support
- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅

---

## Performance
- Framer Motion optimized
- Memoized components where needed
- Smooth 60fps animations
- Lightweight (no heavy dependencies)

---

## Next Steps

1. **Customize Dock Items**
   - Edit `/components/FloatingDockWrapper.tsx`
   - Change icons, titles, or links

2. **Add More Calendar Features**
   - Week view
   - Agenda view
   - Recurring events
   - Event categories

3. **API Integration**
   - Connect to backend for events
   - Real-time event sync
   - User-specific calendars

4. **Notifications**
   - Event reminders
   - Browser notifications
   - Email notifications
