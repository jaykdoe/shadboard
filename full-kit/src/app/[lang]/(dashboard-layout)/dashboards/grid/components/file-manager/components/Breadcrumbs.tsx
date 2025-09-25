import { ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BreadcrumbsProps {
  currentPath: string[]
  onNavigate: (index: number) => void
}

export const Breadcrumbs = ({ currentPath, onNavigate }: BreadcrumbsProps) => (
  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
    {currentPath.map((path, index) => (
      <div key={index} className="flex items-center">
        {index > 0 && <ChevronRight className="h-4 w-4 mx-1" />}
        <Button
          variant="ghost"
          size="sm"
          className={`h-auto p-0 text-sm font-normal hover:bg-transparent hover:underline ${
            index === currentPath.length - 1 ? "text-foreground font-medium" : ""
          }`}
          onClick={() => onNavigate(index)}
        >
          {path}
        </Button>
      </div>
    ))}
  </div>
)
