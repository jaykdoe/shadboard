import type React from "react"
import { FileText, Image, Music, Video, Folder, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const RecommendedApps: React.FC = () => {
  const apps = [
    { icon: FileText, name: "Document1.docx" },
    { icon: Image, name: "Photo1.jpg" },
    { icon: Music, name: "Song1.mp3" },
    { icon: Video, name: "Video1.mp4" },
    { icon: Folder, name: "Project Folder" },
    { icon: Mail, name: "Inbox" },
  ]

  return (
    <div className="grid grid-cols-2 gap-4">
      {apps.map((app, index) => (
        <Button key={index} variant="ghost" className="flex items-center text-white justify-start">
          <app.icon className="h-6 w-6 mr-2" />
          <span className="text-sm">{app.name}</span>
        </Button>
      ))}
    </div>
  )
}

export default RecommendedApps

