'use client';

import { Type } from 'lucide-react';
import * as React from 'react';

import { Input } from '@/components/ui/input-extended';

export const InputWithLabel = (className) => {
  const [value, setValue] = React.useState('');
  const handleClear = () => {
    setValue('');
  };
  return (
    <Input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      type="text"
      required={true}
      variant={'flushed'}
      className="ml-0 bg-transparent hover:bg-neutral-600 flex shadow-sm rounded-none copy-text min-h-[10px] max-h-[10px] min-w-full h-[28px] w-[150px] border-1 border-[#52525b] text-10px focus:ring-0 focus:ring-[#52525b] focus:outline-0 focus:outline-[#52525b] focus:border-b-2 focus:border-b-emerald-500 focus:border-[#52525b] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-[#52525b] active:ring-0 active:ring-[#52525b] active:outline-0 active:outline-[#52525b] active:border-0 active:border-emerald-500 active-visible:ring-0"
    >
      <Input.Group>
        <Input.Label>Username</Input.Label>
        <Input.LeftIcon>
          <Type />
        </Input.LeftIcon>
        <Input.ClearButton onClick={handleClear} />
      </Input.Group>
    </Input>
  );
};