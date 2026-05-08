import React from 'react';

interface StatCardProps {
  label: string;
  value: number;
  description?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, description }) => {
  return (
    <div className="flex items-center justify-between border-b border-white/10 py-1.5 last:border-b-0">
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-[7px] font-bold uppercase tracking-wider text-neutral-400">
          {label}
        </span>
        {description && (
          <span className="truncate text-[7px] text-neutral-500">{description}</span>
        )}
      </div>
      <span className="font-mono text-xl font-bold tabular-nums text-white">
        {value}
      </span>
    </div>
  );
};

export default StatCard;
