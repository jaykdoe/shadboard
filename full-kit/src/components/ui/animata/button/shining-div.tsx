import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
// import DynamicIcon from "@/app/app/components/settings/icons/dynamic/dynamicIcon.jsx";
import DynamicIcon from "@/components/ui/dynamic-icons/dynamicIcon.jsx";
import { cn } from "@/lib/utils";
import ShiningIcon from "./shining-icon";
interface ShiningDivProps {
  iconFamily?: string;
  icon?: string;
  children?: any;
  // add any other props you need here
}

// const ShiningIcon: React.FC<ShiningIconProps> = ({iconFamily}: any, {icon}: any) => {
  const ShiningDiv: React.FC<ShiningDivProps> = ({ iconFamily, icon }) => {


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
    className="flex items-center justify-center w-full h-8 space-x-3 bg-opacity-75 rounded-md bg-black/20 group-hover:bg-black/70 backdrop-blur-lg group-hover:backdrop-blur-xl hover:cursor-pointer"
  >
     <div className="group cursor-pointer rounded-md border-1 border-violet-800 border-opacity-0 bg-transparent p-1 transition-all delay-[2000ms] duration-500 hover:border-opacity-100">
      <div className="relative flex items-center justify-center gap-4 overflow-hidden rounded-lg bg-black/0 px-2 py-2 font-bold text-white">
        {/* <DynamicIcon iconFamily={`"` + iconFamily + `"`} icon={`"` + icon + `"`} */}
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl  hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl  hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl  hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl  hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl  hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl  hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl  hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl  hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        <div className="flex items-center justify-center w-7 h-7 space-x-3 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl hover:cursor-pointer">
            <DynamicIcon iconFamily={iconFamily} icon={icon}
              className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
            />
        </div>
        {/* <span>{`"` + iconFamily + `"`}, {`"` + icon + `"`}</span> */}
        {/* <div
          className={cn(
            "absolute -left-16 top-0 h-full w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all delay-[2000ms] duration-1000 group-hover:left-[calc(100%+1rem)] hover:left-[calc(100%+1rem)]",
          )}
        /> */}
        <div
          className={cn(
            "absolute -left-48 -top-4 h-[200%] w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all duration-[2000ms] ease-in-out delay-700 group-hover:left-[calc(100%+1rem)]",
          )}
        />
        <div
        className={cn(
          "absolute -left-48 -top-4 h-[200%] w-4 rotate-[30deg] scale-y-150 bg-white/30 transition-all duration-[2000ms] ease-in-out delay-1000 group-hover:left-[calc(100%+1rem)]",
        )}
        />
      </div>
    </div>
    
  </motion.div>
   
  );
}
export default ShiningDiv;
