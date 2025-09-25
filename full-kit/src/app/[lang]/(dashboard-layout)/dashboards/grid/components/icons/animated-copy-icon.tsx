import { Copy } from "@/components/motion/icons/Copy";

interface CopyProps extends React.SVGAttributes<SVGSVGElement> {
    width?: number;
    height?: number;
    strokeWidth?: number;
    stroke?: string;
    className?: string;
  }

function AnimatedCopyIcon( width, height, strokeWidth, stroke, className ): CopyProps {
    return(
    <Copy
    className={ className }
    width = { width }
    height = { height }
    strokeWidth = { strokeWidth }
    stroke = { stroke }
    />
    )
}

export default AnimatedCopyIcon;