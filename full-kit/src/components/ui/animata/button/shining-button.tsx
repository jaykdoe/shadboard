import { ArrowRight } from "lucide-react";
import DynamicIcon from "@/components/ui/dynamic-icons/dynamicIcon.jsx";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function ShiningButton({iconFamily, icon, text, color, border, variant, size, onClick}: any) {
  const label = {text};
  return (
    <Button variant={variant} size={size} onClick={onClick} className="group cursor-pointer rounded-xl border-2 border-zinc-700 border-opacity-0 bg-transparent p-1 transition-all duration-500 hover:border-opacity-100" style={{borderColor: border}}>
      <div className="relative flex items-center justify-center gap-4 overflow-hidden rounded-lg bg-black px-2 py-1 font-bold text-white" style={{backgroundColor: color}}>
      {/* <div className="relative flex items-center justify-center gap-4 overflow-hidden rounded-lg bg-violet-800 px-6 py-4 font-bold text-white" style={{backgroundColor: color}}> */}
      <DynamicIcon iconFamily={iconFamily} icon={icon}
        className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer transition-all group-hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both]"
      />
      {text}
        {/* <ArrowRight className="transition-all group-hover:translate-x-2 group-hover:scale-125" /> */}
        <div
          className={cn(
            "absolute -left-16 -top-4 h-[200%] w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all duration-700 ease-in-out group-hover:left-[calc(100%+1rem)]",
          )}
        />
        <div
        className={cn(
          "absolute -left-16 -top-4 h-[200%] w-4 rotate-[30deg] scale-y-150 bg-white/30 transition-all duration-700 ease-in-out delay-300 group-hover:left-[calc(100%+1rem)]",
        )}
        />
      </div>
      
    </Button>
  );
}
