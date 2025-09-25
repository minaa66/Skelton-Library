import React, { createContext, useContext, useMemo } from 'react';
import { AnimationStyle, Rule, SkeletonProviderProps, SkeletonTheme } from './types';

interface Ctx {
  rules: Rule[];
  theme: SkeletonTheme;
  animation: AnimationStyle;
  strategy: 'preserve-layout' | 'compact';
}

const SkeletonContext = createContext<Ctx | null>(null);

const defaultRules: Rule[] = [
  { selector: 'img', options: { shape: 'rect' } },
  { selector: 'button', options: { shape: 'rounded' } },
  { selector: 'h1,h2,h3,h4,h5,h6,p,span', options: { shape: 'line' } }
];

export const SkeletonProvider: React.FC<SkeletonProviderProps> = ({
  children,
  rules = defaultRules,
  theme = 'system',
  animation = 'wave',
  strategy = 'preserve-layout'
}) => {
  const value = useMemo(
    () => ({ rules, theme, animation, strategy }),
    [rules, theme, animation, strategy]
  );
  return <SkeletonContext.Provider value={value}>{children}</SkeletonContext.Provider>;
};

export const useSkeletonConfig = () => {
  const ctx = useContext(SkeletonContext);
  if (!ctx) {
    // provide sensible defaults if no provider
    return {
      rules: defaultRules,
      theme: 'system' as SkeletonTheme,
      animation: 'wave' as AnimationStyle,
      strategy: 'preserve-layout' as const
    };
  }
  return ctx;
};
