import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
interface ShiningDivProps {
  children?: any
  className?: string
  // add any other props you need here
}

  const ShiningDiv: React.FC<ShiningDivProps> = ({children, className}) => {


  return (
    <motion.div
    initial={{ scale: 1.1 }}
    animate={{ scale: 1 }}
    exit={{ scale: 0.7 }}
    transition={{
      type: "spring",
      stiffness: 260,
      damping: 20,
    }}
    className={cn(`flex items-center justify-center w-full space-x-3 bg-opacity-75 rounded-md bg-black/20 group-hover:bg-black/70 backdrop-blur-lg group-hover:backdrop-blur-xl hover:cursor-pointer ${className}`, className)}
  >
     <div className="group cursor-pointer rounded-md border-1 border-violet-800 border-opacity-0 bg-transparent p-1 transition-all delay-[2000ms] duration-500 hover:border-opacity-100">
      <div className="relative flex items-center justify-center gap-4 px-2 py-2 overflow-hidden font-bold text-white rounded-lg bg-black/0">

       
        {children}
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
