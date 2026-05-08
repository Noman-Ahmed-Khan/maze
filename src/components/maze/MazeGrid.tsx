import React, { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { mazeContainer } from '../../animations/variants';
import MazeCell from './MazeCell';
import type { Cell } from '../../types';

interface MazeGridProps {
  grid: Cell[][];
  size: number;
  revealKey: number;
  path: { row: number; col: number }[];
  visited: { row: number; col: number }[];
  openSet: { row: number; col: number }[];
  onCellClick: (row: number, col: number) => void;
  onCellDrag: (row: number, col: number) => void;
}

function buildLookup(cells: { row: number; col: number }[]): Set<string> {
  const set = new Set<string>();
  for (const c of cells) set.add(`${c.row},${c.col}`);
  return set;
}

const MazeGrid: React.FC<MazeGridProps> = ({
  grid,
  size,
  revealKey,
  path,
  visited,
  openSet,
  onCellClick,
  onCellDrag,
}) => {
  const [isMouseDown, setIsMouseDown] = useState(false);

  const pathSet = useMemo(() => buildLookup(path), [path]);
  const visitedSet = useMemo(() => buildLookup(visited), [visited]);
  const openSetLookup = useMemo(() => buildLookup(openSet), [openSet]);

  const handleMouseDown = useCallback((row: number, col: number) => {
    setIsMouseDown(true);
    onCellClick(row, col);
  }, [onCellClick]);

  const handleMouseEnter = useCallback((row: number, col: number) => {
    if (isMouseDown) onCellDrag(row, col);
  }, [isMouseDown, onCellDrag]);

  const handleMouseUp = useCallback(() => {
    setIsMouseDown(false);
  }, []);

  return (
    <div
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="flex min-h-0 flex-1 items-center justify-center rounded-lg border border-white/10 bg-neutral-900 p-2 shadow-2xl shadow-black/30"
    >
      <motion.div
        key={revealKey}
        variants={mazeContainer}
        initial="hidden"
        animate="visible"
        className="maze-board grid touch-none overflow-hidden rounded-md border border-neutral-700 bg-black"
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          aspectRatio: '1 / 1',
          perspective: 900,
        }}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const key = `${r},${c}`;
            return (
              <div key={key} onMouseDown={() => handleMouseDown(r, c)}>
                <MazeCell
                  cell={cell}
                  isPath={pathSet.has(key)}
                  isVisited={visitedSet.has(key)}
                  isOpen={openSetLookup.has(key)}
                  onClick={() => {}}
                  onMouseEnter={() => handleMouseEnter(r, c)}
                />
              </div>
            );
          })
        )}
      </motion.div>
    </div>
  );
};

export default React.memo(MazeGrid);
