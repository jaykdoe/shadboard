import React from 'react';

// IconLoader component
interface IconLoaderProps {
  iconSet: string;
  iconName: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  strokeColor?: string;
  className?: string;
}

export const IconLoader: React.FC<IconLoaderProps> = ({ iconSet, iconName, size, color, strokeWidth, strokeColor, className }) => {
  try {
    // Dynamically import the icon
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const IconComponent = require(`react-icons/${iconSet}`)[iconName];

    if (!IconComponent) {
      throw new Error(`Icon "${iconName}" not found in icon set "${iconSet}".`);
    }

    // Return the icon with the applied styles
    return (
      <IconComponent
        size={size}
        color={color}
        style={{
          strokeWidth: strokeWidth,
          stroke: strokeColor,
        }}
      />
    );
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error('An unknown error occurred.');
    }
    return <div>Error loading icon.</div>;
  }
};

// export default IconLoader;