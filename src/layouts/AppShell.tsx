import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../animations/variants';

interface AppShellProps {
  children: React.ReactNode;
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="flex h-dvh overflow-hidden bg-neutral-950 font-mono text-neutral-100">
      <div className="flex min-h-0 w-full flex-col">
        <motion.header
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="flex-shrink-0 border-b border-white/10 bg-neutral-950 px-4 py-2.5"
        >
          <div className="mx-auto flex max-w-[1050px] items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-neutral-900">
                <span className="text-sm font-bold text-white">&gt;_</span>
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-base font-bold leading-tight text-white">
                  PathNet
                </h1>
                <p className="truncate text-[7px] font-semibold uppercase tracking-wider text-neutral-400">
                  A* Maze Solver
                </p>
              </div>
            </div>
          </div>
        </motion.header>

        <main className="min-h-0 flex-1">
          <div className="mx-auto h-full max-w-[1050px] px-3 py-2.5 sm:px-4">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppShell;
