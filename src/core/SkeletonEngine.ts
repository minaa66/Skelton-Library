import React, { ReactNode } from 'react';
import { skeletonizeTree } from '../engine/autoDetect';
import { RulesEngine, createDefaultRules } from '../engine/RulesEngine';
import { createMUIRules, createMUITemplates } from '../adapters/MUIAdapter';
import { createChakraRules, createChakraTemplates } from '../adapters/ChakraAdapter';
import { createAntDRules, createAntDTemplates } from '../adapters/AntDAdapter';
import { createTailwindRules, createTailwindTemplates } from '../adapters/TailwindAdapter';
import type { AnimationStyle, Rule } from '../types';

export interface EngineOptions {
  animation?: AnimationStyle;
  strategy?: 'replace' | 'overlay' | 'preserve-layout' | 'compact';
  customRules?: Rule[];
  enableMUI?: boolean;
  enableChakra?: boolean;
  enableAntD?: boolean;
  enableTailwind?: boolean;
  devMode?: boolean;
}

export class SkeletonEngine {
  private animation: AnimationStyle;
  private strategy: NonNullable<EngineOptions['strategy']>;
  private rulesEngine: RulesEngine;
  private devMode: boolean;

  constructor(options: EngineOptions = {}) {
    this.animation = options.animation ?? 'wave';
    this.strategy = options.strategy ?? 'preserve-layout';
    this.devMode = options.devMode ?? false;
    
    // Initialize rules engine with default rules
    const allRules = [...createDefaultRules()];
    
    // Add UI library rules if enabled
    if (options.enableMUI) {
      allRules.push(...createMUIRules());
    }
    if (options.enableChakra) {
      allRules.push(...createChakraRules());
    }
    if (options.enableAntD) {
      allRules.push(...createAntDRules());
    }
    if (options.enableTailwind) {
      allRules.push(...createTailwindRules());
    }
    
    // Add custom rules
    if (options.customRules) {
      allRules.push(...options.customRules);
    }
    
    this.rulesEngine = new RulesEngine(allRules);
    
    // Add UI library templates
    if (options.enableMUI) {
      const muiTemplates = createMUITemplates();
      muiTemplates.forEach((template, name) => {
        this.rulesEngine.addTemplate(name, template);
      });
    }
    if (options.enableChakra) {
      const chakraTemplates = createChakraTemplates();
      chakraTemplates.forEach((template, name) => {
        this.rulesEngine.addTemplate(name, template);
      });
    }
    if (options.enableAntD) {
      const antdTemplates = createAntDTemplates();
      antdTemplates.forEach((template, name) => {
        this.rulesEngine.addTemplate(name, template);
      });
    }
    if (options.enableTailwind) {
      const tailwindTemplates = createTailwindTemplates();
      tailwindTemplates.forEach((template, name) => {
        this.rulesEngine.addTemplate(name, template);
      });
    }
  }

  public render(content: ReactNode, loading: boolean): ReactNode {
    if (!loading) return content;

    return skeletonizeTree(content, true, this.animation, this.rulesEngine);
  }
  
  public addRule(rule: Rule): void {
    this.rulesEngine.addRule(rule);
  }
  
  public addTemplate(name: string, template: (element: any, options?: any) => ReactNode): void {
    this.rulesEngine.addTemplate(name, template);
  }
  
  public getRulesEngine(): RulesEngine {
    return this.rulesEngine;
  }
  
  public updateAnimation(animation: AnimationStyle): void {
    this.animation = animation;
  }
  
  public updateStrategy(strategy: EngineOptions['strategy']): void {
    this.strategy = strategy ?? 'preserve-layout';
  }
}
