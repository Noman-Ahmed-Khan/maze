import type { AStarNode, Cell } from '../../types';

export interface Point {
  row: number;
  col: number;
}

export interface SearchStep {
  visited: Point[];
  openSet: Point[];
  current: Point;
}

export interface SearchResult {
  path: Point[];
  visited: Point[];
  openSetSteps: SearchStep[];
}

export interface GeneratedMaze {
  grid: Cell[][];
  start: Point;
  goal: Point;
}

const keyOf = (row: number, col: number) => `${row},${col}`;

const heuristic = (row: number, col: number, goalRow: number, goalCol: number): number =>
  Math.abs(row - goalRow) + Math.abs(col - goalCol);

const cardinalDirections = [
  { dr: -1, dc: 0 },
  { dr: 1, dc: 0 },
  { dr: 0, dc: -1 },
  { dr: 0, dc: 1 },
];

export const createEmptyGrid = (size: number): Cell[][] => {
  const newGrid: Cell[][] = [];
  for (let r = 0; r < size; r++) {
    const row: Cell[] = [];
    for (let c = 0; c < size; c++) {
      row.push({ row: r, col: c, isWall: false, isStart: false, isGoal: false });
    }
    newGrid.push(row);
  }
  return newGrid;
};

const getOpenCells = (maze: Cell[][]): Point[] => {
  const cells: Point[] = [];
  for (const row of maze) {
    for (const cell of row) {
      if (!cell.isWall) cells.push({ row: cell.row, col: cell.col });
    }
  }
  return cells;
};

const findFarthestOpenCell = (maze: Cell[][], from: Point): Point => {
  const queue: Point[] = [from];
  const seen = new Set([keyOf(from.row, from.col)]);
  let farthest = from;
  let index = 0;

  while (index < queue.length) {
    const current = queue[index++];
    farthest = current;

    for (const { dr, dc } of cardinalDirections) {
      const nr = current.row + dr;
      const nc = current.col + dc;
      const key = keyOf(nr, nc);

      if (
        nr < 0 ||
        nr >= maze.length ||
        nc < 0 ||
        nc >= maze[0].length ||
        maze[nr][nc].isWall ||
        seen.has(key)
      ) {
        continue;
      }

      seen.add(key);
      queue.push({ row: nr, col: nc });
    }
  }

  return farthest;
};

export const generateRandomMaze = (size: number): GeneratedMaze => {
  const newGrid: Cell[][] = [];
  for (let r = 0; r < size; r++) {
    const row: Cell[] = [];
    for (let c = 0; c < size; c++) {
      row.push({ row: r, col: c, isWall: true, isStart: false, isGoal: false });
    }
    newGrid.push(row);
  }

  const stack: Point[] = [];
  const visitedCells = new Set<string>();
  const startR = Math.floor(Math.random() * size);
  const startC = Math.floor(Math.random() * size);

  stack.push({ row: startR, col: startC });
  visitedCells.add(keyOf(startR, startC));
  newGrid[startR][startC].isWall = false;

  const directions = [
    { dr: -2, dc: 0 },
    { dr: 2, dc: 0 },
    { dr: 0, dc: -2 },
    { dr: 0, dc: 2 },
  ];

  while (stack.length > 0) {
    const current = stack[stack.length - 1];
    const neighbors = directions
      .map(dir => ({ row: current.row + dir.dr, col: current.col + dir.dc }))
      .filter(n =>
        n.row >= 0 &&
        n.row < size &&
        n.col >= 0 &&
        n.col < size &&
        !visitedCells.has(keyOf(n.row, n.col))
      );

    if (neighbors.length > 0) {
      const next = neighbors[Math.floor(Math.random() * neighbors.length)];
      const wallR = current.row + (next.row - current.row) / 2;
      const wallC = current.col + (next.col - current.col) / 2;

      newGrid[next.row][next.col].isWall = false;
      newGrid[wallR][wallC].isWall = false;
      visitedCells.add(keyOf(next.row, next.col));
      stack.push(next);
    } else {
      stack.pop();
    }
  }

  const openCells = getOpenCells(newGrid);
  const first = openCells[Math.floor(Math.random() * openCells.length)];
  const start = findFarthestOpenCell(newGrid, first);
  const goal = findFarthestOpenCell(newGrid, start);

  const finalGrid = newGrid.map(row => row.map(cell => ({ ...cell })));
  finalGrid[start.row][start.col].isStart = true;
  finalGrid[goal.row][goal.col].isGoal = true;

  return { grid: finalGrid, start, goal };
};

export const runAStarSearch = (
  grid: Cell[][],
  start: Point | null,
  goal: Point | null
): SearchResult => {
  if (!start || !goal || grid.length === 0) {
    return { path: [], visited: [], openSetSteps: [] };
  }

  const rows = grid.length;
  const cols = grid[0].length;
  const openSetNodes: AStarNode[] = [];
  const openSetKeys = new Set<string>();
  const closedSet = new Set<string>();
  const gScore = new Map<string, number>();
  const fScore = new Map<string, number>();
  const cameFrom = new Map<string, string>();
  const pointsByKey = new Map<string, Point>();

  const startKey = keyOf(start.row, start.col);
  const goalKey = keyOf(goal.row, goal.col);
  const startHeuristic = heuristic(start.row, start.col, goal.row, goal.col);
  const startNode: AStarNode = {
    row: start.row,
    col: start.col,
    g: 0,
    h: startHeuristic,
    f: startHeuristic,
    parent: null,
  };

  const rememberPoint = (point: Point) => {
    pointsByKey.set(keyOf(point.row, point.col), point);
  };

  const reconstructPath = (targetKey: string): Point[] => {
    const shortestPath: Point[] = [];
    let currentKey: string | undefined = targetKey;

    while (currentKey) {
      const point = pointsByKey.get(currentKey);
      if (!point) break;

      shortestPath.unshift(point);
      currentKey = cameFrom.get(currentKey);
    }

    return shortestPath;
  };

  rememberPoint(start);
  rememberPoint(goal);
  openSetNodes.push(startNode);
  openSetKeys.add(startKey);
  gScore.set(startKey, 0);
  fScore.set(startKey, startHeuristic);

  const visitedOrder: Point[] = [];
  const openSetHistory: SearchStep[] = [];

  while (openSetNodes.length > 0) {
    openSetNodes.sort((a, b) => a.f - b.f || a.h - b.h);
    const current = openSetNodes.shift()!;
    const currentKey = keyOf(current.row, current.col);

    openSetKeys.delete(currentKey);
    if (closedSet.has(currentKey)) continue;
    if (current.g > (gScore.get(currentKey) ?? Infinity)) continue;
    if (current.f > (fScore.get(currentKey) ?? Infinity)) continue;

    closedSet.add(currentKey);
    const currentPoint = { row: current.row, col: current.col };
    rememberPoint(currentPoint);
    visitedOrder.push(currentPoint);

    if (currentKey === goalKey) {
      const shortestPath = reconstructPath(goalKey);

      openSetHistory.push({
        visited: [...visitedOrder],
        openSet: openSetNodes.map(n => ({ row: n.row, col: n.col })),
        current: { row: current.row, col: current.col },
      });

      return { path: shortestPath, visited: visitedOrder, openSetSteps: openSetHistory };
    }

    for (const { dr, dc } of cardinalDirections) {
      const nr = current.row + dr;
      const nc = current.col + dc;

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc].isWall) continue;

      const neighborKey = keyOf(nr, nc);
      if (closedSet.has(neighborKey)) continue;

      const tentativeG = current.g + 1;
      if (tentativeG < (gScore.get(neighborKey) ?? Infinity)) {
        const h = heuristic(nr, nc, goal.row, goal.col);
        const neighborNode: AStarNode = {
          row: nr,
          col: nc,
          g: tentativeG,
          h,
          f: tentativeG + h,
          parent: current,
        };

        cameFrom.set(neighborKey, currentKey);
        gScore.set(neighborKey, tentativeG);
        fScore.set(neighborKey, neighborNode.f);
        rememberPoint({ row: nr, col: nc });

        if (openSetKeys.has(neighborKey)) {
          const existing = openSetNodes.findIndex(n => n.row === nr && n.col === nc);
          if (existing !== -1) openSetNodes[existing] = neighborNode;
        } else {
          openSetKeys.add(neighborKey);
          openSetNodes.push(neighborNode);
        }
      }
    }

    openSetHistory.push({
      visited: [...visitedOrder],
      openSet: openSetNodes.map(n => ({ row: n.row, col: n.col })),
      current: { row: current.row, col: current.col },
    });
  }

  return { path: [], visited: visitedOrder, openSetSteps: openSetHistory };
};
