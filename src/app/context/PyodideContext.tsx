'use client';

import React, { createContext, useContext } from 'react';
import { usePyodide } from '../hooks/usePyodide';

type PyodideContextValue = ReturnType<typeof usePyodide>;

const PyodideContext = createContext<PyodideContextValue | null>(null);

/**
 * PyodideProvider keeps the Pyodide environment loaded across all route changes.
 * Placed in the root layout so it never unmounts - Pyodide stays in memory
 * when navigating to About, Documentation, Changelog, etc.
 * usePyodide auto-initializes on mount.
 */
export function PyodideProvider({ children }: { children: React.ReactNode }) {
  const pyodideState = usePyodide();

  return (
    <PyodideContext.Provider value={pyodideState}>
      {children}
    </PyodideContext.Provider>
  );
}

export function usePyodideContext(): PyodideContextValue {
  const ctx = useContext(PyodideContext);
  if (!ctx) {
    throw new Error('usePyodideContext must be used within PyodideProvider');
  }
  return ctx;
}
