import React, { useState, useCallback } from "react";
import { FolderContent, BookmarkContent, GridItemProps } from "../../GridItem";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { ChevronRight, FolderIcon, Globe } from "lucide-react";
import { TreeContextMenu } from "../context-menu/menu";
import { AnimatePresence, motion } from "framer-motion";
import { RenameDialog, DeleteDialog, NewBookmarkDialog } from "../dialogs/tree-dialogs";
import { useHotkeys } from "react-hotkeys-hook";
import { SelectionProvider, useSelection } from "../context/selection-context";
import { useTreeKeyboard } from "../hooks/use-tree-keyboard";
import { KeyboardShortcutsDialog } from "../dialogs/keyboard-shortcuts";
import { useClipboard, ClipboardItem } from "../context/clipboard-context";

// Helper to get unique id for dnd-kit
function getItemId(item: BookmarkContent | FolderContent) {
  return item.type + ":" + (item as any).id;
}

interface BookmarkItemProps {
  bookmark: BookmarkContent;
  onDragStart: (id: string) => void;
  activeId: string | null;
  onRename: (newTitle: string) => void;
  onDelete: () => void;
}

function DraggableBookmark({ bookmark, onDragStart, activeId, onRename, onDelete }: BookmarkItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: getItemId(bookmark),
  });
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const { isSelected, toggleSelection, focusedId } = useSelection();
  const itemId = getItemId(bookmark);
  const { copy, cut, paste, clipboard } = useClipboard();

  const handleCopyUrl = () => {
    if (bookmark.url) {
      navigator.clipboard.writeText(bookmark.url);
    }
  };

  const handleOpenUrl = () => {
    if (bookmark.url) {
      window.open(bookmark.url, '_blank');
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSelection(itemId, e.ctrlKey || e.shiftKey);
  };

  const handleCopy = () => {
    copy([{ id: bookmark.id, type: "bookmark", data: bookmark }]);
  };

  const handleCut = () => {
    cut([{ id: bookmark.id, type: "bookmark", data: bookmark }]);
  };

  const handlePaste = () => {
    // Paste into the parent folder (for now, assume root)
    paste("root", (items, operation, destId) => {
      // TODO: implement actual paste logic
      console.log("Paste", { items, operation, destId });
    });
  };

  return (
    <TreeContextMenu
      type="bookmark"
      onRename={() => setRenameOpen(true)}
      onDelete={() => setDeleteOpen(true)}
      onCopyUrl={handleCopyUrl}
      onOpenUrl={handleOpenUrl}
      onCopy={handleCopy}
      onCut={handleCut}
      onPaste={handlePaste}
    >
      <>
        <div 
          ref={setNodeRef} 
          {...attributes} 
          {...listeners} 
          onClick={handleClick}
          className={cn(
            "bookmark-dnd flex items-center gap-2 px-2 py-1 rounded cursor-pointer",
            (isDragging || activeId === itemId) && "opacity-50",
            isSelected(itemId) && "bg-primary/10",
            focusedId === itemId && "ring-2 ring-primary",
            "hover:bg-zinc-200 dark:hover:bg-zinc-700/50"
          )}
          tabIndex={0}
        >
          <Globe className="h-4 w-4" />
          <span className="text-sm truncate">{bookmark.title}</span>
        </div>
        <RenameDialog
          open={renameOpen}
          onOpenChange={setRenameOpen}
          title="Rename Bookmark"
          currentName={bookmark.title}
          onRename={onRename}
        />
        <DeleteDialog
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          title="Delete Bookmark"
          description={`Are you sure you want to delete "${bookmark.title}"?`}
          onDelete={onDelete}
        />
      </>
    </TreeContextMenu>
  );
}

interface FolderItemProps {
  folder: FolderContent;
  children: React.ReactNode;
  onDragStart: (id: string) => void;
  activeId: string | null;
  onRename: (newTitle: string) => void;
  onDelete: () => void;
  onNewFolder: () => void;
  onNewBookmark: (title: string, url: string) => void;
}

function DraggableFolder({ folder, children, onDragStart, activeId, onRename, onDelete, onNewFolder, onNewBookmark }: FolderItemProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [renameOpen, setRenameOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [newBookmarkOpen, setNewBookmarkOpen] = useState(false);
  const { isSelected, toggleSelection, focusedId } = useSelection();
  const itemId = getItemId(folder);
  const { copy, cut, paste, clipboard } = useClipboard();

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: itemId,
  });

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSelection(itemId, e.ctrlKey || e.shiftKey);
  };

  const handleExpandClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(prev => !prev);
  };

  const handleCopy = () => {
    copy([{ id: folder.id, type: "folder", data: folder }]);
  };

  const handleCut = () => {
    cut([{ id: folder.id, type: "folder", data: folder }]);
  };

  const handlePaste = () => {
    // Paste into this folder
    paste(folder.id, (items, operation, destId) => {
      // TODO: implement actual paste logic
      console.log("Paste", { items, operation, destId });
    });
  };

  return (
    <>
      <TreeContextMenu
        type="folder"
        onRename={() => setRenameOpen(true)}
        onDelete={() => setDeleteOpen(true)}
        onNewFolder={onNewFolder}
        onNewBookmark={() => setNewBookmarkOpen(true)}
        onCopy={handleCopy}
        onCut={handleCut}
        onPaste={handlePaste}
      >
        <div 
          ref={setNodeRef} 
          {...attributes} 
          {...listeners} 
          className={cn(
            "folder-dnd",
            (isDragging || activeId === itemId) && "opacity-50"
          )}
          onClick={handleClick}
          tabIndex={0}
        >
          <div 
            className={cn(
              "flex items-center gap-2 px-2 py-1 rounded cursor-pointer",
              isSelected(itemId) && "bg-primary/10",
              focusedId === itemId && "ring-2 ring-primary",
              "hover:bg-zinc-200 dark:hover:bg-zinc-700/50"
            )}
          >
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleExpandClick}
            >
              <ChevronRight className="h-4 w-4" />
            </motion.div>
            <FolderIcon className="h-4 w-4" />
            <span className="text-sm font-medium">{folder.title}</span>
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ overflow: "hidden" }}
              >
                {children}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </TreeContextMenu>

      <RenameDialog
        open={renameOpen}
        onOpenChange={setRenameOpen}
        title="Rename Folder"
        currentName={folder.title}
        onRename={onRename}
      />

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Folder"
        description={`Are you sure you want to delete "${folder.title}" and all its contents?`}
        onDelete={onDelete}
      />

      <NewBookmarkDialog
        open={newBookmarkOpen}
        onOpenChange={setNewBookmarkOpen}
        onAdd={onNewBookmark}
      />
    </>
  );
}

function DroppableFolder({ folder, children, overId }: { folder: FolderContent; children: React.ReactNode; overId: string | null }) {
  const { setNodeRef, isOver: isDropping } = useDroppable({
    id: getItemId(folder),
  });
  const isOver = overId === getItemId(folder) || isDropping;
  return (
    <div 
      ref={setNodeRef} 
      className={cn(
        "droppable-folder transition-colors",
        isOver && "ring-1 ring-emerald-500/50 bg-emerald-500/10 rounded"
      )}
    >
      {children}
    </div>
  );
}

interface FolderViewProps extends GridItemProps {
  onMoveItem?: (itemId: string, destFolderId: string) => void;
  activeId?: string | null;
  overId?: string | null;
  className?: string;
  onRename?: (id: string, newTitle: string) => void;
  onDelete?: (ids: string[]) => void;
  onNewFolder?: (parentId: string) => void;
  onNewBookmark?: (parentId: string, title: string, url: string) => void;
}

export default function FolderView(props: FolderViewProps) {
  const content = props.content as FolderContent;
  const { activeId, overId, className, onRename, onDelete, onNewFolder, onNewBookmark } = props;
  
  if (!content) return null;

  const handleToggleExpand = useCallback((id: string) => {
    // Implementation depends on how you want to handle folder expansion state
    // You might want to lift this state up to the parent component
  }, []);

  return (
    <SelectionProvider items={[content, ...content.children]} getItemId={getItemId}>
      <div className="relative">
        <div className="absolute top-2 right-2">
          <KeyboardShortcutsDialog />
        </div>
        <DraggableFolder 
          folder={content} 
          onDragStart={() => {}} 
          activeId={activeId || null}
          onRename={(newTitle) => onRename?.(content.id, newTitle)}
          onDelete={() => onDelete?.([content.id])}
          onNewFolder={() => onNewFolder?.(content.id)}
          onNewBookmark={(title, url) => onNewBookmark?.(content.id, title, url)}
        >
          <div className={cn("folder-item", className)}>
            <DroppableFolder folder={content} overId={overId}>
              <div className="space-y-1">
                {content.children.map((child) => {
                  if (child.type === "bookmark") {
                    return (
                      <DraggableBookmark 
                        key={child.id} 
                        bookmark={child} 
                        onDragStart={() => {}} 
                        activeId={activeId || null}
                        onRename={(newTitle) => onRename?.(child.id, newTitle)}
                        onDelete={() => onDelete?.([child.id])}
                      />
                    );
                  }
                  if (child.type === "folder") {
                    return (
                      <FolderView
                        key={child.id}
                        id={child.id}
                        title={child.title}
                        type="folder"
                        content={child}
                        onMoveItem={props.onMoveItem}
                        activeId={activeId}
                        overId={overId}
                        onRename={onRename}
                        onDelete={onDelete}
                        onNewFolder={onNewFolder}
                        onNewBookmark={onNewBookmark}
                      />
                    );
                  }
                  return null;
                })}
              </div>
            </DroppableFolder>
          </div>
        </DraggableFolder>
      </div>
    </SelectionProvider>
  );
} 