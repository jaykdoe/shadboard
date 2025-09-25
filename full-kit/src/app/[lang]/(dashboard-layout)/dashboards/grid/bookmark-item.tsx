"use client"

import { useState } from "react"
import { X, ExternalLink, Edit3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface BookmarkData {
  url: string
  favicon?: string | null
  description: string
}

interface BookmarkItemProps {
  id: string
  title: string
  data: BookmarkData
  onRemove: () => void
  onTitleChange: (newTitle: string) => void
  onDataChange: (newData: BookmarkData) => void
}

export default function BookmarkItem({ id, title, data, onRemove, onTitleChange, onDataChange }: BookmarkItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)
  const [editedUrl, setEditedUrl] = useState(data.url)
  const [editedDescription, setEditedDescription] = useState(data.description)

  const handleSave = () => {
    onTitleChange(editedTitle)
    onDataChange({
      ...data,
      url: editedUrl,
      description: editedDescription,
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedTitle(title)
    setEditedUrl(data.url)
    setEditedDescription(data.description)
    setIsEditing(false)
  }

  const handleVisit = () => {
    if (data.url) {
      window.open(data.url, "_blank")
    }
  }

  const getFaviconUrl = (url: string) => {
    try {
      const domain = new URL(url).hostname
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=16`
    } catch {
      return null
    }
  }

  return (
    <div className="flex flex-col h-full overflow-hidden transition-colors bg-white border-2 border-gray-200 rounded shadow-md dark:bg-gray-800 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600">
      {/* Header */}
      <div className="flex items-center justify-between p-2 border-b bg-blue-50 dark:bg-blue-900/20 dark:border-gray-600">
        <div className="flex items-center flex-grow mr-2">
          <span className="mr-2 text-lg">🔖</span>
          {isEditing ? (
            <Input
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="flex-grow h-6 text-sm"
              placeholder="Bookmark title"
            />
          ) : (
            <h3 className="text-sm font-medium truncate">{title}</h3>
          )}
        </div>
        <div className="flex space-x-1">
          {!isEditing && (
            <>
              <button
                onClick={handleVisit}
                className="p-1 text-gray-500 rounded hover:text-blue-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-blue-400 dark:hover:bg-gray-600"
                title="Visit bookmark"
              >
                <ExternalLink size={14} />
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="p-1 text-gray-500 rounded hover:text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-gray-100 dark:hover:bg-gray-600"
                title="Edit bookmark"
              >
                <Edit3 size={14} />
              </button>
            </>
          )}
          <button
            onClick={onRemove}
            className="p-1 text-gray-500 rounded hover:text-red-500 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-red-400 dark:hover:bg-gray-600"
            title="Remove bookmark"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow p-3 overflow-auto">
        {isEditing ? (
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">URL</label>
              <Input
                value={editedUrl}
                onChange={(e) => setEditedUrl(e.target.value)}
                placeholder="https://example.com"
                className="text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Description</label>
              <Textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                placeholder="Optional description..."
                className="text-sm min-h-[60px]"
              />
            </div>
            <div className="flex space-x-2">
              <Button size="sm" onClick={handleSave}>
                Save
              </Button>
              <Button size="sm" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              {getFaviconUrl(data.url) && (
                <img
                  src={getFaviconUrl(data.url) || "/placeholder.svg"}
                  alt="Favicon"
                  className="w-4 h-4"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                  }}
                />
              )}
              <a
                href={data.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 truncate dark:text-blue-400 hover:underline"
              >
                {data.url}
              </a>
            </div>
            {data.description && (
              <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-3">{data.description}</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
