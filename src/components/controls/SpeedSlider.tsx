import React from 'react';

interface SpeedSliderProps {
  speed: number;
  onChange: (speed: number) => void;
}

const SpeedSlider: React.FC<SpeedSliderProps> = ({ speed, onChange }) => {
  const label = speed <= 40 ? 'Fast' : speed <= 100 ? 'Medium' : 'Slow';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[7px] font-bold uppercase tracking-wider text-neutral-400">
          Speed
        </span>
        <span className="font-mono text-xs text-neutral-300">
          {label} ({speed}ms)
        </span>
      </div>
      <input
        type="range"
        min={20}
        max={200}
        step={10}
        value={speed}
        onChange={e => onChange(parseInt(e.target.value))}
        className="w-full"
        aria-label="Animation speed"
      />
    </div>
  );
};

export default SpeedSlider;
