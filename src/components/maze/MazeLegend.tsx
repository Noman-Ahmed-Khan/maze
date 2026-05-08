import React from 'react';
import { cn } from '../../utils/cn';

interface LegendItem {
  label: string;
  className: string;
  text?: string;
}

const LEGEND_ITEMS: LegendItem[] = [
  { label: 'Empty', className: 'bg-neutral-900 border border-neutral-700' },
  { label: 'Wall', className: 'bg-black border border-neutral-700' },
  { label: 'Visited', className: 'bg-neutral-700' },
  { label: 'Open', className: 'bg-neutral-500' },
  { label: 'Path', className: 'bg-neutral-100' },
  { label: 'Start', className: 'bg-white text-neutral-950', text: 'S' },
  { label: 'Goal', className: 'bg-neutral-300 text-neutral-950', text: 'G' },
];

const MazeLegend: React.FC = () => {
  return (
    <div className="flex min-h-9 flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-lg border border-white/10 bg-neutral-900 px-3 py-1.5">
      {LEGEND_ITEMS.map(item => (
        <div key={item.label} className="flex items-center gap-1.5">
          <div
            className={cn(
              'flex h-3.5 w-3.5 items-center justify-center rounded-sm',
              item.className
            )}
          >
            {item.text && <span className="text-[6px] font-black leading-none">{item.text}</span>}
          </div>
          <span className="text-xs font-medium text-neutral-300">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default MazeLegend;
