import React from 'react';
import { SkeletonBox } from '../components/SkeletonBox';
import { AnimationStyle } from '../types';

export interface ImageSkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  animation?: AnimationStyle;
  style?: React.CSSProperties;
}

export const ImageSkeleton: React.FC<ImageSkeletonProps> = React.memo(({ width = '100%', height = '100%', radius, animation = 'wave', style }) => (
  <SkeletonBox animation={animation} width={width} height={height} radius={radius} style={style} />
));
