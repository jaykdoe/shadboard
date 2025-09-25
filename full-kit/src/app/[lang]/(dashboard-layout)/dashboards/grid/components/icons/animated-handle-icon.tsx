import { Grip } from "@/components/motion/icons/Grip";

interface GripProps extends React.SVGAttributes<SVGSVGElement> {
    width?: number;
    height?: number;
    strokeWidth?: number;
    stroke?: string;
    className?: string;
  }

function AnimatedHandleIcon( width, height, strokeWidth, stroke, className ): GripProps {
    return(
    <Grip
    width = { width }
    height = { height }
    strokeWidth = { strokeWidth }
    stroke = { stroke }
    />
    )
}

export default AnimatedHandleIcon;