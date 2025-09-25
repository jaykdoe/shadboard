export type FileType = "folder" | "pdf" | "image" | "document" | "code" | "other"

export interface FileItem {
  id: string
  name: string
  type: FileType
  size: string
  items?: number
  modified: Date
  path: string[]
}

export interface FileManagerState {
  files: FileItem[]
  selectedFiles: string[]
  viewMode: "list" | "grid" | "tree"
  currentPath: string[]
  searchQuery: string
  activeFile: FileItem | null
  uploadProgress: number
  uploadingFile: string
  newFolderName: string
  newFileName: string
  modals: {
    upload: boolean
    newFolder: boolean
    rename: boolean
    delete: boolean
    move: boolean
    preview: boolean
  }
}

export type FileAction = 
  | { type: 'SET_FILES'; payload: FileItem[] }
  | { type: 'SET_SELECTED_FILES'; payload: string[] }
  | { type: 'SET_VIEW_MODE'; payload: "list" | "grid" | "tree" }
  | { type: 'SET_CURRENT_PATH'; payload: string[] }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_ACTIVE_FILE'; payload: FileItem | null }
  | { type: 'SET_UPLOAD_PROGRESS'; payload: number }
  | { type: 'SET_UPLOADING_FILE'; payload: string }
  | { type: 'SET_NEW_FOLDER_NAME'; payload: string }
  | { type: 'SET_NEW_FILE_NAME'; payload: string }
  | { type: 'TOGGLE_MODAL'; modal: keyof FileManagerState['modals']; value: boolean }
