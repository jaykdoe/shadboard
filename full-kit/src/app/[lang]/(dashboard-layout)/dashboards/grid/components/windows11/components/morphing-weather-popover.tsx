// 'use client';

import dynamic from "next/dynamic";
import fetch from 'node-fetch';
import axios from "axios"
import {
  MorphingPopover,
  MorphingPopoverTrigger,
  MorphingPopoverContent,
} from '@/components/motion-primitives/core/morphing-popover';
import { motion } from 'motion/react';
import { useId, useState } from 'react';
import { ArrowLeftIcon, MapPin } from 'lucide-react';
import { Cloud, Sun } from "lucide-react"
import useSearchAddressResult from "@/hooks/useSearchAddress";
import { useGeolocation } from "@/components/cuicui/ui/cuicui/hooks/use-geolocation/index"
import LogoBling from "C:/Users/dural/Projects/Github/Homepages/HomepagesV4.1/components/ui/logo-bling-bling/logo";
import { DynamicIcon } from "@/components/ui/dynamic-icons/dynamicIconAlt";

export function MorphingWeatherPopover() {
  const uniqueId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState('');

  const location = JSON.parse(localStorage.getItem("geolocation"));
  const latitude = location?.latitude;
  const longitude = location?.longitude;
  console.log("Latitude: " + latitude + ", Longitude: " + longitude);

  async function getAddress() {
    const Geo_Api = process.env.GOOGLE_GEOCODING_API;
    const response = await axios({
      method: 'get',
      url: `https://geocode.googleapis.com/v4beta/geocode/location/${latitude},${longitude}?key=AIzaSyDVB_nl6oSO2lQQQmHLZs14fHmtwXXA-xE`
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();

    console.log(data);
  }

  const closeMenu = () => {
    setNote('');
    setIsOpen(false);
  };

  function handleWeatherChange(condition: string) {
    setNote(condition);
    setIsOpen(false);
  }
  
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
      <MorphingPopoverTrigger className='flex items-center px-3 bg-transparent border-0 rounded-lg border-zinc-950/10 text-zinc-950 dark:border-zinc-50/10 dark:bg-transparent dark:text-zinc-50 dark:hover:bg-zinc-800'>
        <motion.span layoutId={`popover-label-${uniqueId}`} className='text-sm dark:bg-transparent '>
          <div className="flex items-center space-x-2 text-white">
            <Sun className="w-5 h-5" />
            <span>72°F</span>
            <Cloud className="w-5 h-5" />
            <span>Partly Cloudy</span>
          </div>
        </motion.span>
      </MorphingPopoverTrigger>
      <MorphingPopoverContent className='absolute z-50 text-zinc-400 bottom-20 left-20 rounded-xl border mb-36 border-zinc-950/10 bg-black/60 backdrop-blur-lg p-0 shadow-[0_9px_9px_0px_rgba(0,0,0,0.01),_0_2px_5px_0px_rgba(0,0,0,0.06)] dark:bg-black/60 hover:bg-black/80 dark:hover:bg-black/80 min-w-[50vw]'>
        <div className="relative flex items-center p-4 w-fit bg-neutral-400/15 rounded-xl">
          <DynamicIcon iconName="lu/LuGlobe" />
          <div className="ml-3">
            <p>lat: {latitude}</p>
            <p>Lon: {longitude}</p>
            <div id="get-location"></div>
            <button onClick={() => getAddress()}>Get Address</button>
          </div>
        </div>
      </MorphingPopoverContent>
    </MorphingPopover>
  );
}
