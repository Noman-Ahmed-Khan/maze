import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import type { EditMode } from '../../types';

interface StatusBarProps {
  mode: EditMode;
  isAnimating: boolean;
  isRunning: boolean;
  pathFound: boolean;
  pathLength: number;
  nodesExplored: number;
  hasStart: boolean;
  hasGoal: boolean;
}

function getStatusMessage(props: StatusBarProps): {
  text: string;
  variant: 'idle' | 'running' | 'success' | 'fail' | 'warning';
} {
  const { mode, isAnimating, isRunning, pathFound, pathLength, nodesExplored, hasStart, hasGoal } = props;

  if (isAnimating) return { text: `Exploring... ${nodesExplored} visited`, variant: 'running' };
  if (isRunning) return { text: 'Computing path...', variant: 'running' };
  if (pathFound) return { text: `Shortest path: ${pathLength} cells, ${nodesExplored} explored`, variant: 'success' };
  if (nodesExplored > 0 && !pathFound) return { text: 'No valid path between Start and Goal', variant: 'fail' };
  if (!hasStart || !hasGoal) return { text: 'Set Start and Goal points to begin', variant: 'warning' };

  const hints: Record<EditMode, string> = {
    wall: 'Click or drag to draw walls',
    erase: 'Click cells to remove walls',
    start: 'Click an open cell for Start',
    goal: 'Click an open cell for Goal',
  };
  return { text: hints[mode], variant: 'idle' };
}

const variantStyles = {
  idle: 'border-white/10 bg-neutral-900 text-neutral-300',
  running: 'border-white/35 bg-neutral-800 text-white',
  success: 'border-white/25 bg-neutral-800 text-white',
  fail: 'border-white/20 bg-neutral-900 text-neutral-300',
  warning: 'border-white/20 bg-neutral-900 text-neutral-200',
};

const StatusBar: React.FC<StatusBarProps> = (props) => {
  const { text, variant } = getStatusMessage(props);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={text}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.16 }}
        className={cn(
          'flex min-h-9 items-center gap-2 rounded-lg border px-3 py-1.5',
          'text-sm font-medium',
          variantStyles[variant]
        )}
      >
        <div className="relative flex h-2 w-2 flex-shrink-0 items-center justify-center">
          {props.isRunning || props.isAnimating ? (
            <motion.div
              className="h-2 w-2 rounded-full bg-current"
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          ) : (
            <div className="h-2 w-2 rounded-full bg-current" />
          )}
        </div>
        <span className="truncate">{text}</span>
      </motion.div>
    </AnimatePresence>
  );
};

export default StatusBar;
