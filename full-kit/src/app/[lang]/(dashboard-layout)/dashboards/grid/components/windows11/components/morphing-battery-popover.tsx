'use client';
import {
  MorphingPopover,
  MorphingPopoverTrigger,
  MorphingPopoverContent,
} from '@/components/motion-primitives/core/morphing-popover';
import { motion } from 'motion/react';
import { useId, useState } from 'react';
import { ArrowLeftIcon } from 'lucide-react';
import { AnimatedChargingIcon } from "@/app/dashboard/components/icons/animated-charging-battery-simple"
import { BatteryIndicator } from "@/components/cuicui/ui/cuicui/application-ui/battery/battery-indicator/battery-indicator";
import { AnimatedChargingBatteryIcon } from "@/app/dashboard/components/icons/animated-charging-battery" 
export function MorphingBatteryPopover() {
  const uniqueId = useId();
  const [note, setNote] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setNote('');
    setIsOpen(false);
  };

  return (
    <MorphingPopover
      transition={{
        type: 'spring',
        bounce: 0.05,
        duration: 0.3,
      }}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <MorphingPopoverTrigger className='flex items-center rounded-lg border-0 border-zinc-950/10 bg-transparent px-3 text-zinc-950 dark:border-zinc-50/10 dark:bg-transparent dark:text-zinc-50 dark:hover:bg-zinc-800'>
        <motion.span layoutId={`popover-label-${uniqueId}`} className='text-sm dark:bg-transparent '>
        <AnimatedChargingIcon className="h-12 w-12" />
        </motion.span>
      </MorphingPopoverTrigger>
      <MorphingPopoverContent className='rounded-xl border mb-36 border-zinc-950/10 bg-black/60 backdrop-blur-md p-0 shadow-[0_9px_9px_0px_rgba(0,0,0,0.01),_0_2px_5px_0px_rgba(0,0,0,0.06)] dark:bg-black/60 hover:bg-black/80 dark:hover:bg-black/80'>
        <div className='h-[80px] w-[120px]'>
            <BatteryIndicator
                chargingTime={3600}
                dischargingTime={3000}
                isCharging={true}
                level={75}
            />
          <AnimatedChargingBatteryIcon />

            <motion.span
              layoutId={`popover-label-${uniqueId}`}
              aria-hidden='true'
              style={{
                opacity: note ? 0 : 1,
              }}
              className='absolute top-3 left-4 text-sm text-zinc-500 select-none dark:text-zinc-400'
            >
            </motion.span>
            {/* <textarea
              className='h-full w-full resize-none rounded-md bg-transparent px-4 py-3 text-sm outline-hidden'
              autoFocus
              onChange={(e) => setNote(e.target.value)}
            /> */}
            <div key='close' className='flex justify-between py-3 pr-4 pl-2'>
              <button
                type='button'
                className='flex items-center rounded-lg bg-transparent px-2 py-1 text-sm text-zinc-950 hover:bg-transparent dark:bg-transparent dark:text-zinc-50 dark:hover:bg-zinc-600'
                onClick={closeMenu}
                aria-label='Close popover'
              >
                <ArrowLeftIcon
                  size={16}
                  className='text-zinc-300 dark:text-zinc-100 bg-transparent'
                />
              </button>
              {/* <button
                className='relative ml-1 flex h-8 shrink-0 scale-100 appearance-none items-center justify-center rounded-lg border border-zinc-950/10 bg-transparent px-2 text-sm text-zinc-500 transition-colors select-none hover:bg-zinc-100 hover:text-zinc-800 focus-visible:ring-2 active:scale-[0.98] dark:border-zinc-50/10 dark:text-zinc-50 dark:hover:bg-zinc-800'
                type='submit'
                aria-label='Submit note'
                onClick={() => {
                  closeMenu();
                }}
              >
                Submit
              </button> */}
            </div>
          {/* </form> */}
        </div>
      </MorphingPopoverContent>
    </MorphingPopover>
  );
}
