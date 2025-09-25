import React from 'react';
import { useSkeletonConfig } from '../context';
import { UseSkeletonOptions } from '../types';
import { skeletonizeTree } from '../engine/autoDetect';
import { RulesEngine } from '../engine/RulesEngine';

export const useSkeleton = (
  content: React.ReactNode,
  loading: boolean,
  options?: UseSkeletonOptions
) => {
  const cfg = useSkeletonConfig();
  const animation = options?.animation ?? cfg.animation;
  const strategy = options?.strategy ?? cfg.strategy;

  if (!loading) return content;

  // Create rules engine with current rules
  const rulesEngine = new RulesEngine(cfg.rules);

  // For now, only strategy differences minimal; 'compact' could collapse containers later
  const result = skeletonizeTree(content, true, animation, rulesEngine);
  return result;
};
