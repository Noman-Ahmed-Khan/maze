import React from 'react';
import { motion } from 'framer-motion';
import { Eraser, Pause, Play, RotateCcw, Star, Zap } from 'lucide-react';
import { slideUp } from '../../animations/variants';
import ModeSelector from './ModeSelector';
import SpeedSlider from './SpeedSlider';
import { cn } from '../../utils/cn';
import type { EditMode } from '../../types';

interface ControlPanelProps {
  mode: EditMode;
  onModeChange: (mode: EditMode) => void;
  onGenerateMaze: () => void;
  onRunAStar: () => void;
  onAnimate: () => void;
  onTogglePause: () => void;
  onClearPath: () => void;
  onReset: () => void;
  isRunning: boolean;
  isAnimating: boolean;
  hasAnimationSteps: boolean;
  hasStartAndGoal: boolean;
  animationSpeed: number;
  onSpeedChange: (speed: number) => void;
}

const buttonBase =
  'flex items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors duration-150 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-45';

const ControlPanel: React.FC<ControlPanelProps> = ({
  mode,
  onModeChange,
  onGenerateMaze,
  onRunAStar,
  onAnimate,
  onTogglePause,
  onClearPath,
  onReset,
  isRunning,
  isAnimating,
  hasAnimationSteps,
  hasStartAndGoal,
  animationSpeed,
  onSpeedChange,
}) => {
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      animate="visible"
      className="rounded-lg border border-white/10 bg-neutral-900 p-2.5 shadow-xl shadow-black/20"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-bold text-white">Controls</h2>
        <span className={cn(
          'rounded-full px-2 py-1 text-[7px] font-bold uppercase tracking-wider',
          isRunning ? 'bg-white text-neutral-950' : 'bg-neutral-800 text-neutral-200'
        )}>
          {isRunning ? 'Running' : 'Ready'}
        </span>
      </div>

      <div className="space-y-2.5">
        <ModeSelector mode={mode} onModeChange={onModeChange} disabled={isRunning} />

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onGenerateMaze}
            disabled={isRunning}
            className={cn(buttonBase, 'col-span-2 bg-white px-3 py-2 text-neutral-950 hover:bg-neutral-200')}
          >
            <Star className="h-4 w-4" />
            Generate Maze
          </button>

          <button
            onClick={onAnimate}
            disabled={isRunning || !hasStartAndGoal}
            className={cn(buttonBase, 'bg-neutral-200 px-3 py-2 text-neutral-950 hover:bg-white')}
          >
            <Play className="h-4 w-4 fill-current" />
            Animate
          </button>

          <button
            onClick={onRunAStar}
            disabled={isRunning || !hasStartAndGoal}
            className={cn(buttonBase, 'border border-white/15 bg-neutral-800 px-3 py-2 text-neutral-100 hover:bg-neutral-700')}
          >
            <Zap className="h-4 w-4" />
            Solve
          </button>
        </div>

        {hasAnimationSteps && (
          <button
            onClick={onTogglePause}
            className={cn(buttonBase, 'w-full border border-white/20 bg-neutral-800 px-3 py-2 text-neutral-100 hover:bg-neutral-700')}
          >
            {isAnimating ? (
              <>
                <Pause className="h-4 w-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Resume
              </>
            )}
          </button>
        )}

        <SpeedSlider speed={animationSpeed} onChange={onSpeedChange} />

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onClearPath}
            className={cn(buttonBase, 'border border-white/10 bg-neutral-800 px-3 py-2 text-xs text-neutral-200 hover:bg-neutral-700')}
          >
            <Eraser className="h-3.5 w-3.5" />
            Clear
          </button>
          <button
            onClick={onReset}
            disabled={isRunning}
            className={cn(buttonBase, 'border border-white/10 bg-neutral-800 px-3 py-2 text-xs text-neutral-200 hover:bg-neutral-700')}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ControlPanel;
