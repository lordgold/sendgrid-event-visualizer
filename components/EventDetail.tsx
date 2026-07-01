'use client';

import { SendGridEvent, formatTime } from '@/lib/api';
import { EventBadge } from './EventBadge';

interface Props {
  event: SendGridEvent | null;
  onClose: () => void;
}

export function EventDetail({ event, onClose }: Props) {
  if (!event) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Slide-in panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-zinc-950 border-l border-zinc-800 z-50 overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <EventBadge event={event} />
              <div className="text-white font-mono text-sm mt-2">{event.email}</div>
              <div className="text-zinc-500 text-xs mt-1">{formatTime(event.timestamp)}</div>
            </div>
            <button
              onClick={onClose}
              className="text-zinc-500 hover:text-white font-mono text-lg leading-none"
            >
              ✕
            </button>
          </div>

          {/* Machine warning */}
          {event.machine_likely && (
            <div className="mb-4 p-3 border border-amber-400/30 bg-amber-400/5 rounded text-amber-400 text-xs font-mono">
              ⚠ Machine {event.event_type} detected — {event.machine_reason}
            </div>
          )}

          {/* Fields */}
          <div className="space-y-3 mb-6">
            {[
              { label: 'Subject', value: event.subject },
              { label: 'Message ID', value: event.sg_message_id },
              { label: 'IP Address', value: event.ip },
              { label: 'URL', value: event.url },
              { label: 'User Agent', value: event.useragent },
            ].filter(f => f.value).map(f => (
              <div key={f.label}>
                <div className="text-zinc-600 text-xs uppercase tracking-wider mb-0.5">{f.label}</div>
                <div className="text-zinc-300 text-xs font-mono break-all">{f.value}</div>
              </div>
            ))}
          </div>

          {/* Raw JSON */}
          <div>
            <div className="text-zinc-600 text-xs uppercase tracking-wider mb-2">Raw Payload</div>
            <pre className="text-xs text-zinc-400 font-mono bg-zinc-900 border border-zinc-800 rounded p-3 overflow-x-auto whitespace-pre-wrap break-all">
              {JSON.stringify(event.raw, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </>
  );
}
