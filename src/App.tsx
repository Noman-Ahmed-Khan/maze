import React, { useCallback, useRef, useState } from 'react';
import AppShell from './layouts/AppShell';
import SidePanel from './components/ui/SidePanel';
import ControlPanel from './components/controls/ControlPanel';
import MazeVisualizer, { MazeHandlers } from './components/maze/MazeVisualizer';
import type { EditMode, MazeStats } from './types';

const INITIAL_STATS: MazeStats = {
  nodesExplored: 0,
  pathLength: 0,
  totalCost: 0,
};

const NOOP = () => {};

const App: React.FC = () => {
  const [mazeSize, setMazeSize] = useState(20);
  const [stats, setStats] = useState<MazeStats>(INITIAL_STATS);
  const [mode, setMode] = useState<EditMode>('wall');
  const [isRunning, setIsRunning] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(60);

  const handlersRef = useRef<MazeHandlers>({
    generateMaze: NOOP,
    handleRunAStar: NOOP,
    startAnimation: NOOP,
    togglePause: NOOP,
    clearPath: NOOP,
    reset: NOOP,
    hasStartAndGoal: false,
    hasAnimationSteps: false,
  });

  const [, forceUpdate] = useState({});

  const registerHandlers = useCallback((handlers: MazeHandlers) => {
    handlersRef.current = handlers;
    forceUpdate({});
  }, []);

  const handleMazeSizeChange = (value: number) => {
    const clamped = Math.min(30, Math.max(8, Math.round(value)));
    setMazeSize(clamped);
  };

  const h = handlersRef.current;

  return (
    <AppShell>
      <div className="grid h-full min-h-0 grid-cols-1 grid-rows-[minmax(0,1fr)_auto] gap-3 xl:grid-cols-[minmax(0,1fr)_224px] xl:grid-rows-1 2xl:grid-cols-[minmax(0,1fr)_238px]">
        <section className="min-h-0 min-w-0">
          <MazeVisualizer
            size={mazeSize}
            onStatsUpdate={setStats}
            mode={mode}
            isRunning={isRunning}
            isAnimating={isAnimating}
            animationSpeed={animationSpeed}
            setIsRunning={setIsRunning}
            setIsAnimating={setIsAnimating}
            registerHandlers={registerHandlers}
          />
        </section>

        <aside className="grid min-h-0 content-start gap-2 lg:grid-cols-2 xl:grid-cols-1">
          <ControlPanel
            mode={mode}
            onModeChange={setMode}
            onGenerateMaze={h.generateMaze}
            onRunAStar={h.handleRunAStar}
            onAnimate={h.startAnimation}
            onTogglePause={h.togglePause}
            onClearPath={h.clearPath}
            onReset={h.reset}
            isRunning={isRunning}
            isAnimating={isAnimating}
            hasAnimationSteps={h.hasAnimationSteps}
            hasStartAndGoal={h.hasStartAndGoal}
            animationSpeed={animationSpeed}
            onSpeedChange={setAnimationSpeed}
          />

          <SidePanel
            mazeSize={mazeSize}
            onMazeSizeChange={handleMazeSizeChange}
            stats={stats}
            isRunning={isRunning}
          />
        </aside>
      </div>
    </AppShell>
  );
};

export default App;
