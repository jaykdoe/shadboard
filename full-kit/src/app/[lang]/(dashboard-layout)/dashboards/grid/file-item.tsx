"use client"

import type React from "react"

import { useState, useRef } from "react"
import { X, Download, Upload, Eye, FileText, ImageIcon, Video, Music } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface FileData {
  fileType: string
  content: any
  size: number
  lastModified: string
  mimeType?: string
}

interface FileItemProps {
  id: string
  title: string
  data: FileData
  onRemove: () => void
  onTitleChange: (newTitle: string) => void
  onDataChange: (newData: FileData) => void
}

export default function FileItem({ id, title, data, onRemove, onTitleChange, onDataChange }: FileItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSave = () => {
    onTitleChange(editedTitle)
    setIsEditing(false)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const newData: FileData = {
          fileType: file.type.split("/")[0] || "unknown",
          content: e.target?.result,
          size: file.size,
          lastModified: new Date().toISOString(),
          mimeType: file.type,
        }
        onDataChange(newData)
        onTitleChange(file.name)
      }

      if (file.type.startsWith("text/") || file.type === "application/json") {
        reader.readAsText(file)
      } else {
        reader.readAsDataURL(file)
      }
    }
  }

  const handleDownload = () => {
    if (data.content) {
      const blob = new Blob([data.content], { type: data.mimeType || "text/plain" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = title
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  }

  const getFileIcon = () => {
    switch (data.fileType) {
      case "image":
        return <ImageIcon size={16} className="text-green-600" />
      case "video":
        return <Video size={16} className="text-red-600" />
      case "audio":
        return <Music size={16} className="text-purple-600" />
      case "text":
      default:
        return <FileText size={16} className="text-blue-600" />
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const renderPreview = () => {
    if (!data.content) return null

    switch (data.fileType) {
      case "image":
        return (
          <img src={data.content || "/placeholder.svg"} alt={title} className="object-contain max-w-full max-h-full" />
        )
      case "text":
        return (
          <pre className="max-h-full p-2 overflow-auto text-xs whitespace-pre-wrap rounded bg-gray-50 dark:bg-gray-900">
            {data.content}
          </pre>
        )
      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-500">
            <span className="text-sm">Preview not available</span>
          </div>
        )
    }
  }

  return (
    <div className="flex flex-col h-full overflow-hidden transition-colors bg-white border-2 border-gray-200 rounded shadow-md dark:bg-gray-800 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-600">
      {/* Header */}
      <div className="flex items-center justify-between p-2 border-b bg-green-50 dark:bg-green-900/20 dark:border-gray-600">
        <div className="flex items-center flex-grow mr-2">
          {getFileIcon()}
          {isEditing ? (
            <Input
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onBlur={handleSave}
              onKeyPress={(e) => e.key === "Enter" && handleSave()}
              className="flex-grow h-6 ml-2 text-sm"
              autoFocus
            />
          ) : (
            <h3 className="ml-2 text-sm font-medium truncate cursor-pointer" onClick={() => setIsEditing(true)}>
              {title}
            </h3>
          )}
        </div>
        <div className="flex space-x-1">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-1 text-gray-500 rounded hover:text-green-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-green-400 dark:hover:bg-gray-600"
            title="Upload file"
          >
            <Upload size={14} />
          </button>
          {data.content && (
            <>
              <button
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className="p-1 text-gray-500 rounded hover:text-blue-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-blue-400 dark:hover:bg-gray-600"
                title="Toggle preview"
              >
                <Eye size={14} />
              </button>
              <button
                onClick={handleDownload}
                className="p-1 text-gray-500 rounded hover:text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-gray-100 dark:hover:bg-gray-600"
                title="Download file"
              >
                <Download size={14} />
              </button>
            </>
          )}
          <button
            onClick={onRemove}
            className="p-1 text-gray-500 rounded hover:text-red-500 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-red-400 dark:hover:bg-gray-600"
            title="Remove file"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow overflow-auto">
        {data.content && isPreviewMode ? (
          <div className="h-full p-2">{renderPreview()}</div>
        ) : (
          <div className="p-3 space-y-2">
            {data.content ? (
              <>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  <div>Size: {formatFileSize(data.size)}</div>
                  <div>Type: {data.mimeType || data.fileType}</div>
                  <div>Modified: {new Date(data.lastModified).toLocaleDateString()}</div>
                </div>
                <Button size="sm" variant="outline" onClick={() => setIsPreviewMode(true)} className="w-full">
                  <Eye size={14} className="mr-2" />
                  Preview
                </Button>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <FileText size={32} className="mb-2 opacity-50" />
                <span className="mb-3 text-sm">No file uploaded</span>
                <Button size="sm" onClick={() => fileInputRef.current?.click()}>
                  <Upload size={14} className="mr-2" />
                  Upload File
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input ref={fileInputRef} type="file" onChange={handleFileUpload} className="hidden" />
    </div>
  )
}
