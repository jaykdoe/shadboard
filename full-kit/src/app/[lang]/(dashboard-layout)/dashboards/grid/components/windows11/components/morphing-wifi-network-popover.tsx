'use client';
import * as React from "react";
import { useNetworkState } from 'react-use';
import { motion, AnimatePresence } from 'framer-motion';
import { useId, useState } from 'react';
import { ArrowLeftIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WiFiIcon, BluetoothIcon, EthernetIcon, CellularIcon, NoneIcon, WiMaxIcon, OtherIcon, UnknownIcon, FourGIcon, ThreeGIcon, TwoGIcon } from './NetworkIcons';
import {
  MorphingPopover,
  MorphingPopoverContent,
  MorphingPopoverTrigger,
} from '@/components/motion/morphing-popover/morphing-popover';
import AnimatedWifiIcon from "@/app/dashboard/components/icons/animated-wifi-icon"

interface NetworkState {
  online: boolean;
  downlink: number;
  downlinkMax: number;
  effectiveType: 'slow-2g' | '2g' | '3g' | '4g';
  rtt: number;
  saveData: boolean;
  type: 'wifi' | 'bluetooth' | 'ethernet' | 'cellular' | 'none' | 'wimax' | 'other' | 'unknown';
}

const ConnectionTypeIcons = {
  'wifi': WiFiIcon,
  'bluetooth': BluetoothIcon,
  'ethernet': EthernetIcon,
  'cellular': CellularIcon,
  'none': NoneIcon,
  'wimax': WiMaxIcon,
  'other': OtherIcon,
  'unknown': UnknownIcon,
  // 'none': () => <div className="w-6 h-6" />,
  // 'wimax': () => <div className="w-6 h-6" />,
  // 'other': () => <div className="w-6 h-6" />,
  // 'unknown': () => <div className="w-6 h-6" />
} as const;

const ConnectionSpeedBadges = {
  'slow-2g': {
    icon: TwoGIcon,
    className: 'text-red-800 bg-red-100 dark:bg-red-900 dark:text-red-300'
  },
  '2g': {
    icon: TwoGIcon,
    className: 'text-yellow-800 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300'
  },
  '3g': {
    icon: ThreeGIcon,
    className: 'text-blue-800 bg-blue-100 dark:bg-blue-900 dark:text-blue-300'
  },
  '4g': {
    icon: FourGIcon,
    className: 'text-green-800 bg-green-100 dark:bg-green-900 dark:text-green-300'
  }
} as const;

export function MorphingWifiPopover() {
  const network = useNetworkState();
  const uniqueId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState('');
  const IconComponent = network?.type && network.type in ConnectionTypeIcons 
    ? ConnectionTypeIcons[network.type as keyof typeof ConnectionTypeIcons]
    : ConnectionTypeIcons['unknown'];

  const getConnectionSpeedBadge = () => {
    const speed = network.effectiveType as keyof typeof ConnectionSpeedBadges;
    const badge = ConnectionSpeedBadges[speed];
    const IconComponent = badge.icon;
    
    return (
      <span className={badge.className}>
        <IconComponent className="w-4 h-4 inline-block" />
      </span>
    );
  };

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
        <AnimatedWifiIcon />
      {/* <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-gray-100"
      >
        <WiFiIcon className="w-5 h-5" />
        <span className="text-sm">Network</span>
      </button> */}
      </motion.span>
    </MorphingPopoverTrigger>
    <MorphingPopoverContent className='absolute mb-12 bg-white text-zinc-400 max-w-[content] min-w-[content] min-h-[content] max-h-[content] h-[300px] w-[300px] bottom-0 right-12 rounded-xl border border-zinc-950/10 bg-black/60 backdrop-blur-lg p-0 shadow-[0_9px_9px_0px_rgba(0,0,0,0.01),_0_2px_5px_0px_rgba(0,0,0,0.06)] dark:bg-black/60 hover:bg-black/80 dark:hover:bg-black/80'>
    {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute right-0 w-[300px] bg-white dark:bg-black/60 rounded-lg shadow-lg p-4 z-50"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <WiFiIcon className="w-6 h-6" />
              <span className="text-lg font-semibold">Network Status</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                {IconComponent && typeof IconComponent === 'function' && <IconComponent className="w-5 h-5" />}
              </div>
              <div className="flex flex-col">
                <span className="font-medium">Connection Type</span>
                <span className="text-sm text-gray-500">{network.type}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-medium">Status</span>
                <span className={cn(
                  "text-sm",
                  network.online ? "text-green-500" : "text-red-500"
                )}>
                  {network.online ? "Connected" : "Disconnected"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-yellow-500 rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-medium">Speed</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{network.downlink} Mbps</span>
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs",
                    getConnectionSpeedBadge()
                  )}>
                    {network.effectiveType}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-purple-500 rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-medium">Latency</span>
                <span className="text-sm text-gray-500">{network.rtt}ms</span>
              </div>
            </div>

            {network.saveData && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-orange-500 rounded-full" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">Data Saver</span>
                  <span className="text-sm text-gray-500">Enabled</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}


    
    </MorphingPopoverContent>
    </MorphingPopover>
  );
}
