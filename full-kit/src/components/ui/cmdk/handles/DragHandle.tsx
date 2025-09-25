/* eslint-disable react/display-name */
import React, {forwardRef} from 'react';
import { GripHorizontal } from "lucide-react";
import {Action, ActionProps} from '../Action';

export const DragHandle = forwardRef<HTMLButtonElement, ActionProps>(
  
  (props: React.JSX.IntrinsicAttributes & ActionProps & React.RefAttributes<HTMLButtonElement>, ref: React.LegacyRef<HTMLButtonElement> | undefined) => {
    return (
      <Action
        ref={ref}
        cursor="grab"
        data-cypress="draggable-handle"
        {...props}
        className="border-0 bg-[transparent] backdrop-blur-sm"
      >
        <GripHorizontal width={16} height={16} />
      </Action>
    );
  }
);
