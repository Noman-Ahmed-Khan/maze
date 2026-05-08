import React from 'react';
import { Eraser, Flag, MapPin, Square } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { EditMode } from '../../types';

interface ModeSelectorProps {
  mode: EditMode;
  onModeChange: (mode: EditMode) => void;
  disabled: boolean;
}

interface ModeButton {
  id: EditMode;
  label: string;
  icon: React.ReactNode;
}

const MODES: ModeButton[] = [
  { id: 'wall', label: 'Walls', icon: <Square className="h-4 w-4" /> },
  { id: 'erase', label: 'Erase', icon: <Eraser className="h-4 w-4" /> },
  { id: 'start', label: 'Start', icon: <MapPin className="h-4 w-4" /> },
  { id: 'goal', label: 'Goal', icon: <Flag className="h-4 w-4" /> },
];

const ModeSelector: React.FC<ModeSelectorProps> = ({
  mode,
  onModeChange,
  disabled,
}) => {
  return (
    <div className="space-y-2">
      <span className="text-[7px] font-bold uppercase tracking-wider text-neutral-400">
        Edit Mode
      </span>
      <div className="grid grid-cols-4 gap-1.5 xl:grid-cols-2">
        {MODES.map(m => (
          <button
            key={m.id}
            onClick={() => onModeChange(m.id)}
            disabled={disabled}
            title={m.label}
            className={cn(
              'flex min-h-9 items-center justify-center gap-1.5 rounded-md border px-2 py-2',
              'text-xs font-semibold transition-colors duration-150',
              'disabled:cursor-not-allowed disabled:opacity-45',
              mode === m.id
                ? 'border-white bg-white text-neutral-950'
                : 'border-white/10 bg-neutral-800 text-neutral-200 hover:border-white/35 hover:bg-neutral-700'
            )}
          >
            {m.icon}
            <span>{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModeSelector;
