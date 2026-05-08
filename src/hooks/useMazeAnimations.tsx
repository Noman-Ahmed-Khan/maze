import { useState, useEffect, useCallback } from 'react';

interface AnimationStep {
  visited: { row: number; col: number }[];
  openSet: { row: number; col: number }[];
  current: { row: number; col: number };
}

interface UseMazeAnimationProps {
  animationSteps: AnimationStep[];
  animationSpeed: number;
  onStepChange: (step: AnimationStep) => void;
  onComplete: () => void;
}

interface UseMazeAnimationReturn {
  isAnimating: boolean;
  isRunning: boolean;
  currentStep: number;
  startAnimation: () => void;
  pauseAnimation: () => void;
  resumeAnimation: () => void;
  toggleAnimation: () => void;
  resetAnimation: () => void;
}

export function useMazeAnimation({
  animationSteps,
  animationSpeed,
  onStepChange,
  onComplete,
}: UseMazeAnimationProps): UseMazeAnimationReturn {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Core animation loop — unchanged from original logic
  useEffect(() => {
    if (!isAnimating || animationSteps.length === 0) return;

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const next = prev + 1;

        if (next >= animationSteps.length) {
          setIsAnimating(false);
          setIsRunning(false);
          onComplete();
          return prev;
        }

        onStepChange(animationSteps[next]);
        return next;
      });
    }, animationSpeed);

    return () => clearInterval(interval);
  }, [isAnimating, animationSteps, animationSpeed, onStepChange, onComplete]);

  const startAnimation = useCallback(() => {
    setCurrentStep(0);
    setIsAnimating(true);
    setIsRunning(true);
  }, []);

  const pauseAnimation = useCallback(() => {
    setIsAnimating(false);
  }, []);

  const resumeAnimation = useCallback(() => {
    setIsAnimating(true);
  }, []);

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev);
    setIsRunning(prev => !prev);
  }, []);

  const resetAnimation = useCallback(() => {
    setIsAnimating(false);
    setIsRunning(false);
    setCurrentStep(0);
  }, []);

  return {
    isAnimating,
    isRunning,
    currentStep,
    startAnimation,
    pauseAnimation,
    resumeAnimation,
    toggleAnimation,
    resetAnimation,
  };
}