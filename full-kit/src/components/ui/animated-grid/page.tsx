
"use client";
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { animate, stagger } from 'animejs';

// Helper function to generate a random hex color
const randomColor = (): string => `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;

// Define the state structure with a TypeScript interface
interface GridState {
    columns: number;
    rows: number;
    total: number;
}

const GridAnimation: React.FC = () => {
    // State for grid dimensions
    const [grid, setGrid] = useState<GridState>({
        columns: 0,
        rows: 0,
        total: 0,
    });

    // Memoized callback to handle the animation stagger
    const handleStagger = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const el = e.currentTarget.dataset.index;
        if (grid.columns > 0 && grid.rows > 0 && el) {
            animate(
                ".grid-item",
                {
                backgroundColor: randomColor(),
                delay:  stagger(50, {
                    grid: [grid.columns, grid.rows],
                    from: parseInt(el, 10),
                }),
            });
        }
    }, [grid.columns, grid.rows]);

    // Effect to calculate grid size and manage the resize event listener
    useEffect(() => {
        const getGridSize = () => {
            const itemSize = 50; // Grid items are 50px
            const columns = Math.floor(document.body.clientWidth / itemSize);
            const rows = Math.floor(document.body.clientHeight / itemSize);
            setGrid({ columns, rows, total: rows * columns });
        };

        getGridSize();
        window.addEventListener("resize", getGridSize);

        // Cleanup listener on component unmount
        return () => window.removeEventListener("resize", getGridSize);
    }, []); // Empty dependency array ensures this runs only once on mount

    // useMemo to avoid re-calculating the grid items on every render
    const gridItems = useMemo(() => {
        return Array.from({ length: grid.total }).map((_, i) => (
            <div
                key={i}
                className="grid-item bg-white cursor-pointer ring-1 ring-black hover:opacity-80"
                data-index={i}
                onClick={handleStagger}
            />
        ));
    }, [grid.total, handleStagger]);

    return (
        <div
            id="grid"
            className="w-screen h-screen grid"
            style={{
                gridTemplateColumns: `repeat(${grid.columns}, 1fr)`,
                gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
            }}
        >
            {gridItems}
        </div>
    );
};

export default GridAnimation;
