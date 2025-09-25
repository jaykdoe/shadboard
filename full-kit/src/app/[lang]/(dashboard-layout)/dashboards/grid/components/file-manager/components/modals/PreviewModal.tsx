import { File, FileText, FileImage, FileCode, FileType2, Download, X } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { FileItem } from "../../types"
import { formatDate } from "../../utils/fileUtils"

interface PreviewModalProps {
  isOpen: boolean
  onClose: () => void
  file: FileItem | null
  onDownload: () => void
}

const getPreviewContent = (file: FileItem) => {
  switch (file.type) {
    case 'image':
      return (
        <div className="flex justify-center p-4">
          <img 
            src={`/placeholder.svg?text=${encodeURIComponent(file.name)}`} 
            alt={file.name} 
            className="max-h-[60vh] max-w-full object-contain"
          />
        </div>
      )
    case 'pdf':
      return (
        <div className="h-[60vh] w-full bg-muted flex items-center justify-center">
          <FileType2 className="h-24 w-24 text-red-500" />
        </div>
      )
    case 'document':
      return (
        <div className="h-[60vh] w-full bg-muted flex items-center justify-center">
          <FileText className="h-24 w-24 text-yellow-500" />
        </div>
      )
    case 'code':
      return (
        <div className="h-[60vh] w-full bg-muted flex items-center justify-center">
          <FileCode className="h-24 w-24 text-purple-500" />
        </div>
      )
    default:
      return (
        <div className="h-[60vh] w-full bg-muted flex items-center justify-center">
          <File className="h-24 w-24 text-gray-500" />
        </div>
      )
  }
}

export const PreviewModal = ({
  isOpen,
  onClose,
  file,
  onDownload,
}: PreviewModalProps) => {
  if (!file) return null

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <DialogTitle className="truncate max-w-[80%]">{file.name}</DialogTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon" onClick={onDownload}>
                <Download className="h-4 w-4" />
                <span className="sr-only">Download</span>
              </Button>
              <Button variant="outline" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-4">
          {getPreviewContent(file)}
          
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Type</p>
              <p className="capitalize">{file.type}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Size</p>
              <p>{file.size}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Modified</p>
              <p>{formatDate(file.modified)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Location</p>
              <p>{file.path.join(' / ')}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
