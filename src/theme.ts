import { AnimationStyle, SkeletonTheme } from './types';

export const getDefaultColors = (theme: SkeletonTheme = 'system') => {
  if (theme === 'light') {
    return {
      base: '#e5e7eb', // gray-200
      highlight: '#f3f4f6' // gray-100
    };
  }
  if (theme === 'dark') {
    return {
      base: '#374151', // gray-700
      highlight: '#4b5563' // gray-600
    };
  }
  // system: use media query in CSS; return both as fallback
  return {
    base: '#e5e7eb',
    highlight: '#f3f4f6',
    baseDark: '#374151',
    highlightDark: '#4b5563'
  } as any;
};

export const getAnimationClass = (animation: AnimationStyle = 'wave') => {
  switch (animation) {
    case 'pulse':
      return 'ask-pulse';
    case 'wave':
      return 'ask-wave';
    case 'none':
    default:
      return '';
  }
};
