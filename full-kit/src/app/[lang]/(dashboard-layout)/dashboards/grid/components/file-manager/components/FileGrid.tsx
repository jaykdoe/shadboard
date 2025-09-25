import { type FileItem } from "../types"
import { FileItem as FileItemComponent } from "./FileItem"

interface FileGridProps {
  files: FileItem[]
  selectedFiles: string[]
  onSelect: (id: string) => void
  onAction: (action: string, file: FileItem) => void
}

export const FileGrid = ({
  files,
  selectedFiles,
  onSelect,
  onAction,
}: FileGridProps) => {
  if (files.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        No files found
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
      {files.map((file) => (
        <FileItemComponent
          key={file.id}
          file={file}
          isSelected={selectedFiles.includes(file.id)}
          viewMode="grid"
          onSelect={onSelect}
          onAction={onAction}
        />
      ))}
    </div>
  )
}
