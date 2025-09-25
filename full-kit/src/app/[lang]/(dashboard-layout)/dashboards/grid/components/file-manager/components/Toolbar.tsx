import { Search, Plus, Upload, List, Grid, X, Download, Trash2, Move, FolderTree } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface ToolbarProps {
  searchQuery: string
  viewMode: "list" | "grid" | "tree"
  selectedCount: number
  onSearchChange: (value: string) => void
  onViewModeChange: (mode: "list" | "grid" | "tree") => void
  onNewFolder: () => void
  onUpload: () => void
  onDeselect: () => void
  onBulkAction: (action: string) => void
}

export const Toolbar = ({
  searchQuery,
  viewMode,
  selectedCount,
  onSearchChange,
  onViewModeChange,
  onNewFolder,
  onUpload,
  onDeselect,
  onBulkAction,
}: ToolbarProps) => (
  <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 p-4 border-b">
    <div className="flex-1 flex flex-col space-y-2 md:flex-row md:items-center md:space-x-4 md:space-y-0">
      <div className="relative w-full md:w-auto">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search files..."
          className="w-full pl-8 md:w-[200px] lg:w-[300px]"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {selectedCount > 0 && (
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Button variant="ghost" size="sm" onClick={onDeselect}>
            <X className="h-4 w-4 mr-2" />
            Deselect
          </Button>
          <span>
            {selectedCount} item{selectedCount !== 1 ? "s" : ""} selected
          </span>
        </div>
      )}
    </div>

    <div className="flex items-center space-x-2">
      {selectedCount > 0 ? (
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => onBulkAction("download")}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button variant="outline" size="sm" onClick={() => onBulkAction("move")}>
            <Move className="h-4 w-4 mr-2" />
            Move
          </Button>
          <Button variant="destructive" size="sm" onClick={() => onBulkAction("delete")}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      ) : (
        <>
          <Button variant="outline" size="sm" onClick={onNewFolder}>
            <Plus className="h-4 w-4 mr-2" />
            New Folder
          </Button>
          <Button size="sm" onClick={onUpload}>
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          <div className="hidden md:flex border rounded-md">
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8 rounded-r-none"
              onClick={() => onViewModeChange("list")}
            >
              <List className="h-4 w-4" />
              <span className="sr-only">List view</span>
            </Button>
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8 rounded-l-none"
              onClick={() => onViewModeChange("grid")}
            >
              <Grid className="h-4 w-4" />
              <span className="sr-only">Grid view</span>
            </Button>
            <Button
              variant={viewMode === "tree" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8 rounded-l-none"
              onClick={() => onViewModeChange("tree")}
            >
              <FolderTree className="h-4 w-4" />
              <span className="sr-only">Tree view</span>
            </Button>
          </div>
        </>
      )}
    </div>
  </div>
)
