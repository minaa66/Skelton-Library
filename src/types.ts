import { ReactElement, ReactNode } from 'react';

export type SkeletonTheme = 'light' | 'dark' | 'system';

export type AnimationStyle = 'pulse' | 'wave' | 'none';

export interface Rule {
  selector: string; // e.g., 'img', '.card', 'button'
  options?: Partial<SkeletonShapeOptions> & { template?: string };
}

export interface SkeletonProviderProps {
  children: ReactNode;
  rules?: Rule[];
  theme?: SkeletonTheme;
  animation?: AnimationStyle;
  strategy?: 'preserve-layout' | 'compact';
}

export interface UseSkeletonOptions {
  strategy?: 'preserve-layout' | 'compact';
  animation?: AnimationStyle;
  theme?: SkeletonTheme;
  customRules?: Record<string, Partial<SkeletonShapeOptions> & { template?: string }>;
}

export interface AutoDetectResult {
  type: 'text' | 'image' | 'button' | 'list' | 'card' | 'container' | 'tailwind' | 'unknown';
  props?: Record<string, any>;
}

export interface SkeletonShapeOptions {
  shape: 'line' | 'rect' | 'circle' | 'rounded';
  width?: number | string;
  height?: number | string;
  radius?: number | string;
}

export interface SkeletonizedResult {
  node: ReactNode;
}

export type ReactContent = ReactElement | ReactNode;
