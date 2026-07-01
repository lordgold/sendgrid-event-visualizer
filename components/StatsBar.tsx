import { Stats, pct } from '@/lib/api';

interface Props {
  stats: Stats | null;
}

export function StatsBar({ stats }: Props) {
  if (!stats) {
    return (
      <div className="grid grid-cols-5 gap-px bg-zinc-800 border border-zinc-800 rounded">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-zinc-950 px-4 py-3 animate-pulse">
            <div className="h-6 bg-zinc-800 rounded w-16 mb-1" />
            <div className="h-3 bg-zinc-800 rounded w-12" />
          </div>
        ))}
      </div>
    );
  }

  const tiles = [
    { label: 'Total Events', value: stats.total.toLocaleString(), sub: null, color: 'text-white' },
    { label: 'Delivered', value: stats.delivered.toLocaleString(), sub: pct(stats.delivered, stats.total), color: 'text-green-400' },
    { label: 'Opened', value: stats.open.toLocaleString(), sub: pct(stats.open, stats.delivered), color: 'text-blue-400' },
    { label: 'Clicked', value: stats.click.toLocaleString(), sub: pct(stats.click, stats.delivered), color: 'text-indigo-400' },
    { label: 'Machine Opens', value: stats.machine.toLocaleString(), sub: pct(stats.machine, stats.open), color: 'text-amber-400' },
  ];

  return (
    <div className="grid grid-cols-5 gap-px bg-zinc-800 border border-zinc-800 rounded overflow-hidden">
      {tiles.map(t => (
        <div key={t.label} className="bg-zinc-950 px-4 py-3">
          <div className={`text-2xl font-mono font-bold ${t.color}`}>{t.value}</div>
          <div className="text-xs text-zinc-500 uppercase tracking-wider mt-0.5">{t.label}</div>
          {t.sub && <div className="text-xs text-zinc-600 mt-0.5">{t.sub} of {t.label === 'Machine Opens' ? 'opens' : t.label === 'Delivered' ? 'total' : 'delivered'}</div>}
        </div>
      ))}
    </div>
  );
}
