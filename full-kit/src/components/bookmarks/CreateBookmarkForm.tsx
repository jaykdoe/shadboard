"use client"

import { useState, useEffect, useCallback } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { fetchMetadata } from "../app/actions/fetchMetadata"
import { debounce } from "lodash"
// import { DynamicIcon } from "@/components/dynamic/render-icon";
// import ShiningIcon from "@/components/shiny/shiny-icon";
import { motion } from "framer-motion";
import GlowTextLoader from "@/components/loaders/glowTextLoader"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger}  from "@/components/ui/tooltip"
import { PreLoader50 } from "@/components/loaders/preloaders/loaders"

type BookmarkData = {
  url: string
  title: string
  description: string
  category: string
  tags: string[]
  // iconFamily: string
  icon: string
//   style: {
//     iconColor: string
//     iconStroke: number
//     iconStrokeColor: string
//     iconStrokeTransparency: number
//     backgroundColor: string
//     backgroundTransparency: number
//     borderRadius: {
//       topLeft: number
//       topRight: number
//       bottomLeft: number
//       bottomRight: number
//     }
//     border: {
//       width: number
//       style: string
//       transparency: number
//       color: string
// }
}

type CreateBookmarkFormProps = {
  bookmarkData: BookmarkData
  updateBookmarkData: (newData: Partial<BookmarkData>) => void
}

export default function CreateBookmarkForm({ bookmarkData, updateBookmarkData }: CreateBookmarkFormProps) {
  const [urlError, setUrlError] = useState<string | null>(null)
  const [protocol, setProtocol] = useState('https://')
  const [url, setUrl] = useState('')
  const [isValidUrl, setIsValidUrl] = useState(false);
  const [metadata, setMetadata] = useState<{ title: string; description: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  // const [lockIconColor, setLockIconColor] = useState('#10b981')
  // const [lockIconToggle, setLockIconToggle] = useState(false)
  // const [lockIconDisplay, setLockIconDisplay] = useState("hidden");
  // let submitButton = document.getElementById("metadatIcon");

function SubmitButton() {
  return(
    <div id="metadatIcon" onClick={(e) => { getMetadata(e) }} className="items-center text-zinc-800 dark:text-zinc-300 justify-center w-12 px-3 mx-auto my-auto align-middle rounded-s-none rounded-e-md hover:cursor-pointer">
    <MetadataIcon />
    </div>
  )
}

  const validateUrl = (url: string) => {
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/
    return urlPattern.test(url)
  }

  const fetchMetadataDebounced = useCallback(() => {
    const debouncedFetch = debounce(async (url: string) => {
      const metadata = await fetchMetadata(url)
      updateBookmarkData({
        title: metadata.title || bookmarkData.title,
        description: metadata.description || bookmarkData.description,
      })
    }, 500)
    return debouncedFetch
  }, [updateBookmarkData, bookmarkData.title, bookmarkData.description])()

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const url = e.target.value
    updateBookmarkData({ url })
    const fullUrl = `${protocol}${bookmarkData.url}`


    if (validateUrl(fullUrl)) {
      setUrlError(null)
      fetchMetadataDebounced(fullUrl)
    } else {
      setUrlError("Please enter a valid URL")
    }
  }

  // const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const newUrl = e.target.value;
  //   setUrl(newUrl);
  //   const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
  //   setIsValidUrl(urlPattern.test(newUrl));
  //   if(isValidUrl) {
  //     fetchMetadataDebounced(newUrl); // Call the debounced fetchMetadata;
  //   }
  // };
  
  // SubmitButton?.addEventListener('click', ev => {
  //   getMetadata
  // })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    updateBookmarkData({ [name]: value })
  }

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tags = e.target.value.split(",").map((tag) => tag.trim())
    updateBookmarkData({ tags })
  }

  useEffect(() => {
    return () => {
      fetchMetadataDebounced.cancel()
    }
  }, [fetchMetadataDebounced])

  const getMetadata = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setMetadata(null)
    setIsLoading(true)
  
    const fullUrl = `${protocol}${bookmarkData.url}`
    const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
  
    if (!urlPattern.test(fullUrl)) {
      setError('Please enter a valid URL')
      setIsLoading(false)
      return
    }
  
    try {
      const data = await fetchMetadata(fullUrl)
      console.log("fetched metadata")
      setMetadata(data)
      console.log("set metadata")
      updateBookmarkData({ title: data.title, description: data.description }) // Update the title input field with the fetched metadata title
      // handleChange({ title: data.title, description: data.description })
    } catch (error) {
      setError('Failed to fetch metadata. Please check the URL and try again.')
    } finally {
      setIsLoading(false)
      console.log("set meta title")
    }
  }

  return (
    <motion.div
    initial={{ width: 1200, height: 800, opacity: 0}}
    animate={{ width: 400, height: 400, opacity: 1}}
    transition={{
      delay: 0.4,
      type: "tween",
      ease: "easeOut",
      duration: 0.8,
    }}
    >
    <form className="space-y-4">
      {/* <div>
        <Label htmlFor="url">URL *</Label>
        <Input
          id="url"
          name="url"
          value={bookmarkData.url}
          onChange={handleUrlChange}
          required
          aria-invalid={urlError ? "true" : "false"}
          aria-describedby={urlError ? "url-error" : undefined}
        />
        {urlError && (
          <p id="url-error" className="text-sm text-red-500 mt-1">
            {urlError}
          </p>
        )}
      </div> */}
      <div className="py-1">
      <Label htmlFor="url" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">URL *</Label>
      <div className="has-focus:border-1 has-focus:border-zinc-500 has-focus:ring-3 hasinvalid:border-rose-500 has-invalid:text-rose-500 has-error:ring-rose-500 has-focus:ring-zinc-300/40 has-active:ring-0 has-active:outline-0 flex font-semibold border-1 rounded-lg tracking-wide text-zinc-400 group active:outline-2 active:outline-offset-2 active:outline-zinc-400 group-focus:outline-2 group-active:outline-2 h-10">
           <div className="w-24">
             <Label htmlFor="protocol" className="sr-only">Protocol</Label>
             <Select value={protocol} onValueChange={setProtocol}>
               <SelectTrigger id="protocol" className="peer max-w-[150px] text-zinc-500 dark:text-zinc-300 rounded-l-lg bg-input rounded-s-md border-r-1 border-t-0 border-l-0 border-b-0 border-zinc-300 rounded-e-none group-focus:outline-none group-focus:ring-2 group-focus:ring-offset-2 h-10">
                 <SelectValue placeholder="Protocol" />
               </SelectTrigger>
               <SelectContent className="max-w-[150px]">
               <span className="text-zinc-800 hover:text-rose-500 hover:bg-zinc-600"><SelectItem className="tracking-wide bg-transparent" value="https://">https://</SelectItem></span>
               <span className="text-zinc-800 hover:text-rose-500 hover:bg-zinc-600"><SelectItem className="tracking-wide bg-transparent" value="http://">http://</SelectItem></span>
               </SelectContent>
             </Select>
             
           </div>
           <div className="flex-1">
             <Label htmlFor="url" className="py-2 sr-only text-zinc-400 dark:text-zinc-">URL</Label>
              <Input
                 className="peer text-zinc-800 dark:text-zinc-300 dark:bg-input bg-input flex w-full h-10 px-3 border-0 rounded-none active:rounded-none focus:rounded-none active:ring-0 active:outline-0 focus-visible:outline-none focus-visible:ring-0 group-focus/url:focus:outline-r-none group-focus/url:focus:ring-l-none group-focus:outline-2 transition-all delay-200 duration-800 ease-in-out"
                 id="url"
                 type="url"
                 placeholder="example.com"
                 name="url"
                 value={bookmarkData.url}
                 // onInput={(e: FormEvent<Element>) => {
                   
                 //   getMetadata(e) // Call getMetaData when the URL input changes
                 //   console.log("fetchMetada")
                   
                 // }}
                 onChange={handleUrlChange} // Call getMetaData when the URL input changesgetMetadata}
                 required
                 aria-invalid={urlError ? "true" : "false"}
                 aria-describedby={urlError ? "url-error" : undefined}
               />
               {urlError && (
                 <p id="url-error" className="text-sm text-red-500 mt-1">
                   {urlError}
                 </p>
               )}
               {isLoading && (<GlowTextLoader/>)}
           </div>
           <TooltipProvider>
             <Tooltip>
               <TooltipTrigger className="peer border-l-1 border-zinc-300 bg-input rounded-r-lg border-t-0 border-r-0 border-b-0 h-10">
                <SubmitButton />
               {/* <div id="metadatIcon" onClick={(e) => { getMetadata(e) }} className="items-center text-white justify-center w-12 px-3 mx-auto my-auto align-middle bg-black rounded-s-none rounded-e-md hover:cursor-pointer hover:text-rose-500 hover:outline-1 hover:outline-rose-500 hover:border-1 hover:border-rose-500">
               <MetadataIcon />
               </div> */}
               </TooltipTrigger>
               <TooltipContent className="flex-row items-center align-middle backdrop-blur-md">
                <p> Fetch metadata</p>
               </TooltipContent>
             </Tooltip>
           </TooltipProvider>
           {/* <Button variant="default" size="md" className="group-focus:ring-0 group-focus:ring-offset-0 focus:ring-0 focus:ring-offset-0"><MetadataIcon /></Button> */}
         </div>
         </div>
      {/* <div>
        <Label htmlFor="title">Title *</Label>
        <Input id="title" name="title" value={bookmarkData.title} onChange={handleChange} required />
      </div> */}
      <div className="py-1">
         <Label htmlFor="title" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Title</Label>
         <Input
           className="tracking-wide text-zinc-800 dark:text-zinc-300 bg-input h-10"
           id="title"
           name="title"
           defaultValue={metadata?.title}
           value={bookmarkData.title}
           onChange={handleChange}
           required
           placeholder="My Bookmark"
           disabled={isLoading}
         />
         {isLoading && <PreLoader50 /> && <p className="text-sm text-muted-foreground">Fetching title...</p>}
       </div>
      {/* <div>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" value={bookmarkData.description} onChange={handleChange} />
      </div> */}
      <div className="py-1">
         <Label htmlFor="description" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Description (Optional)</Label>
         <Textarea
           className="tracking-wide text-zinc-800 dark:text-zinc-300 bg-input "
           id="description"
           name="description"
           defaultValue={metadata?.description}
           value={bookmarkData.description}
           onChange={handleChange}
           placeholder="My Bookmark description"
           disabled={isLoading}
         />
         {isLoading && <GlowTextLoader /> && <p className="text-sm text-muted-foreground">Fetching Description...</p>}
       </div>
      {/* <div>
        <Label htmlFor="category">Category</Label>
        <Input id="category" name="category" value={bookmarkData.category} onChange={handleChange} />
      </div> */}
      <div className="py-1">
         <Label htmlFor="category" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Category (Optional)</Label>
         <Input
           className="tracking-wide text-zinc-800 dark:text-zinc-300 bg-input h-10"
           id="category"
           name="category"
           value={bookmarkData.category}
           onChange={handleChange}
           placeholder="Work"
         />
       </div>
      {/* <div>
        <Label htmlFor="tags">Tags (comma-separated)</Label>
        <Input id="tags" name="tags" value={bookmarkData.tags.join(", ")} onChange={handleTagsChange} />
      </div> */}
      <div className="py-1">
         <Label htmlFor="tags" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Tags (Optional, comma-separated)</Label>
         <Input
           className="tracking-wide text-zinc-800 dark:text-zinc-300 bg-input h-10"
           id="tags"
           name="tags"
           value={bookmarkData.tags.join(", ")}
           onChange={handleTagsChange}
           placeholder="work, productivity, tools"
         />
       </div>
    </form>
    
   </motion.div>
  )
}

const MetadataIcon = () => {
  return <svg className="w-6 h-6" width="800px" height="800px" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
<path d="M5 4H17M5 8H13M5 12H9M5 16H8M5 20H11M16.4729 17.4525C17.046 16.8743 17.4 16.0785 17.4 15.2C17.4 13.4327 15.9673 12 14.2 12C12.4327 12 11 13.4327 11 15.2C11 16.9673 12.4327 18.4 14.2 18.4C15.0888 18.4 15.893 18.0376 16.4729 17.4525ZM16.4729 17.4525L19 20" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
}

const LockIcon = () => {
  return <svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"  className="w-4 h-4">
<path d="M12.0011 17.3498C12.9013 17.3498 13.6311 16.6201 13.6311 15.7198C13.6311 14.8196 12.9013 14.0898 12.0011 14.0898C11.1009 14.0898 10.3711 14.8196 10.3711 15.7198C10.3711 16.6201 11.1009 17.3498 12.0011 17.3498Z" fill="#292D32"/>
<path d="M18.28 9.53V8.28C18.28 5.58 17.63 2 12 2C6.37 2 5.72 5.58 5.72 8.28V9.53C2.92 9.88 2 11.3 2 14.79V16.65C2 20.75 3.25 22 7.35 22H16.65C20.75 22 22 20.75 22 16.65V14.79C22 11.3 21.08 9.88 18.28 9.53ZM12 18.74C10.33 18.74 8.98 17.38 8.98 15.72C8.98 14.05 10.34 12.7 12 12.7C13.66 12.7 15.02 14.06 15.02 15.72C15.02 17.39 13.67 18.74 12 18.74ZM7.35 9.44C7.27 9.44 7.2 9.44 7.12 9.44V8.28C7.12 5.35 7.95 3.4 12 3.4C16.05 3.4 16.88 5.35 16.88 8.28V9.45C16.8 9.45 16.73 9.45 16.65 9.45H7.35V9.44Z" fill="#292D32"/>
</svg>
  }

const NoLockIcon = () => {
return <svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
<path d="M13.6308 15.7195C13.6308 16.6195 12.9008 17.3495 12.0008 17.3495C11.3608 17.3495 10.8108 16.9795 10.5508 16.4495L12.7308 14.2695C13.2608 14.5295 13.6308 15.0795 13.6308 15.7195Z" fill="#292D32"/>
<path d="M21.7711 2.23C21.4711 1.93 20.9811 1.93 20.6811 2.23L17.8711 5.04C17.1011 3.02 15.1311 2 12.0011 2C6.37109 2 5.72109 5.58 5.72109 8.28V9.53C5.73109 9.53 5.74109 9.53 5.75109 9.53C2.92109 9.87 2.00109 11.28 2.00109 14.79V16.65C2.00109 18.25 2.19109 19.41 2.67109 20.24L2.22109 20.69C1.92109 20.99 1.92109 21.48 2.22109 21.78C2.38109 21.92 2.57109 22 2.77109 22C2.97109 22 3.16109 21.92 3.31109 21.77L21.7711 3.31C22.0811 3.01 22.0811 2.53 21.7711 2.23ZM7.35109 9.44C7.27109 9.44 7.20109 9.44 7.12109 9.44V8.28C7.12109 5.35 7.95109 3.4 12.0011 3.4C15.4011 3.4 16.4711 4.7 16.7711 6.15L13.4811 9.44H7.35109Z" fill="#292D32"/>
<path d="M22.0005 14.789V16.649C22.0005 20.749 20.7505 21.999 16.6505 21.999H7.41054C6.52054 21.999 6.08054 20.919 6.71054 20.289L9.53054 17.469C9.60054 17.569 9.68054 17.659 9.76054 17.749C10.4605 18.509 11.5005 18.909 12.6505 18.669C12.7405 18.649 12.8305 18.629 12.9205 18.589C13.0105 18.569 13.0905 18.539 13.1705 18.499C13.3705 18.429 13.5605 18.319 13.7405 18.189C13.8105 18.149 13.8705 18.099 13.9205 18.049C14.0705 17.929 14.2105 17.789 14.3305 17.639C14.3805 17.589 14.4305 17.529 14.4705 17.459C14.6005 17.279 14.7105 17.089 14.7805 16.889C14.8205 16.809 14.8505 16.729 14.8705 16.639C14.9105 16.549 14.9305 16.459 14.9505 16.369C15.1905 15.219 14.7905 14.179 14.0305 13.479C13.9505 13.399 13.8505 13.319 13.7505 13.249L16.8705 10.129C16.9205 10.079 16.9605 10.039 17.0105 9.999C17.4105 9.669 17.9205 9.509 18.4305 9.549C18.5205 9.559 18.6205 9.569 18.7105 9.589C18.8805 9.619 19.0505 9.659 19.2105 9.699C19.3705 9.739 19.5205 9.789 19.6705 9.839C19.9605 9.949 20.2105 10.079 20.4405 10.229C20.6705 10.379 20.8605 10.559 21.0405 10.769C21.1305 10.879 21.2205 10.999 21.2905 11.129C21.3605 11.239 21.4205 11.359 21.4805 11.489C21.5405 11.619 21.5905 11.759 21.6405 11.899C21.7005 12.069 21.7505 12.259 21.7905 12.459C21.8305 12.599 21.8505 12.749 21.8805 12.909C21.9005 13.059 21.9205 13.219 21.9405 13.389C21.9805 13.809 22.0005 14.279 22.0005 14.789Z" fill="#292D32"/>
</svg>
}

const CloudDownload = () => {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud-download"><path d="M12 13v8l-4-4"/><path d="m12 21 4-4"/><path d="M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284"/></svg>
}

const ChevronRight = () => {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
}