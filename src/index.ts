// Backward-compatible exports
export { SkeletonProvider as _SkeletonProvider } from './context';
export { useSkeleton as _useSkeleton } from './hooks/useSkeleton';
export { withSkeleton as _withSkeleton } from './hoc/withSkeleton';
export { SkeletonBox } from './components/SkeletonBox';
export * from './types';

// New structured API (react-smart-skeleton)
export { SkeletonProvider } from './core/SkeletonProvider';
export { useSkeleton } from './core/useSkeleton.hook';
export { withSkeleton } from './core/withSkeleton.hoc';
export { SkeletonEngine } from './core/SkeletonEngine';

// Analyzers
export { analyzeComponent } from './analyzers/ComponentAnalyzer';
export { analyzeLayout } from './analyzers/LayoutAnalyzer';
export { detectContentKind } from './analyzers/ContentDetector';

// Generators
export { TextSkeleton } from './generators/TextSkeleton';
export { ImageSkeleton } from './generators/ImageSkeleton';
export { ButtonSkeleton } from './generators/ButtonSkeleton';
export { CardSkeleton } from './generators/CardSkeleton';

// Animations wrappers (CSS classes are defined in styles/animations.css)
export { WaveAnimation } from './animations/WaveAnimation';
export { PulseAnimation } from './animations/PulseAnimation';
export { ShimmerAnimation } from './animations/ShimmerAnimation';

// Themes
export { defaultTheme } from './themes/defaultTheme';
export { darkTheme } from './themes/darkTheme';
export { ThemeProvider } from './themes/ThemeProvider';
