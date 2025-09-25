import * as React from "react"
import Image from 'next/image'
import { CircleCheckBig, Check, ChevronsUpDown } from 'lucide-react'

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import Switch from "@/components/uiverse/checkmark";

type Option = {
  value: string
  label: string
  logo?: string
  Hex?: string
}

type MultiSelectProps = {
  options: Option[]
  selected: string[]
  className: string
  onChange: (selected: string[]) => void
}

const CheckmarkCircle = (className: any) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    className={`lucide lucide-circle-check-big ${className}`}>
      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
      <path d="m9 11 3 3L22 4" />
      </svg>
  )
}
// function OptionLogo({ option }: { option: Option }) {
//   // if (!option.logo) return null
//   options.map((option) => (option.logo))
//   const url = `http://localhost:3000${option.logo}`
//   return (
//     <div className="flex items-center space-x-2">
//       <Image src={url} alt={option.label} width={16} height={16} className="h-4 w-4" />
//     </div>
//   )
// }

// function SelectedOptionLogo({ option }: { option: Option }) {
//   if (!option.logo) {
//     return <div className="h-4 w-4 rounded-full bg-current" />
// }
//   return (
//     <div className="flex items-center space-x-2">
//       <div className="h-4 w-4 rounded-full bg-current" />
//       <img src={option.logo} alt={option.label} className="h-4 w-4" />
//     </div>
//   )
// }
export function MultiSelect({ options, selected, onChange, className }: MultiSelectProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between dark:text-zinc-300 dark:bg-zinc-900 dark:hover:bg-stone-950 dark:hover:text-stone-300"
        >
          {selected.length > 0
            ? `${selected.length} selected`
            : "Select..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 dark:text-zinc-300 dark:bg-zinc-800 dark:hover:bg-stone-950 dark:hover:text-stone-300 dark:border-b dark:border-b-stone-300 ">
        <Command>
        <CommandInput placeholder="Search..." className="dark:text-zinc-300 dark:bg-zinc-900 dark:hover:text-stone-300 dark:border-b dark:border-b-stone-300" />
          <CommandEmpty>No option found.</CommandEmpty>
          <CommandGroup className="max-h-[460px] overflow-y-scroll dark:text-zinc-300 dark:bg-zinc-900 ">
            {options.map((option) => (
              <CommandItem
              className="dark:hover:text-stone-300 dark:hover:bg-stone-950 dark:data-[selected=true]:bg-stone-950 dark:data-[selected=true]:text-stone-300"
                key={option.value}
                onSelect={() => {
                  onChange(
                    selected.includes(option.value)
                      ? selected.filter((item) => item !== option.value)
                      : [...selected, option.value]
                  )
                  setOpen(true)
                }}
              >
                {/* <div className="scale-[.5]"> */}
                <CircleCheckBig
                  className={cn(
                    "mr-0 h-6 w-6 text-emerald-500 font-semibold",
                    selected.includes(option.value) ? "opacity-100" : "opacity-0"
                  )}
                />
                {/* </div> */}
                   { option.Hex && (<div className='rounded-full w-4 h-4 mr-0 border border-black/60' style={{ backgroundColor: `${option.Hex}` }}/>) || option.logo && <Image src={option.logo} alt={option.label} width={24} height={24} className="h-4 w-4" />}
                {option.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  )

}

