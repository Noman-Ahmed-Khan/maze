import React, { useCallback, useEffect, useState } from 'react';
import type { Cell, EditMode, MazeStats } from '../../types';
import {
  createEmptyGrid,
  generateRandomMaze,
  runAStarSearch,
} from './mazeAlgorithms';
import type { Point, SearchStep } from './mazeAlgorithms';
import MazeVisualizerView from './MazeVisualizerView';
import { useMazeAnimationLoop } from './useMazeAnimationLoop';

interface MazeVisualizerProps {
  size: number;
  onStatsUpdate: (stats: MazeStats) => void;
  mode: EditMode;
  isRunning: boolean;
  isAnimating: boolean;
  animationSpeed: number;
  setIsRunning: (v: boolean) => void;
  setIsAnimating: (v: boolean) => void;
  registerHandlers: (handlers: MazeHandlers) => void;
}

export interface MazeHandlers {
  generateMaze: () => void;
  handleRunAStar: () => void;
  startAnimation: () => void;
  togglePause: () => void;
  clearPath: () => void;
  reset: () => void;
  hasStartAndGoal: boolean;
  hasAnimationSteps: boolean;
}

const MazeVisualizer: React.FC<MazeVisualizerProps> = ({
  size,
  onStatsUpdate,
  mode,
  isRunning,
  isAnimating,
  animationSpeed,
  setIsRunning,
  setIsAnimating,
  registerHandlers,
}) => {
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [start, setStart] = useState<Point | null>(null);
  const [goal, setGoal] = useState<Point | null>(null);
  const [path, setPath] = useState<Point[]>([]);
  const [visited, setVisited] = useState<Point[]>([]);
  const [openSet, setOpenSet] = useState<Point[]>([]);
  const [, setCurrentStep] = useState(0);
  const [animationSteps, setAnimationSteps] = useState<SearchStep[]>([]);
  const [animationPath, setAnimationPath] = useState<Point[]>([]);
  const [mazeRevealKey, setMazeRevealKey] = useState(0);

  const resetSearchState = useCallback(() => {
    setPath([]);
    setVisited([]);
    setOpenSet([]);
    setAnimationSteps([]);
    setAnimationPath([]);
    setCurrentStep(0);
    onStatsUpdate({ nodesExplored: 0, pathLength: 0, totalCost: 0 });
  }, [onStatsUpdate]);

  const initializeGrid = useCallback((newSize: number = size) => {
    setGrid(createEmptyGrid(newSize));
    setStart(null);
    setGoal(null);
    setMazeRevealKey(prev => prev + 1);
    resetSearchState();
  }, [resetSearchState, size]);

  const generateMaze = useCallback(() => {
    const generatedMaze = generateRandomMaze(size);

    setGrid(generatedMaze.grid);
    setStart(generatedMaze.start);
    setGoal(generatedMaze.goal);
    setMazeRevealKey(prev => prev + 1);
    resetSearchState();
  }, [resetSearchState, size]);

  const runAStar = useCallback(
    () => runAStarSearch(grid, start, goal),
    [grid, goal, start]
  );

  const applyCellChange = useCallback((row: number, col: number, isDrag = false) => {
    if (isRunning || isAnimating) return;

    const newGrid = grid.map(r => r.map(c => ({ ...c })));

    if (mode === 'start' && !isDrag) {
      if (start) newGrid[start.row][start.col].isStart = false;
      newGrid[row][col].isStart = true;
      newGrid[row][col].isWall = false;
      setStart({ row, col });
      setGrid(newGrid);
    } else if (mode === 'goal' && !isDrag) {
      if (goal) newGrid[goal.row][goal.col].isGoal = false;
      newGrid[row][col].isGoal = true;
      newGrid[row][col].isWall = false;
      setGoal({ row, col });
      setGrid(newGrid);
    } else if (mode === 'wall') {
      if (!newGrid[row][col].isStart && !newGrid[row][col].isGoal) {
        newGrid[row][col].isWall = isDrag ? true : !newGrid[row][col].isWall;
        setGrid(newGrid);
      }
    } else if (mode === 'erase') {
      if (!newGrid[row][col].isStart && !newGrid[row][col].isGoal) {
        newGrid[row][col].isWall = false;
        setGrid(newGrid);
      }
    }

    resetSearchState();
  }, [goal, grid, isAnimating, isRunning, mode, resetSearchState, start]);

  const handleRunAStar = useCallback(() => {
    if (!start || !goal) {
      alert('Please set both Start and Goal positions first.');
      return;
    }

    const result = runAStar();
    setPath(result.path);
    setVisited(result.visited);
    setOpenSet([]);
    setAnimationSteps(result.openSetSteps);
    setAnimationPath(result.path);
    setCurrentStep(result.openSetSteps.length);
    onStatsUpdate({
      nodesExplored: result.visited.length,
      pathLength: result.path.length,
      totalCost: result.path.length > 0 ? result.path.length - 1 : 0,
    });
  }, [goal, onStatsUpdate, runAStar, start]);

  const startAnimation = useCallback(() => {
    if (!start || !goal) {
      alert('Please set both Start and Goal positions first.');
      return;
    }

    const result = runAStar();
    setAnimationSteps(result.openSetSteps);
    setAnimationPath(result.path);
    setPath([]);
    setVisited([]);
    setOpenSet([]);
    setCurrentStep(0);
    onStatsUpdate({
      nodesExplored: result.visited.length,
      pathLength: result.path.length,
      totalCost: result.path.length > 0 ? result.path.length - 1 : 0,
    });

    if (result.openSetSteps.length === 0) return;
    setIsAnimating(true);
    setIsRunning(true);
  }, [goal, onStatsUpdate, runAStar, setIsAnimating, setIsRunning, start]);

  const togglePause = useCallback(() => {
    setIsAnimating(!isAnimating);
    setIsRunning(!isRunning);
  }, [isAnimating, isRunning, setIsAnimating, setIsRunning]);

  const clearPath = useCallback(() => {
    resetSearchState();
  }, [resetSearchState]);

  const reset = useCallback(() => {
    initializeGrid();
    setIsAnimating(false);
    setIsRunning(false);
  }, [initializeGrid, setIsAnimating, setIsRunning]);

  useMazeAnimationLoop({
    animationPath,
    animationSpeed,
    animationSteps,
    isAnimating,
    setCurrentStep,
    setIsAnimating,
    setIsRunning,
    setOpenSet,
    setPath,
    setVisited,
  });

  useEffect(() => {
    generateMaze();
  }, [generateMaze]);

  useEffect(() => {
    registerHandlers({
      generateMaze,
      handleRunAStar,
      startAnimation,
      togglePause,
      clearPath,
      reset,
      hasStartAndGoal: !!start && !!goal,
      hasAnimationSteps: animationSteps.length > 0,
    });
  }, [
    animationSteps.length,
    clearPath,
    generateMaze,
    goal,
    handleRunAStar,
    registerHandlers,
    reset,
    start,
    startAnimation,
    togglePause,
  ]);

  return (
    <MazeVisualizerView
      grid={grid}
      size={size}
      revealKey={mazeRevealKey}
      path={path}
      visited={visited}
      openSet={openSet}
      mode={mode}
      isAnimating={isAnimating}
      isRunning={isRunning}
      hasStart={!!start}
      hasGoal={!!goal}
      onCellClick={(row, col) => applyCellChange(row, col, false)}
      onCellDrag={(row, col) => applyCellChange(row, col, true)}
    />
  );
};

export default MazeVisualizer;
