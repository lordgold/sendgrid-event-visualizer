'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { SendGridEvent, Stats, fetchEvents, fetchStats, todayUTC } from '@/lib/api';
import { StatsBar } from '@/components/StatsBar';
import { EventFeed } from '@/components/EventFeed';
import { EventDetail } from '@/components/EventDetail';

const EVENTS_POLL_MS = 3000;
const STATS_POLL_MS = 10000;

export default function Page() {
  const [events, setEvents] = useState<SendGridEvent[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [filter, setFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState<SendGridEvent | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [date] = useState(todayUTC());

  const seenKeys = useRef<Set<string>>(new Set());

  const loadEvents = useCallback(async () => {
    const incoming = await fetchEvents(filter, date);
    setEvents(prev => {
      const newOnes = incoming.filter(e => !seenKeys.current.has(e.sort_key));
      newOnes.forEach(e => seenKeys.current.add(e.sort_key));
      if (newOnes.length === 0) return prev;
      // Prepend new events, keep max 500 in memory
      return [...newOnes, ...prev].slice(0, 500);
    });
    setLastUpdated(new Date());
  }, [filter, date]);

  const loadStats = useCallback(async () => {
    const s = await fetchStats(date);
    if (s) setStats(s);
  }, [date]);

  // Initial load
  useEffect(() => {
    seenKeys.current = new Set();
    setEvents([]);
    loadEvents();
    loadStats();
  }, [filter]); // eslint-disable-line react-hooks/exhaustive-deps

  // Polling
  useEffect(() => {
    const evTimer = setInterval(loadEvents, EVENTS_POLL_MS);
    const stTimer = setInterval(loadStats, STATS_POLL_MS);
    return () => { clearInterval(evTimer); clearInterval(stTimer); };
  }, [loadEvents, loadStats]);

  const secondsAgo = lastUpdated
    ? Math.round((Date.now() - lastUpdated.getTime()) / 1000)
    : null;

  return (
    <div className="h-screen flex flex-col bg-[#0a0a0a] overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-800 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-white font-mono text-sm font-semibold tracking-wide">
            SendGrid Monitor
          </span>
          <span className="text-zinc-700 text-xs">{date}</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span className="text-green-400 uppercase tracking-widest text-[10px]">Live</span>
          {secondsAgo !== null && (
            <span className="text-zinc-600">· updated {secondsAgo}s ago</span>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 py-3 shrink-0">
        <StatsBar stats={stats} />
      </div>

      {/* Feed */}
      <div className="flex-1 px-5 pb-4 min-h-0 flex flex-col">
        <EventFeed
          events={events}
          filter={filter}
          onFilterChange={f => setFilter(f)}
          onSelectEvent={setSelectedEvent}
          selectedEvent={selectedEvent}
        />
      </div>

      {/* Detail panel */}
      <EventDetail
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
