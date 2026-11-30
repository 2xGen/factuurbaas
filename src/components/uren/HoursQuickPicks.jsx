'use client';

import { useMemo, useState } from 'react';
import { cn, parseNlNumber } from '@/lib/utils';

export const HOUR_QUICK_PICKS = [
  { value: '0,25', label: '15 min' },
  { value: '0,5', label: '½ uur' },
  { value: '0,75', label: '45 min' },
  { value: '1', label: '1 uur' },
  { value: '8', label: '8 uur' },
];

export function formatHoursNl(hours) {
  if (hours === '' || hours == null || !Number.isFinite(Number(hours))) return '';
  const n = Number(hours);
  // Keep up to 2 decimals, strip trailing zeros for clean NL display
  const rounded = Math.round(n * 100) / 100;
  return String(rounded).replace('.', ',');
}

function minutesToHoursValue(minutesRaw) {
  const minutes = parseNlNumber(minutesRaw);
  if (!Number.isFinite(minutes) || minutes <= 0) return null;
  return Math.round((minutes / 60) * 100) / 100;
}

export default function HoursQuickPicks({
  value,
  onSelect,
  className,
  showTip = true,
  compact = false,
}) {
  const current = parseNlNumber(value);
  const [minutes, setMinutes] = useState('');

  const converted = useMemo(() => minutesToHoursValue(minutes), [minutes]);
  const convertedLabel = converted != null ? formatHoursNl(converted) : null;

  const applyMinutes = () => {
    if (converted == null) return;
    onSelect(formatHoursNl(converted));
    setMinutes('');
  };

  return (
    <div className={cn(compact ? 'mt-1.5 space-y-1.5' : 'mt-2 space-y-1.5', className)}>
      <div className="flex flex-wrap items-center gap-1.5">
        {HOUR_QUICK_PICKS.map((pick) => {
          const pickNum = parseNlNumber(pick.value);
          const active = Number.isFinite(current) && current === pickNum;
          return (
            <button
              key={pick.value}
              type="button"
              onClick={() => onSelect(pick.value)}
              title={`${pick.label} = ${pick.value} uur`}
              className={cn(
                'rounded-lg border font-medium transition-colors',
                compact ? 'px-2 py-0.5 text-[11px]' : 'px-2 py-1 text-xs',
                active
                  ? 'border-deep-blue/30 bg-deep-blue/5 text-deep-blue'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-deep-blue/20 hover:bg-slate-50'
              )}
            >
              {pick.label}
            </button>
          );
        })}

        <span className="mx-0.5 hidden text-slate-300 sm:inline" aria-hidden>
          |
        </span>

        <div
          className={cn(
            'flex items-center gap-1 rounded-lg border border-slate-200 bg-white',
            compact ? 'px-1.5 py-0.5' : 'px-2 py-1'
          )}
        >
          <input
            type="text"
            inputMode="decimal"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                applyMinutes();
              }
            }}
            placeholder="90"
            aria-label="Minuten omzetten naar uren"
            className={cn(
              'w-10 border-0 bg-transparent p-0 text-slate-700 outline-none placeholder:text-slate-300',
              compact ? 'text-[11px]' : 'text-xs'
            )}
          />
          <span className={cn('text-slate-400', compact ? 'text-[11px]' : 'text-xs')}>min</span>
          <span className={cn('text-slate-300', compact ? 'text-[11px]' : 'text-xs')}>→</span>
          <span
            className={cn(
              'min-w-[2.25rem] font-medium',
              compact ? 'text-[11px]' : 'text-xs',
              convertedLabel ? 'text-deep-blue' : 'text-slate-300'
            )}
          >
            {convertedLabel ? `${convertedLabel} u` : '… u'}
          </span>
          <button
            type="button"
            onClick={applyMinutes}
            disabled={converted == null}
            className={cn(
              'rounded-md px-1.5 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40',
              compact ? 'text-[11px]' : 'text-xs',
              converted == null
                ? 'text-slate-400'
                : 'text-deep-blue hover:bg-deep-blue/5'
            )}
          >
            Gebruik
          </button>
        </div>
      </div>

      {showTip && (
        <p className="text-xs text-slate-500">
          Tip: gebruik een komma — <span className="font-medium text-slate-600">0,25</span> = 15 min,{' '}
          <span className="font-medium text-slate-600">0,5</span> = half uur,{' '}
          <span className="font-medium text-slate-600">0,75</span> = 45 min. Of typ minuten rechts.
        </p>
      )}
    </div>
  );
}
