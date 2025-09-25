import React from 'react';
import { SkeletonProvider } from '../context';
import type { SkeletonProviderProps } from '../types';

// Simple alias to allow theming in the future; for now reuses SkeletonProvider
export const ThemeProvider: React.FC<SkeletonProviderProps> = (props) => {
  return <SkeletonProvider {...props} />;
};
