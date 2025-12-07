import type { Metadata } from "next"
import MenuBuilder from "@/app/[lang]/(dashboard-layout)/apps/menu-builder/components/menu-builder"

// import { kanbanData } from "./_data/kanban"

// import { Kanban } from "./_components/kanban"
// import { KanbanWrapper } from "./_components/kanban-wrapper"

// Define metadata for the page
// More info: https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Menu Builder",
}

export default function KanbanPage() {
  return (
    <div className="w-full h-[100vh] bg-black/50 rounded-lg border-2 border-black/80">
      <span className="relative block ml-[50%] h-36 pt-12"><MenuBuilder/></span>
    </div>
  )
}
