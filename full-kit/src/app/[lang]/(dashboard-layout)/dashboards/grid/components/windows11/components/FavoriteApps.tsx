import type React from "react"
import { Chrome, FileText, Folder, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const FavoriteApps: React.FC = () => {
  const apps = [
    { icon: Chrome, name: "Chrome" },
    { icon: FileText, name: "Notepad" },
    { icon: Folder, name: "File Explorer" },
    { icon: Mail, name: "Mail" },
  ]

  return (
    <div className="flex space-x-2">
      {apps.map((app, index) => (
        <Button key={index} variant="ghost" size="icon" className="text-white">
          <app.icon className="h-5 w-5" />
        </Button>
      ))}
    </div>
  )
}

export default FavoriteApps

