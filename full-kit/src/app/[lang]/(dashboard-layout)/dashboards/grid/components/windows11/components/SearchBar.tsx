import type React from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
// import {
//   ModernGradientContainerContent,
//   ModernGradientContainerRoot,
// } from "@/components/cuicui/ui/cuicui/common-ui/buttons/github-stars/simple-container";

const SearchBar: React.FC = () => {
  return (
    // <ModernGradientContainerRoot className="w-1/2">
    //   <ModernGradientContainerContent className="p-2">
    <div className="relative">
      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
      <Input
        type="text"
        placeholder="Type here to search"
        className="pl-8 w-64 bg-gray-700 text-white placeholder-gray-400 border-none"
      />
    </div>
    // </ModernGradientContainerContent>
    // </ModernGradientContainerRoot>
  )
}

export default SearchBar

