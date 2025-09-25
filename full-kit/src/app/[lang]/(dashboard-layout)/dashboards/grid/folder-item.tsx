"use client"

import type React from "react"

import { useState, useRef } from "react"
import { X, Folder, FolderOpen, ChevronRight, ChevronDown, Search, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

interface FolderItem {
  id: string
  title: string
  type: "bookmark" | "file" | "folder"
  data: any
  children?: FolderItem[]
}

interface FolderData {
  items: FolderItem[]
  expanded: { [key: string]: boolean }
  selectedItem: string | null
}

interface FolderItemProps {
  id: string
  title: string
  data: FolderData
  onRemove: () => void
  onTitleChange: (newTitle: string) => void
  onDataChange: (newData: FolderData) => void
  allItems: any[]
  onMoveItem: (sourceId: string, targetFolderId: string) => void
}

export default function FolderItem({
  id,
  title,
  data,
  onRemove,
  onTitleChange,
  onDataChange,
  allItems,
  onMoveItem,
}: FolderItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)
  const [searchTerm, setSearchTerm] = useState("")
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSave = () => {
    onTitleChange(editedTitle)
    setIsEditing(false)
  }

  const handleToggleExpanded = (itemId: string) => {
    const newExpanded = {
      ...data.expanded,
      [itemId]: !data.expanded[itemId],
    }
    onDataChange({
      ...data,
      expanded: newExpanded,
    })
  }

  const handleSelectItem = (itemId: string) => {
    onDataChange({
      ...data,
      selectedItem: itemId === data.selectedItem ? null : itemId,
    })
  }

  const handleAddItem = (type: "bookmark" | "file" | "folder") => {
    const newItem: FolderItem = {
      id: `${type}-${Date.now()}`,
      title: `New ${type}`,
      type,
      data:
        type === "bookmark"
          ? { url: "", description: "" }
          : type === "file"
            ? { fileType: "text", content: null, size: 0, lastModified: new Date().toISOString() }
            : { items: [], expanded: {}, selectedItem: null },
    }

    onDataChange({
      ...data,
      items: [...data.items, newItem],
    })
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const newItem: FolderItem = {
          id: `file-${Date.now()}-${Math.random()}`,
          title: file.name,
          type: "file",
          data: {
            fileType: file.type.split("/")[0] || "unknown",
            content: e.target?.result,
            size: file.size,
            lastModified: new Date().toISOString(),
            mimeType: file.type,
          },
        }

        onDataChange({
          ...data,
          items: [...data.items, newItem],
        })
      }

      if (file.type.startsWith("text/") || file.type === "application/json") {
        reader.readAsText(file)
      } else {
        reader.readAsDataURL(file)
      }
    })
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => {
    setDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)

    // Handle file drops
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      files.forEach((file) => {
        const reader = new FileReader()
        reader.onload = (e) => {
          const newItem: FolderItem = {
            id: `file-${Date.now()}-${Math.random()}`,
            title: file.name,
            type: "file",
            data: {
              fileType: file.type.split("/")[0] || "unknown",
              content: e.target?.result,
              size: file.size,
              lastModified: new Date().toISOString(),
              mimeType: file.type,
            },
          }

          onDataChange({
            ...data,
            items: [...data.items, newItem],
          })
        }

        if (file.type.startsWith("text/") || file.type === "application/json") {
          reader.readAsText(file)
        } else {
          reader.readAsDataURL(file)
        }
      })
    }
  }

  const getItemIcon = (item: FolderItem) => {
    switch (item.type) {
      case "bookmark":
        return "🔖"
      case "file":
        return "📄"
      case "folder":
        return data.expanded[item.id] ? "📂" : "📁"
      default:
        return "📄"
    }
  }

  const filteredItems = data.items.filter((item) => item.title.toLowerCase().includes(searchTerm.toLowerCase()))

  const renderTreeItem = (item: FolderItem, depth = 0) => {
    const isSelected = data.selectedItem === item.id
    const isExpanded = data.expanded[item.id]

    return (
      <div key={item.id}>
        <div
          className={`flex items-center py-1 px-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 ${
            isSelected ? "bg-blue-100 dark:bg-blue-900/30" : ""
          }`}
          style={{ paddingLeft: `${depth * 16 + 8}px` }}
          onClick={() => handleSelectItem(item.id)}
        >
          {item.type === "folder" && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleToggleExpanded(item.id)
              }}
              className="mr-1 p-0.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
            >
              {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            </button>
          )}
          <span className="mr-2 text-sm">{getItemIcon(item)}</span>
          <span className="flex-grow text-sm truncate">{item.title}</span>
        </div>
        {item.type === "folder" && isExpanded && item.children && (
          <div>{item.children.map((child) => renderTreeItem(child, depth + 1))}</div>
        )}
      </div>
    )
  }

  return (
    <div
      className={`h-full flex flex-col bg-white border-2 rounded shadow-md overflow-hidden dark:bg-gray-800 transition-colors ${
        dragOver
          ? "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20"
          : "border-gray-200 dark:border-gray-700 hover:border-yellow-300 dark:hover:border-yellow-600"
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-2 border-b bg-yellow-50 dark:bg-yellow-900/20 dark:border-gray-600">
        <div className="flex items-center flex-grow mr-2">
          <Folder size={16} className="mr-2 text-yellow-600" />
          {isEditing ? (
            <Input
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onBlur={handleSave}
              onKeyPress={(e) => e.key === "Enter" && handleSave()}
              className="flex-grow h-6 text-sm"
              autoFocus
            />
          ) : (
            <h3 className="text-sm font-medium truncate cursor-pointer" onClick={() => setIsEditing(true)}>
              {title}
            </h3>
          )}
        </div>
        <div className="flex space-x-1">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-1 text-gray-500 rounded hover:text-yellow-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-yellow-400 dark:hover:bg-gray-600"
            title="Upload files"
          >
            <Upload size={14} />
          </button>
          <button
            onClick={onRemove}
            className="p-1 text-gray-500 rounded hover:text-red-500 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-red-400 dark:hover:bg-gray-600"
            title="Remove folder"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-2 border-b dark:border-gray-600">
        <div className="relative">
          <Search size={14} className="absolute text-gray-400 transform -translate-y-1/2 left-2 top-1/2" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search items..."
            className="h-8 pl-8 text-sm"
          />
        </div>
      </div>

      {/* Add Items Toolbar */}
      <div className="flex p-2 space-x-1 border-b dark:border-gray-600 bg-gray-50 dark:bg-gray-800">
        <Button size="sm" variant="ghost" onClick={() => handleAddItem("bookmark")} className="h-6 px-2 text-xs">
          <span className="mr-1">🔖</span>
          Bookmark
        </Button>
        <Button size="sm" variant="ghost" onClick={() => handleAddItem("file")} className="h-6 px-2 text-xs">
          <span className="mr-1">📄</span>
          File
        </Button>
        <Button size="sm" variant="ghost" onClick={() => handleAddItem("folder")} className="h-6 px-2 text-xs">
          <span className="mr-1">📁</span>
          Folder
        </Button>
      </div>

      {/* File Tree */}
      <ScrollArea className="flex-grow">
        <div className="p-1">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-gray-500">
              <FolderOpen size={32} className="mb-2 opacity-50" />
              <span className="text-sm">{searchTerm ? "No items found" : "Empty folder"}</span>
              {!searchTerm && <span className="mt-1 text-xs">Drag files here or use the toolbar above</span>}
            </div>
          ) : (
            filteredItems.map((item) => renderTreeItem(item))
          )}
        </div>
      </ScrollArea>

      {/* Hidden file input */}
      <input ref={fileInputRef} type="file" multiple onChange={handleFileUpload} className="hidden" />
    </div>
  )
}
