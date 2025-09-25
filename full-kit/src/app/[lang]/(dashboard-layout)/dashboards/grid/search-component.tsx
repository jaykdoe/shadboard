"use client"

import { useState, useMemo } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

interface SearchResult {
  id: string
  title: string
  type: string
  content?: string
  path?: string
}

interface SearchComponentProps {
  items: any[]
  onSelectResult: (itemId: string) => void
  isOpen: boolean
  onClose: () => void
}

export default function SearchComponent({ items, onSelectResult, isOpen, onClose }: SearchComponentProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return []

    const results: SearchResult[] = []
    const term = searchTerm.toLowerCase()

    items.forEach((item) => {
      // Search in title
      if (item.title.toLowerCase().includes(term)) {
        results.push({
          id: item.i,
          title: item.title,
          type: item.type || "window",
          content: getItemContent(item),
        })
      }

      // Search in content for specific types
      if (item.type === "bookmark" && item.data?.url?.toLowerCase().includes(term)) {
        results.push({
          id: item.i,
          title: item.title,
          type: item.type,
          content: item.data.url,
        })
      }

      if (
        item.type === "file" &&
        item.data?.content &&
        typeof item.data.content === "string" &&
        item.data.content.toLowerCase().includes(term)
      ) {
        results.push({
          id: item.i,
          title: item.title,
          type: item.type,
          content: item.data.content.substring(0, 100) + "...",
        })
      }

      // Search in folder items
      if (item.type === "folder" && item.data?.items) {
        searchInFolderItems(item.data.items, term, results, item.title)
      }
    })

    return results.slice(0, 20) // Limit results
  }, [items, searchTerm])

  const searchInFolderItems = (folderItems: any[], term: string, results: SearchResult[], folderPath: string) => {
    folderItems.forEach((folderItem) => {
      if (folderItem.title.toLowerCase().includes(term)) {
        results.push({
          id: folderItem.id,
          title: folderItem.title,
          type: folderItem.type,
          path: folderPath,
          content: getItemContent(folderItem),
        })
      }
    })
  }

  const getItemContent = (item: any) => {
    switch (item.type) {
      case "bookmark":
        return item.data?.url || ""
      case "file":
        return `${item.data?.fileType || "unknown"} file`
      case "folder":
        return `${item.data?.items?.length || 0} items`
      default:
        return "Tabbed window"
    }
  }

  const getItemIcon = (type: string) => {
    switch (type) {
      case "bookmark":
        return "🔖"
      case "file":
        return "📄"
      case "folder":
        return "📁"
      default:
        return "🪟"
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/50">
      <div className="w-full max-w-2xl mx-4 bg-white rounded-lg shadow-xl dark:bg-gray-800">
        {/* Search Header */}
        <div className="flex items-center p-4 border-b dark:border-gray-700">
          <Search size={20} className="mr-3 text-gray-400" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search bookmarks, files, folders, and windows..."
            className="flex-grow text-lg border-0 focus:ring-0"
            autoFocus
          />
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        {/* Search Results */}
        <ScrollArea className="max-h-96">
          <div className="p-2">
            {searchTerm.trim() === "" ? (
              <div className="py-8 text-center text-gray-500">
                <Search size={48} className="mx-auto mb-4 opacity-50" />
                <p>Start typing to search across all your items</p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="py-8 text-center text-gray-500">
                <p>No results found for "{searchTerm}"</p>
              </div>
            ) : (
              searchResults.map((result, index) => (
                <div
                  key={`${result.id}-${index}`}
                  className="flex items-center p-3 rounded cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => {
                    onSelectResult(result.id)
                    onClose()
                  }}
                >
                  <span className="mr-3 text-xl">{getItemIcon(result.type)}</span>
                  <div className="flex-grow min-w-0">
                    <div className="font-medium truncate">{result.title}</div>
                    <div className="text-sm text-gray-500 truncate">
                      {result.path && <span className="text-yellow-600">{result.path} / </span>}
                      {result.content}
                    </div>
                  </div>
                  <div className="ml-2 text-xs text-gray-400 capitalize">{result.type}</div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
