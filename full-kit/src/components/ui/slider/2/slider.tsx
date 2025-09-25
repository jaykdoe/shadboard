import * as React from "react";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useDragControls,
  useSpring,
} from "framer-motion";
import { FaMapMarker } from "react-icons/fa";
import "./slider.module.scss";
import { styled } from "styled-components";

export const Slider = () => {
  const constraintsRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const x = useMotionValue(0);
  const speed = useMotionValue(0);
  const input = [-500, 0, 500];
  const output = [45, 0, -45];
  const rotation = useTransform(speed, input, output);
  const rotationSpring = useSpring(rotation);
  const xSpring = useSpring(x, { damping: 100, mass: 0.5 });
  const dragControls = useDragControls();

  const startDrag = (e) => {
    dragControls.start(e, { snapToCursor: true });
  };

  const handleDrag = (e, o) => {
    speed.set(o.velocity.x);
  };

  const handleDragStart = () => {
    setDragging(true);
  };

  const handleDragEnd = () => {
    setDragging(false);
    speed.set(0);
  };

  const tooltipX = useMotionValue(0);
  const tooltipOpacity = useSpring(dragging ? 1 : 0, { stiffness: 100, damping: 15 });

  return (
    <StyledSlider>
    <div className="container min-w-[400px] min-h-[120px] w-[400px] h-[120px] mx-auto mt-6">
    {/* <motion.div className="slider text-white bg-blue-500 min-w-[300px] min-h-[12px] w-[300px] h-[12px]"> */}
    <motion.div className="slider mx-auto">
      <motion.div
        className="drag-track"
        ref={constraintsRef}
        onMouseDown={startDrag}
      />
      <motion.div
        className="drag-handle"
        drag="x"
        dragConstraints={constraintsRef}
        dragControls={dragControls}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onDragStart={handleDragStart}
        dragMomentum={false}
        style={{ x }}
        whileTap={{ scale: 1.2 }}
      />
      <motion.div
        className="drag-label"
        initial={{ scale: 0 }}
        animate={{ scale: dragging ? 1 : 0 }}
        style={{ x: xSpring, rotateZ: rotationSpring }}
      >
        {/* <FaMapMarker style={{ fontSize: 48 }} /> */}
          <motion.div
              className="tooltip"
              style={{
                x: tooltipX,
                opacity: tooltipOpacity,
                text: "white",
              }}
            >
              {Math.round(x.get() / 10) * 10}
            </motion.div>
      </motion.div>
    </motion.div>
    </div>
    </StyledSlider>
  );
};

export default Slider;

const StyledSlider =  styled.div`
.container {
    min-width: 400px;
    min-height: 216px;
    background-color: transparent;
    z-index: 100;
  }
  .slider {
    width: 300px;
    height: 12px;
    position: relative;
    display: flex;
    align-items: center;
  }
  
  .drag-handle {
    background: white;
    border-radius: 30px;
    width: 20px;
    height: 20px;
    position: absolute;
  }
  
  .drag-track {
    opacity: 0.2;
    background: white;
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 30px;
  }
  
  .drag-label {
    opacity: 1;
    position: absolute;
    top: -64px;
    left: -14px;
    color: white;
    transform-origin: 50% 100%;
  }
  
  .refresh {
    padding: 10px;
    position: absolute;
    background: rgba(0, 0, 0, 0.4);
    border-radius: 10px;
    width: 16px;
    height: 16px;
    top: 10px;
    right: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }`