import { SendGridEvent } from '@/lib/api';

const BADGE_STYLES: Record<string, string> = {
  delivered:    'text-green-400 bg-green-400/10 border-green-400/30',
  open:         'text-blue-400 bg-blue-400/10 border-blue-400/30',
  click:        'text-indigo-400 bg-indigo-400/10 border-indigo-400/30',
  bounce:       'text-red-400 bg-red-400/10 border-red-400/30',
  deferred:     'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
  spam_report:  'text-orange-400 bg-orange-400/10 border-orange-400/30',
  unsubscribe:  'text-gray-400 bg-gray-400/10 border-gray-400/30',
  machine:      'text-amber-400 bg-amber-400/10 border-amber-400/30',
};

const DOTS: Record<string, string> = {
  delivered: '●', open: '●', click: '↗', bounce: '✕',
  deferred: '⧖', spam_report: '⚑', unsubscribe: '–',
};

interface Props {
  event: SendGridEvent;
}

export function EventBadge({ event }: Props) {
  const isMachine = event.machine_likely && (event.event_type === 'open' || event.event_type === 'click');
  const styleKey = isMachine ? 'machine' : event.event_type;
  const style = BADGE_STYLES[styleKey] ?? 'text-gray-500 bg-gray-500/10 border-gray-500/30';
  const dot = isMachine ? '⚠' : (DOTS[event.event_type] ?? '●');
  const label = isMachine ? `${event.event_type} ⚠` : event.event_type;

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-xs font-mono uppercase tracking-wider ${style}`}>
      <span>{dot}</span>
      <span>{label}</span>
    </span>
  );
}
