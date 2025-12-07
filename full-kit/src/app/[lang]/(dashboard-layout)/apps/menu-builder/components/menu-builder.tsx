"use client"

import '@/app/[lang]/(dashboard-layout)/apps/menu-builder/styles/styles.css';
import { useState, useRef, useEffect, useMemo } from "react"
import * as LucideIcons from "lucide-react"
import { Link, Plus, Trash2, Pencil, Palette, GripVertical, FolderCheck, AppWindow } from 'lucide-react'
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import SwitchSquare from "@/app/[lang]/(dashboard-layout)/apps/menu-builder/components/ui/switch-2"

import { Label } from "@/components/ui/label"
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  closestCenter,
} from "@dnd-kit/core"
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { IconSelectorPopup } from "./icon-selector-popup"
import { ColorPickerPopup } from "./color-picker-popup"
import { cn } from "@/lib/utils"
import { motion, MotionConfig } from 'motion/react';
import useClickOutside from '@/hooks/useClickOutside';
// import { type AppControlState, setOpenApp } from "@/app/redux/slice/appControl.slice";
// import { useAppDispatch, useAppSelector } from "@/app/redux/hook";
import { AnimatedTooltip } from "./animated-tooltip";
import { LinkApps } from "./animated-dropdowns/link-apps";
import { LinkTypes } from "./animated-dropdowns/link-types";

// import {createSnapModifier} from '@dnd-kit/modifiers';
// const gridSize = 20; // pixels
// const snapToGridModifier = createSnapModifier(gridSize);


const transition = {
  type: 'spring',
  bounce: 0.4,
  duration: 0.4,
};

interface ColorSettings {
  fillEnabled: boolean
  fillColor: string
  fillTransparency: number
  strokeEnabled: boolean
  strokeColor: string
  strokeWidth: number
  strokeTransparency: number
}

interface LinkSettings {
  type?: 'url' | 'app' | 'folder' | undefined
  anchor?: string | undefined
  value?: string | undefined
  appId?: string | undefined
}

interface IconButton {
  id: string
  iconName: string
  colorSettings: ColorSettings
  backgroundColor: string
  linkSettings?: string | undefined
  tooltipTitle?: string
  tooltipSubtitle?: string
  borderWidth?: number | string | undefined
  borderColor?: string | undefined
  borderStyle?: "solid" | "dotted" | "dashed" | "double" | "groove" | "ridge" | "inset" | "outset" | "none" | "hidden"
}

interface ButtonGroup {
  id: string
  buttons: IconButton[]
}

interface MenuBuilderProps {
  initialGroups?: ButtonGroup[]
  onGroupsChange?: (groups: ButtonGroup[]) => void
}

function MenuBuilder({ initialGroups, onGroupsChange }: MenuBuilderProps) {
  const [groups, setGroups] = useState<ButtonGroup[]>(
    initialGroups || [
      {
        id: "group-1",
        buttons: [
          {
            id: "btn-1",
            iconName: "Home",
            colorSettings: {
              fillColor: "#ffffff",
              fillEnabled: false,
              strokeColor: "#ffffff",
              strokeWidth: 2,
              strokeEnabled: true,
              fillTransparency: 0.7,
              strokeTransparency: 0,
            },
            backgroundColor: "transparent",
            tooltipTitle: "Home",
            tooltipSubtitle: "Go to home page",
            // linkSettings:{
            //   type: 'url',
            //   anchor: 'Home',
            //   value: 'https://localhost:3000/app',
            //   appId: 'appYoutube',
            // },
          },
          {
            id: "btn-2",
            iconName: "Search",
            colorSettings: {
              fillColor: "#ffffff",
              fillEnabled: false,
              strokeColor: "#ffffff",
              strokeWidth: 2,
              strokeEnabled: true,
              fillTransparency: 0.7,
              strokeTransparency: 0,
            },
            backgroundColor: "transparent",
            tooltipTitle: "Search",
            tooltipSubtitle: "Search applications",
            // linkSettings:{
            //   type: 'app',
            //   anchor: 'Home',
            //   value: 'https://localhost:3000/app',
            //   appId: 'appShaders',
            // },
          },
        ],
      },
      {
        id: "group-2",
        buttons: [
          {
            id: "btn-3",
            iconName: "Settings",
            colorSettings: {
              fillColor: "#ffffff",
              fillEnabled: false,
              strokeColor: "#ffffff",
              strokeWidth: 2,
              strokeEnabled: true,
              fillTransparency: 0.7,
              strokeTransparency: 0,
            },
            backgroundColor: "transparent",
            tooltipTitle: "Settings",
            tooltipSubtitle: "Open settings panel",
            // linkSettings:{
            //   type: 'app',
            //   anchor: 'Settings',
            //   value: 'https://localhost:3000/app',
            //   appId: 'appSettings',
            // },
          },
        ],
      },
    ],
  )

  const [isEditMode, setIsEditMode] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [activeType, setActiveType] = useState<"button" | "group" | null>(null)
  const [editingButton, setEditingButton] = useState<{ groupId: string; buttonId: string } | null>(null)
  const [showIconSelector, setShowIconSelector] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showBackgroundPicker, setShowBackgroundPicker] = useState(false)
  const [showLinkSelector, setShowLinkSelector] = useState(false)

  const editButtonRef = useRef<HTMLButtonElement | null>(null)
  const colorButtonRef = useRef<HTMLButtonElement  | null>(null)
  const bgButtonRef = useRef<HTMLButtonElement | null>(null)
  const linkButtonRef = useRef<HTMLButtonElement | null>(null)
  const iconSelectorRef = useRef<HTMLDivElement>(null)
  const colorPickerRef = useRef<HTMLDivElement>(null)
  const bgPickerRef = useRef<HTMLDivElement>(null)
  const linkSelectorRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  )

  // Notify parent of changes
  useEffect(() => {
    onGroupsChange?.(groups)
  }, [groups, onGroupsChange])

  // Handle click outside to exit edit mode
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node

      const isInsideMenu = menuRef.current?.contains(target)
      const isInsideIconSelector = iconSelectorRef.current?.contains(target)
      const isInsideColorPicker = colorPickerRef.current?.contains(target)
      const isInsideBgPicker = bgPickerRef.current?.contains(target)
      const isInsideLinkSelector = linkSelectorRef.current?.contains(target)

      if (!isInsideMenu && !isInsideIconSelector && !isInsideColorPicker && !isInsideBgPicker && !isInsideLinkSelector) {
        setIsEditMode(false)
        setEditingButton(null)
        setShowIconSelector(false)
        setShowColorPicker(false)
        setShowBackgroundPicker(false)
      }
    }

    if (isEditMode) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isEditMode])

  const handleDoubleClick = () => {
    setIsEditMode(true)
  }

  const addButtonToGroup = (groupId: string) => {
    const newButton: IconButton = {
      id: `btn-${Date.now()}`,
      iconName: "Plus",
      colorSettings: {
        fillColor: "#ffffff",
        fillEnabled: false,
        strokeColor: "#ffffff",
        strokeWidth: 2,
        strokeEnabled: true,
        fillTransparency: 0.7,
        strokeTransparency: 0,
      },
      backgroundColor: "transparent",
      borderWidth: 2,
      borderColor: "#ffffff",
      borderStyle: "dashed",
    }

    setGroups((prev) =>
      prev.map((group) =>
        group.id === groupId
          ? {
              ...group,
              buttons: [...group.buttons, newButton],
            }
          : group,
      ),
    )
  }

  const addNewGroup = () => {
    const newGroup: ButtonGroup = {
      id: `group-${Date.now()}`,
      buttons: [
        {
          id: `btn-${Date.now()}`,
          iconName: "Plus",
          colorSettings: {
            fillColor: "#ffffff",
            fillEnabled: false,
            strokeColor: "#ffffff",
            strokeWidth: 2,
            strokeEnabled: true,
            fillTransparency: 0.7,
            strokeTransparency: 0,
          },
          backgroundColor: "transparent",
          borderWidth: 2,
          borderColor: "#ffffff",
          borderStyle: "dashed",
        },
      ],
    }

    setGroups((prev) => [...prev, newGroup])
  }

  const deleteButton = (groupId: string, buttonId: string) => {
    setGroups((prev) => prev.filter((group) => !(group.id === groupId && group.buttons.length === 1)).map((group) => group.id === groupId ? { ...group, buttons: group.buttons.filter((btn) => btn.id !== buttonId) } : group))
    
    setEditingButton(null)
  }

  const updateButton = (groupId: string, buttonId: string, updates: Partial<IconButton>) => {
    setGroups((prev) =>
      prev.map((group) =>
        group.id === groupId
          ? {
              ...group,
              buttons: group.buttons.map((btn) => (btn.id === buttonId ? { ...btn, ...updates } : btn)),
            }
          : group,
      ),
    )
  }

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const activeIdStr = active.id as string

    if (activeIdStr.startsWith("btn-")) {
      setActiveType("button")
    } else if (activeIdStr.startsWith("group-")) {
      setActiveType("group")
    }

    setActiveId(activeIdStr)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over) {
      setActiveId(null)
      setActiveType(null)
      return
    }

    const activeIdStr = active.id as string
    const overIdStr = over.id as string

    if (activeType === "group") {
      // Reorder groups
      const oldIndex = groups.findIndex((g) => g.id === activeIdStr)
      const newIndex = groups.findIndex((g) => g.id === overIdStr)

      if (oldIndex !== -1 && newIndex !== -1) {
        setGroups((prev) => arrayMove(prev, oldIndex, newIndex))
      }
    } else if (activeType === "button") {
      // Find source group and button
      let sourceGroupId = ""
      let sourceButton: IconButton | null = null

      for (const group of groups) {
        const button = group.buttons.find((b) => b.id === activeIdStr)
        if (button) {
          sourceGroupId = group.id
          sourceButton = button
          break
        }
      }

      // Determine target group
      let targetGroupId = overIdStr
      if (overIdStr.startsWith("btn-")) {
        // Find group containing the target button
        for (const group of groups) {
          if (group.buttons.some((b) => b.id === overIdStr)) {
            targetGroupId = group.id
            break
          }
        }
      }

      if (sourceButton && sourceGroupId && targetGroupId) {
        if (sourceGroupId === targetGroupId) {
          // Reorder within same group
          setGroups((prev) =>
            prev.map((group) => {
              if (group.id === sourceGroupId) {
                const oldIndex = group.buttons.findIndex((b) => b.id === activeIdStr)
                const newIndex = group.buttons.findIndex((b) => b.id === overIdStr)
                return {
                  ...group,
                  buttons: arrayMove(group.buttons, oldIndex, newIndex),
                }
              }
              return group
            }),
          )
        } else {
          // Move to different group
          setGroups((prev) =>
            prev.map((group) => {
              if (group.id === sourceGroupId) {
                return {
                  ...group,
                  buttons: group.buttons.filter((b) => b.id !== activeIdStr),
                }
              }
              if (group.id === targetGroupId) {
                return {
                  ...group,
                  buttons: [...group.buttons, sourceButton],
                }
              }
              return group
            }),
          )
        }
      }
    }

    setActiveId(null)
    setActiveType(null)
  }

  // Get active item for drag overlay
  const getActiveItem = () => {
    if (!activeId) return null

    if (activeType === "group") {
      return groups.find((g) => g.id === activeId)
    } else if (activeType === "button") {
      for (const group of groups) {
        const button = group.buttons.find((b) => b.id === activeId)
        if (button) return button
      }
    }

    return null
  }

  const activeItem = getActiveItem()
  const [overId, setOverId] = useState<string | null>(null)
  const [isOverValidTarget, setIsOverValidTarget] = useState(false)
  const [backgroundEnabled, setBackgroundEnabled] = useState(false)
  const [backgroundTransparency, setBackgroundTransparency] = useState<number>(0)
  
  const isValidDropTarget = (active: string | null, over: string | null) => {
    if (!active || !over) return false
    if (activeType === "button") {
      return groups.some((group) => group.id === over)
    }
    if (activeType === "group") {
      return over.startsWith("group-")
    }
    return false
  }
  return (
    <div ref={menuRef} className="inline-block">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={(event) => {
          const nextOverId = (event.over?.id as string) ?? null
          setOverId(nextOverId)
          setIsOverValidTarget(isValidDropTarget(event.active?.id as string, nextOverId))
        }}
      >
        <div onDoubleClick={handleDoubleClick} className="flex gap-2 p-4 rounded-lg">
          <SortableContext items={groups.map((g) => g.id)} strategy={verticalListSortingStrategy}>
            {groups.map((group) => (
              <DraggableGroup
                key={group.id}
                group={group}
                isEditMode={isEditMode}
                onAddButton={() => addButtonToGroup(group.id)}
                onDeleteButton={(buttonId) => deleteButton(group.id, buttonId)}
                onEditButton={(buttonId) => setEditingButton({ groupId: group.id, buttonId })}
                editingButton={editingButton}
                editButtonRef={editButtonRef}
                colorButtonRef={colorButtonRef}
                bgButtonRef={bgButtonRef}
                linkButtonRef={linkButtonRef}
                onShowIconSelector={() => setShowIconSelector(true)}
                onShowColorPicker={() => setShowColorPicker(true)}
                onShowBackgroundPicker={() => setShowBackgroundPicker(true)}
                onShowLinkSelector={() => setShowLinkSelector(true)}
              />
            ))}
          </SortableContext>

          {isEditMode && (
            <button
              onClick={addNewGroup}
              className="flex items-center p-0 mt-2 ml-12 justify-center w-12 h-12 bg-emerald-500/30 backdrop-blur-sm hover:bg-emerald-500/50 hover:border-2 hover:border-emerald-300 hover:border-dashed hover:backdrop-blur-sm rounded-lg transition-colors border-2 border-dashed border-border border-emerald-700"
              title="Add new group"
            >
              <Plus size={24} className="text-white" strokeWidth={2} stroke="#ecfdf5" />
            </button>
          )}
        </div>

        <DragOverlay>
          {activeItem && activeType === "button" && (
            <div
              className="flex items-center justify-center w-12 h-12 rounded-lg shadow-lg opacity-80 border-2 border-dashed backdrop-blur-sm transition-all duration-500 ease-in-out"
              style={{
                backgroundColor: isOverValidTarget
                  ? "rgba(16, 185, 129, 0.35)"
                  : (activeItem as IconButton).backgroundColor === "transparent"
                  ? "#f0b10054"
                  : (activeItem as IconButton).backgroundColor + `54`,
                borderColor: isOverValidTarget
                  ? "#10b981"
                  : (activeItem as IconButton).backgroundColor === "transparent"
                  ? "#f0b100"
                  : (activeItem as IconButton).backgroundColor,
              }}
            >
              {(() => {
                const IconComponent = (LucideIcons as any)[(activeItem as IconButton).iconName]
                const settings = (activeItem as IconButton).colorSettings

                return (
                  <IconComponent
                    size={24}
                    fill={settings.fillEnabled ? settings.fillColor : "transparent"}
                    stroke={settings.strokeEnabled ? settings.strokeColor : "transparent"}
                    strokeWidth={settings.strokeEnabled ? settings.strokeWidth : 0}
                  />
                )
              })()}
            </div>
          )}
          {activeItem && activeType === "group" && (
            <div className="flex gap-1 p-2 bg-background/80 backdrop-blur-sm rounded-lg border border-border shadow-lg"
              style={{
                backgroundColor: isOverValidTarget
                  ? "rgba(16, 185, 129, 0.35)"
                  : (activeItem as IconButton).backgroundColor === "transparent"
                  ? "#f0b10054"
                  : (activeItem as IconButton).backgroundColor + `54`,
                borderColor: isOverValidTarget
                  ? "#10b981"
                  : (activeItem as IconButton).backgroundColor === "transparent"
                  ? "#f0b100"
                  : (activeItem as IconButton).backgroundColor,
              }}
            >
              {(activeItem as ButtonGroup).buttons.map((btn) => {
                const IconComponent = (LucideIcons as any)[btn.iconName]
                return (
                  <div
                    key={btn.id}
                    className="flex items-center justify-center w-12 h-12 rounded-lg"
                    style={{ backgroundColor: btn.backgroundColor }}
                  >
                    <IconComponent
                      size={24}
                      fill={btn.colorSettings.fillEnabled ? btn.colorSettings.fillColor : "transparent"}
                      stroke={btn.colorSettings.strokeEnabled ? btn.colorSettings.strokeColor : "transparent"}
                      strokeWidth={btn.colorSettings.strokeEnabled ? btn.colorSettings.strokeWidth : 0}
                    />
                  </div>
                )
              })}
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {/* Icon Selector */}
      {showIconSelector && editingButton && editButtonRef.current && (
        <IconSelectorPopup
          ref={iconSelectorRef}
          anchorElement={editButtonRef.current}
          onSelect={(iconName) => {
            updateButton(editingButton.groupId, editingButton.buttonId, { iconName })
            setShowIconSelector(false)
          }}
          onClose={() => setShowIconSelector(false)}
        />
      )}

      {/* Color Picker */}
      {showColorPicker && editingButton && colorButtonRef.current && (
        <ColorPickerPopup
          ref={colorPickerRef}
          currentSettings={
            groups
              .find((g) => g.id === editingButton.groupId)
              ?.buttons.find((b) => b.id === editingButton.buttonId)?.colorSettings || {
              fillColor: "#ffffff",
              fillEnabled: false,
              strokeColor: "#ffffff",
              strokeWidth: 2,
              strokeEnabled: true,
              fillTransparency: 0.7,
              strokeTransparency: 0,
            }
          }
          anchorElement={colorButtonRef.current}
          onSelect={(colorSettings) => {
            updateButton(editingButton.groupId, editingButton.buttonId, { colorSettings })
            setShowColorPicker(false)
          }}
          onClose={() => setShowColorPicker(false)}
        />
      )}

      {/* Background Color Picker */}
      {showBackgroundPicker && editingButton && bgButtonRef.current && (
        <BackgroundColorPickerPopup
          ref={bgPickerRef}
          isBackgroundEnabled={backgroundEnabled}
          currentColor={
            groups
              .find((g) => g.id === editingButton.groupId)
              ?.buttons.find((b) => b.id === editingButton.buttonId)?.backgroundColor || "#6b7280"
          }
          currentTransparency={backgroundTransparency}
          anchorElement={bgButtonRef.current}
          onSelect={(color) => {
            updateButton(editingButton.groupId, editingButton.buttonId, { backgroundColor: color })
            setShowBackgroundPicker(false)
          }}
          onClose={() => setShowBackgroundPicker(false)}
        />
      )}


      {/* Link Selector */}
      {showLinkSelector && editingButton && linkButtonRef.current && (
        <LinkSelectorPopup
         ref={colorPickerRef}
          currentSettings={
            groups
              .find((g) => g.id === editingButton.groupId)
              ?.buttons.find((b) => b.id === editingButton.buttonId)?.linkSettings || {
                type: 'app',
                anchor: "App",
                value: "app_music",
                appId: 'appMusic',
            }
          }
          anchorElement={linkButtonRef.current}
          onSelect={(linkSettings) => {
            updateButton(editingButton.groupId, editingButton.buttonId, { linkSettings })
            setShowLinkSelector(false)
          }}
          onClose={() => setShowLinkSelector(false)}
          // ref={linkSelectorRef}
          // currentType="url"
          // currentLink={
          //   groups
          //     .find((g) => g.id === editingButton.groupId)
          //     ?.buttons.find((b) => b.id === editingButton.buttonId)?.linkSettings || {}
          // }
          // anchorElement={linkButtonRef.current}
          // onSelect={(link) => {
          //   updateButton(editingButton.groupId, editingButton.buttonId, { linkSettings: link })
          //   setShowLinkSelector(false)
          // }}
          // onClose={() => setShowLinkSelector(false)}
        />
      )}

    </div>
  )
}

// Draggable Group Component
interface DraggableGroupProps {
  group: ButtonGroup
  isEditMode: boolean
  onAddButton: () => void
  onDeleteButton: (buttonId: string) => void
  onEditButton: (buttonId: string) => void
  editingButton: { groupId: string; buttonId: string } | null
  editButtonRef: React.RefObject<HTMLButtonElement | null>
  colorButtonRef: React.RefObject<HTMLButtonElement | null>
  bgButtonRef: React.RefObject<HTMLButtonElement | null>
  linkButtonRef: React.RefObject<HTMLButtonElement | null>
  onShowIconSelector: () => void
  onShowColorPicker: () => void
  onShowBackgroundPicker: () => void
  onShowLinkSelector: () => void
}

function DraggableGroup({
  group,
  isEditMode,
  onAddButton,
  onDeleteButton,
  onEditButton,
  editingButton,
  editButtonRef,
  colorButtonRef,
  bgButtonRef,
  linkButtonRef,
  onShowIconSelector,
  onShowColorPicker,
  onShowBackgroundPicker,
  onShowLinkSelector,
}: DraggableGroupProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: group.id,
    disabled: !isEditMode,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    animation: isDragging ? "border-dance 1s infinite linear" : "",
  }

  return (
    <div ref={setNodeRef} style={style} className="relative">
      <div className="flex gap-1 p-2 bg-black/80 backdrop-blur-sm rounded-lg border border-border border-black/90 active:cursor-grabbing">
        {isEditMode && (
          <div
            {...attributes}
            {...listeners}
            className="flex items-center justify-center w-8 cursor-grab active:cursor-grabbing"
          >
            <GripVertical size={16} className="text-muted-foreground" />
          </div>
        )}

        <SortableContext items={group.buttons.map((b) => b.id)} strategy={verticalListSortingStrategy}>
          <div className="flex gap-1">
            {group.buttons.map((button) => (
              <DraggableButton
                key={button.id}
                button={button}
                groupId={group.id}
                isEditMode={isEditMode}
                onDelete={() => onDeleteButton(button.id)}
                isEditing={editingButton?.groupId === group.id && editingButton?.buttonId === button.id}
                onEdit={() => onEditButton(button.id)}
                editButtonRef={editButtonRef}
                colorButtonRef={colorButtonRef}
                bgButtonRef={bgButtonRef}
                linkButtonRef={linkButtonRef}
                onShowIconSelector={onShowIconSelector}
                onShowColorPicker={onShowColorPicker}
                onShowBackgroundPicker={onShowBackgroundPicker}
                onShowLinkSelector={onShowLinkSelector}
              />
            ))}
          </div>
        </SortableContext>
      </div>

      {isEditMode && (
        <div
          onClick={onAddButton}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 max-w-6 max-h-6 bg-emerald-500/50 backdrop-blur-sm hover:bg-emerald-500/80 rounded-full flex items-center justify-center shadow-md transition-colors border border-emerald-500 hover:cursor-pointer hover:scale-105"
          title="Add button to group"
        >
          <Plus size={14} className="text-primary-foreground" />
        </div>
      )}
    </div>
  )
}

// Draggable Button Component
interface DraggableButtonProps {
  button: IconButton
  groupId: string
  isEditMode: boolean
  onDelete: () => void
  isEditing: boolean
  onEdit: () => void
  editButtonRef: React.RefObject<HTMLButtonElement | null>
  colorButtonRef: React.RefObject<HTMLButtonElement | null>
  bgButtonRef: React.RefObject<HTMLButtonElement | null>
  linkButtonRef: React.RefObject<HTMLButtonElement | null>
  onShowIconSelector: () => void
  onShowColorPicker: () => void
  onShowBackgroundPicker: () => void
  onShowLinkSelector: () => void
}

function DraggableButton({
  button,
  isEditMode,
  onDelete,
  isEditing,
  onEdit,
  editButtonRef,
  colorButtonRef,
  bgButtonRef,
  linkButtonRef,
  onShowIconSelector,
  onShowColorPicker,
  onShowBackgroundPicker,
  onShowLinkSelector,
}: DraggableButtonProps) {
  const [isHovering, setIsHovering] = useState(false)
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: button.id,
    disabled: !isEditMode,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  }

  const IconComponent = (LucideIcons as any)[button.iconName] || LucideIcons.HelpCircle

  const items = [
    {
      id: parseInt(button.id),
      name: button.tooltipTitle || 'ttt',
      designation: button.tooltipSubtitle || 'subtitle',
      image: IconComponent,
    }
  ];

  const handleButtonClick = () => {
  if (isEditMode) {
    onEdit();
    return;
  }

  if (button.linkSettings?.type === "app" && button.linkSettings.appId) {
    const appKey = button.linkSettings.appId as AppKey;
    const isOpen = appControl[appKey].isShow;
    dispatch(setOpenApp({ app: appKey, isShow: !isOpen }));
  }

  // TODO: add URL/folder handling later
};

  return (
    <MotionConfig transition={{ duration: 1.5, ease: "easeInOut" }}>
    <div
      ref={setNodeRef}
      style={style}
      className="relative"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      
      <div
        {...attributes}
        {...listeners}
        onClick={handleButtonClick}
        className={cn(
          "flex items-center justify-center w-12 h-12 rounded-lg transition-all cursor-grab active:cursor-grabbing",
          isEditMode && "ring-2 ring-neutral-950 gap-2",
          isDragging && "flex items-center justify-center w-12 h-12 rounded-lg transition-all cursor-grab active:cursor-grabbing dragging-item-overlay",
        )}
        style={{ backgroundColor: button.backgroundColor }}
        title={button.tooltipTitle || button.tooltipSubtitle || button.id.toString()}
      >
        <AnimatedTooltip
        items={items}
        > 
        <IconComponent
          size={24}
          fill={button.colorSettings.fillEnabled ? button.colorSettings.fillColor : "transparent"}
          stroke={button.colorSettings.strokeEnabled ? button.colorSettings.strokeColor : "transparent"}
          strokeWidth={button.colorSettings.strokeEnabled ? button.colorSettings.strokeWidth : 0}
        />
        </AnimatedTooltip>
      </div>

      {isEditMode && isHovering && (
        <div
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="absolute -top-4 -right-4 w-6 h-6 max-w-6 max-h-6 bg-rose-500/50 backdrop-blur-sm hover:bg-rose-500/80 hover:backdrop-blur-sm rounded-full flex items-center justify-center shadow-md transition-colors z-10 border border-rose-500 hover:cursor-pointer"
          title="Delete button"
        >
          <Trash2 size={12} fill="none" stroke="#ffffff" strokeWidth={2} className="absolute w-3 h-3 p-0 text-destructive-foreground text-white"/>
        </div>
      )}

      {isEditMode && isEditing && (
        <motion.div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-1 bg-black/80 backdrop-blur-sm border border-border border-black/90 rounded-md p-1 shadow-lg z-20">
          <button
            ref={editButtonRef}
            onClick={(e) => {
              e.stopPropagation()
              onShowIconSelector()
            }}
            className="p-1.5 hover:bg-accent rounded transition-colors bg-transparent hover:border-0"
            title="Change icon"
          >
            <Pencil size={14} className="text-popover-foreground" />
          </button>
          <button
            ref={colorButtonRef}
            onClick={(e) => {
              e.stopPropagation()
              onShowColorPicker()
            }}
            className="p-1.5 hover:bg-accent rounded transition-colors bg-transparent hover:border-0"
            title="Icon colors"
          >
            <Palette size={14} className="text-popover-foreground" />
          </button>
          <button
            ref={bgButtonRef}
            onClick={(e) => {
              e.stopPropagation()
              onShowBackgroundPicker()
            }}
            className="p-1.5 hover:bg-accent rounded transition-colors bg-transparent hover:border-0"
            title="Background color"
          >
            <div className="w-3.5 h-3.5 rounded border border-border" style={{ backgroundColor: button.backgroundColor }} />
          </button>
          <button
            ref={linkButtonRef}
            onClick={(e) => {
              e.stopPropagation()
              onShowLinkSelector()
            }}
            className="p-1.5 hover:bg-accent rounded transition-colors bg-transparent hover:border-0"
            title="Change Link"
          >
            <Link size={14} className="text-popover-foreground" />
          </button>
        </motion.div>
      )}
    </div>
    </MotionConfig>
  )
}

// Background Color Picker Component
import { forwardRef } from "react"
import { createPortal } from "react-dom"
import { Input } from "@/components/ui/input"
// import { contains } from "jquery"
import { FaCloudShowersWater } from 'react-icons/fa6';

const PRESET_COLORS = [
  "#ef4444",
  "#f97316",
  "#f59e0b",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#10b981",
  "#14b8a6",
  "#06b6d4",
  "#0ea5e9",
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#d946ef",
  "#ec4899",
  "#f43f5e",
  "#64748b",
  "#000000",
  "#FFFFFF"
]

interface BackgroundColorPickerPopupProps {
  isBackgroundEnabled: boolean
  currentColor: string
  currentTransparency: number
  anchorElement: HTMLElement
  onSelect: (color: string) => void
  onClose: () => void
}

const BackgroundColorPickerPopup = forwardRef<HTMLDivElement, BackgroundColorPickerPopupProps>(
  function BackgroundColorPickerPopup({ isBackgroundEnabled, currentColor, currentTransparency, anchorElement, onSelect, onClose }, ref: any) {
    const [color, setColor] = useState(currentColor)
    const [position, setPosition] = useState({ top: 0, left: 0 })
    const [backgroundTransparency, setBackgroundTransparency] = useState(currentTransparency)
    const [backgroundEnabled, setBackgroundEnabled] = useState(isBackgroundEnabled)

    useEffect(() => {
      const updatePosition = () => {
        const rect = anchorElement.getBoundingClientRect()
        const popupWidth = 280
        const popupHeight = 220

        let left = rect.left
        let top = rect.bottom + 8

        if (left + popupWidth > window.innerWidth) {
          left = window.innerWidth - popupWidth - 16
        }

        if (top + popupHeight > window.innerHeight) {
          top = rect.top - popupHeight - 8
        }

        setPosition({ top, left })
      }

      updatePosition()
      window.addEventListener("resize", updatePosition)
      window.addEventListener("scroll", updatePosition)

      return () => {
        window.removeEventListener("resize", updatePosition)
        window.removeEventListener("scroll", updatePosition)
      }
    }, [anchorElement])

    useClickOutside(ref, () => {
      onClose();
    });

    return createPortal(
      <div
        ref={ref}
        className="fixed z-50 w-[280px] bg-black/80 backdrop-blur-sm border border-border border-black rounded-lg shadow-xl p-3"
        style={{
          top: `${position.top}px`,
          left: `${position.left}px`,
        }}
      >
        <div className="mb-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="background-enabled" className="text-sm">
              Enable background
            </Label>
            <SwitchSquare
            id="background-enabled"
            checked={backgroundEnabled}
            onCheckedChange={() => setBackgroundEnabled(!backgroundEnabled)}
            className="active:ring-0 data-[state=checked]:bg-emerald-500/30 data-[state=checked]:border-emerald-500 data-[state=unchecked]:bg-rose-700/30 data-[state=unchecked]:border-rose-500" />
          </div>

          <div className={backgroundEnabled ? "" : "opacity-50 pointer-events-none"}>
            <div>
                <Label htmlFor="stroke-width" className="text-xs text-muted-foreground mb-2 block">
                  background Transparency: {backgroundTransparency}%
                </Label>
                <Slider
                  id="background-transparency"
                  min={0}
                  max={100}
                  step={1}
                  value={[backgroundTransparency]}
                  onValueChange={(value) => setBackgroundTransparency(value[0])}
                  className="w-full"
                />
            </div>
            {/* <ColorPicker color={backgroundColor} onColorChange={setbackgroundColor} onPresetSelect={setbackgroundColor} /> */}
          
          <label className="text-xs text-muted-foreground mb-2 block">Background Color</label>
          <div className="grid grid-cols-5 gap-2 mb-3">
            {PRESET_COLORS.map((presetColor) => (
              <button
                key={presetColor}
                onClick={() => setColor(presetColor)}
                className="w-8 h-8 rounded-xl border-2 border-border border-black/80 hover:scale-110 transition-transform"
                style={{ backgroundColor: presetColor, opacity: (100 - backgroundTransparency)/100 }}
                title={presetColor}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <Input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-12 h-10 p-1 cursor-pointer border-2 border-black/90 bg-black/80"
            />
            <Input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="#000000"
              className="flex-1 font-mono text-sm border-2 border-black/90 bg-black/80"
            />
          </div>
          </div>
        </div>

        <button
          onClick={() => onSelect(color)}
          className="w-full px-3 py-2 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90 transition-colors"
        >
          Apply
        </button>
      </div>,
      document.body,
    )
  },
)

interface LinkSelectorPopupProps {
  currentSettings: LinkSettings
  // currentType: string
  // currentLink: string
  anchorElement: HTMLElement
  onSelect: (settings: LinkSettings) => void
  onClose: () => void
}

type AppKey = keyof AppControlState;

const LinkSelectorPopup = forwardRef<HTMLDivElement, LinkSelectorPopupProps>(
  function LinkSelectorPopup({ currentSettings, anchorElement, onSelect, onClose }, ref) {
    const [type, setType] = useState(currentSettings.type);
    const [anchor, setAnchor] = useState(currentSettings.anchor);
    const [link, setLink] = useState(currentSettings.value);
    const [appId, setAppId] = useState(currentSettings.appId);
    const [position, setPosition] = useState({ top: 0, left: 0 })
    const anchorRect = anchorElement.getBoundingClientRect();

    // Calculate position
    useEffect(() => {
      const updatePosition = () => {
        const rect = anchorElement.getBoundingClientRect()
        const popupWidth = 280
        const popupHeight = 350
  
        let left = rect.left
        let top = rect.bottom + 8
  
        // Adjust if popup goes off screen
        if (left + popupWidth > window.innerWidth) {
          left = window.innerWidth - popupWidth - 16
        }
  
        if (top + popupHeight > window.innerHeight) {
          top = rect.top - popupHeight - 8
        }
  
        setPosition({ top, left })
      }
  
      updatePosition()
      window.addEventListener("resize", updatePosition)
      window.addEventListener("scroll", updatePosition)
  
      return () => {
        window.removeEventListener("resize", updatePosition)
        window.removeEventListener("scroll", updatePosition)
      }
    }, [anchorElement])

    const APP_OPTIONS: { value: AppKey; label: string }[] = [
      { value: "appTodoList", label: "To-do List" },
      { value: "appNote", label: "Notes" },
      { value: "appPomodoro", label: "Pomodoro" },
      { value: "appYoutube", label: "YouTube" },
      { value: "appMusicInfo", label: "Music Info" },
      { value: "appChangeWallpaper", label: "Change Wallpaper" },
      { value: "appDrawerMenu", label: "Drawer Menu" },
      { value: "appDrawio", label: "Draw.io" },
      { value: "appWeather", label: "Weather" },
      { value: "appSettings", label: "Settings" },
      { value: "appBookmark", label: "Bookmarks" },
      { value: "appImageEditor", label: "Image Editor" },
      { value: "appNewsFeeds", label: "News Feeds" },
      { value: "appTesting", label: "Testing Window" },
      { value: "appShaders", label: "Shaders" },
    ];

  const linkApps: { id: number; description: string; end: AppKey; label: string, icon: string, category: string }[] = [
      { id: 0, description: "To-do List application", end: "appTodoList", label: "To-do List", icon: "📝", category: "Productivity" },
      { id: 1, description: "Notes application", end: "appNote", label: "Notes", icon: "📝", category: "Productivity" },
      { id: 2, description: "Pomodoro timer application", end: "appPomodoro", label: "Pomodoro", icon: "⏱️", category: "Productivity" },
      { id: 3, description: "YouTube video player", end: "appYoutube", label: "YouTube", icon: "📺", category: "Entertainment" },
      { id: 4, description: "Music information display", end: "appMusicInfo", label: "Music Info", icon: "🎵", category: "Entertainment" },
      { id: 5, description: "Wallpaper changer", end: "appChangeWallpaper", label: "Change Wallpaper", icon: "🖼️", category: "Utilities" },
      { id: 6, description: "Drawer menu application", end: "appDrawerMenu", label: "Drawer Menu", icon: "☰", category: "Navigation" },
      { id: 7, description: "Draw.io diagram editor", end: "appDrawio", label: "Draw.io", icon: "✏️", category: "Tools" },
      { id: 8, description: "Weather information display", end: "appWeather", label: "Weather", icon: "🌤️", category: "Utilities" },
      { id: 9, description: "System settings", end: "appSettings", label: "Settings", icon: "⚙️", category: "System" },
      { id: 10, description: "Bookmark manager", end: "appBookmark", label: "Bookmarks", icon: "🔖", category: "Productivity" },
      { id: 11, description: "Image editing tool", end: "appImageEditor", label: "Image Editor", icon: "🖼️", category: "Tools" },
      { id: 12, description: "News feeds aggregator", end: "appNewsFeeds", label: "News Feeds", icon: "📰", category: "Entertainment" },
      { id: 13, description: "Testing window for development", end: "appTesting", label: "Testing Window", icon: "🧪", category: "Development" },
      { id: 14, description: "Shader visualization tool", end: "appShaders", label: "Shaders", icon: "🎨", category: "Development" },
    ];

  const linkTypes = [
    {
      id: "1",
      label: "App",
      icon: <AppWindow className="h-4 w-4 text-blue-500" />,
      description: "Tools, resources, integrations",
      short: "",
      end: "Applications",
    },
    {
      id: "2",
      label: "Folder",
      icon: <FolderCheck className="h-4 w-4 text-orange-500" />,
      description: "Persopnal files and media",
      short: "",
      end: "Folders",
    },
    {
      id: "3",
      label: "URL",
      icon: <Link className="h-4 w-4 text-purple-500" />,
      description: "External resources",
      short: "",
      end: "Websites",
    },
  ];
    const allActions2 = [
  {
    id: "1",
    label: "To-do List",
    icon: <Link className="h-4 w-4 text-blue-500" />,
    description: "Operator",
    short: "⌘K",
    end: "Agent",
  },
  {
    id: "2",
    label: "Summarize",
    icon: <Link className="h-4 w-4 text-orange-500" />,
    description: "gpt-4o",
    short: "⌘cmd+p",
    end: "Command",
  },
  {
    id: "3",
    label: "Screen Studio",
    icon: <Link className="h-4 w-4 text-purple-500" />,
    description: "gpt-4o",
    short: "",
    end: "Application",
  },
  {
    id: "4",
    label: "Talk to Jarvis",
    icon: <Link className="h-4 w-4 text-green-500" />,
    description: "gpt-4o voice",
    short: "",
    end: "Active",
  },
  {
    id: "5",
    label: "Translate",
    icon: <Link className="h-4 w-4 text-blue-500" />,
    description: "gpt-4o",
    short: "",
    end: "Command",
  },
    ];

    const ControlComponents = () => {
  const appControl = useAppSelector((state) => state.appControl);
  const dispatch = useAppDispatch();
  const [selectedApp, setSelectedApp] = useState<"" | AppKey>("");

  const availableApps = useMemo(() => APP_OPTIONS, []);

  const launchApp = (app: AppKey) => {
    dispatch(setOpenApp({ app, isShow: true }));
    setSelectedApp("");
  };

  const onSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value as AppKey | "";
    if (value) launchApp(value);
  };

  return (
    <div className="w-full h-8 rounded-xl border-2 border-border border-black/80 hover:scale-110 transition-transform">
      <div className="pointer-events-auto absolute left-4 top-4 z-[9999] flex max-w-xs flex-col gap-1 rounded-xl border border-white/10 bg-neutral-900/80 p-3 text-sm text-white shadow-lg backdrop-blur">
        <label
          className="text-xs font-semibold uppercase tracking-widest text-white/70"
          htmlFor="app-quick-launch"
        >
          Quick launch
        </label>
        <select
          id="app-quick-launch"
          className="rounded-lg border border-white/20 bg-neutral-950/70 px-3 py-2 text-sm text-white outline-none focus:border-white"
          value={selectedApp}
          onChange={onSelectChange}
        >
          <option value="">Select an app</option>
          {availableApps.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={appControl[option.value].isShow}
            >
              {appControl[option.value].isShow
                ? `${option.label} (open)`
                : option.label}
            </option>
          ))}
        </select>
        {/* <AnimatedDropdown actions={linkTypes}/>
        <AnimatedDropdown actions={allLinks}/> */}
    
      </div>

      {/* …existing draggable windows… */}
    </div>
  );
};

    useEffect(() => {
      const updatePosition = () => {
        const rect = anchorElement.getBoundingClientRect()
        const popupWidth = 280
        const popupHeight = 220

        let left = rect.left
        let top = rect.bottom + 8

        if (left + popupWidth > window.innerWidth) {
          left = window.innerWidth - popupWidth - 16
        }

        if (top + popupHeight > window.innerHeight) {
          top = rect.top - popupHeight - 8
        }

        setPosition({ top, left })
      }

      updatePosition()
      window.addEventListener("resize", updatePosition)
      window.addEventListener("scroll", updatePosition)

      return () => {
        window.removeEventListener("resize", updatePosition)
        window.removeEventListener("scroll", updatePosition)
      }
    }, [anchorElement])

    useClickOutside(ref, () => {
      onClose();
    });

    return createPortal(
      <div
        ref={ref}
        className="fixed z-50 max-w-[600px] bg-black/80 backdrop-blur-sm border border-border border-black rounded-lg shadow-xl p-3"
        style={{
          top: `${position.top}px`,
          left: `${position.left}px`,
        }}
      >
        <div className="mb-3 ml-0 w-full max-w-[500px]">
          <label className="text-xs text-muted-foreground mb-2 block">Link Selector</label>
          <div className="w-full">
            <LinkTypes actions={linkTypes}/>
          </div>
          {/* <div className="w-full">
            <LinkApps actions={linkApps}/>
          </div> */}
          <div className="grid grid-cols-5 gap-2 mb-3">
                    

            {/* <ControlComponents/> */}
            {/* {PRESET_COLORS.map((presetColor) => (
              <button
                key={presetColor}
                onClick={() => setColor(presetColor)}
                className="w-8 h-8 rounded-xl border-2 border-border border-black/80 hover:scale-110 transition-transform"
                style={{ backgroundColor: presetColor }}
                title={presetColor}
              />
            ))} */}
          </div>

          <div className="flex gap-2">
            {type?.icon && <span className="text-white">{type.icon}</span>}
            {/* <Input
              type="color"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-12 h-10 p-1 cursor-pointer border-2 border-black/90 bg-black/80"
            /> */}
            </div>
            <div>
            {/* <Input
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="#000000"
              className="flex-1 font-mono text-sm border-2 border-black/90 bg-black/80"
            /> */}
          </div>
        </div>

        <button
          onClick={() => onSelect(link)}
          className="w-full px-3 py-2 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90 transition-colors"
        >
          Apply
        </button>
      </div>,
      document.body,
    )
  },
)

export default MenuBuilder
