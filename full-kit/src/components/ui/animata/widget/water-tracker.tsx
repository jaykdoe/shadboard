"use client";
import { useEffect, useState } from "react";
import { Droplet } from "lucide-react";

import { cn } from "@/lib/utils";

interface WaterTrackerProps {
  dailyGoal: number;
  '--progress-height'?: number;
}

type CSSProperties = /*unresolved*/ any

export default function WaterTracker({ dailyGoal = 5000 }: WaterTrackerProps) {
  const [waterIntake, setWaterIntake] = useState(0);

  useEffect(() => {
    setWaterIntake(1500);
  }, []);

  const handleAddWater = () => {
    setWaterIntake((prevIntake) => {
      if (prevIntake + 250 <= dailyGoal) {
        return prevIntake + 250;
      }
      return prevIntake;
    });
  };

  const progress = (waterIntake / dailyGoal) * 100;

  const customStyle: CSSProperties & { '--progress-height'?: string } = {
    height: `${progress}%`,
    "--progress-height": `${progress}%`,
  };

  return (
    <div className={cn("group relative flex size-52 rounded-3xl bg-gray-800")}>
      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center justify-center gap-1">
          <Droplet className="text-blue-500 fill-blue-500" size={22} />
          <p className="text-sm font-semibold text-white">Water</p>
        </div>
        <div className="flex flex-col items-center justify-center flex-1">
          <h1 className="text-xl font-bold text-white">{waterIntake}ml</h1>
          <p className="font-sans text-xs text-gray-400">Today</p>
        </div>
        <div className="flex justify-center mb-2">
          <button
            onClick={handleAddWater}
            disabled={waterIntake >= dailyGoal}
            className={cn(
              "transform rounded-full bg-gradient-to-r px-6 py-2 text-sm font-semibold text-white",
              {
                "cursor-not-allowed from-gray-600 to-gray-500 opacity-80": waterIntake >= dailyGoal,
                "from-blue-500 to-blue-700 transition-transform hover:scale-105 hover:shadow-lg":
                  waterIntake < dailyGoal,
              },
            )}
          >
            +250 ml
          </button>
        </div>
      </div>

      <div className="relative flex flex-col items-end w-10">
        <div className="absolute bottom-0 right-0 w-10 h-full overflow-hidden bg-gray-800 border-l-2 border-gray-700 rounded-r-3xl">
          <div
            className="absolute bottom-0 right-0 w-full transition-all duration-100 ease-out bg-gradient-to-t from-blue-500 to-blue-700"
            style={customStyle}
          ></div>
        </div>
      </div>
    </div>
  );
}