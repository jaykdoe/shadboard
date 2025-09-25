
import React from 'react';

export interface IDynamicIconProps extends React.AllHTMLAttributes<"span"> {
    iconName: string
}

export const DynamicIcon = async ({ iconName = 'fa/FaFileExcel', ...props }: IDynamicIconProps) => {
  const [library, iconComponent] = iconName.split('/');
  // console.log({ library, iconComponent })
  if (!library || !iconComponent) return;

  const lib = library.toLowerCase();
  let ReactIcons: any;
  if (lib === 'ai') {
    ReactIcons = await(import(`react-icons/ai`));
  } else if (lib === 'bs') {
    ReactIcons = await(import(`react-icons/bs`));
  } else if (lib === 'bi') {
    ReactIcons = await(import(`react-icons/bi`));
  } else if (lib === 'ci') {
    ReactIcons = await(import(`react-icons/ci`));
  } else if (lib === 'cg') {
    ReactIcons = await(import(`react-icons/cg`));
  } else if (lib === 'cg') {
    ReactIcons = await(import(`react-icons/di`));
  } else if (lib === 'fi') {
    ReactIcons = await(import(`react-icons/fi`));
  } else if (lib === 'fc') {
    ReactIcons = await(import(`react-icons/fc`));
  } else if (lib === 'fa') {
    ReactIcons = await(import(`react-icons/fa`));
  } else if (lib === 'fa6') {
    ReactIcons = await(import(`react-icons/fa6`));
  } else if (lib === 'gi') {
    ReactIcons = await(import(`react-icons/gi`));
  } else if (lib === 'go') {
    ReactIcons = await(import(`react-icons/go`));
  } else if (lib === 'gr') {
    ReactIcons = await(import(`react-icons/gr`));
  } else if (lib === 'hi') {
    ReactIcons = await(import(`react-icons/hi`));
  } else if (lib === 'hi2') {
    ReactIcons = await(import(`react-icons/hi2`));
  } else if (lib === 'im') {
    ReactIcons = await(import(`react-icons/im`));
  } else if (lib === 'io') {
    ReactIcons = await(import(`react-icons/io`));
  } else if (lib === 'io5') {
    ReactIcons = await(import(`react-icons/io5`));
  } else if (lib === 'lia') {
    ReactIcons = await(import(`react-icons/lia`));
  } else if (lib === 'lu') {
    ReactIcons = await(import(`react-icons/lu`));
  } else if (lib === 'md') {
    ReactIcons = await(import(`react-icons/md`));
  } else if (lib === 'pi') {
    ReactIcons = await(import(`react-icons/pi`));
  } else if (lib === 'ri') {
    ReactIcons = await(import(`react-icons/ri`));
  } else if (lib === 'rx') {
    ReactIcons = await(import(`react-icons/rx`));
  } else if (lib === 'si') {
    ReactIcons = await(import(`react-icons/si`));
  } else if (lib === 'sl') {
    ReactIcons = await(import(`react-icons/sl`));
  } else if (lib === 'tb') {
    ReactIcons = await(import(`react-icons/tb`));
  } else if (lib === 'tfi') {
    ReactIcons = await(import(`react-icons/tfi`));
  } else if (lib === 'ti') {
    ReactIcons = await(import(`react-icons/ti`));
  } else if (lib === 'vsc') {
    ReactIcons = await(import(`react-icons/vsc`));
  } else if (lib === 'wi') {
    ReactIcons = await(import(`react-icons/wi`));
  }
  const Icon = ReactIcons[iconComponent];
  return (

    <Icon {...props} />

  );
};
