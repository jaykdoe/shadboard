"use client"

import React, { useState } from "react"
import { DndContext, type DragEndEvent } from "@dnd-kit/core"
import Window from "./Window"
import { Button } from "@/components/ui/button"
import { useAlert } from "@/app/hook/AlertContext"

export default function WindowManager() {
  const [windows, setWindows] = useState([
    { id: "1", title: "Window 1", content: "Content for Window 1", position: { x: 0, y: 0 } },
  ])

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event

    setWindows((windows) =>
      windows.map((win) => {
        if (win.id === active.id.split("-")[1]) {
          return {
            ...win,
            position: {
              x: win.position.x + delta.x,
              y: win.position.y + delta.y,
            },
          }
        }
        return win
      }),
    )
  }

  const handleClose = (id: string) => {
    setWindows((windows) => windows.filter((win) => win.id !== id))
  }

  const addWindow = () => {
    const newWindow = {
      id: `${windows.length + 1}`,
      title: `Window ${windows.length + 1}`,
      content: `Content for Window ${windows.length + 1}`,
      position: { x: 20 * windows.length, y: 20 * windows.length },
    }
    setWindows([...windows, newWindow])
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="relative w-full h-screen bg-gray-800 overflow-hidden">
        {windows.map((window) => (
          <Window
            key={window.id}
            id={window.id}
            initialTitle={window.title}
            onClose={handleClose}
            style={{
              left: `${window.position.x}px`,
              top: `${window.position.y}px`,
            }}
          >
            {window.content}
          </Window>
        ))}
        <Button
          onClick={addWindow}
          variant="secondary"
          size="xs"
          className="absolute bottom-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
        >
          Add Window
        </Button>
      </div>
    </DndContext>
  )
}

