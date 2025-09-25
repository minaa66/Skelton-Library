import React from 'react';
import { SkeletonBox } from '../components/SkeletonBox';
import { AnimationStyle } from '../types';

export interface ButtonSkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  animation?: AnimationStyle;
  style?: React.CSSProperties;
}

export const ButtonSkeleton: React.FC<ButtonSkeletonProps> = React.memo(({ width = '100%', height = 36, radius = 8, animation = 'wave', style }) => (
  <SkeletonBox animation={animation} width={width} height={height} radius={radius} style={style} />
));
