# Maze Pathfinding Visualizer

This project is a maze generation and pathfinding visualizer built with React, TypeScript, and Vite.

The application allows users to generate a random maze, place start and goal points, draw or erase walls, and solve the maze using the A* search algorithm. It includes animated visualization of the search process and performance metrics for each run.

## Features

- Random maze generation with a depth-first maze carving algorithm.
- Interactive grid editor to place start and goal points.
- Wall drawing and erasing modes with click-and-drag support.
- A* pathfinding implementation with Manhattan distance heuristic.
- Animated search visualization showing visited nodes, open set, and path.
- Grid size control from 8x8 to 30x30.
- Runtime metrics for nodes explored, path length, and total cost.

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm or an equivalent package manager

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local Vite URL displayed in the terminal to view the app.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

### Control Panel

- `Generate Maze`: Create a new random maze layout.
- `Solve`: Run the A* algorithm and display the final path.
- `Animate`: Animate the search process step by step.
- `Pause` / `Resume`: Pause or resume animation when available.
- `Clear`: Clear the current search state while keeping the maze.
- `Reset`: Reset the grid to an empty state and clear search data.

### Modes

- `wall`: Draw walls by clicking or dragging on the grid.
- `erase`: Remove walls from the grid.
- `start`: Place the start point on an open cell.
- `goal`: Place the goal point on an open cell.

### Grid Size

Use the size input or slider to set the maze dimensions between 8x8 and 30x30.

### Status and Legend

The bottom legend explains the cell states:

- Empty cell
- Wall
- Visited node
- Open set node
- Final path
- Start location
- Goal location

The status bar updates with the current mode, search progress, and results.

## Architecture

### Key Components

- `src/App.tsx`: Application entry point and layout orchestration.
- `src/components/maze/MazeVisualizer.tsx`: Core maze logic and control registration.
- `src/components/maze/MazeVisualizerView.tsx`: Grid rendering and status display.
- `src/components/maze/mazeAlgorithms.ts`: Maze generation and A* search algorithm.
- `src/components/controls/ControlPanel.tsx`: UI for run controls and action buttons.
- `src/components/ui/SidePanel.tsx`: Grid settings, metrics, and A* formula explanation.

### Data Flow

- The grid is stored in component state as a 2D array of cells.
- User interactions update cell state and reset prior search results.
- Running or animating the algorithm produces visited nodes, open set history, and the shortest path.
- Metrics are calculated from the algorithm results and displayed in the side panel.

## Project Structure

- `src/`: main application source files
- `src/components/`: reusable UI and maze components
- `src/hooks/`: custom hooks
- `src/layouts/`: application shell and page layout
- `src/styles/`: global CSS definitions
- `src/utils/`: utility functions and class helpers

## Dependencies

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- clsx
- tailwind-merge

## Notes

This project is designed as a visual demonstration of maze pathfinding and search algorithm behavior, with a focus on interaction and animation rather than production routing or backend integration.
