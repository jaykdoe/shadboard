import { File, Folder, FileText, FileImage, FileCode, FileType2 } from "lucide-react"
import '@/public/icons/files/styles/file-icon-vivid.css'
import '@/public/icons/files/styles/file-icon-extra.css'
import { FileItem as FileItemType, FileType } from "../types"
import { formatDate } from "../utils/fileUtils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreVertical, Eye, Download, Edit, Move, Trash2 } from "lucide-react"

interface FileItemProps {
  file: FileItemType
  isSelected: boolean
  viewMode: "list" | "grid" | "tree"
  onSelect: (id: string) => void
  onAction: (action: string, file: FileItemType) => void
}

export const FileIcon = ({ type, className = "" }: { type: FileType; className?: string }) => {
  switch (type) {
    case "folder":
      // return <Folder className={`h-5 w-5 text-blue-500 ${className}`} />
      return <div className={`text-vlue-500 fiv-ext fiv-icon-folder ${className}`}></div>
    case "pdf":
      // return <FileType2 className={`h-5 w-5 text-red-500 ${className}`} />
      return <div className={`text-vlue-500 fiv-viv fiv-icon-pdf ${className}`}></div>
    case "image":
      // return <FileImage className={`h-5 w-5 text-green-500 ${className}`} />
      return <div className={`text-vlue-500 fiv-viv fiv-icon-image ${className}`}></div>
    case "document":
      // return <FileText className={`h-5 w-5 text-yellow-500 ${className}`} />
      return <div className={`text-vlue-500 fiv-viv fiv-icon-docx ${className}`}></div>
    case "code":
      // return <FileCode className={`h-5 w-5 text-purple-500 ${className}`} />
      return <div className={`text-vlue-500 fiv-viv fiv-icon-js ${className}`}></div>
    default:
      return <File className={`text-gray-500 ${className}`} />
  }
}

export const FileItem = ({ file, isSelected, viewMode, onSelect, onAction }: FileItemProps) => {
  if (viewMode === "list") {
    return (
      <tr className={isSelected ? "bg-muted/50" : ""}>
        <td className="w-10 px-4">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onSelect(file.id)}
            aria-label={`Select ${file.name}`}
          />
        </td>
        <td>
          <div
            className="flex items-center space-x-2 cursor-pointer py-2"
            onClick={() => onAction("open", file)}
          >
            <FileIcon type={file.type} className="fiv-size-xs" />
            <span className="font-medium">{file.name}</span>
          </div>
        </td>
        <td>
          {file.type === "folder" ? `${file.items} item${file.items !== 1 ? "s" : ""}` : file.size}
        </td>
        <td>{formatDate(file.modified)}</td>
        <td className="w-16">
          <FileActions file={file} onAction={onAction} />
        </td>
      </tr>
    )
  }

  // Grid view
  return (
    <div
      className={`relative group rounded-lg border bg-card p-2 transition-all hover:shadow-md ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
    >
      <div className="absolute top-2 right-2">
        <Checkbox
          checked={isSelected}
          onCheckedChange={() => onSelect(file.id)}
          aria-label={`Select ${file.name}`}
        />
      </div>

      <div
        className="flex flex-col items-center p-4 cursor-pointer"
        onClick={() => onAction("open", file)}
      >
        <div className="mb-2 text-4xl">
          <FileIcon type={file.type} className="fiv-size-md" />
        </div>
        <div className="text-center">
          <p className="font-medium truncate w-full max-w-[120px]">{file.name}</p>
          <p className="text-xs text-muted-foreground">
            {file.type === "folder" ? `${file.items} item${file.items !== 1 ? "s" : ""}` : file.size}
          </p>
        </div>
      </div>

      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <FileActions file={file} onAction={onAction} />
      </div>
    </div>
  )
}

const FileActions = ({
  file,
  onAction,
}: {
  file: FileItemType
  onAction: (action: string, file: FileItemType) => void
}) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon" className="h-8 w-8">
        <MoreVertical className="h-4 w-4" />
        <span className="sr-only">Actions</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem onClick={() => onAction("open", file)}>
        {file.type === "folder" ? (
          <>
            <Folder className="h-4 w-4 mr-2" />
            Open
          </>
        ) : (
          <>
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </>
        )}
      </DropdownMenuItem>

      <DropdownMenuItem onClick={() => onAction("download", file)}>
        <Download className="h-4 w-4 mr-2" />
        {file.type === "folder" ? "Download as ZIP" : "Download"}
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem onClick={() => onAction("rename", file)}>
        <Edit className="h-4 w-4 mr-2" />
        Rename
      </DropdownMenuItem>

      <DropdownMenuItem onClick={() => onAction("move", file)}>
        <Move className="h-4 w-4 mr-2" />
        Move
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem
        onClick={() => onAction("delete", file)}
        className="text-destructive focus:text-destructive"
      >
        <Trash2 className="h-4 w-4 mr-2" />
        Delete
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)
const DropdownMenuSeparator = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`-mx-1 my-1 h-px bg-border ${className}`} {...props} />
)
