"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bookmark, Palette, Settings, Layout, X } from "lucide-react"
import Stepper from "../../app/stepper"
import ShaderControls from "@/components/shader-toy/app/shaderControls"
import { DynamicIcon } from "@/components/dynamic/render-dynamic-icon";
import { IconContext } from "react-icons";
import LLMInterface from "@/components/openAI/user-settings"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
// import { NewWidgetPlaceholder } from "@/components/new-widget-placeholder"
import PatternSelector from "@/components/backgrounds/patterns/pattern-selector"
import ShaderDesigner from "@/designer/shaders/app/page"
import { data } from "motion/react-client"
import Dock from "../aa-reactbits/dock/Dock"
import Integrations from "@/components/users/settings/integrations/api-integrations"
import { SearchParams } from "../shader-toy/components/SearchBar"
import { setOpenApp } from "@/app/redux/slice/appControl.slice";
import type { Pattern, PatternData, ColorCode, PatternState } from "@/app/redux/slice/pattern.slice";
import { useAppDispatch } from "@/app/redux/hooks"
import { useSelector } from "react-redux";
import { useAppSelector } from "@/app/redux/hook"
import { get } from "lodash"
import { ShaderSearchDialog } from "@/components/backgrounds/shaders/v2/components/ShaderSearchDialog"
import ShaderSelector from "@/components/backgrounds/shaders/v2/components/ShaderSelector"
import ShaderResults from "@/components/backgrounds/shaders/v2/components/ShaderResults"
import { useShader } from "@/app/hooks/useShader"
import { useShaderSelector } from "@/app/hooks/useShaderSelector"

interface DockMenuProps {
  onBookmarkClick: () => void;
  onShaderClick: () => void;
  onWidgetClick: () => void;
  onIntegrationClick: () => void;
  onSettingsClick: () => void;
  onProfileClick: () => void;
  onPatternClick: () => void;
  patternProps: {
    onPatternResize: () => void;
    onPatternOpacity: (opacity: number) => void;
    onPatternBlendMode: (blendMode: string) => void;
    onColorChange: (color: string) => void;
    onGradientChange: (gradientColors: ColorCode[]) => void;
    onBgStyleChange: (bgStyle: "solid" | "gradient") => void;
    onGradientTypeChange: (gradientType: string) => void;
    onSelect: (pattern: string) => void;
    className?: string;
  };
  shaderProps: {
    onShaderSelect: (shaderId: string) => void;
    onSearch: (params: SearchParams) => void;
    onToggleFullViewport: () => void;
    className?: string;
  };
}
const DockMenu = (dockMenuProps: DockMenuProps) => {
  const [activeModal, setActiveModal] = useState<string | null>(null)
  // const selectedShaderId = useAppSelector((state) => state.shaders.selector.selectedId)
  const menuItems = [
    { id: "bookmarks", icon: "tb/TbBookmarkFilled", label: "Add Bookmark" },
    { id: "shaders", icon: "tb/TbShadow", label: "Update Shader" },
    { id: "patterns", icon: "tb/TbTexture", label: "Background pattern" },
    { id: "widget", icon: "tb/TbLayoutGridAdd", label: "New Widget" },
    { id: "integrations", icon: "tb/TbPlugConnected", label: "Integrations" },
    { id: "settings", icon: "lu/LuSettings", label: "User Settings" },
    { id: "profile", icon: "tb/TbUserCircle", label: "User Profile" },
  ]

  const toggleModal = (id: string) => {
    if (activeModal === id) {
      setActiveModal(null)
    } else {
      setActiveModal(id)
    }
  }

  const defaultShaderCode = `
  void mainImage( out vec4 fragColor, in vec2 fragCoord )
  {
      vec2 uv = fragCoord/iResolution.xy;
      vec3 col = 0.5 + 0.5*cos(iTime+uv.xyx+vec3(0,2,4));
      fragColor = vec4(col,1.0);
  }
  `

  const [selectedShaderId, setSelectedShaderId] = useState("")
  const [shaderCode, setShaderCode] = useState(defaultShaderCode)
  const [isFullViewport, setIsFullViewport] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchResults, setSearchResults] = useState<string[]>([])
  const [shaderLoadError, setShaderLoadError] = useState<string | null>(null)
  const [filteredResults, setFilteredResults] = useState<string[]>([])
  const [isFiltering, setIsFiltering] = useState(false)

  const handleSearch = async (params: SearchParams) => {
    const result = await searchShaders(params.category, params.filters, params.keyTerms, params.resultsPerPage)
    if (result.success) {
      setSearchResults(result.results)

      // If the user has enabled filtering, test each shader
      if (params.filterBrokenShaders) {
        setFilteredResults([]) // Clear while loading

        // Show loading state
        setIsFiltering(true)

        // Test each shader in batches to avoid overwhelming the API
        const batchSize = 5
        const validShaders: string[] = []

        for (let i = 0; i < result.results.length; i += batchSize) {
          const batch = result.results.slice(i, i + batchSize)
          const tests = await Promise.all(batch.map((shaderId) => testShaderCompilation(shaderId)))

          // Add valid shaders to our filtered list
          batch.forEach((shaderId, index) => {
            if (tests[index].success) {
              validShaders.push(shaderId)
            }
          })

          // Update the filtered results as we go
          setFilteredResults([...validShaders])
        }

        setIsFiltering(false)
      } else {
        // If filtering is disabled, just use all results
        setFilteredResults(result.results)
      }
    } else {
      console.error(`Error searching shaders: ${result.error}`)
      setSearchResults([])
      setFilteredResults([])
    }
  }

  const currentTheme = () => {
      if (typeof window !== 'undefined') {
        console.log('Currently on Client side');
        localStorage.getItem("theme") || "light"
    } else {
        console.log('Currently on Server Side');
    }
  }

  const theme = currentTheme();
  const isDarkMode = theme === "dark";
  const isLightMode = theme === "light";
  const isSystemMode = theme === "system";
  


  const handleBookmarkClick = () => {
    dockMenuProps.onBookmarkClick()
    setActiveModal(null)
  }
  const handleShaderClick = () => {
    dockMenuProps.onShaderClick()
    setActiveModal(null)
  }
  const handlePatternClick = () => {
    dockMenuProps.onPatternClick()
    setActiveModal(null)  
  }
  const handleWidgetClick = () => {
    dockMenuProps.onWidgetClick()
    setActiveModal(null)
  }
  const handleIntegrationClick = () => {
    dockMenuProps.onIntegrationClick()
    setActiveModal(null)
  }
  const handleSettingsClick = () => {
    dockMenuProps.onSettingsClick()
    setActiveModal(null)
  }
  const handleProfileClick = () => {
    dockMenuProps.onProfileClick()
    setActiveModal(null)
  }
  function handlePatternResize(value: number) {
    dockMenuProps.patternProps.onPatternResize(value)
  }
  const handlePatternBlendMode = (value: string) => {
    dockMenuProps.patternProps.onPatternBlendMode(value)
  }
  const handlePatternOpacity = (value: number) => {
    dockMenuProps.patternProps.onPatternOpacity(value)
  }

  function handleShaderSelect(shaderId: string) {
    dockMenuProps.shaderProps.onShaderSelect(shaderId)
  }

  function handleShaderSearch(params: SearchParams, shaderId: string) {
    dockMenuProps.shaderProps.onSearch(params)
  }

  function handleShaderToggleFullViewport(boolean: string) {
    dockMenuProps.shaderProps.onToggleFullViewport()
  }

  function getSelectedShaderId() {
   
    localStorage.getItem("selectedShaderId");
    return selectedShaderId || "default";
  }
  return (
    <>
      <motion.div
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-2 px-4 py-2 bg-white/80 dark:bg-zinc-950/50 backdrop-blur-lg rounded-full border border-white/20 shadow-lg z-10"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {menuItems.map((item) => (
          <motion.button
            key={item.id}
            className={`relative flex items-center justify-center w-12 h-12 rounded-full ${
              activeModal === item.id
                ? "bg-primary text-primary-foreground"
                : "bg-black/10 text-zinc-900 hover:bg-black/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            }`}
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => toggleModal(item.id)}
            aria-label={item.label}
          >
            <IconContext value={{ style: { verticalAlign: "middle", width: "32px", height: "32px", left: "10px", top: "10px"}, className: "text-black dark:text-white color-zinc-900 dark:color-white mx-auto global-class-name" }}>
            <DynamicIcon iconName={item.icon} size={32} color="currentColor" strokeWidth={1} strokeColor="currentColor" fill="#ffffff20" />
            </IconContext>
            <span className="absolute -top-8 whitespace-nowrap text-xs bg-black/70 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
              {item.label}
            </span>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              className="relative bg-background rounded-lg shadow-xl max-w-[95vw] w-[content] max-h-[95vh] overflow-auto"
              initial={{ y: 50, x: 0, opacity: 0 }}
              animate={{ y: 0, x: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 z-10"
                onClick={() => setActiveModal(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {/* <div className="p-6 w-[50vw] h-[50vh]"> */}
                {/* <span className="p-6 w-content h-content"> */}
                {activeModal === "bookmarks" && <Stepper />}
                {/* </span> */}
                {activeModal === "shaders" &&
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-100 flex flex-col gap-4  min-w-[1000px] min-h-[1000px] w-[1000px] h-[1000px] bg-black/40">
                        <ShaderSelector
                          shaderIds={filteredResults}
                          selectedShaderId={selectedShaderId}
                          onSelect={setSelectedShaderId}
                        />

          <Switch id="viewport-mode" checked={isFullViewport} onCheckedChange={setIsFullViewport} />
          <Label htmlFor="viewport-mode">Full Viewport</Label>

        <Button onClick={() => setIsSearchOpen(true)}>{isFiltering ? "Filtering Shaders..." : "Search Shaders"}</Button>

                      <ShaderSearchDialog
                      open={isSearchOpen}
                      onOpenChange={setIsSearchOpen}
                      onSearch={handleSearch}
                      searchResults={filteredResults}
                      onSelect={setSelectedShaderId}
                      isFiltering={isFiltering}
                    />

                 {/* <ShaderControls
                   selectedShaderId={selectedShaderId}
                   onSelectShader={function handleShaderSelect(shaderId: string): void {throw new Error("Function not implemented.")} }
                   isFullViewport={false}
                   onToggleFullViewport={function handleShaderToggleFullViewport(): void {throw new Error("Function not implemented.")} }
                   open={true}
                   onOpenChange={function (open: boolean): void {throw new Error("Function not implemented.")} }
                   onSearch={function handleShaderSearch(params: SearchParams): void {throw new Error("Function not implemented.")} }
                   onSelect={function (shaderId: string): void {throw new Error("Function not implemented.")} }
                /> */}
                                     </div>
                }
                {activeModal === "patterns" &&
                <PatternSelector
                  onSelect={function onSelect(value: string): void { throw new Error("Function not implemented.") } }
                  onPatternResize={function handlePatternResize(value: number): void { throw new Error("Function not implemented.") } }
                  onPatternBlendMode={function handlePatternBlendMode(value: string): void { throw new Error("Function not implemented.") } }
                  onPatternOpacity={function handlePatternOpacity(value: number): void { throw new Error("Function not implemented.") } }
                  onColorChange={function handleColorChange(value: string): void { throw new Error("Function not implemented.") } }
                  onGradientChange={(gradientColors) => dockMenuProps.patternProps.onGradientChange(gradientColors)}
                  onBgStyleChange={function handleBgStyleChange(value:"solid" | "gradient"): void { throw new Error("Function not implemented.") } }
                  onGradientTypeChange={function handleGradientTypeChange(value: string): void { throw new Error("Function not implemented.") } }
                />}
                {activeModal === "widget" && <NewWidgetPlaceholder />}
                {activeModal === "integrations" && <Integrations />}
                {activeModal === "settings" && <ShaderDesigner />}
                {activeModal === "profile" && <DesignSettingsPlaceholder />}

              {/* </div> */}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function DesignSettingsPlaceholder() {
  return (
    <div className="text-center py-12">
      <Palette className="mx-auto h-16 w-16 text-gray-400 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Design Settings</h2>
      <p className="text-gray-500">This feature will be implemented soon.</p>
    </div>
  )
}

function UserSettingsPlaceholder() {
  return (
    <div className="text-center py-12">
      <Settings className="mx-auto h-16 w-16 text-gray-400 mb-4" />
      <h2 className="text-2xl font-bold mb-2">User Settings</h2>
      <p className="text-gray-500">This feature will be implemented soon.</p>
    </div>
  )
}

function NewWidgetPlaceholder() {
  return (
    <div className="text-center py-12">
      <Layout className="mx-auto h-16 w-16 text-gray-400 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Create New Widget</h2>
      <p className="text-gray-500">This feature will be implemented soon.</p>
    </div>
  )
}

function IntegrationsPlaceholder() {
  return (
    <div className="text-center py-12">
      <Layout className="mx-auto h-16 w-16 text-gray-400 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Add new integrations</h2>
      <p className="text-gray-500">This feature will be implemented soon.</p>
    </div>
  );
}

export default DockMenu; 