import React, { createContext, useContext, useState, useCallback } from 'react';

// Generic type for state (can be file tree, grid, etc.)
type StateType<T> = T;

type HistoryContextType<T> = {
  state: StateType<T>;
  setState: (updater: (prev: StateType<T>) => StateType<T>, options?: { skipHistory?: boolean }) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  clearHistory: () => void;
};

export function createHistoryContext<T>(initialState: StateType<T>) {
  const HistoryContext = createContext<HistoryContextType<T> | undefined>(undefined);

  const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setStateInternal] = useState<StateType<T>>(initialState);
    const [undoStack, setUndoStack] = useState<StateType<T>[]>([]);
    const [redoStack, setRedoStack] = useState<StateType<T>[]>([]);

    const setState = useCallback((updater: (prev: StateType<T>) => StateType<T>, options?: { skipHistory?: boolean }) => {
      setStateInternal(prev => {
        const next = updater(prev);
        if (!options?.skipHistory && prev !== next) {
          setUndoStack(stack => [...stack, prev]);
          setRedoStack([]);
        }
        return next;
      });
    }, []);

    const undo = useCallback(() => {
      setUndoStack(stack => {
        if (stack.length === 0) return stack;
        setRedoStack(redo => [state, ...redo]);
        setStateInternal(stack[stack.length - 1]);
        return stack.slice(0, -1);
      });
    }, [state]);

    const redo = useCallback(() => {
      setRedoStack(stack => {
        if (stack.length === 0) return stack;
        setUndoStack(undo => [...undo, state]);
        setStateInternal(stack[0]);
        return stack.slice(1);
      });
    }, [state]);

    const clearHistory = useCallback(() => {
      setUndoStack([]);
      setRedoStack([]);
    }, []);

    const value: HistoryContextType<T> = {
      state,
      setState,
      undo,
      redo,
      canUndo: undoStack.length > 0,
      canRedo: redoStack.length > 0,
      clearHistory,
    };

    return (
      <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>
    );
  };

  const useHistory = () => {
    const ctx = useContext(HistoryContext);
    if (!ctx) throw new Error('useHistory must be used within a HistoryProvider');
    return ctx;
  };

  return { HistoryProvider, useHistory };
} 