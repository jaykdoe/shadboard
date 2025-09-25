import { ReactNode, useState } from 'react';
import * as RadixTooltip from '@radix-ui/react-tooltip';
import { AnimatePresence, motion } from 'framer-motion';
 
// Note: you can also use asChild approach from previous chapter
const MotionContent = motion(RadixTooltip.Content);
 
export const Tooltip = ({ children, text }: { children: ReactNode; text: string }) => {
    const [open, setOpen] = useState(false);
    return (
        <RadixTooltip.Provider>
            <RadixTooltip.Root open={open} onOpenChange={setOpen}>
                <RadixTooltip.Trigger>{children}</RadixTooltip.Trigger>
 
                <RadixTooltip.Portal forceMount>
                    <AnimatePresence>
                        {open && (
                            <MotionContent forceMount exit={{ opacity: 0 }}>
                                {text}
                            </MotionContent>
                        )}
                    </AnimatePresence>
                </RadixTooltip.Portal>
            </RadixTooltip.Root>
        </RadixTooltip.Provider>
    );
};