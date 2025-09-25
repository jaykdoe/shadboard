import { useState } from "react"
import BookmarkStepper from "./BookmarkStepper"
import BookmarkCanvas from "./BookmarkCanvas" // You need to create this

export default function BookmarkManager() {
  const [bookmarks, setBookmarks] = useState<any[]>([])

  const handleAddBookmark = (bookmark: any) => {
    setBookmarks((prev) => [...prev, bookmark])
  }

  return (
    <div>
      <BookmarkStepper onAddBookmark={handleAddBookmark} />
      <BookmarkCanvas bookmarks={bookmarks} />
    </div>
  )
}