export interface Cell {
  row: number;
  col: number;
  isWall: boolean;
  isStart: boolean;
  isGoal: boolean;
}

export interface AStarNode {
  row: number;
  col: number;
  g: number;
  h: number;
  f: number;
  parent: AStarNode | null;
}

export interface MazeState {
  grid: Cell[][];
  start: { row: number; col: number } | null;
  goal: { row: number; col: number } | null;
  path: { row: number; col: number }[];
  visited: { row: number; col: number }[];
  openSet: { row: number; col: number }[];
}


export type EditMode = 'wall' | 'erase' | 'start' | 'goal';

export interface MazeStats {
  nodesExplored: number;
  pathLength: number;
  totalCost: number;
}

export interface CellState {
  isPath: boolean;
  isVisited: boolean;
  isOpen: boolean;
}