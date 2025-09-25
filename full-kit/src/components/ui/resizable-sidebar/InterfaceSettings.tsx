// src/components/InterfaceSettings.tsx
"use client"

import { useContext } from "react"
import { useTheme } from "next-themes"
import {
  Eye,
  EyeOff,
  MapPin,
  Moon,
  SquareDashedMousePointer,
  Sun,
} from "lucide-react"

import type { SidebarContext as SidebarContextType } from "@/components/ui/sidebar-resizable"
import type { VisibilityState } from "@/lib/types"
import type React from "react"

import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SidebarContext } from "@/components/ui/sidebar-resizable"
import { Switch } from "@/components/ui/switch"
import { AnimatedThemeToggler as ThemeToggle } from "@/components/animations/animated-theme-switch"

interface InterfaceSettingsProps {
  headerVisibility: VisibilityState
  onHeaderVisibilityChange: (value: VisibilityState) => void
  footerVisibility: VisibilityState
  onFooterVisibilityChange: (value: VisibilityState) => void
}

const  VisibilityControl: React.FC<{
  label: string
  value: VisibilityState
  onChange: (value: VisibilityState) => void
}> = ({ label, value, onChange }) => {
  const sidebarContext = useContext(
    SidebarContext as React.Context<SidebarContextType>
  )
  // Assuming sidebarContext.state is a string like 'expanded'
  return (
    <div>
      {sidebarContext.state === "expanded" ? (
        <>
          <Label className="text-sm font-medium">{label}</Label>
          <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-full mt-1 h-9 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="show">Show</SelectItem>
              <SelectItem value="hide">Hide</SelectItem>
              <SelectItem value="hover">Hover</SelectItem>
              <SelectItem value="proximity">Proximity</SelectItem>
            </SelectContent>
          </Select>
        </>
      ) : (
        <div className="block">
          <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="border-none focus:ring-0 focus:ring-offset-0  mt-1 h-9 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="show">
                <Eye className="w-5 h-5" />
              </SelectItem>
              <SelectItem value="hide">
                <EyeOff className="w-5 h-5" />
              </SelectItem>
              <SelectItem value="hover">
                <SquareDashedMousePointer className="w-5 h-5" />
              </SelectItem>
              <SelectItem value="proximity">
                <MapPin className="w-5 h-5" />
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  )
}

const InterfaceSettings: React.FC<InterfaceSettingsProps> = ({
  headerVisibility,
  onHeaderVisibilityChange,
  footerVisibility,
  onFooterVisibilityChange,
}) => {
  const { theme, setTheme } = useTheme()
  const sidebarContext = useContext(
    SidebarContext as React.Context<SidebarContextType>
  )
  // Assuming sidebarContext.state is a string like 'expanded'
  return (
    <div
      className={
        sidebarContext.state === "expanded"
          ? `px-3 space-y-2 inline-flex w-full`
          : `selectNoArrow -ml-2 px-0 space-y-2 block w-2/3 justify-center`
      }
    >
      <span className="w-1/2 flex">
        <VisibilityControl
          label="Header"
          value={headerVisibility}
          onChange={onHeaderVisibilityChange}
        />
      </span>
      <span className="w-1/2 flex">
        <VisibilityControl
          label="Footer"
          value={footerVisibility}
          onChange={onFooterVisibilityChange}
        />
      </span>
      <div>
        {/* <Label className="text-sm font-medium">Theme</Label> */}
        {/* <div className="flex items-center space-x-2 -mt-6">
          <span className="mt-12 mr-4">
            <ThemeToggle
              width={28}
              height={28}
              strokeWidth={1}
              moonStroke="#ffffff"
              moonFill="#ffffff69"
              sunStroke="#000000"
              sunFill="#00000099"
            />
          </span> */}

        {/* <Sun className="h-5 w-5" />
            <Switch
                checked={theme === 'dark'}
                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                aria-label="Toggle theme"
            />
            <Moon className="h-5 w-5" /> */}
        {/* </div> */}
      </div>
    </div>
  )
}

export default InterfaceSettings
