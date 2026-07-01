export interface SendGridEvent {
  date: string;
  sort_key: string;
  sg_message_id: string;
  timestamp: number;
  event_type: string;
  email: string;
  subject: string;
  machine_likely: boolean;
  machine_reason: string;
  ip: string;
  useragent: string;
  url: string;
  raw: Record<string, unknown>;
}

export interface Stats {
  total: number;
  delivered: number;
  open: number;
  click: number;
  bounce: number;
  deferred: number;
  spam_report: number;
  unsubscribe: number;
  machine: number;
  other: number;
}

export async function fetchEvents(filter = 'all', date?: string): Promise<SendGridEvent[]> {
  const params = new URLSearchParams({ filter, limit: '300' });
  if (date) params.set('date', date);
  const res = await fetch(`/api/events?${params}`);
  if (!res.ok) return [];
  const data = await res.json();
  return data.events ?? [];
}

export async function fetchStats(date?: string): Promise<Stats | null> {
  const params = new URLSearchParams();
  if (date) params.set('date', date);
  const res = await fetch(`/api/stats?${params}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data.stats ?? null;
}

export function todayUTC(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function pct(n: number, total: number): string {
  if (!total) return '0%';
  return `${((n / total) * 100).toFixed(1)}%`;
}
