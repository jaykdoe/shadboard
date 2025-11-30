"use client"

import { useState } from "react"
import { EditableIcon } from "@/components/menu-builder/components/editable-icon"
import { StatefulEditableIcon } from "@/components/menu-builder/components/stateful-editable-icon"
import { MenuBuilder } from "@/components/menu-builder/components/menu-builder"

interface ColorSettings {
  fillColor: string
  fillEnabled: boolean
  strokeColor: string
  strokeWidth: number
  strokeEnabled: boolean
}

interface Icon {
  id: string
  name: string
  colorSettings: ColorSettings
}

interface StatefulIcon {
  id: string
  openState: {
    iconName: string
    colorSettings: ColorSettings
  }
  closedState: {
    iconName: string
    colorSettings: ColorSettings
  }
}

export default function Page() {
  const [icons, setIcons] = useState<Icon[]>([
    {
      id: "1",
      name: "Home",
      colorSettings: {
        fillColor: "transparent",
        fillEnabled: false,
        strokeColor: "#3b82f6",
        strokeWidth: 2,
        strokeEnabled: true,
      },
    },
    {
      id: "2",
      name: "Heart",
      colorSettings: {
        fillColor: "#ef4444",
        fillEnabled: true,
        strokeColor: "#dc2626",
        strokeWidth: 2,
        strokeEnabled: true,
      },
    },
    {
      id: "3",
      name: "Star",
      colorSettings: {
        fillColor: "#f59e0b",
        fillEnabled: true,
        strokeColor: "transparent",
        strokeWidth: 2,
        strokeEnabled: false,
      },
    },
    {
      id: "4",
      name: "Zap",
      colorSettings: {
        fillColor: "#8b5cf6",
        fillEnabled: true,
        strokeColor: "#7c3aed",
        strokeWidth: 1.5,
        strokeEnabled: true,
      },
    },
    {
      id: "5",
      name: "Mail",
      colorSettings: {
        fillColor: "transparent",
        fillEnabled: false,
        strokeColor: "#10b981",
        strokeWidth: 2.5,
        strokeEnabled: true,
      },
    },
  ])

  const [statefulIcons, setStatefulIcons] = useState<StatefulIcon[]>([
    {
      id: "s1",
      openState: {
        iconName: "FolderOpen",
        colorSettings: {
          fillColor: "#fbbf24",
          fillEnabled: true,
          strokeColor: "#f59e0b",
          strokeWidth: 2,
          strokeEnabled: true,
        },
      },
      closedState: {
        iconName: "Folder",
        colorSettings: {
          fillColor: "#94a3b8",
          fillEnabled: true,
          strokeColor: "#64748b",
          strokeWidth: 2,
          strokeEnabled: true,
        },
      },
    },
    {
      id: "s2",
      openState: {
        iconName: "Eye",
        colorSettings: {
          fillColor: "transparent",
          fillEnabled: false,
          strokeColor: "#10b981",
          strokeWidth: 2,
          strokeEnabled: true,
        },
      },
      closedState: {
        iconName: "EyeOff",
        colorSettings: {
          fillColor: "transparent",
          fillEnabled: false,
          strokeColor: "#ef4444",
          strokeWidth: 2,
          strokeEnabled: true,
        },
      },
    },
  ])

  const handleIconChange = (id: string, newIconName: string) => {
    setIcons(icons.map((icon) => (icon.id === id ? { ...icon, name: newIconName } : icon)))
  }

  const handleColorChange = (id: string, newSettings: ColorSettings) => {
    setIcons(icons.map((icon) => (icon.id === id ? { ...icon, colorSettings: newSettings } : icon)))
  }

  const handleStatefulOpenStateChange = (id: string, newState: { iconName: string; colorSettings: ColorSettings }) => {
    setStatefulIcons(statefulIcons.map((icon) => (icon.id === id ? { ...icon, openState: newState } : icon)))
  }

  const handleStatefulClosedStateChange = (
    id: string,
    newState: { iconName: string; colorSettings: ColorSettings },
  ) => {
    setStatefulIcons(statefulIcons.map((icon) => (icon.id === id ? { ...icon, closedState: newState } : icon)))
  }

  const handleStatefulDelete = (id: string) => {
    setStatefulIcons(statefulIcons.filter((icon) => icon.id !== id))
  }

  const handleDelete = (id: string) => {
    setIcons(icons.filter((icon) => icon.id !== id))
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Icon Selector Demo</h1>
          <p className="text-muted-foreground">
            Double-click any icon to edit. Hover to see controls. Customize fill and stroke colors independently.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Interactive Menu Builder</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Double-click to enter edit mode. Drag buttons to reorder within or between groups. Drag groups to reorder them. Click + to add new buttons or groups.
          </p>
          <MenuBuilder />
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Stateful Icons</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Toggle between states and customize each state independently. Double-click to edit both open and closed
            states.
          </p>
          <div className="flex flex-wrap gap-16">
            {statefulIcons.map((icon) => (
              <StatefulEditableIcon
                key={icon.id}
                openState={icon.openState}
                closedState={icon.closedState}
                size={48}
                onOpenStateChange={(newState) => handleStatefulOpenStateChange(icon.id, newState)}
                onClosedStateChange={(newState) => handleStatefulClosedStateChange(icon.id, newState)}
                onDelete={() => handleStatefulDelete(icon.id)}
              />
            ))}
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-2xl font-semibold mb-4">Single State Icons</h2>
        </div>

        <div className="flex flex-wrap gap-8">
          {icons.map((icon) => (
            <EditableIcon
              key={icon.id}
              iconName={icon.name}
              colorSettings={icon.colorSettings}
              size={48}
              onIconChange={(newIcon) => handleIconChange(icon.id, newIcon)}
              onColorChange={(newSettings) => handleColorChange(icon.id, newSettings)}
              onDelete={() => handleDelete(icon.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
