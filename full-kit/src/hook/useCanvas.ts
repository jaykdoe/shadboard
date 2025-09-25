import React, { useState, useEffect, useRef } from 'react';

// Path2D for a Heart SVG
const heartSVG: string = "M0 200 v-200 h200 a100,100 90 0,1 0,200 a100,100 90 0,1 -200,0 z";
const SVG_PATH: Path2D = new Path2D(heartSVG);

// Scaling Constants for Canvas
const SCALE: number = 0.1;
const OFFSET: number = 80;
export const canvasWidth: number = window.innerWidth * 0.5;
export const canvasHeight: number = window.innerHeight * 0.5;

interface Coordinate {
  x: number;
  y: number;
}

export function draw(ctx: CanvasRenderingContext2D, location: Coordinate): void {
  console.log("attempting to draw");
  ctx.fillStyle = 'red';
  ctx.shadowColor = 'blue';
  ctx.shadowBlur = 15;
  ctx.save();
  ctx.scale(SCALE, SCALE);
  ctx.translate(location.x / SCALE - OFFSET, location.y / SCALE - OFFSET);
  ctx.rotate(225 * Math.PI / 180);
  ctx.fill(SVG_PATH);
  // .restore(): Canvas 2D API restores the most recently saved canvas state
  ctx.restore();  
};

export function useCanvas(): [Coordinate[], React.Dispatch<React.SetStateAction<Coordinate[]>>, React.RefObject<HTMLCanvasElement>, number, number] {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [coordinates, setCoordinates] = useState<Coordinate[]>([]);

    useEffect(() => {
        const canvasObj = canvasRef.current;
        if (canvasObj) {
            const ctx = canvasObj.getContext('2d');
            if (ctx) {
                // clear the canvas area before rendering the coordinates held in state
                ctx.clearRect(0, 0, canvasWidth, canvasHeight);

                // draw all coordinates held in state
                coordinates.forEach((coordinate) => { draw(ctx, coordinate); });
            }
        }
    }, [coordinates]);

    return [coordinates, setCoordinates, canvasRef, canvasWidth, canvasHeight];
}