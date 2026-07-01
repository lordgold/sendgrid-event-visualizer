'use client';

import { SendGridEvent, formatTime } from '@/lib/api';
import { EventBadge } from './EventBadge';

const FILTERS = ['all', 'delivered', 'open', 'click', 'bounce', 'deferred', 'spam_report', 'unsubscribe', 'machine'];

interface Props {
  events: SendGridEvent[];
  filter: string;
  onFilterChange: (f: string) => void;
  onSelectEvent: (e: SendGridEvent) => void;
  selectedEvent: SendGridEvent | null;
}

export function EventFeed({ events, filter, onFilterChange, onSelectEvent, selectedEvent }: Props) {
  return (
    <div className="flex flex-col min-h-0 flex-1">
      {/* Filter bar */}
      <div className="flex gap-1 flex-wrap mb-3">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-2.5 py-1 text-xs font-mono uppercase tracking-wider rounded border transition-colors ${
              filter === f
                ? 'bg-white text-black border-white'
                : 'text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-zinc-300'
            }`}
          >
            {f === 'machine' ? '⚠ machine' : f}
          </button>
        ))}
      </div>

      {/* Table header */}
      <div className="grid grid-cols-[120px_160px_1fr_200px] gap-3 px-3 py-2 border-b border-zinc-800 text-zinc-600 text-xs uppercase tracking-wider font-mono">
        <span>Time</span>
        <span>Event</span>
        <span>Email</span>
        <span>Subject</span>
      </div>

      {/* Rows */}
      <div className="overflow-y-auto flex-1">
        {events.length === 0 ? (
          <div className="text-zinc-700 text-sm font-mono text-center py-16">
            no events yet — waiting for SendGrid...
          </div>
        ) : (
          events.map(ev => (
            <EventRow
              key={ev.sort_key}
              event={ev}
              selected={selectedEvent?.sort_key === ev.sort_key}
              onClick={() => onSelectEvent(ev)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function EventRow({ event, selected, onClick }: { event: SendGridEvent; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full grid grid-cols-[120px_160px_1fr_200px] gap-3 px-3 py-2.5 border-b border-zinc-900 text-left transition-colors hover:bg-zinc-900 ${
        selected ? 'bg-zinc-900 border-l-2 border-l-white' : ''
      }`}
    >
      <span className="text-zinc-500 text-xs font-mono tabular-nums">{formatTime(event.timestamp)}</span>
      <span><EventBadge event={event} /></span>
      <span className="text-zinc-300 text-xs font-mono truncate">{event.email}</span>
      <span className="text-zinc-600 text-xs font-mono truncate">{event.subject || '—'}</span>
    </button>
  );
}
