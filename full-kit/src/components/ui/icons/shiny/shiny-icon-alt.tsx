// import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
// import DynamicIcon from "@/app/app/components/settings/icons/dynamic/dynamicIcon.jsx";
// import { IconLoader } from "@/components/dynamic/dynamic-icon-loader"
// import DynamicIcon from "@/components/dynamic/dynamic-icon-alt";
import { DynamicIcon } from "@/components/ui/icons/dynamic/dynamic-icon";
import { IconContext } from "react-icons";
import { cn } from "@/lib/utils";

interface ShiningIconProps {
  iconFamily: string;
  icon: string | null;
  fill?: string;
  stroke?: string;
  className?: string;
  onClick?: () => void;
  field1?: string;
  field2?: string;
  strokeWidth?: number;
  size?: number;
  padding?: number;
}

const ShiningIcon = ({iconFamily, icon, fill, strokeWidth, stroke, className, padding, size,onClick, field1, field2}: ShiningIconProps) => {
//   const ShiningIcon = ({iconFamily, icon, fill, strokeWidth, stroke, className, size, padding, onClick, field1, field2 }) => {
  const boxSize = size ? size + (padding ? padding : 12) + (padding ? padding : 12) : 48 + (padding ? padding : 12) + (padding ? padding : 12);
// const boxSize = 115;
  return (
    <motion.div
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1, originY: 0 }}
    exit={{ scale: 0, opacity: 0 }}
    transition={{ type: 'spring', stiffness: 350, damping: 40 }}
    onClick={onClick}
    className={`flex items-center border-0 border-solid border-rose-500 justify-center bg-opacity-100 rounded-md group-hover:bg-black/70 group-hover:backdrop-blur-xl hover:cursor-pointer`}>
     <div className="group cursor-pointer rounded-md border-0 border-opacity-100 bg-transparent p-1 transition-all delay-[2000ms] duration-500 hover:border-opacity-100 hover:border-white" onClick={onClick}>
      <div className={`absolute block items-center justify-center overflow-hidden rounded-lg bg-white/30 dark:bg-black/30 hover:bg-black/60 font-bold text-white border-2 border-solid hover:border-rose-500 hover:border-outset border-gray-400 max-h-[`+(boxSize)+`px] max-w-[`+(boxSize)+`px] min-w-[`+(boxSize)+`px] min-h-[`+(boxSize)+`px] w-[`+(boxSize)+`px] h-[`+(boxSize)+`px] hover:absolute hover:left-0 hover:top-0 left-0 top-0 hover:drop-shadow-lg`}>
        {/* <DynamicIcon iconFamily={`"` + iconFamily + `"`} icon={`"` + icon + `"`} */}
        {/* <span className={field1 ? `hidden` : `h-0 mx-2 text-xs align-middle text-rose-400`}>
       {field1 ? `id: ` + field1 : ""} 
        </span> */}
        <IconContext.Provider value={{ style: { verticalAlign: "middle", width: ``+(size)+`px`, height: ``+(size)+`px`, left: ``+padding+`px`, top: ``+padding+`px`, strokeWidth: ``+strokeWidth+`px`, stroke: ``+stroke+``, fill: ``+fill+``}, className: "global-class-name" }}>
        {/* <DynamicIcon iconFamily={iconFamily} icon={icon} fill={fill} strokeWidth={strokeWidth} color={stroke} className={`ml-auto `+className+``}
        /> */}
        <DynamicIcon
        // iconSet={iconFamily} // Font Awesome icons (change as needed)
        iconName={iconFamily + "/" + icon} // Specific icon name
        size={size ? size : 40} // Optional size
        color={fill} // Optional color (fill)
        strokeWidth={strokeWidth}// Optional stroke width
        strokeColor={stroke}// Optional stroke color
        className={`ml-[` + padding + `px] mr-[` + padding + `px] mb-[` + padding + `px] mt-[` + padding + `px] ` + className + ``}
      />
        {/* <DynamicIcon */}
        {/* // iconFamily={iconFamily}
        // icon={icon}
        // iconFamily=
        // icon=
        // fill=
        // strokeWidth=
        // color
        // className={`ml-auto ` + className + ``}
        // /> */}
        </IconContext.Provider>
        {/* <span>{`"` + iconFamily + `"`}, {`"` + icon + `"`}</span> */}
        {/* <div
          className={cn(
            "absolute -left-16 top-0 h-full w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all delay-[2000ms] duration-1000 group-hover:left-[calc(100%+1rem)] hover:left-[calc(100%+1rem)]",
          )}
        /> */}
         {/* <h2 className={field2 ? `hidden` : `block h-5 mx-auto mt-[58%] ml-auto text-sm font-thin text-center line-clamp-1 text-ellipsis`}>
         {field2 ? `name: ` + field2 : ""}
        </h2> */}
        <div
          className={cn(
            "absolute -left-26 -top-5 h-[200%] -translate-x-[80px] w-12 rotate-[30deg] scale-y-150 bg-white/80 transition-all duration-1000 ease-in-out delay-700 group-hover:left-[calc(130%+1rem)]",
          )}
        />
        <div
        className={cn(
          "absolute -left-24 -top-5 h-[200%] -translate-x-[80px] w-4 rotate-[30deg] scale-y-150 bg-white/60 transition-all duration-1000 ease-in-out delay-1000 group-hover:left-[calc(130%+1rem)]",
        )}
        />
      </div>
     </div>
    
  </motion.div>
   
  );
}
export default ShiningIcon;


// const CircleCheckSmall = () => {
//   return (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="18"
//       height="18"
//       viewBox="0 0 24 24"
//       fill="#022C22"
//       stroke="#10B981"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       className="w-4 h-4 mr-2 lucide lucide-circle-check-big"
//     >
//       <path d="M21.801 10A10 10 0 1 1 17 3.335" />
//       <path d="m9 11 3 3L22 4" />
//     </svg>
//   );
// };


// const CircleCheckBig = () => {
//   return (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       width="18"
//       height="18"
//       viewBox="0 0 24 24"
//       fill="#022C22"
//       stroke="#10B981"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       className="w-[20px] h-[20px] mr-2 -mt-10 lucide lucide-circle-check-big"
//     >
//       <path d="M21.801 10A10 10 0 1 1 17 3.335" />
//       <path d="m9 11 3 3L22 4" />
//     </svg>
//   );
// };
