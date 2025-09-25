import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
// import DynamicIcon from "@/app/app/components/settings/icons/dynamic/dynamicIcon.jsx";
import DynamicIcon from "@/components/ui/dynamic-icons/dynamicIcon.jsx";
import { IconContext } from "react-icons";
import { cn } from "@/lib/utils";

// interface ShiningIconProps {
//   iconFamily: string;
//   icon: string;
//   fill: String;
//   strokeWidth: numberOrString;
//   stroke: string;
//   className: string;
//   size: number;
//   padding: number;
//   onClick: any;
// }

// const ShiningIcon: React.FC<ShiningIconProps> = ({iconFamily}: any, {icon}: any) => {
  const ShiningIcon = ({iconFamily, icon, fill, strokeWidth, stroke, className, size, padding, onClick }) => {
  const boxSize = (size + padding + padding);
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
    className={`flex items-centerjustify-center bg-opacity-100 rounded-md bg-transparent group-hover:bg-black/50 group-hover:backdrop-blur-xl hover:cursor-pointer`}>
     <div className="group cursor-pointer rounded-md border-1 border-opacity-100 bg-transparent p-1 transition-all delay-[2000ms] duration-500 hover:border-opacity-100 hover:border-white hover:drop-shadow-lg" onClick={() => onClick()}>
      <div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-black/0 font-bold text-white">
        {/* <DynamicIcon iconFamily={`"` + iconFamily + `"`} icon={`"` + icon + `"`} */}
        <IconContext.Provider value={{ style: { verticalAlign: "middle", width: ``+(size)+`px`, height: ``+(size)+`px`, left: ``+padding+`px`, top: ``+padding+`px`}, className: "global-class-name" }}>
        <DynamicIcon iconFamily={iconFamily} icon={icon} fill={fill} strokeWidth={strokeWidth} color={stroke} className={`ml-auto `+className+``} />
        </IconContext.Provider>
        {/* <span>{`"` + iconFamily + `"`}, {`"` + icon + `"`}</span> */}
        {/* <div
          className={cn(
            "absolute -left-16 top-0 h-full w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all delay-[2000ms] duration-1000 group-hover:left-[calc(100%+1rem)] hover:left-[calc(100%+1rem)]",
          )}
        /> */}
        <div
          className={cn(
            "absolute -left-24 -top-5 h-[200%] w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all duration-700 ease-in-out delay-700 group-hover:left-[calc(100%+1rem)]",
          )}
        />
        <div
        className={cn(
          "absolute -left-24 -top-5 h-[200%] w-4 rotate-[30deg] scale-y-150 bg-white/30 transition-all duration-700 ease-in-out delay-1000 group-hover:left-[calc(100%+1rem)]",
        )}
        />
      </div>
    </div>
    
  </motion.div>
   
  );
}
export default ShiningIcon;
