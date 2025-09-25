import React from 'react';
import { SkeletonBox } from '../components/SkeletonBox';
import { AnimationStyle } from '../types';

export interface CardSkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  animation?: AnimationStyle;
  style?: React.CSSProperties;
}

export const CardSkeleton: React.FC<CardSkeletonProps> = React.memo(({ width = '100%', height = 24, radius, animation = 'wave', style }) => (
  <SkeletonBox animation={animation} width={width} height={height} radius={radius} style={style} />
));
