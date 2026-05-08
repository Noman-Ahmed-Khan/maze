import { useEffect } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type { Point, SearchStep } from './mazeAlgorithms';

interface UseMazeAnimationLoopProps {
  animationPath: Point[];
  animationSpeed: number;
  animationSteps: SearchStep[];
  isAnimating: boolean;
  setCurrentStep: Dispatch<SetStateAction<number>>;
  setIsAnimating: (value: boolean) => void;
  setIsRunning: (value: boolean) => void;
  setOpenSet: Dispatch<SetStateAction<Point[]>>;
  setPath: Dispatch<SetStateAction<Point[]>>;
  setVisited: Dispatch<SetStateAction<Point[]>>;
}

export const useMazeAnimationLoop = ({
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
}: UseMazeAnimationLoopProps) => {
  useEffect(() => {
    if (!isAnimating || animationSteps.length === 0) return;

    const interval = window.setInterval(() => {
      setCurrentStep(prev => {
        const step = animationSteps[prev];
        if (!step) {
          setIsAnimating(false);
          setIsRunning(false);
          setPath(animationPath);
          setOpenSet([]);
          return prev;
        }

        setVisited(step.visited);
        setOpenSet(step.openSet);

        const next = prev + 1;
        if (next >= animationSteps.length) {
          setIsAnimating(false);
          setIsRunning(false);
          setPath(animationPath);
          setOpenSet([]);
        }
        return next;
      });
    }, animationSpeed);

    return () => window.clearInterval(interval);
  }, [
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
  ]);
};
