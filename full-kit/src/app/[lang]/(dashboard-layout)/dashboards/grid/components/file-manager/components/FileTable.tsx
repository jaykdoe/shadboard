import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileItem } from "../types"
import { FileItem as FileItemComponent } from "./FileItem"

interface FileTableProps {
  files: FileItem[]
  selectedFiles: string[]
  onSelect: (id: string) => void
  onSelectAll: (fileIds: string[]) => void
  onAction: (action: string, file: FileItem) => void
}

export const FileTable = ({
  files,
  selectedFiles,
  onSelect,
  onSelectAll,
  onAction,
}: FileTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead className="w-[40px]">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            checked={selectedFiles.length === files.length && files.length > 0}
            onChange={() => onSelectAll(files.map((f) => f.id))}
            aria-label="Select all"
          />
        </TableHead>
        <TableHead className="w-[300px]">Name</TableHead>
        <TableHead>Size</TableHead>
        <TableHead>Modified</TableHead>
        <TableHead className="w-[80px]">Actions</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {files.length > 0 ? (
        files.map((file) => (
          <FileItemComponent
            key={file.id}
            file={file}
            isSelected={selectedFiles.includes(file.id)}
            viewMode="list"
            onSelect={onSelect}
            onAction={onAction}
          />
        ))
      ) : (
        <TableRow>
          <TableCell colSpan={5} className="h-24 text-center">
            No files found
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  </Table>
)
