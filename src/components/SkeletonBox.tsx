import React from 'react';
import { getAnimationClass } from '../theme';
import { AnimationStyle } from '../types';
import '../styles/animations.css';

export interface SkeletonBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  animation?: AnimationStyle;
}

export const SkeletonBox: React.FC<SkeletonBoxProps> = ({
  width,
  height,
  radius,
  animation = 'wave',
  style,
  className,
  ...rest
}) => {
  const anim = getAnimationClass(animation);
  const mergedStyle: React.CSSProperties = {
    width,
    height,
    borderRadius: typeof radius === 'number' ? `${radius}px` : radius,
    ...style
  };
  const classes = ['ask-skeleton', anim, className].filter(Boolean).join(' ');
  return <div className={classes} style={mergedStyle} aria-hidden role="presentation" {...rest} />;
};
