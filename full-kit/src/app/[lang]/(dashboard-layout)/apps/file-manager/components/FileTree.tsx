import { useState, useMemo } from 'react';
import { FileItem, FileType } from '../types';
import { Tree } from "@/components/ui/cuicui/ui/cuicui/application-ui/tree/recursive-tree/recursive-tree";
import { FileIcon } from './FileItem';

interface FileTreeProps {
  files: FileItem[];
  selectedFiles: string[];
  onSelect: (id: string) => void;
  onSelectAll?: (fileIds: string[]) => void;
  onAction: (action: string, file: FileItem) => void;
  className?: string;
}

interface TreeNodeProps {
  file: FileItem;
  selectedFiles: string[];
  onSelect: (id: string) => void;
  onAction: (action: string, file: FileItem) => void;
  level?: number;
}

const TreeNode = ({ file, selectedFiles, onSelect, onAction, level = 0 }: TreeNodeProps) => {
  const isSelected = selectedFiles.includes(file.id);
  const hasChildren = file.type === 'folder' && file.items && file.items > 0;
  const itemCount = hasChildren ? ` (${file.items} item${file.items !== 1 ? 's' : ''})` : '';

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(file.id);
  };

  const handleDoubleClick = () => {
    onAction('open', file);
  };

  return (
    <Tree 
      contentTree={
        <div 
          className={`flex items-center py-1 px-2 rounded-md ${isSelected ? 'bg-blue-100 dark:bg-blue-900' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
        >
          <FileIcon type={file.type} className="five-size-xs mr-2" />
          <span className="truncate">
            {file.name}
            {hasChildren && <span className="text-muted-foreground text-xs ml-1">{itemCount}</span>}
          </span>
        </div>
      }
      defaultCollapsed={level > 0}
      depth={level}
      key={file.id}
    >
      {hasChildren && (
        <div className="ml-2">
          {/* In a real implementation, you would fetch children here */}
          <div className="text-xs text-muted-foreground italic py-1 px-2">
            {file.items} item{file.items !== 1 ? 's' : ''} (children not loaded)
          </div>
        </div>
      )}
    </Tree>
  );
};

export function FileTree({ files, selectedFiles, onSelect, onAction, className }: FileTreeProps) {
  const rootFiles = useMemo(() => files.filter(f => !f.path || f.path.length === 0), [files]);

  return (
    <div className={`w-full h-full overflow-y-auto ${className || ''}`}>
      <div className="text-sm font-medium text-muted-foreground px-2 py-1">
        EXPLORER
      </div>
      <div className="mt-1">
      
        {rootFiles.map((file) => (
          <TreeNode
            key={file.id}
            file={file}
            selectedFiles={selectedFiles}
            onSelect={onSelect}
            onAction={onAction}
            level={1}
          />
        ))}

      </div>
    </div>
  );
}

export default FileTree;
