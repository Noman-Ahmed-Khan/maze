import React from 'react';
import { motion } from 'framer-motion';
import { mazeCell } from '../../animations/variants';
import { cn } from '../../utils/cn';
import type { Cell } from '../../types';

interface MazeCellProps {
  cell: Cell;
  isPath: boolean;
  isVisited: boolean;
  isOpen: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
}

function getCellClasses(cell: Cell, isPath: boolean, isVisited: boolean, isOpen: boolean): string {
  if (cell.isStart) return 'bg-white text-neutral-950';
  if (cell.isGoal) return 'bg-neutral-300 text-neutral-950';
  if (isPath) return 'bg-neutral-100';
  if (cell.isWall) return 'bg-black';
  if (isOpen) return 'bg-neutral-400';
  if (isVisited) return 'bg-neutral-600';
  return 'bg-neutral-800';
}

const MazeCell: React.FC<MazeCellProps> = ({
  cell,
  isPath,
  isVisited,
  isOpen,
  onClick,
  onMouseEnter,
}) => {
  const background = getCellClasses(cell, isPath, isVisited, isOpen);
  const isInteractive = !cell.isStart && !cell.isGoal;

  return (
    <motion.div
      variants={mazeCell}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={cn(
        'flex items-center justify-center border border-black/55',
        'cursor-pointer select-none transition-cell',
        background,
        isInteractive && 'maze-cell-interactive'
      )}
      style={{
        aspectRatio: '1 / 1',
        backfaceVisibility: 'hidden',
        transformStyle: 'preserve-3d',
      }}
    >
      {cell.isStart && (
        <span className="text-[7px] font-black leading-none sm:text-xs">S</span>
      )}

      {cell.isGoal && (
        <span className="text-[7px] font-black leading-none sm:text-xs">G</span>
      )}

      {isPath && !cell.isStart && !cell.isGoal && (
        <div className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
      )}
    </motion.div>
  );
};

export default React.memo(MazeCell);
