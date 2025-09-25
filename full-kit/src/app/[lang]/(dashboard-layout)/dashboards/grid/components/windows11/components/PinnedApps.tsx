import type React from "react"
import { Chrome, FileText, Folder, Mail, Music, Camera, Calendar, Settings, Terminal, Video } from "lucide-react"
import { Button } from "@/components/ui/button"

const PinnedApps: React.FC = () => {
  const apps = [
    { icon: Chrome, name: "Chrome" },
    { icon: FileText, name: "Notepad" },
    { icon: Folder, name: "File Explorer" },
    { icon: Mail, name: "Mail" },
    { icon: Music, name: "Music" },
    { icon: Camera, name: "Camera" },
    { icon: Calendar, name: "Calendar" },
    { icon: Settings, name: "Settings" },
    { icon: Terminal, name: "Terminal" },
    { icon: Video, name: "Video" },
  ]

  return (
    <div className="grid grid-cols-6 gap-4">
      {apps.map((app, index) => (
        <Button key={index} variant="ghost" className="flex flex-col items-center text-white">
          <app.icon className="h-8 w-8 mb-1" />
          <span className="text-xs">{app.name}</span>
        </Button>
      ))}
    </div>
  )
}

export default PinnedApps

