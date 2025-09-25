import { Trash2 } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { FileItem } from "../../types"

interface DeleteModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  file: FileItem | null
  selectedCount: number
}

export const DeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
  file,
  selectedCount,
}: DeleteModalProps) => {
  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  const isMultiple = selectedCount > 1
  const itemName = isMultiple 
    ? `${selectedCount} items` 
    : file?.type === "folder" 
      ? `the folder "${file?.name}"` 
      : `the file "${file?.name}"`

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-full bg-destructive/10">
              <Trash2 className="h-6 w-6 text-destructive" />
            </div>
            <DialogTitle>Delete {isMultiple ? 'Items' : file?.type === 'folder' ? 'Folder' : 'File'}</DialogTitle>
          </div>
          <DialogDescription className="pt-2">
            Are you sure you want to delete {itemName}? {!isMultiple && file?.type === 'folder' && 'All contents will be permanently removed.'} This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={handleConfirm}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
