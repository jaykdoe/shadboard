import React, { useState } from "react";
import FolderView from "./FolderView";
import { moveItemInTree } from "./treeUtils";
import { FolderContent } from "../../GridItem";
import { DndContext, DragEndEvent } from "@dnd-kit/core";

// Example data
const initialTree: FolderContent = {
  type: "folder",
  id: "root-folder",
  title: "Root Folder",
  children: [
    { type: "bookmark", id: "bm1", title: "Google", url: "https://google.com" },
    { type: "folder", id: "sub-folder", title: "Sub Folder", children: [
      { type: "bookmark", id: "bm2", title: "OpenAI", url: "https://openai.com" }
    ]},
    { type: "bookmark", id: "bm3", title: "GitHub", url: "https://github.com" },
  ]
};

export default function FolderTreeTest() {
  const [tree, setTree] = useState<FolderContent>(initialTree);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  function handleMoveItem(itemId: string, destFolderId: string) {
    setTree((prev) => moveItemInTree(prev, itemId, destFolderId));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null);
    setOverId(null);
    if (event.over && event.active.id !== event.over.id) {
      handleMoveItem(String(event.active.id), String(event.over.id));
    }
  }
  function handleDragStart(event: any) {
    setActiveId(String(event.active.id));
  }
  function handleDragOver(event: any) {
    setOverId(event.over ? String(event.over.id) : null);
  }

  return (
    <div className="max-w-xl mx-auto mt-8">
      <h2 className="text-lg font-bold mb-4">Folder/Bookmark Tree DnD Test</h2>
      <DndContext onDragEnd={handleDragEnd} onDragStart={handleDragStart} onDragOver={handleDragOver}>
        <FolderView
          id={tree.id}
          title={tree.title}
          type="folder"
          content={tree}
          onMoveItem={handleMoveItem}
          activeId={activeId}
          overId={overId}
        />
      </DndContext>
    </div>
  );
} 