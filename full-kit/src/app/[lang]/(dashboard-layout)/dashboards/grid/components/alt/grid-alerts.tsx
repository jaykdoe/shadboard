import { useAlert } from "@/app/hook/AlertContext"
import { Toaster, toast } from 'sonner'
import { Button } from "@/components/ui/button"
//CUSTOM ICONS
import { AnimatedCircleCheckmark } from "./components/icons/animated-circle-checkmark"
import { AnimatedCircleError } from "./components/icons/animated-circle-error"
import { AnimatedCircleX } from "./components/icons/animated-circle-x"
import { Check } from "./components/icons/animated-check"
import { CircleX, X } from "lucide-react"
import SwitchTheme from "@/app/dashboard/components/icons/animated-theme-toggle"
import GridSwitch from "@/app/dashboard/components/icons/animated-grid-icon-toggle"
import { GridIcon } from "@/app/dashboard/components/icons/animated-grid"
import { AnimatedGridToggle } from "@/app/dashboard/components/icons/animated-grid-toggle"

// export function AlertItemAdded(nextId: number) {
//       const { openAlert, toastAlert, closeAlert }: any = useAlert();
//       const Alert = () => {
//         return(
//         <div className="inline-flex gap-4 text-emerald-500">
//           <AnimatedCircleCheckmark />
//           Item {nextId} added
//           </div>
//           )
//       }
//       toastAlert( <Alert /> );
//       setTimeout(() => {
//         closeAlert();
//       }, 5000);
//     };

// export function AlertLoadFail() {
//   const { openAlert, toastAlert, closeAlert }: any = useAlert();
//   const Alert = () => {
//     return(
//     <div className="inline-flex gap-4 text-rose-500">
//       <AnimatedCircleError />
//       ERROR: No saved layout found
//       </div>
//       )
//   }
//   toastAlert( <Alert /> );
//   setTimeout(() => {
//     closeAlert();
//   }, 5000);
// };

// export function AlertSaveSuccess() {
//   const { openAlert, toastAlert, closeAlert }: any = useAlert();
//   const Alert = () => {
//     return(
//     <div className="inline-flex gap-4 text-emerald-500">
//       <AnimatedCircleCheckmark />
//       Save success
//       </div>
//       )
//   }
//   toastAlert( <Alert /> );
//   setTimeout(() => {
//     closeAlert();
//   }, 5000);
// };

export function ToastAlertItemAdded(nextId: number) {
     toast.custom((t) => (
          <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
            <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
            <h1>Item {nextId} added</h1>
             <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
            
          </div>
        ));
}

export function ToastAlertLoadFail() {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-rose-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleError className="w-[48px] h-[48px]" /></span>
         <h1>ERROR: No saved layout found</h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertSaveSuccess() {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
         <h1>Save success</h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertSaveFail() {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-rose-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleError className="w-[48px] h-[48px]" /></span>
         <h1>Save failed</h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertLoadSuccess() {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
         <h1>Load success</h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertItemRemoved(nextId: number) {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
         <h1>Item {nextId} removed</h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertItemRenamed(itemId: any, newTitle: string) {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
         <h1>Item {itemId} title updated to {newTitle}</h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertImportedLayout(items?: any) {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
         <h1>Layout imported {items ? 'with' : ''} {items} {items ? 'items' : ''} </h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertImportedLayoutFail(items?: any) {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[350px] h-[80px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-rose-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleError className="w-[48px] h-[48px]" /></span>
         <h1 className="absolute top-3 left-12">Failed to import {items} items.</h1>
         <h1 className="absolute bottom-2"><i>Invalid JSON format. Please check your input.</i></h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertExportedLayout(items?: any) {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
         <h1>Layout exported {items ? 'with' : ''} {items} {items ? 'items' : ''} </h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}

export function ToastAlertExportedLayoutFail(items?: any) {
  toast.custom((t) => (
       <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-rose-600">
         <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleError className="w-[48px] h-[48px]" /></span>
         <h1>Layout export failed {items ? 'with' : ''} {items} {items ? 'items' : ''}</h1>
          <button  title="Dismiss" className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>
         
       </div>
     ));
}