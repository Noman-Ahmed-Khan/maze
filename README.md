# Maze Pathfinding Visualizer

A comprehensive maze generation and pathfinding visualization application built with React, TypeScript, and Vite. This tool demonstrates algorithmic maze generation through depth-first search carving and interactive pathfinding using the A* search algorithm with animated visualization of the search process.

## Overview

This application provides an interactive platform to:
- Generate random mazes using depth-first search carving
- Interactively edit maze layouts with wall drawing and erasing
- Compute optimal paths using A* search with Manhattan distance heuristic
- Visualize the search algorithm's exploration process in real-time
- Track performance metrics including nodes explored, path length, and algorithm cost

## Architecture

### Project Structure

```
src/
├── components/
│   ├── controls/          # Control panel components for user interactions
│   │   ├── ControlPanel.tsx        # Main control aggregator
│   │   ├── ModeSelector.tsx        # Edit mode selection (wall/erase/start/goal)
│   │   └── SpeedSlider.tsx         # Animation speed control
│   ├── maze/              # Core maze visualization and algorithms
│   │   ├── mazeAlgorithms.ts       # Maze generation and A* pathfinding logic
│   │   ├── MazeCell.tsx            # Individual cell rendering component
│   │   ├── MazeGrid.tsx            # Grid layout container
│   │   ├── MazeLegend.tsx          # Legend for cell states and colors
│   │   ├── MazeVisualizer.tsx      # Main visualizer component
│   │   ├── MazeVisualizerView.tsx  # View wrapper for visualizer
│   │   └── useMazeAnimationLoop.ts # Animation loop hook
│   └── ui/                # General UI components
│       ├── SidePanel.tsx           # Side information panel
│       ├── StatCard.tsx            # Statistics display card
│       └── StatusBar.tsx           # Status and metrics display
├── hooks/
│   └── useMazeAnimations.tsx       # Animation state management hook
├── layouts/
│   └── AppShell.tsx                # Main application layout wrapper
├── animations/
│   └── variants.ts                 # Framer Motion animation configurations
├── styles/
│   └── globals.css                 # Global stylesheet
├── utils/
│   └── cn.ts                       # Utility for class name composition
├── types.ts                        # TypeScript type definitions
└── App.tsx                         # Root application component
```

### Data Flow

1. User interactions in ControlPanel trigger state updates in App.tsx
2. State changes propagate to MazeVisualizer component
3. MazeVisualizer manages the grid state and algorithms via handlers
4. Animation loop in useMazeAnimationLoop.ts drives frame-by-frame visualization
5. MazeGrid and MazeCell components render the current grid state
6. Statistics update in real-time as algorithms progress

## Core Algorithms

### Maze Generation: Depth-First Search Carving

The maze generation algorithm creates a perfect maze (guaranteed path from any point to any other) using depth-first search with backtracking.

#### Algorithm Steps

1. Initialize grid with all cells as walls
2. Select random starting cell, mark as passage, add to stack
3. While stack is not empty:
   - Look for unvisited neighbors 2 cells away (cardinal directions)
   - If neighbors exist: pick random neighbor, carve passage to it and intermediate cell, push to stack
   - If no neighbors: backtrack (pop from stack)
4. Place start point at one corner of maze (via BFS to find farthest point)
5. Place goal point at opposite corner (farthest point from start)

#### Characteristics

- Time Complexity: O(n) where n = total cells
- Space Complexity: O(n) for stack and visited set
- Generates spanning tree ensuring single path between any two points
- Produces balanced, challenging mazes

#### Key Implementation Details

```typescript
// 2-cell step to ensure proper maze structure
const directions = [
  { dr: -2, dc: 0 },  // Up
  { dr: 2, dc: 0 },   // Down
  { dr: 0, dc: -2 },  // Left
  { dr: 0, dc: 2 }    // Right
];

// Carve intermediate wall between current and next cell
const wallR = current.row + (next.row - current.row) / 2;
const wallC = current.col + (next.col - current.col) / 2;
```

### Pathfinding: A* Search Algorithm

The A* algorithm finds the shortest path from start to goal by combining actual distance traveled (g-score) with estimated distance to goal (h-score).

#### Algorithm Overview

1. Initialize open set with start node, closed set empty
2. While open set not empty:
   - Select node with lowest f-score (f = g + h) from open set
   - If goal reached, reconstruct and return path
   - Move node to closed set, explore neighbors
   - For each neighbor not in closed set:
     - Calculate tentative g-score (cost from start)
     - If neighbor not in open set or new g-score is better, update scores
     - Update f-score and add to open set if new
3. Return empty path if goal unreachable

#### Heuristic Function

Manhattan distance (also called taxicab distance):
```
h(current, goal) = |current.row - goal.row| + |current.col - goal.col|
```

This heuristic is admissible (never overestimates) and consistent for grid-based movement with cardinal directions.

#### Characteristics

- Time Complexity: O(b^d) in general, significantly faster with good heuristic
- Space Complexity: O(n) for open and closed sets
- Finds optimal path when heuristic is admissible
- Explores fewer nodes than Dijkstra's algorithm due to heuristic guidance

#### Key Implementation Details

```typescript
// F-score calculation
const startHeuristic = heuristic(start.row, start.col, goal.row, goal.col);
const startNode: AStarNode = {
  row: start.row,
  col: start.col,
  g: 0,                  // Actual cost from start
  h: startHeuristic,     // Estimated cost to goal
  f: startHeuristic      // Total estimated cost
};

// Node selection and expansion
const current = openSetNodes.reduce((min, node) => 
  node.f < min.f ? node : min
);
```

### Search State Tracking

The algorithm maintains detailed state for visualization:

```typescript
interface SearchStep {
  visited: Point[];      // Already explored nodes
  openSet: Point[];      // Nodes to be explored
  current: Point;        // Currently examining node
}
```

This allows frame-by-frame animation of the search process showing:
- Blue: Visited nodes (closed set)
- Green: Open nodes (frontier)
- Red: Final path
- Yellow: Current node being examined

## UI Component Structure

### Control Layer

- **ControlPanel**: Aggregates all user controls and actions
- **ModeSelector**: Toggles between editing modes (wall, erase, start, goal)
- **SpeedSlider**: Adjusts animation playback speed (1x to 10x)

### Visualization Layer

- **MazeVisualizer**: Main component managing maze state and algorithm execution
- **MazeGrid**: Container for cell grid layout
- **MazeCell**: Individual cell rendering with state-dependent styling
- **MazeLegend**: Reference display for cell type meanings

### Information Layer

- **SidePanel**: Contextual information and instructions
- **StatusBar**: Real-time metrics display
- **StatCard**: Individual metric cards (nodes explored, path length, cost)

### Visual State Mapping

Each cell displays different styles based on current state:

```typescript
interface CellState {
  isPath: boolean;       // Part of solution path (red)
  isVisited: boolean;    // Explored by algorithm (blue)
  isOpen: boolean;       // In frontier/open set (green)
}
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm or equivalent package manager

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local Vite URL displayed in the terminal (typically http://localhost:5173)

### Production Build

```bash
npm run build
```

Output generated in dist/ directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Control Panel

- **Generate Maze**: Creates a new random maze using depth-first search carving algorithm. Places start at one corner and goal at opposite corner for optimal challenge.
- **Solve**: Executes A* pathfinding algorithm immediately and displays final solution path. Calculates metrics without animation.
- **Animate**: Runs A* algorithm with frame-by-frame visualization showing frontier expansion and path discovery. Respects animation speed setting.
- **Pause / Resume**: Pauses ongoing animation and allows resuming from same state.
- **Clear Path**: Removes path, visited, and open set visualization while preserving maze structure.
- **Reset**: Clears entire grid and resets all state. Start fresh with new maze or manual design.

### Editing Modes

Switch between modes using the mode selector or keyboard shortcuts:

- **Wall Mode**: Click or drag to place walls on empty cells. Creates barriers for pathfinding.
- **Erase Mode**: Click or drag to remove walls. Carve passages through existing maze.
- **Start Mode**: Click on an open cell to place start point. Algorithm begins from this location.
- **Goal Mode**: Click on an open cell to place goal point. Algorithm attempts to reach this location.

### Grid Configuration

- **Size Control**: Range from 8x8 (minimal grid) to 30x30 (complex maze). Larger grids allow more intricate mazes.
- **Size Input**: Direct numeric input or use slider for smooth adjustment.
- **Responsive Layout**: Grid scales to fit container while maintaining square aspect ratio.

### Animation Controls

- **Speed Slider**: Adjust playback speed from 1x to 10x for fast review or detailed observation.
- **Frame Timing**: Speed multiplier affects milliseconds between animation frames.
- **Performance**: Higher speeds reduce visual smoothness on slower systems; lower speeds for detailed algorithm observation.

### Visual Legend

Color-coded cell visualization for algorithm state tracking:

- **Gray**: Empty passage cells
- **Black**: Wall cells
- **Blue**: Visited nodes (closed set) - already fully explored
- **Green**: Open set nodes (frontier) - scheduled for exploration
- **Red**: Final solution path from start to goal
- **Yellow**: Current node under examination during animation
- **White with Circle**: Start point
- **White with Diamond**: Goal point

### Real-Time Metrics

- **Nodes Explored**: Count of nodes added to closed set during search
- **Path Length**: Number of cells in final solution path (including start and goal)
- **Total Cost**: f-score of goal node (actual path cost + heuristic value)

## Component Hierarchy

### Root Component

**App.tsx** - Application orchestrator maintaining global state

```
App
├── State: mazeSize, stats, mode, isRunning, isAnimating, animationSpeed
├── Handlers: generateMaze, handleRunAStar, startAnimation, togglePause, clearPath, reset
└── Renders: AppShell
```

### Layout Container

**AppShell** - Main layout wrapper providing responsive structure

```
AppShell
├── Renders: ControlPanel, MazeVisualizerView, SidePanel
└── Provides: Grid layout with controls on left, visualization center, metrics on right
```

### Control Components

**ControlPanel** - User action aggregator

```
ControlPanel
├── ModeSelector: wall, erase, start, goal toggle
├── Action Buttons: Generate, Solve, Animate, Pause/Resume, Clear, Reset
├── SpeedSlider: 1x to 10x playback speed
└── Grid Size Control: Numeric input and slider (8-30)
```

### Maze Visualization

**MazeVisualizer** - Core maze state and algorithm orchestration

```
MazeVisualizer
├── State: grid, start, goal, path, visited, openSet
├── Algorithms: maze generation, A* search
├── Animation: frame-by-frame step execution
└── Handlers Registration: propagates to parent for external control
```

**MazeVisualizerView** - Presentation layer

```
MazeVisualizerView
├── MazeGrid: Cell container and layout
│   ├── MazeCell[]: Individual cells with state-based styling
│   └── Layout: CSS Grid for responsive sizing
├── MazeLegend: Visual reference for cell states
└── StatusBar: Current metrics and algorithm status
```

### Information Panel

**SidePanel** - Contextual information and metrics

```
SidePanel
├── StatCard: Nodes Explored
├── StatCard: Path Length
├── StatCard: Total Cost
└── Information: Controls help, algorithm explanation
```

## Component Communication

The application uses a unidirectional data flow with ref-based handler registration:

1. **App.tsx** maintains handlers ref pointing to MazeVisualizer methods
2. **ControlPanel** calls handlers through props passed from App
3. **MazeVisualizer** implements handlers and updates its local state
4. **Dependents** (MazeVisualizerView, SidePanel) observe state via props
5. **Animation Loop** drives re-renders through useMazeAnimationLoop hook

This pattern allows external control while keeping animation state internal to the visualizer.

## State Management

### Grid State

```typescript
grid: Cell[][]  // 2D array of cells with properties:
                // - row, col: coordinates
                // - isWall: whether cell is impassable
                // - isStart: whether cell is start point
                // - isGoal: whether cell is goal point
```

### Search State

```typescript
visited: Point[]        // Closed set - explored nodes
openSet: Point[]        // Frontier - nodes to explore
path: Point[]           // Solution path from start to goal
openSetSteps: SearchStep[]  // Frame-by-frame animation data
```

### UI State

```typescript
mazeSize: number        // Grid dimensions (8-30)
mode: EditMode          // wall, erase, start, goal
isRunning: boolean      // Algorithm executing
isAnimating: boolean    // Animation in progress
animationSpeed: number  // Playback multiplier (1-10)
```

## Animation System

### Animation Loop

**useMazeAnimationLoop.ts** - Coordinates frame-by-frame visualization

- Maintains animation frame rate independent of algorithm
- Executes one algorithm step per frame
- Tracks timing and progress through search steps
- Handles pause/resume by skipping frames

### Animation Variants

**animations/variants.ts** - Framer Motion configurations

- Defines entry/exit animations for components
- Provides smooth transitions for state changes
- Optimizes performance through CSS-based animations

### Performance Considerations

- Cell updates memoized to prevent unnecessary re-renders
- Grid layout uses CSS Grid for efficient positioning
- Animation frame throttling respects speed settings
- Large grids (30x30) may experience reduced smoothness

## Technology Stack

### Core Framework

- **React 19.2.3**: UI library with concurrent rendering
- **TypeScript 5.9.3**: Statically typed JavaScript with strict mode
- **Vite 7.2.4**: Next-generation build tool with HMR

### Styling

- **Tailwind CSS 4.1.17**: Utility-first CSS framework
- **Tailwind Merge 3.4.0**: Smart class name merging
- **Framer Motion 12.38.0**: Declarative animation library

### UI Components

- **Lucide React 1.14.0**: Consistent icon library
- **clsx 2.1.1**: Class name composition utility

### Development Tools

- **Vite React Plugin 5.1.1**: React-specific Vite optimizations
- **Tailwind CSS Vite Plugin 4.1.17**: CSS processing integration
- **Single File Plugin 2.3.0**: Bundle into single HTML file

## Advanced Features

### Maze Quality Metrics

The generated mazes guarantee certain properties:

- **Connectivity**: Path exists between any two cells
- **Optimality**: Single path between any two points (spanning tree)
- **Difficulty**: Start and goal placed at maximum BFS distance
- **Balance**: Random neighbor selection prevents biased maze patterns

### A* Optimality Guarantees

Given an admissible heuristic:

- **Optimal Path**: Found path has minimum cost
- **Completeness**: Finds solution if one exists
- **Efficiency**: Explores fewer nodes than uniform cost search

The Manhattan distance heuristic is admissible for grid movement because actual cost is at least the Manhattan distance.

### Performance Profiling

To evaluate performance on large grids:

1. Set grid size to 30x30
2. Generate maze
3. Run Animate
4. Monitor browser DevTools Performance tab
5. Observe frame rate and rendering time

Bottlenecks typically occur in grid re-renders for cell state changes.

## Extensibility

### Adding New Algorithms

To implement additional maze generation or pathfinding algorithms:

1. Add algorithm function to `src/components/maze/mazeAlgorithms.ts`
2. Follow existing interface patterns (GeneratedMaze, SearchResult)
3. Update MazeVisualizer to call new algorithm
4. Add mode selector option in ControlPanel

### Custom Heuristics

Modify heuristic function in `mazeAlgorithms.ts`:

```typescript
const heuristic = (row, col, goalRow, goalCol) => {
  // Current: Manhattan distance
  // Alternative: Euclidean distance, Chebyshev distance, etc.
};
```

## Notes

This project demonstrates educational visualization of core computer science algorithms through interactive animation. It emphasizes visual understanding of algorithm behavior rather than production-grade routing or optimization. The codebase prioritizes clarity and correctness over extreme performance optimizations, making it suitable for learning and algorithmic analysis.
