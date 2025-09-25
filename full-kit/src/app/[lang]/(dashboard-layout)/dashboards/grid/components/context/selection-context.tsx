import React, { createContext, useContext, useCallback, useState } from 'react';
import { FolderContent, BookmarkContent } from '../../GridItem';

type TreeItem = FolderContent | BookmarkContent;

interface SelectionContextType {
  selectedIds: Set<string>;
  focusedId: string | null;
  isSelected: (id: string) => boolean;
  toggleSelection: (id: string, multiSelect: boolean) => void;
  setFocusedId: (id: string | null) => void;
  clearSelection: () => void;
  selectRange: (startId: string, endId: string) => void;
}

const SelectionContext = createContext<SelectionContextType | null>(null);

interface SelectionProviderProps {
  children: React.ReactNode;
  items: TreeItem[];
  getItemId: (item: TreeItem) => string;
}

export function SelectionProvider({ children, items, getItemId }: SelectionProviderProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [focusedId, setFocusedId] = useState<string | null>(null);

  // Flatten the tree structure for keyboard navigation
  const flattenTree = useCallback((items: TreeItem[]): TreeItem[] => {
    return items.reduce((flat: TreeItem[], item) => {
      flat.push(item);
      if ('children' in item) {
        flat.push(...flattenTree(item.children));
      }
      return flat;
    }, []);
  }, []);

  const isSelected = useCallback((id: string) => {
    return selectedIds.has(id);
  }, [selectedIds]);

  const toggleSelection = useCallback((id: string, multiSelect: boolean) => {
    setSelectedIds(prev => {
      const newSelection = new Set(multiSelect ? prev : []);
      if (prev.has(id)) {
        newSelection.delete(id);
      } else {
        newSelection.add(id);
      }
      return newSelection;
    });
    setFocusedId(id);
  }, []);

  const selectRange = useCallback((startId: string, endId: string) => {
    const flatItems = flattenTree(items);
    const startIndex = flatItems.findIndex(item => getItemId(item) === startId);
    const endIndex = flatItems.findIndex(item => getItemId(item) === endId);
    
    if (startIndex === -1 || endIndex === -1) return;
    
    const [start, end] = startIndex < endIndex 
      ? [startIndex, endIndex] 
      : [endIndex, startIndex];
    
    const rangeIds = flatItems
      .slice(start, end + 1)
      .map(item => getItemId(item));
    
    setSelectedIds(new Set(rangeIds));
    setFocusedId(endId);
  }, [items, getItemId]);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
    setFocusedId(null);
  }, []);

  const value = {
    selectedIds,
    focusedId,
    isSelected,
    toggleSelection,
    setFocusedId,
    clearSelection,
    selectRange,
  };

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  const context = useContext(SelectionContext);
  if (!context) {
    throw new Error('useSelection must be used within a SelectionProvider');
  }
  return context;
} 