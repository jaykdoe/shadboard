type BookmarkCanvasProps = {
  bookmarks: any[]
}

export default function BookmarkCanvas({ bookmarks }: BookmarkCanvasProps) {
  return (
    <div className="mt-8 grid grid-cols-3 gap-4">
      {bookmarks.map((bookmark, idx) => (
        <div key={idx} className="border p-4 rounded">
          <div>{bookmark.title}</div>
          {/* Render the design using bookmark.style and bookmark.icon */}
        </div>
      ))}
    </div>
  )
}