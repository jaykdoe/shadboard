import * as React from "react";
import { useRef, useState } from "react";
import styled from "styled-components"
import {
    motion,
    useMotionValue,
    useTransform,
    useDragControls,
    useSpring,
  } from "framer-motion";
  import { FaMapMarker } from "react-icons/fa";
  import { AnimatedTooltip } from "@/components/motion/tooltip/animated-tooltip-simple";
const Slider = () => {
const [sliderValue, setSliderValue] = useState(50);
const constraintsRef = useRef(null);
const input = document.querySelector('input');
const [dragging, setDragging] = useState(false);
const x = useMotionValue(0);
const sliderSpeed = useMotionValue(0);
const sliderInput = [-500, 0, 500];
const sliderOutput = [45, 0, -45];
const sliderRotation = useTransform(sliderSpeed, sliderInput, sliderOutput);
const rotationSpring = useSpring(sliderRotation);
const xSpring = useSpring(x, { damping: 100, mass: 0.5 });
const dragControls = useDragControls();
const FPS = 60;
const speed = 500;
let lastValue = input?.value;
let rotation = 0;
let lastChange = Date.now();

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

input?.addEventListener("input", (event) => {
  const value = event.target?.value;
  setSliderValue(value);
  const timeSinceLastChange = Date.now() - lastChange;
  lastChange = Date.now();
  const valueChange = value - lastValue;
  lastValue = value;
  
  const ratio = value / 100;
  const ratio2 = value / 50;
  const red = 255 - ratio * 255;
  const green = ratio2 * 255;
  input.style.setProperty('--bg', `rgb(${red}, ${green}, 0)`);
  input.style.setProperty('--left', `${ratio * 100}%`);
  
  const velocity = valueChange / timeSinceLastChange;
  rotation = -velocity * 200;

  input.dataset.value = value.toString();
  input.style.setProperty('--rotate', `${rotation}deg`);
});

function animate() {
  rotation = rotation > 0 ? Math.max(0, rotation - speed / FPS) : Math.min(0, rotation + speed/10 / FPS);
  input?.style.setProperty('--rotate', `${rotation}deg`);
  
  requestAnimationFrame(animate);
}

animate();
const people = [
    {
      id: 1,
      value:"55",
      designation: "Soinchese",
    }
]
return(
    <div className="relative top-10 right-2 z-100">
                <div className="flex flex-row items-center justify-center mb-10 w-full">
          <AnimatedTooltip items={people} />
        </div>

    <StyledSlider>
        <div>
    <motion.div className="slider">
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
        <FaMapMarker style={{ fontSize: 48 }} />
      </motion.div>
    </motion.div>

 <motion.input
 data-value={sliderValue}
 dragControls={dragControls}
 onDrag={handleDrag}
 onDragEnd={handleDragEnd}
 onDragStart={handleDragStart}
 type="range"
 onChange={startDrag}>

    </motion.input>
      </div>
    </StyledSlider>
    
    </div>
)
};

export default Slider;

const StyledSlider = styled.div`
body {
  background: #222;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
  z-index: 50;
}

input {
  width: 30%;
  position: relative;
}

input::after {
  content: attr(data-value);
  color: white;
  display: grid;
  place-items: center;
  position: absolute;
  bottom: calc(100% + 10px);
  left: var(--left, 0);
  translate: -50% 0;
  rotate: var(--rotate, 0deg);
  width: 50px;
  aspect-ratio: 2;
  border-radius: 5px;
  background: var(--bg, 'red');
  transition: rotate 0.1s linear;
}
`
