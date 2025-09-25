import React from 'react';
import { SkeletonBox } from '../components/SkeletonBox';
import { AnimationStyle } from '../types';

export interface TextSkeletonProps {
  width?: number | string;
  height?: number | string;
  animation?: AnimationStyle;
  style?: React.CSSProperties;
}

export const TextSkeleton: React.FC<TextSkeletonProps> = React.memo(({ width = '70%', height = 14, animation = 'wave', style }) => (
  <SkeletonBox animation={animation} height={height} style={{ width, ...style }} />
));
