import React from "react";
import { BookmarkContent, GridItemProps } from "../../GridItem";

export default function BookmarkItem(props: GridItemProps) {
  const content = props.content as BookmarkContent;
  if (!content) return null;
  return (
    <div className="bookmark-item flex items-center p-4 bg-white/80 dark:bg-zinc-900 rounded shadow">
      {content.favicon && (
        <img src={content.favicon} alt="favicon" className="w-6 h-6 mr-2" />
      )}
      <a href={content.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
        {content.title}
      </a>
    </div>
  );
} 