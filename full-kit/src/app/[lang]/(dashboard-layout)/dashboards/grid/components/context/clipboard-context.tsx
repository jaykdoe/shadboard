import React, { createContext, useContext, useState, useCallback } from 'react';

export type ClipboardOperation = 'copy' | 'cut';

export interface ClipboardItem {
  id: string;
  type: 'bookmark' | 'folder';
  data: any; // The actual bookmark or folder object
}

interface ClipboardContextType {
  clipboard: { items: ClipboardItem[]; operation: ClipboardOperation } | null;
  copy: (items: ClipboardItem[]) => void;
  cut: (items: ClipboardItem[]) => void;
  paste: (destFolderId: string, pasteHandler: (items: ClipboardItem[], operation: ClipboardOperation, destFolderId: string) => void) => void;
  clearClipboard: () => void;
}

const ClipboardContext = createContext<ClipboardContextType | undefined>(undefined);

export const ClipboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clipboard, setClipboard] = useState<{ items: ClipboardItem[]; operation: ClipboardOperation } | null>(null);

  const copy = useCallback((items: ClipboardItem[]) => {
    setClipboard({ items, operation: 'copy' });
  }, []);

  const cut = useCallback((items: ClipboardItem[]) => {
    setClipboard({ items, operation: 'cut' });
  }, []);

  const paste = useCallback((destFolderId: string, pasteHandler: (items: ClipboardItem[], operation: ClipboardOperation, destFolderId: string) => void) => {
    if (clipboard) {
      pasteHandler(clipboard.items, clipboard.operation, destFolderId);
      setClipboard(null); // Optionally clear clipboard after paste
    }
  }, [clipboard]);

  const clearClipboard = useCallback(() => {
    setClipboard(null);
  }, []);

  return (
    <ClipboardContext.Provider value={{ clipboard, copy, cut, paste, clearClipboard }}>
      {children}
    </ClipboardContext.Provider>
  );
};

export const useClipboard = () => {
  const ctx = useContext(ClipboardContext);
  if (!ctx) throw new Error('useClipboard must be used within a ClipboardProvider');
  return ctx;
}; 