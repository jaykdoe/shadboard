"use client"

import { Copy, Check } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { AnimatedCircleCheckmark } from "../icons/animated-circle-checkmark"
import { AnimatedCopy } from "../icons/animated-copy"
import { toast } from 'sonner'
import { AnimatedCircleX } from "../icons/animated-circle-x"
export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  
  return (
    <button
      className={cn(
        "absolute p-1 rounded copy-button hover:bg-transparent hover:text-emerald-500 top-1 right-1 text-zinc-500",
        className
      )}
      aria-label="Copy to clipboard"
      onClick={() => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 3000)
        ToastCopied(text)
      }}
    >
      {copied ? (
        <AnimatedCircleCheckmark className="text-green-300 -mt-[10px] -mr-[2px] scale-[0.65]" />
      ) : (
        <AnimatedCopy className="-mt-[10px] -mr-[2px]] scale-[0.50]" />
      )}
    </button>
  )
}

export function ToastCopied(text?: any) {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[350px] h-[content] text-pretty mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
         <h1 className="w-[300px] h-[content] text-pretty line-clamp-1">copied <i>{text ? text : ''}</i></h1>
         <h1 className="w-[50px] h-[content] text-pretty line-clamp-1"><i>{text ? '...' : ''}</i></h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}
// import { useState } from "react"
// import TurndownService from "turndown"

// import { Copy } from "lucide-react"

// import { Button } from "@/components/ui/button"

// interface CopyButtonProps {
//   text?: string
//   html?: string
//   htmlRef?: React.RefObject<HTMLElement | null>
//   className?: string
// }

// export function CopyButton({
//   text,
//   html,
//   htmlRef,
//   className,
// }: CopyButtonProps) {
//   const [copied, setCopied] = useState(false)

//   const copyToClipboard = async () => {
//     try {
//       if (!text && !html && !htmlRef?.current) {
//         console.error("No text, HTML, or HTML reference to copy")
//         return
//       }

//       const htmlContent = html || htmlRef?.current?.innerHTML || ""
//       let textContent = text

//       if (!textContent && htmlContent) {
//         var turndownService = new TurndownService()
//         textContent = turndownService.turndown(htmlContent)
//       } else {
//         textContent = ""
//       }

//       if (htmlContent) {
//         const clipboardData = new ClipboardItem({
//           "text/plain": new Blob([textContent], { type: "text/plain" }),
//           "text/html": new Blob([htmlContent], { type: "text/html" }),
//         })
//         await navigator.clipboard.write([clipboardData])
//       } else {
//         await navigator.clipboard.writeText(textContent)
//       }

//       setCopied(true)
//       setTimeout(() => setCopied(false), 2000)
//     } catch (err) {
//       console.error("Failed to copy text:", err)
//     }
//   }

//   return (
//     <Button
//       variant="outline"
//       size="sm"
//       className={className}
//       onClick={copyToClipboard}
//     >
//       <Copy className="w-4 h-4 mr-2" />
//       {copied ? "Copied!" : "Copy to Clipboard"}
//     </Button>
//   )
// }
