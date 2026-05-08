import React from 'react';
import { motion } from 'framer-motion';
import { slideInRight } from '../../animations/variants';
import StatCard from './StatCard';
import { cn } from '../../utils/cn';
import type { MazeStats } from '../../types';

interface SidePanelProps {
  mazeSize: number;
  onMazeSizeChange: (size: number) => void;
  stats: MazeStats;
  isRunning: boolean;
}

const SidePanel: React.FC<SidePanelProps> = ({
  mazeSize,
  onMazeSizeChange,
  stats,
  isRunning,
}) => {
  const handleInput = (value: string) => {
    const n = parseInt(value);
    if (!Number.isNaN(n)) onMazeSizeChange(Math.min(30, Math.max(8, n)));
  };

  return (
    <motion.aside
      variants={slideInRight}
      initial="hidden"
      animate="visible"
      className="grid content-start gap-2 xl:min-h-0"
    >
      <section className="rounded-lg border border-white/10 bg-neutral-900 p-2.5 shadow-xl shadow-black/20">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-white">Grid</h3>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-white">
              {mazeSize}x{mazeSize}
            </span>
            <input
              type="number"
              min="8"
              max="30"
              value={mazeSize}
              disabled={isRunning}
              onChange={e => handleInput(e.target.value)}
              className={cn(
                'w-14 rounded-md border border-white/10 bg-neutral-950 px-2 py-1',
                'text-right font-mono text-xs text-neutral-100',
                'focus:border-white focus:outline-none',
                'disabled:cursor-not-allowed disabled:opacity-45'
              )}
              aria-label="Grid size"
            />
          </div>
        </div>

        <input
          type="range"
          min="8"
          max="30"
          step="2"
          value={mazeSize}
          disabled={isRunning}
          onChange={e => onMazeSizeChange(parseInt(e.target.value))}
          className="w-full"
          aria-label="Grid size slider"
        />
        <div className="mt-1 flex justify-between font-mono text-[7px] text-neutral-500">
          <span>8x8</span>
          <span>30x30</span>
        </div>
      </section>

      <section className="rounded-lg border border-white/10 bg-neutral-900 p-2.5 shadow-xl shadow-black/20">
        <h3 className="mb-1 text-sm font-bold text-white">Metrics</h3>
        <StatCard label="Explored" value={stats.nodesExplored} description="Visited cells" />
        <StatCard label="Path" value={stats.pathLength} description="Solution cells" />
        <StatCard label="Cost" value={stats.totalCost} description="Shortest distance" />
      </section>

      <section className="rounded-lg border border-white/10 bg-neutral-900 p-2.5 text-xs text-neutral-300">
        <h3 className="mb-1 text-sm font-bold text-white">A* Model</h3>
        <div className="rounded-md border border-white/10 bg-neutral-950 px-2 py-1 font-mono text-neutral-100">
          f(n) = g(n) + h(n)
        </div>
        <p className="mt-1 leading-snug text-neutral-400">
          Unit cost + Manhattan distance returns the shortest valid path.
        </p>
      </section>
    </motion.aside>
  );
};

export default SidePanel;
