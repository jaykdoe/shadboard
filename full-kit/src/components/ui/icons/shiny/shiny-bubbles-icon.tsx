import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
// import DynamicIcon from "@/app/app/components/settings/icons/dynamic/dynamicIcon.jsx";
import { DynamicIcon } from "@/components/ui/icons/dynamic/dynamic-icon";
import { cn } from "@/lib/utils";
// import { Lens } from "@/components/ui/lens";
// interface ShiningIconProps {
//   iconFamily: string;
//   icon: string;
// }

// const ShiningIcon: React.FC<ShiningIconProps> = ({iconFamily}: any, {icon}: any) => {
const ShiningIcon = ({iconFamily, icon, color, size, backgroundColor}: any) => {

  const backgroundSize = (size*1.5);

  return (
    <motion.div
    initial={{ scale: 0.7 }}
    animate={{ scale: 1.1 }}
    exit={{ scale: 0.7 }}
    transition={{
      type: "spring",
      stiffness: 100,
      damping: 20,
    }}
    // className={`flex items-center justify-center max-w-[` + backgroundSize + `px] max-h-[` + backgroundSize + `px] w-[` + backgroundSize + `px] h-[` + backgroundSize + `px] space-x-3 border-2 border-[` + backgroundColor + `] rounded-xl bg-[` + backgroundColor + `]/50 hover:bg-[` + backgroundColor + `]/75 hover:backdrop-blur-xl hover:cursor-pointer`}
    className={`flex items-center justify-center max-w-[72px] max-h-[72px] w-[72px] h-[72px] space-x-3 border-2 border-[#000000] rounded-xl bg-[#000000]/50 hover:bg-[#000000]/75 hover:backdrop-blur-xl hover:cursor-pointer`}
  >
     
     <div className="group cursor-pointer rounded-md border-1 border-opacity-0 bg-transparent p-1 transition-all delay-[3000ms] duration-500 hover:border-opacity-100">
      <div className="relative flex items-center justify-center gap-4 overflow-hidden rounded-lg bg-black/0 px-2 py-2 font-bold text-white">
        {/* <DynamicIcon iconFamily={`"` + iconFamily + `"`} icon={`"` + icon + `"`} */}
        {/* <Lens isStatic className="rounded-full absolute -left-36 -top-4 h-[200%] w-[60%] rotate-[30deg] scale-y-150 bg-white/20 transition-all duration-[3000ms] ease-in-out delay-[600ms] group-hover:left-[calc(100%+1rem)]"> */}
        <DynamicIcon iconFamily={iconFamily} icon={icon}
          className={`w-[` + size + `px] h-[` + size + `px] m-1 text-center text-[` + color + `] align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all`}
        />
        {/* </Lens> */}
        {/* <span>{`"` + iconFamily + `"`}, {`"` + icon + `"`}</span> */}
{/* X-SMALL BUBBLES */}
        <div
          className={cn(
           "rounded-full absolute left-[32px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2770ms] ease-in-out delay-[300ms] group-hover:-translate-y-[100px]",
          )}
        />
        <div
          className={cn(
           "rounded-full absolute right-[32px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2860ms] ease-in-out delay-[1000ms] group-hover:-translate-y-[100px]",
          )}
        />
        <div
          className={cn(
           "rounded-full absolute left-[18px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2930ms] ease-in-out delay-[1500ms] group-hover:-translate-y-[100px]",
          )}
        />
        <div
        className={cn(
          "rounded-full absolute right-[3px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2640ms] ease-in-out delay-[2100ms] group-hover:-translate-y-[100px]",
        )}
        />
        <div
        className={cn(
          "rounded-full absolute left-[8px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2860ms] ease-in-out delay-[1380ms] group-hover:-translate-y-[100px]",
        )}
        />
        <div
        className={cn(
          "rounded-full absolute left-[14px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[3000ms] ease-in-out delay-[940ms] group-hover:-translate-y-[100px]",
        )}
        />
                <div
        className={cn(
          "rounded-full absolute right-[14px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2780ms] ease-in-out delay-[2020ms] group-hover:-translate-y-[100px]",
        )}
        />
        <div
        className={cn(
          "rounded-full absolute left-[20px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2860ms] ease-in-out delay-[1400ms] group-hover:-translate-y-[100px]",
        )}
        />
        <div
        className={cn(
          "rounded-full absolute right-[20px] top-[74px] h-[4px] w-[4px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2800ms] ease-in-out delay-[200ms] group-hover:-translate-y-[100px]",
        )}
        />
{/* SMALL BUBBLES */}
        <div
          className={cn(
           "rounded-full absolute left-[3px] top-[74px] h-[6px] w-[6px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2820ms] ease-in-out delay-[180ms] group-hover:-translate-y-[100px]",
          )}
        />
        <div
          className={cn(
           "rounded-full absolute right-[5px] top-[74px] h-[6px] w-[6px] hadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2890ms] ease-in-out delay-[110ms] group-hover:-translate-y-[100px]",
          )}
        />
        <div
          className={cn(
           "rounded-full absolute right-[15px] top-[74px] h-[6px] w-[6px] hadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2720ms] ease-in-out delay-[280ms] group-hover:-translate-y-[100px]",
          )}
        />
{/* MEDIUM BUBBLES */}
        <div
          className={cn(
           "rounded-full absolute left-[8px] top-[74px] h-[7px] w-[7px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2690ms] ease-in-out delay-[310ms] group-hover:-translate-y-[100px]",
          )}
        />
        <div
        className={cn(
          "rounded-full absolute left-[15px] top-[74px] h-[7px] w-[7px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2920ms] ease-in-out delay-[80ms] group-hover:-translate-y-[100px]",
        )}
        />
        <div
        className={cn(
          "rounded-full absolute right-[8px] top-[74px] h-[7px] w-[7px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2760ms] ease-in-out delay-[240ms] group-hover:-translate-y-[100px]",
        )}
        />
{/* LARGE BUBBLES */}
        <div
          className={cn(
            "rounded-full absolute right-[15px] top-[74px] h-[8px] w-[8px] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2830ms] ease-in-out delay-[170ms] group-hover:-translate-y-[100px]",
          )}
        />
        <div
          className={cn(
           "rounded-full absolute top-[74px] h-[8px] w-[8px] rotate-[30deg] shadow-md shadow-black border border-white/40 bg-white/20 transition-all duration-[2950ms] ease-in-out delay-[50ms] group-hover:visible group-hover:-translate-y-[100px]",
          )}
        />

         
      </div>
    </div>
  </motion.div>
  

  );
}
export default ShiningIcon;
