import React from 'react';
import type { Cell, EditMode } from '../../types';
import StatusBar from '../ui/StatusBar';
import MazeGrid from './MazeGrid';
import MazeLegend from './MazeLegend';
import type { Point } from './mazeAlgorithms';

interface MazeVisualizerViewProps {
  grid: Cell[][];
  size: number;
  revealKey: number;
  path: Point[];
  visited: Point[];
  openSet: Point[];
  mode: EditMode;
  isAnimating: boolean;
  isRunning: boolean;
  hasStart: boolean;
  hasGoal: boolean;
  onCellClick: (row: number, col: number) => void;
  onCellDrag: (row: number, col: number) => void;
}

const MazeVisualizerView: React.FC<MazeVisualizerViewProps> = ({
  grid,
  size,
  revealKey,
  path,
  visited,
  openSet,
  mode,
  isAnimating,
  isRunning,
  hasStart,
  hasGoal,
  onCellClick,
  onCellDrag,
}) => (
  <div className="flex h-full min-h-0 flex-col gap-2">
    <MazeGrid
      grid={grid}
      size={size}
      revealKey={revealKey}
      path={path}
      visited={visited}
      openSet={openSet}
      onCellClick={onCellClick}
      onCellDrag={onCellDrag}
    />

    <StatusBar
      mode={mode}
      isAnimating={isAnimating}
      isRunning={isRunning}
      pathFound={path.length > 0}
      pathLength={path.length}
      nodesExplored={visited.length}
      hasStart={hasStart}
      hasGoal={hasGoal}
    />

    <MazeLegend />
  </div>
);

export default React.memo(MazeVisualizerView);
