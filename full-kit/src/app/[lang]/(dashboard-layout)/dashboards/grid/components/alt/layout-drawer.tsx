"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAlert } from "@/app/hook/AlertContext"
import { Check } from "./components/icons/animated-check"
// import motion from "framer-motion"
import { motion, useAnimation } from "motion/react"
import { AnimatedCircleCheckmark } from "./components/icons/animated-circle-checkmark"
import { AnimatedCircleError } from "./components/icons/animated-circle-error"
import { CopyButton } from "./components/inputs/copy-button"
import { ToastAlertImportedLayout, ToastAlertExportedLayout, ToastAlertImportedLayoutFail, ToastAlertExportedLayoutFail } from "@/app/dashboard/grid-alerts"

interface LayoutDrawerProps {
  currentLayout: any[]
  onLoadLayout: (layout: any[]) => void
}

export default function LayoutDrawer({ currentLayout, onLoadLayout }: LayoutDrawerProps) {
  const [jsonInput, setJsonInput] = useState("")
  const { openAlert, toastAlert, closeAlert }: any = useAlert();
    
      // IMPORTED LAYOUT ALERT: A callback that is called when an item is added to the layout. It adds a new item to the layout with the next id.
    const alertImportedLayout = () => {
      const Alert = () => {
        return(
        <div className="inline-flex gap-4 text-emerald-500">
          <AnimatedCircleCheckmark />
          Imported Layout
          </div>
          )
      }
      toastAlert( <Alert /> );
      setTimeout(() => {
        closeAlert();
      }, 5000);
    };

      // EXPORTED LAYOUT ALERT: A callback that is called when an item is added to the layout. It adds a new item to the layout with the next id.
      const alertExportedLayout = () => {
        const Alert = () => {
          return(
          <div className="inline-flex gap-4 text-emerald-500">
            <AnimatedCircleCheckmark />
            Exported Layout
            </div>
            )
        }
        toastAlert( <Alert /> );
        setTimeout(() => {
          closeAlert();
        }, 5000);
      };

      // IMPORT LAYOUT ERROR ALERT: A callback that is called when an item is added to the layout. It adds a new item to the layout with the next id.
      const alertImportFail = () => {
        const Alert = () => {
          return(
          <div className="inline-flex gap-4 text-rose-500">
            <AnimatedCircleError />
            IMPORT FAILED: Invalid JSON format.
            </div>
            )
        }
        toastAlert( <Alert /> );
        setTimeout(() => {
          closeAlert();
        }, 5000);
      };

  const handleSaveLayout = () => {
  try {
    const layoutJson = JSON.stringify(currentLayout, null, 2)
    setJsonInput(layoutJson)
    alertExportedLayout()
    ToastAlertExportedLayout(currentLayout.length)
    } catch (error) {
      console.error("Invalid JSON format", error)
      ToastAlertExportedLayoutFail(currentLayout.length)
    }
  }

  const handleLoadLayout = () => {
    try {
      const loadedLayout = JSON.parse(jsonInput)
      onLoadLayout(loadedLayout)
      alertImportedLayout()
      ToastAlertImportedLayout(currentLayout.length)
    } catch (error) {
      console.error("Invalid JSON format", error)
      alertImportFail();
      ToastAlertImportedLayoutFail(currentLayout.length)
    //   alert("Invalid JSON format. Please check your input.")
    }
  }

  return (
    <div className="flex flex-col h-[90vh] max-h-[90vh] rounded-lg border-2 border-black p-4 bg-primary/60 backdrop-blur-md">
      <h2 className="mb-4 text-lg font-semibold">Save/Load Layout</h2>
      <ScrollArea className="flex-grow mb-4 min-h-[80vh] max-h-[80vh]">
        <Textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Paste your JSON layout here..."
          className="min-h-[78vh] max-h-[78vh] h-[78vh] min-w-[23vw] max-w-[23vw] bg-zinc-950/60"
        />
      </ScrollArea>
      <span className="mt-12 absolute ml-[23.3vw] scale-[2.0]">
        <CopyButton text={jsonInput} className="text-zinc-500 hover:text-rose-500"/>
      </span>

      <div className="flex justify-between">
        <Button onClick={handleSaveLayout}>Export Current Layout</Button>
        <Button onClick={handleLoadLayout}>Load Layout</Button>
      </div>
    </div>
  )
}


