// import { Slider } from "@/components/ui/slider"
// import { Label } from "@/components/ui/label"
// import { Input } from "@/components/ui/input"
// import { Select } from "@/components/ui/select"
// import { motion, AnimatePresence } from "framer-motion";
// import BookmarkPreview from './BookmarkPreview'
// import AnimatedVerticalTabs from "@/components/motion/tabs/animated-vertical-tabs";
// import { Button } from "@/components/ui/button"

// type BookmarkStyle = {
//   iconColor: string
//   iconStroke: number
//   iconStrokeColor: string
//   iconStrokeTransparency: number
//   backgroundColor: string
//   backgroundTransparency: number
//   borderRadius: {
//     topLeft: number
//     topRight: number
//     bottomLeft: number
//     bottomRight: number
//   }
//   border: {
//     width: number
//     style: string
//     transparency: number
//     color: string
//   }
//   outline: {
//     width: number
//     style: string
//     transparency: number
//     color: string
//   }
// }

// type BookmarkDesignerProps = {
//   bookmarkData: {
//     style: BookmarkStyle
//     icon: string
//     title: string
//   }
//   updateBookmarkData: (newData: Partial<{ style: BookmarkStyle }>) => void
// }

// export default function BookmarkDesigner({ bookmarkData, updateBookmarkData }: BookmarkDesignerProps) {
//   const handleStyleChange = (key: string, value: any) => {
//     updateBookmarkData({
//       style: {
//         ...bookmarkData.style,
//         [key]: value
//       }
//     })
//   }

//   return (
//     <AnimatePresence mode="popLayout">
//     <motion.div
//     initial={{ width: 1200, height: 800 }}
//     animate={{ width: 1000, height: 400 }}
//     exit={{ width: 400, height: 400 }}
//     transition={{
//       delay: 0.2,
//       type: "tween",
//       ease: "easeOut",
//       duration: 0.8,
//     }}
//      >
      
// <div className="grid grid-cols-7 grid-rows-1 gap-4 border-2 w-full h-full rounded-lg dark:bg-zinc-900c border-style-inset dark:border-zinc-900 px-2 py-2">
//     <div className="min-w-[150px] w-[150px]">
//         <div>
//           <AnimatedVerticalTabs />
//         </div>
//     </div>
//     <div className="col-span-3">
//         <div className="space-y-4">
// <form>
//           <div className="w-[100px] rounded-md border-2 border-primary">
//             <Label>Icon Color</Label>
//             <Input
//               type="color"
//               value={bookmarkData.style.iconColor}
//               onChange={(e) => handleStyleChange('iconColor', e.target.value)}
//             />
//           </div>
//           <div>
//             <Label>Icon Stroke</Label>
//             <Slider
//               value={[bookmarkData.style.iconStroke]}
//               onValueChange={(value) => handleStyleChange('iconStroke', value[0])}
//               min={0}
//               max={10}
//               step={1}
//             />
//           </div>
//           <div>
//             <Label>Icon Stroke Color</Label>
//             <Input
//               type="color"
//               value={bookmarkData.style.iconStrokeColor}
//               onChange={(e) => handleStyleChange('iconStrokeColor', e.target.value)}
//             />
//           </div>
//           <div>
//             <Label>Icon Stroke Transparency</Label>
//             <Slider
//               value={[bookmarkData.style.iconStrokeTransparency]}
//               onValueChange={(value) => handleStyleChange('iconStrokeTransparency', value[0])}
//               min={0}
//               max={1}
//               step={0.1}
//             />
//           </div>
//           <div>
//             <Label>Background Color</Label>
//             <Input
//               type="color"
//               value={bookmarkData.style.backgroundColor}
//               onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
//             />
//           </div>
//           <div>
//             <Label>Background Transparency</Label>
//             <Slider
//               value={[bookmarkData.style.backgroundTransparency]}
//               onValueChange={(value) => handleStyleChange('backgroundTransparency', value[0])}
//               min={0}
//               max={1}
//               step={0.1}
//             />
//           </div>
//           {/* Add more style controls here */}
//           <Button type="submit" >Save</Button>
//           </form>
//           </div>
         
//     </div>
    
//     <div className="col-span-3 col-start-5">
//     <BookmarkPreview bookmarkData={bookmarkData} />
//     </div>
    
// </div>
    
//     <div className="grid grid-cols-2 gap-4">
      
      
//     </div>
//   </motion.div>
//   </AnimatePresence>
//   )
// }

"use client"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Switch } from "@/components/ui/switch"
import BookmarkPreview from "./BookmarkPreview"
import { motion, AnimatePresence } from "framer-motion"
import { Palette, Layout, ImageIcon, Square, Layers, Sliders } from "lucide-react"
import { addBookmark, removeBookmark, setBookmarks, selectBookmarkList, setSelectedBookmarkData, setFavoriteId, removeFavoriteId, removeBookmarkById, setShowCategoryList, setShowFavoriteList, setOpenDropdown, setOpenForm, setBookmarkDesign } from "@/app/redux/slice/bookmark.slice"
import { set } from 'lodash';

type BookmarkStyle = {
  iconColor: string
  iconSize: number
  iconTransparency: number
  iconStroke: number
  iconStrokeColor: string
  iconStrokeTransparency: number
  backgroundColor: string
  backgroundTransparency: number
  backgroundShape: string
  backgroundSize: number
  iconPositionX: number
  iconPositionY: number
  borderRadius: {
    topLeft: number
    topRight: number
    bottomLeft: number
    bottomRight: number
  }
  border: {
    width: number
    style: string
    transparency: number
    color: string
  }
  outline: {
    width: number
    style: string
    transparency: number
    color: string
  }
  gradient: {
    enabled: boolean
    colors: string[]
    type: string
    size: number
  }
  pattern: {
    enabled: boolean
    type: string
    color: string
    transparency: number
    size: number
  }
  filters: {
    blur: number
    brightness: number
    contrast: number
    saturate: number
  }
}

type BookmarkDesignerProps = {
  bookmarkData: {
    style: BookmarkStyle
    icon: string
    title: string
    url: string
    description: string
    category: string
    tags: string[]
    design?: BookmarkStyle
  }
  updateBookmarkData: (newData: Partial<{ style: BookmarkStyle }>) => void
}

export default function BookmarkDesigner({ 
  bookmarkData: bookmarkDataProp, 
  updateBookmarkData 
}: BookmarkDesignerProps) {
  const defaultBookmarkData = {
    icon: "si/SiGhostery",
    style: {
      iconColor: "rgba(255, 0, 0, 1)",
      iconSize: 90,
      iconTransparency: 1,
      iconStroke: 0,
      iconStrokeColor: "#000000",
      iconStrokeTransparency: 1,
      backgroundColor: "#ffffff",
      backgroundTransparency: 1,
      backgroundShape: "square",
      backgroundSize: 100,
      iconPositionX: 50,
      iconPositionY: 50,
      borderRadius: {
        topLeft: 0,
        topRight: 0,
        bottomLeft: 0,
        bottomRight: 0
      },
      border: {
        width: 0,
        style: "solid",
        transparency: 1,
        color: "#000000"
      },
      outline: {
        width: 0,
        style: "solid",
        transparency: 1,
        color: "#000000"
      },
      gradient: {
        enabled: false,
        colors: ['#000000', '#ffffff', '#000000'],
        type: "linear",
        size: 100
      },
      pattern: {
        enabled: false,
        type: "none",
        color: "#000000",
        transparency: 1,
        size: 100
      },
      filters: {
        blur: 0,
        brightness: 100,
        contrast: 100,
        saturate: 100 
      }
      }
      }
  const bookmarkData = { ...defaultBookmarkData, ...bookmarkDataProp }
  if (!bookmarkData || !bookmarkData.style) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">No bookmark data available</p>
      </div>
    )
  }

  const {
    icon,
    style: {
      iconColor,
      iconSize,
      iconTransparency,
      iconStroke,
      iconStrokeColor,
      iconStrokeTransparency,
      backgroundColor,
      backgroundTransparency,
      backgroundShape,
      backgroundSize,
      iconPositionX,
      iconPositionY,
      borderRadius,
      border,
      outline,
      gradient,
      pattern,
      filters
    }
  } = bookmarkData

  const handleStyleChange = (key: string, value: any) => {
    updateBookmarkData({
      style: {
        ...bookmarkData.style,
        [key]: value,
      },
    })
  }

  const handleNestedStyleChange = (parent: string, key: string, value: any) => {
    updateBookmarkData({
      style: {
        ...bookmarkData.style,
        [parent]: {
          ...bookmarkData.style[parent as keyof BookmarkStyle],
          [key]: value,
        },
      },
    })
  }

  const handleGradientColorChange = (index: number, color: string) => {
    const newColors = [...bookmarkData.style.gradient.colors]
    newColors[index] = color
    handleNestedStyleChange("gradient", "colors", newColors)
  }

  const borderStyles = ["solid", "dashed", "dotted", "double", "groove", "ridge", "inset", "outset"]
  const patternTypes = ["dots", "lines", "grid", "waves", "zigzag", "chevron", "diamonds"]
  const gradientTypes = ["linear", "radial", "conic"]
  const backgroundShapes = ["square", "circle", "rounded"]

  return (

    <AnimatePresence mode="popLayout">
    <motion.div
    initial={{ width: 1200, height: 800 }}
    animate={{ width: 1000, height: 600 }}
    exit={{ width: 400, height: 400, transformOrigin: "center", translateX: "50%" }}
    transition={{
      delay: 0.2,
      type: "tween",
      ease: "easeOut",
      duration: 0.8,
    }}
     >
    <div className="grid grid-cols-[350px_1fr] gap-6 h-[600px]">
      <div className="overflow-y-scroll no-scrollbar pr-2 h-[600px] z-60 bg-popover">
        <Accordion type="multiple" defaultValue={["icon-settings"]}>
          {/* Icon Settings */}
          <AccordionItem value="icon-settings">
            <AccordionTrigger className="py-3">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                <span>Icon Settings</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <div>
                  <Label>Icon Size</Label>
                  <Slider
                    value={[bookmarkData.style.iconSize || 50]}
                    onValueChange={(value) => handleStyleChange("iconSize", value[0])}
                    min={10}
                    max={90}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">{bookmarkData.style.iconSize}%</div>
                </div>
                <div>
                  <Label>Icon Color</Label>
                  <Input
                    type="color"
                    value={bookmarkData.style.iconColor}
                    onChange={(e) => handleStyleChange("iconColor", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Icon Transparency</Label>
                  <Slider
                    value={[bookmarkData.style.iconTransparency || 0]}
                    onValueChange={(value) => handleStyleChange("iconTransparency", value[0])}
                    min={0}
                    max={1}
                    step={0.01}
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {Math.round(bookmarkData.style.iconTransparency * 100)}%
                  </div>
                </div>
                <div>
                  <Label>Icon Stroke</Label>
                  <Slider
                    value={[bookmarkData.style.iconStroke]}
                    onValueChange={(value) => handleStyleChange("iconStroke", value[0])}
                    min={0}
                    max={100}
                    step={0.5}
                  />
                  <div className="text-xs text-muted-foreground mt-1">{bookmarkData.style.iconStroke}px</div>
                </div>
                <div>
                  <Label>Icon Stroke Color</Label>
                  <Input
                    type="color"
                    value={bookmarkData.style.iconStrokeColor}
                    onChange={(e) => handleStyleChange("iconStrokeColor", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Icon Stroke Transparency</Label>
                  <Slider
                    value={[bookmarkData.style.iconStrokeTransparency]}
                    onValueChange={(value) => handleStyleChange("iconStrokeTransparency", value[0])}
                    min={0}
                    max={1}
                    step={0.01}
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {Math.round(bookmarkData.style.iconStrokeTransparency * 100)}%
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Layout Settings */}
          <AccordionItem value="layout-settings">
            <AccordionTrigger className="py-3">
              <div className="flex items-center gap-2">
                <Layout className="h-4 w-4" />
                <span>Layout Settings</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <div>
                  <Label>Background Shape</Label>
                  <Select
                    value={bookmarkData.style.backgroundShape || "square"}
                    onValueChange={(value) => handleStyleChange("backgroundShape", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select shape" />
                    </SelectTrigger>
                    <SelectContent>
                      {backgroundShapes.map((shape) => (
                        <SelectItem key={shape} value={shape}>
                          {shape.charAt(0).toUpperCase() + shape.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Background Size</Label>
                  <Slider
                    value={[bookmarkData.style.backgroundSize || 100]}
                    onValueChange={(value) => handleStyleChange("backgroundSize", value[0])}
                    min={50}
                    max={100}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">{bookmarkData.style.backgroundSize || 100}%</div>
                </div>
                <div>
                  <Label>Icon Position X</Label>
                  <Slider
                    value={[bookmarkData.style.iconPositionX || 0]}
                    onValueChange={(value) => handleStyleChange("iconPositionX", value[0])}
                    min={-50}
                    max={50}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">{bookmarkData.style.iconPositionX || 0}%</div>
                </div>
                <div>
                  <Label>Icon Position Y</Label>
                  <Slider
                    value={[bookmarkData.style.iconPositionY || 0]}
                    onValueChange={(value) => handleStyleChange("iconPositionY", value[0])}
                    min={-50}
                    max={50}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">{bookmarkData.style.iconPositionY || 0}%</div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Background Settings */}
          <AccordionItem value="background-settings">
            <AccordionTrigger className="py-3">
              <div className="flex items-center gap-2">
                <Square className="h-4 w-4" />
                <span>Background Settings</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <div>
                  <Label>Background Color</Label>
                  <Input
                    type="color"
                    value={bookmarkData.style.backgroundColor}
                    onChange={(e) => handleStyleChange("backgroundColor", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Background Transparency</Label>
                  <Slider
                    value={[bookmarkData.style.backgroundTransparency]}
                    onValueChange={(value) => handleStyleChange("backgroundTransparency", value[0])}
                    min={0}
                    max={1}
                    step={0.01}
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {Math.round(bookmarkData.style.backgroundTransparency * 100)}%
                  </div>
                </div>
                <div>
                  <Label>Border Radius</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div>
                      <Label className="text-xs">Top Left</Label>
                      <Slider
                        value={[bookmarkData.style.borderRadius.topLeft]}
                        onValueChange={(value) => handleNestedStyleChange("borderRadius", "topLeft", value[0])}
                        min={0}
                        max={200}
                        step={1}
                      />
                      <div className="text-xs text-muted-foreground">{bookmarkData.style.borderRadius.topLeft}px</div>
                    </div>
                    <div>
                      <Label className="text-xs">Top Right</Label>
                      <Slider
                        value={[bookmarkData.style.borderRadius.topRight]}
                        onValueChange={(value) => handleNestedStyleChange("borderRadius", "topRight", value[0])}
                        min={0}
                        max={200}
                        step={1}
                      />
                      <div className="text-xs text-muted-foreground">{bookmarkData.style.borderRadius.topRight}px</div>
                    </div>
                    <div>
                      <Label className="text-xs">Bottom Left</Label>
                      <Slider
                        value={[bookmarkData.style.borderRadius.bottomLeft]}
                        onValueChange={(value) => handleNestedStyleChange("borderRadius", "bottomLeft", value[0])}
                        min={0}
                        max={200}
                        step={1}
                      />
                      <div className="text-xs text-muted-foreground">
                        {bookmarkData.style.borderRadius.bottomLeft}px
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Bottom Right</Label>
                      <Slider
                        value={[bookmarkData.style.borderRadius.bottomRight]}
                        onValueChange={(value) => handleNestedStyleChange("borderRadius", "bottomRight", value[0])}
                        min={0}
                        max={200}
                        step={1}
                      />
                      <div className="text-xs text-muted-foreground">
                        {bookmarkData.style.borderRadius.bottomRight}px
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Border Settings */}
          <AccordionItem value="border-settings">
            <AccordionTrigger className="py-3">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                <span>Border Settings</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <div>
                  <Label>Border Width</Label>
                  <Slider
                    value={[bookmarkData.style.border.width]}
                    onValueChange={(value) => handleNestedStyleChange("border", "width", value[0])}
                    min={0}
                    max={20}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">{bookmarkData.style.border.width}px</div>
                </div>
                <div>
                  <Label>Border Style</Label>
                  <Select
                    value={bookmarkData.style.border.style}
                    onValueChange={(value) => handleNestedStyleChange("border", "style", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent>
                      {borderStyles.map((style) => (
                        <SelectItem key={style} value={style}>
                          {style.charAt(0).toUpperCase() + style.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Border Color</Label>
                  <Input
                    type="color"
                    value={bookmarkData.style.border.color}
                    onChange={(e) => handleNestedStyleChange("border", "color", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Border Transparency</Label>
                  <Slider
                    value={[bookmarkData.style.border.transparency]}
                    onValueChange={(value) => handleNestedStyleChange("border", "transparency", value[0])}
                    min={0}
                    max={1}
                    step={0.01}
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {Math.round(bookmarkData.style.border.transparency * 100)}%
                  </div>
                </div>
                <div>
                  <Label>Outline Width</Label>
                  <Slider
                    value={[bookmarkData.style.outline.width]}
                    onValueChange={(value) => handleNestedStyleChange("outline", "width", value[0])}
                    min={0}
                    max={20}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">{bookmarkData.style.outline.width}px</div>
                </div>
                <div>
                  <Label>Outline Style</Label>
                  <Select
                    value={bookmarkData.style.outline.style}
                    onValueChange={(value) => handleNestedStyleChange("outline", "style", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent>
                      {borderStyles.map((style) => (
                        <SelectItem key={style} value={style}>
                          {style.charAt(0).toUpperCase() + style.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Outline Color</Label>
                  <Input
                    type="color"
                    value={bookmarkData.style.outline.color}
                    onChange={(e) => handleNestedStyleChange("outline", "color", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Outline Transparency</Label>
                  <Slider
                    value={[bookmarkData.style.outline.transparency]}
                    onValueChange={(value) => handleNestedStyleChange("outline", "transparency", value[0])}
                    min={0}
                    max={1}
                    step={0.01}
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {Math.round(bookmarkData.style.outline.transparency * 100)}%
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Additional Design Settings */}
          <AccordionItem value="additional-settings">
            <AccordionTrigger className="py-3">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                <span>Additional Design</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Enable Gradient</Label>
                  <Switch
                    checked={bookmarkData.style.gradient?.enabled || false}
                    onCheckedChange={(checked) => handleNestedStyleChange("gradient", "enabled", checked)}
                  />
                </div>

                {bookmarkData.style.gradient?.enabled && (
                  <>
                    <div>
                      <Label>Gradient Type</Label>
                      <Select
                        value={bookmarkData.style.gradient.type || "linear"}
                        onValueChange={(value) => handleNestedStyleChange("gradient", "type", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {gradientTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type.charAt(0).toUpperCase() + type.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Gradient Colors</Label>
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {[0, 1, 2].map((index) => (
                          <Input
                            key={index}
                            type="color"
                            value={bookmarkData.style.gradient.colors[index] || "#ffffff"}
                            onChange={(e) => handleGradientColorChange(index, e.target.value)}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Gradient Size</Label>
                      <Slider
                        value={[bookmarkData.style.gradient.size || 100]}
                        onValueChange={(value) => handleNestedStyleChange("gradient", "size", value[0])}
                        min={50}
                        max={200}
                        step={1}
                      />
                      <div className="text-xs text-muted-foreground mt-1">
                        {bookmarkData.style.gradient.size || 100}%
                      </div>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-between">
                  <Label>Enable Pattern</Label>
                  <Switch
                    checked={bookmarkData.style.pattern?.enabled || false}
                    onCheckedChange={(checked) => handleNestedStyleChange("pattern", "enabled", checked)}
                  />
                </div>

                {bookmarkData.style.pattern?.enabled && (
                  <>
                    <div>
                      <Label>Pattern Type</Label>
                      <Select
                        value={bookmarkData.style.pattern.type || "dots"}
                        onValueChange={(value) => handleNestedStyleChange("pattern", "type", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select pattern" />
                        </SelectTrigger>
                        <SelectContent>
                          {patternTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type.charAt(0).toUpperCase() + type.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Pattern Color</Label>
                      <Input
                        type="color"
                        value={bookmarkData.style.pattern.color || "#000000"}
                        onChange={(e) => handleNestedStyleChange("pattern", "color", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label>Pattern Transparency</Label>
                      <Slider
                        value={[bookmarkData.style.pattern.transparency || 0.5]}
                        onValueChange={(value) => handleNestedStyleChange("pattern", "transparency", value[0])}
                        min={0}
                        max={1}
                        step={0.01}
                      />
                      <div className="text-xs text-muted-foreground mt-1">
                        {Math.round((bookmarkData.style.pattern.transparency || 0.5) * 100)}%
                      </div>
                    </div>
                    <div>
                      <Label>Pattern Size</Label>
                      <Slider
                        value={[bookmarkData.style.pattern.size || 20]}
                        onValueChange={(value) => handleNestedStyleChange("pattern", "size", value[0])}
                        min={5}
                        max={50}
                        step={1}
                      />
                      <div className="text-xs text-muted-foreground mt-1">
                        {bookmarkData.style.pattern.size || 20}px
                      </div>
                    </div>
                  </>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Filters */}
          <AccordionItem value="filters">
            <AccordionTrigger className="py-3">
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4" />
                <span>Filters</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4">
                <div>
                  <Label>Blur</Label>
                  <Slider
                    value={[bookmarkData.style.filters?.blur || 0]}
                    onValueChange={(value) => handleNestedStyleChange("filters", "blur", value[0])}
                    min={0}
                    max={10}
                    step={0.1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">{bookmarkData.style.filters?.blur || 0}px</div>
                </div>
                <div>
                  <Label>Brightness</Label>
                  <Slider
                    defaultValue={[1]}
                    onValueChange={(value) => handleNestedStyleChange("filters", "brightness", value[0])}
                    min={0}
                    max={200}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {bookmarkData.style.filters?.brightness || 100}%
                  </div>
                </div>
                <div>
                  <Label>Contrast</Label>
                  <Slider
                    defaultValue={[1]}
                    onValueChange={(value) => handleNestedStyleChange("filters", "contrast", value[0])}
                    min={0}
                    max={200}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {bookmarkData.style.filters?.contrast || 100}%
                  </div>
                </div>
                <div>
                  <Label>Saturation</Label>
                  <Slider
                    value={[bookmarkData.style.filters?.saturate || 100]}
                    onValueChange={(value) => handleNestedStyleChange("filters", "saturate", value[0])}
                    min={0}
                    max={200}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {bookmarkData.style.filters?.saturate || 100}%
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <div className="flex items-center justify-center">
        <BookmarkPreview bookmarkData={bookmarkData} />
        <button onClick={setBookmarkDesign} type="submit" >Save Design</button>
        <button onClick={addBookmark} type="submit" >Add Bookmark</button>
      </div>
    </div>
      </motion.div>
 </AnimatePresence>
  )
}
