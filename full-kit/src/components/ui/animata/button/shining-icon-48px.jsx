import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
// import DynamicIcon from "@/app/app/components/settings/icons/dynamic/dynamicIcon.jsx";
import DynamicIcon from "@/components/ui/dynamic-icons/dynamicIcon.jsx";
import { cn } from "@/lib/utils";

// interface ShiningIconProps {
//   iconFamily: string;
//   icon: string;
// }

// const ShiningIcon: React.FC<ShiningIconProps> = ({iconFamily}: any, {icon}: any) => {
  const ShiningIcon = ({iconFamily, icon, size, fill, strokeWidth, stroke, className}) => {

  return (
    <motion.div
    initial={{ scale: 0.7 }}
    animate={{ scale: 1 }}
    exit={{ scale: 0.7 }}
    transition={{
      type: "spring",
      stiffness: 260,
      damping: 20,
    }}
    className="flex items-center justify-center w-16 h-16 space-x-3 bg-opacity-75 rounded-md bg-black/50 group-hover:bg-black/75 group-hover:backdrop-blur-xl hover:cursor-pointer"
  >
     <div className="group cursor-pointer rounded-md border-1 border-violet-800 border-opacity-0 bg-transparent p-1 transition-all delay-[2000ms] duration-500 hover:border-opacity-100">
      <div className="relative flex items-center justify-center gap-4 overflow-hidden rounded-lg bg-black/0 px-2 py-2 font-bold text-white">
        <DynamicIcon iconFamily={iconFamily} icon={icon} fill={fill} strokeWidth={strokeWidth} stroke={stroke}
          className={`w-[` + size + `px] h-[` + size + `px] m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all ` + className + ``}
        />
        {/* <span>{`"` + iconFamily + `"`}, {`"` + icon + `"`}</span> */}
        {/* <div
          className={cn(
            "absolute -left-16 top-0 h-full w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all delay-[2000ms] duration-1000 group-hover:left-[calc(100%+1rem)] hover:left-[calc(100%+1rem)]",
          )}
        /> */}
        <div
          className={cn(
            "absolute -left-16 -top-8 h-[200%] w-12 rotate-[40deg] scale-y-150 bg-[rgba(73,116,255,0.19)] transition-all duration-700 ease-in-out delay-700 group-hover:left-[calc(100%+1rem)]",
          )}
        />
        <div
        className={cn(
          "absolute -left-16 -top-8 h-[200%] w-7 rotate-[40deg] scale-y-150 bg-[rgba(149,195,255,0.29)] transition-all duration-1000 ease-in-out delay-700 group-hover:left-[calc(100%+1rem)]",
        )}
        />
      </div>
    </div>
    
  </motion.div>
   
  );
}
export default ShiningIcon;
