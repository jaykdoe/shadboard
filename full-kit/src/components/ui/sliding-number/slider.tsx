'use client';
import { SlidingNumber } from './sliding-number';
import { useState } from 'react';

function SlidingNumberWithSlider(value: any, onChange: any) {
//   const [value, setValue] = useState(100);
  const [width, setWidth] = useState(1000);

  return (
    <div className='flex flex-col items-start gap-0' style={{ width: width }}>
      <div className='flex items-center gap-2 font-mono'></div>
      <div className='inline-flex items-center gap-1 font-mono leading-none'>
        <SlidingNumber value={value} />
      </div>
      <input
      title="slider"
        type='range'
        value={value}
        min={0}
        max={100}
        step={1}
        onChange={(e) => setValue(+e.target.value)}
        className='mt-2 accent-indigo-950'
      />
    </div>
  );
}
export default SlidingNumberWithSlider;