
import React, { useState, useEffect } from 'react';
import { IconContext } from 'react-icons';

export interface DynamicIconProps {
  iconName: string | undefined;
  size?: number;
  color?: string;
  strokeWidth?: number;
  strokeColor?: string;
  strokeDasharray?: string;
  fill?: string;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onMouseDown?: () => void;
  onMouseUp?: () => void;
  onMouseMove?: () => void;
  onMouseOut?: () => void;
  onMouseOver?: () => void;
  onMouseEnterCapture?: () => void;
  onMouseLeaveCapture?: () => void;
  onMouseDownCapture?: () => void;
  onMouseUpCapture?: () => void;
  onMouseMoveCapture?: () => void;
  onMouseOutCapture?: () => void;
  onMouseOverCapture?: () => void;
  onAuxClick?: () => void;
  onAuxClickCapture?: () => void;
  onPointerDown?: () => void;
  onPointerUp?: () => void;
  onPointerMove?: () => void;
  onPointerOut?: () => void;
  onPointerOver?: () => void;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
  onGotPointerCapture?: () => void;
  onLostPointerCapture?: () => void;
  onScroll?: () => void;
  onWheel?: () => void;
  onCopy?: () => void;
  onCut?: () => void;
  onPaste?: () => void;
  onCompositionEnd?: () => void;
  onCompositionStart?: () => void;
  onCompositionUpdate?: () => void;
  onDrag?: () => void;
  onDragEnd?: () => void;
  onDragEnter?: () => void;
  onDragExit?: () => void;
  onDragLeave?: () => void;
  onDragOver?: () => void;
  onDragStart?: () => void;
  onDrop?: () => void;
  onPointerCancel?: () => void;
  onTouchCancel?: () => void;
  onTouchEnd?: () => void;
  onTouchMove?: () => void;
  onTouchStart?: () => void;
  onTransitionEnd?: () => void;
  onVolumeChange?: () => void;
  onWaiting?: () => void;
  onCanPlay?: () => void;
  onCanPlayThrough?: () => void;
  onDurationChange?: () => void;
  onEmptied?: () => void;
  onEncrypted?: () => void;
  onEnded?: () => void;
  onLoadedData?: () => void;
  onLoadedMetadata?: () => void;
  onLoadStart?: () => void;
  onPause?: () => void;
  onPlay?: () => void;
  onProgress?: () => void;
  onRateChange?: () => void;
  onSeeked?: () => void;
  onSeeking?: () => void;
  onStalled?: () => void;
  onSuspend?: () => void;
  onTimeUpdate?: () => void;
  onAbort?: () => void
}
export const DynamicIcon = ({ iconName = 'bs/BsPlusSquareDotted', size = 32, color = 'currentColor', strokeWidth = 1, strokeColor = 'currentColor', strokeDasharray = "none", fill = 'none' }: DynamicIconProps) => {
  const [icon, setIcon] = useState('bs/BsPlusSquareDotted');
  const [library, setLibrary] = useState('bs');
  const [iconComponent, setIconComponent] = useState('BsPlusSquareDotted');

  useEffect(() => {
    const loadIcon = async () => {
      const [lib, iconComp] = iconName.split('/');
      setLibrary(lib);
      setIconComponent(iconComp);

      const libLower = lib.toLowerCase();
      let ReactIcons;
      if (libLower === 'ai') {
        ReactIcons = await import(`react-icons/ai`);
      } else if (libLower === 'bs') {
        ReactIcons = await (import(`react-icons/bs`));
      } else if (libLower === 'bi') {
        ReactIcons = await (import(`react-icons/bi`));
      } else if (libLower === 'ci') {
        ReactIcons = await (import(`react-icons/ci`));
      } else if (libLower === 'cg') {
        ReactIcons = await (import(`react-icons/cg`));
      } else if (libLower === 'cg') {
        ReactIcons = await (import(`react-icons/di`));
      } else if (libLower === 'fi') {
        ReactIcons = await (import(`react-icons/fi`));
      } else if (libLower === 'fc') {
        ReactIcons = await (import(`react-icons/fc`));
      } else if (libLower === 'fa') {
        ReactIcons = await (import(`react-icons/fa`));
      } else if (libLower === 'fa6') {
        ReactIcons = await (import(`react-icons/fa6`));
      } else if (libLower === 'gi') {
        ReactIcons = await (import(`react-icons/gi`));
      } else if (libLower === 'go') {
        ReactIcons = await (import(`react-icons/go`));
      } else if (libLower === 'gr') {
        ReactIcons = await (import(`react-icons/gr`));
      } else if (libLower === 'hi') {
        ReactIcons = await (import(`react-icons/hi`));
      } else if (libLower === 'hi2') {
        ReactIcons = await (import(`react-icons/hi2`));
      } else if (libLower === 'im') {
        ReactIcons = await (import(`react-icons/im`));
      } else if (libLower === 'io') {
        ReactIcons = await (import(`react-icons/io`));
      } else if (libLower === 'io5') {
        ReactIcons = await (import(`react-icons/io5`));
      } else if (libLower === 'lia') {
        ReactIcons = await (import(`react-icons/lia`));
      } else if (libLower === 'lu') {
        ReactIcons = await (import(`react-icons/lu`));
      } else if (libLower === 'md') {
        ReactIcons = await (import(`react-icons/md`));
      } else if (libLower === 'pi') {
        ReactIcons = await (import(`react-icons/pi`));
      } else if (libLower === 'ri') {
        ReactIcons = await (import(`react-icons/ri`));
      } else if (libLower === 'rx') {
        ReactIcons = await (import(`react-icons/rx`));
      } else if (libLower === 'si') {
        ReactIcons = await (import(`react-icons/si`));
      } else if (libLower === 'sl') {
        ReactIcons = await (import(`react-icons/sl`));
      } else if (libLower === 'tb') {
        ReactIcons = await (import(`react-icons/tb`));
      } else if (libLower === 'tfi') {
        ReactIcons = await (import(`react-icons/tfi`));
      } else if (libLower === 'ti') {
        ReactIcons = await (import(`react-icons/ti`));
      } else if (libLower === 'vsc') {
        ReactIcons = await (import(`react-icons/vsc`));
      } else if (libLower === 'wi') {
        ReactIcons = await (import(`react-icons/wi`));
      }

      if (ReactIcons && typeof ReactIcons === 'object') {
        const Icon = ReactIcons[iconComp as keyof typeof ReactIcons];
        setIcon(Icon ? React.createElement(Icon) : 'bs/BsPlusSquareDotted');
      } else {
        console.error(`Failed to load icons for library: ${lib}`);
        setIcon('bs/BsPlusSquareDotted');
      }
    };
    loadIcon();
  }, [iconName]);

  return (icon ? <IconContext.Provider
    value={{
      style: {
        verticalAlign: "middle",
        width: `${size}px`,
        height: `${size}px`,
        left: "10px",
        top: "10px",
        color: `${color}`,
        strokeWidth: `${strokeWidth}px`,
        stroke: `${strokeColor}`,
        strokeDasharray: `${strokeDasharray}`,
        fill: `${fill}`
      },
      className: "mx-auto"
    }}>
      {/* {React.cloneElement(icon, {
        vectorEffect: 'non-scaling-stroke',
      })} */}
    {icon}
  </IconContext.Provider > : null);
}
