import React, { ReactElement, ReactNode } from 'react';
import { Rule, SkeletonShapeOptions, AutoDetectResult } from '../types';
import { SkeletonBox } from '../components/SkeletonBox';

export interface RuleMatch {
  rule: Rule;
  element: ReactElement;
  confidence: number;
}

export class RulesEngine {
  private rules: Rule[] = [];
  private templates: Map<string, (element: ReactElement, options?: any) => ReactNode> = new Map();

  constructor(rules: Rule[] = []) {
    this.rules = [...rules];
    this.initializeDefaultTemplates();
  }

  private initializeDefaultTemplates() {
    // Card template
    this.templates.set('card', (element: ReactElement, options = {}) => {
      const { animation = 'wave', padding = 16 } = options;
      return React.createElement('div', 
        { style: { padding, border: '1px solid #e5e7eb', borderRadius: 12 } },
        React.createElement(SkeletonBox, { animation, height: 120, style: { marginBottom: 12 } }),
        React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%', marginBottom: 8 } }),
        React.createElement(SkeletonBox, { animation, height: 14, style: { width: '60%', marginBottom: 12 } }),
        React.createElement(SkeletonBox, { animation, height: 36, style: { width: '40%' } })
      );
    });

    // Avatar template
    this.templates.set('avatar', (element: ReactElement, options = {}) => {
      const { animation = 'wave', size = 40 } = options;
      return React.createElement(SkeletonBox, { animation, width: size, height: size, radius: "50%" });
    });

    // Profile template
    this.templates.set('profile', (element: ReactElement, options = {}) => {
      const { animation = 'wave' } = options;
      return React.createElement('div',
        { style: { display: 'flex', alignItems: 'center', gap: 12 } },
        React.createElement(SkeletonBox, { animation, width: 48, height: 48, radius: "50%" }),
        React.createElement('div',
          { style: { flex: 1 } },
          React.createElement(SkeletonBox, { animation, height: 16, style: { width: '60%', marginBottom: 4 } }),
          React.createElement(SkeletonBox, { animation, height: 14, style: { width: '40%' } })
        )
      );
    });

    // Table row template
    this.templates.set('table-row', (element: ReactElement, options = {}) => {
      const { animation = 'wave', columns = 4 } = options;
      const items = Array.from({ length: columns }, (_, i) => 
        React.createElement(SkeletonBox, { 
          key: i, 
          animation, 
          height: 16, 
          style: { width: '80%' } 
        })
      );
      return React.createElement('div',
        { style: { display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 16, padding: '12px 0' } },
        ...items
      );
    });

    // List item template
    this.templates.set('list-item', (element: ReactElement, options = {}) => {
      const { animation = 'wave', hasIcon = true } = options;
      const children = [
        hasIcon ? React.createElement(SkeletonBox, { animation, width: 24, height: 24, radius: 4 }) : null,
        React.createElement('div',
          { style: { flex: 1 } },
          React.createElement(SkeletonBox, { animation, height: 14, style: { width: '70%' } })
        )
      ].filter(Boolean);
      
      return React.createElement('div',
        { style: { display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' } },
        ...children
      );
    });
  }

  public addRule(rule: Rule): void {
    this.rules.push(rule);
  }

  public addTemplate(name: string, template: (element: ReactElement, options?: any) => ReactNode): void {
    this.templates.set(name, template);
  }

  public matchElement(element: ReactElement): RuleMatch | null {
    for (const rule of this.rules) {
      const confidence = this.calculateMatchConfidence(element, rule);
      if (confidence > 0) {
        return { rule, element, confidence };
      }
    }
    return null;
  }

  private calculateMatchConfidence(element: ReactElement, rule: Rule): number {
    const selector = rule.selector;
    
    // CSS class selector (.className)
    if (selector.startsWith('.')) {
      const className = selector.slice(1);
      const elementClasses = element.props?.className?.split(' ') || [];
      return elementClasses.includes(className) ? 1.0 : 0;
    }

    // ID selector (#id)
    if (selector.startsWith('#')) {
      const id = selector.slice(1);
      return element.props?.id === id ? 1.0 : 0;
    }

    // Attribute selector ([attr=value])
    if (selector.startsWith('[') && selector.endsWith(']')) {
      const attrMatch = selector.slice(1, -1);
      const [attr, value] = attrMatch.split('=');
      if (value) {
        const cleanValue = value.replace(/['"]/g, '');
        return element.props?.[attr] === cleanValue ? 1.0 : 0;
      } else {
        return element.props?.hasOwnProperty(attr) ? 1.0 : 0;
      }
    }

    // Data attribute selector ([data-*])
    if (selector.includes('data-')) {
      const match = selector.match(/\[data-([^=\]]+)(?:=["']?([^"'\]]+)["']?)?\]/);
      if (match) {
        const [, dataAttr, dataValue] = match;
        const propName = `data-${dataAttr}`;
        if (dataValue) {
          return element.props?.[propName] === dataValue ? 1.0 : 0;
        } else {
          return element.props?.hasOwnProperty(propName) ? 1.0 : 0;
        }
      }
    }

    // Component name selector (ComponentName)
    if (selector.match(/^[A-Z]/)) {
      const componentName = typeof element.type === 'function' ? element.type.name : '';
      return componentName === selector ? 1.0 : 0;
    }

    // HTML tag selector (div, img, etc.)
    if (typeof element.type === 'string') {
      return element.type.toLowerCase() === selector.toLowerCase() ? 0.8 : 0;
    }

    return 0;
  }

  public applyRule(match: RuleMatch, animation: 'pulse' | 'wave' | 'none' = 'wave'): ReactNode {
    const { rule, element } = match;
    
    // If rule specifies a template, use it
    if (rule.options?.template) {
      const template = this.templates.get(rule.options.template);
      if (template) {
        return template(element, { ...rule.options, animation });
      }
    }

    // Otherwise, create a skeleton box with rule options
    const options = rule.options || {};
    const style = element.props?.style || {};
    
    return React.createElement(SkeletonBox, {
      animation,
      width: options.width || style.width,
      height: options.height || style.height,
      radius: options.radius || style.borderRadius,
      style: { ...style }
    });
  }

  public getRules(): Rule[] {
    return [...this.rules];
  }

  public getTemplates(): string[] {
    return Array.from(this.templates.keys());
  }
}

// Default rules for common patterns
export const createDefaultRules = (): Rule[] => [
  {
    selector: '.card',
    options: { template: 'card' }
  },
  {
    selector: '.avatar',
    options: { template: 'avatar' }
  },
  {
    selector: '.profile',
    options: { template: 'profile' }
  },
  {
    selector: '[data-skeleton="card"]',
    options: { template: 'card' }
  },
  {
    selector: '[data-skeleton="avatar"]',
    options: { template: 'avatar' }
  },
  {
    selector: '[data-skeleton="profile"]',
    options: { template: 'profile' }
  },
  {
    selector: 'tr',
    options: { template: 'table-row' }
  },
  {
    selector: '.list-item',
    options: { template: 'list-item' }
  }
];
