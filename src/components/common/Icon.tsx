import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  icon: IconType;
  className?: string;
  style?: React.CSSProperties;
  size?: number | string;
}

/** Wraps react-icons so its return type works with this TypeScript version. */
const Icon = ({ icon, className, style, size }: IconProps) => {
  const IconComponent = icon as any;
  return <IconComponent className={className} style={style} size={size} aria-hidden="true" focusable="false" />;
};

export default Icon;
