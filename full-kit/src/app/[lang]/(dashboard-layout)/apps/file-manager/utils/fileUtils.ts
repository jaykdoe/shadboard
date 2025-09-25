import { format } from "date-fns"
import { FileItem, FileType } from "../types"

// Sample data
export const sampleFiles: FileItem[] = [
  {
    id: "1",
    name: "Documents",
    type: "folder",
    size: "",
    items: 5,
    modified: new Date("2024-01-20"),
    path: ["Home"],
  },
  {
    id: "2",
    name: "Images",
    type: "folder",
    size: "",
    items: 12,
    modified: new Date("2024-01-18"),
    path: ["Home"],
  },
  {
    id: "3",
    name: "Project Files",
    type: "folder",
    size: "",
    items: 8,
    modified: new Date("2024-01-15"),
    path: ["Home"],
  },
  {
    id: "4",
    name: "Annual Report.pdf",
    type: "pdf",
    size: "2.4 MB",
    modified: new Date("2024-01-10"),
    path: ["Home"],
  },
  {
    id: "5",
    name: "Presentation.pdf",
    type: "pdf",
    size: "3.8 MB",
    modified: new Date("2024-01-05"),
    path: ["Home"],
  },
  {
    id: "6",
    name: "Profile Picture.jpg",
    type: "image",
    size: "1.2 MB",
    modified: new Date("2023-12-28"),
    path: ["Home"],
  },
  {
    id: "7",
    name: "Meeting Notes.docx",
    type: "document",
    size: "245 KB",
    modified: new Date("2023-12-20"),
    path: ["Home"],
  },
  {
    id: "8",
    name: "main.js",
    type: "code",
    size: "56 KB",
    modified: new Date("2023-12-15"),
    path: ["Home"],
  },
]

// Helper function to format dates
export const formatDate = (date: Date) => {
  const now = new Date()
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)

  if (date.toDateString() === now.toDateString()) {
    return "Today"
  } else if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday"
  } else {
    return format(date, "MMM d, yyyy")
  }
}

// Helper function to get file icon
export const getFileIcon = (type: FileType) => {
  switch (type) {
    case "folder":
      return "folder"
    case "pdf":
      return "file-pdf"
    case "image":
      return "file-image"
    case "document":
      return "file-text"
    case "code":
      return "file-code"
    default:
      return "file"
  }
}

// Helper to get file type from filename
export const getFileTypeFromName = (filename: string): FileType => {
  const extension = filename.split('.').pop()?.toLowerCase()
  
  if (!extension) return 'other'
  
  switch(extension) {
    case 'pdf':
      return 'pdf'
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
    case 'webp':
      return 'image'
    case 'doc':
    case 'docx':
    case 'txt':
    case 'md':
      return 'document'
    case 'js':
    case 'jsx':
    case 'ts':
    case 'tsx':
    case 'json':
    case 'css':
    case 'scss':
    case 'html':
      return 'code'
    default:
      return 'other'
  }
}

// Filter files based on current path and search query
export const filterFiles = (files: FileItem[], currentPath: string[], searchQuery: string) => {
  return files.filter((file) => {
    const pathMatch = JSON.stringify(file.path) === JSON.stringify(currentPath)
    const searchMatch = searchQuery === "" || file.name.toLowerCase().includes(searchQuery.toLowerCase())
    return pathMatch && searchMatch
  })
}
