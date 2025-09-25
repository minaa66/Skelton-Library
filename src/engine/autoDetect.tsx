import React, { ReactElement, ReactNode, isValidElement } from 'react';
import { AutoDetectResult, SkeletonShapeOptions, AnimationStyle } from '../types';
import { SkeletonBox } from '../components/SkeletonBox';
import { RulesEngine, RuleMatch } from './RulesEngine';
import { analyzeLayout, LayoutInfo } from '../analyzers/LayoutAnalyzer';
import { hasTailwindClasses, getTailwindRulesForElement } from '../adapters/TailwindAdapter';

const isTextLike = (node: ReactNode) =>
  typeof node === 'string' || typeof node === 'number';

const pickSizeFromProps = (props: any): Partial<SkeletonShapeOptions> => {
  const style = props?.style || {};
  const width = props?.width ?? style.width;
  const height = props?.height ?? style.height;
  const radius = style.borderRadius;
  return { width, height, radius };
};

export const detectNode = (element: ReactElement): AutoDetectResult => {
  const type = element.type as any;
  const props = element.props || {};

  // Check for Tailwind classes if it's a DOM element
  if (typeof type === 'string' && props.className) {
    const domElement = document.createElement(type);
    domElement.className = props.className;
    
    if (hasTailwindClasses(domElement)) {
      return { type: 'tailwind', props };
    }
  }

  if (typeof type === 'string') {
    const tag = type.toLowerCase();
    if (tag === 'img') return { type: 'image', props };
    if (tag === 'button') return { type: 'button', props };
    if (['ul', 'ol'].includes(tag)) return { type: 'list', props };
    if (['section', 'article', 'div'].includes(tag)) return { type: 'container', props };
    if (['h1','h2','h3','h4','h5','h6','p','span','label'].includes(tag)) return { type: 'text', props };
  }
  return { type: 'unknown', props };
};

const toSkeletonFor = (
  result: AutoDetectResult,
  original: ReactElement,
  animation: 'pulse' | 'wave' | 'none'
): ReactElement => {
  const common = pickSizeFromProps(original.props);

  switch (result.type) {
    case 'image': {
      // Preserve explicit width/height from original to keep grid/flex layout intact
      const width = common.width ?? original.props.width;
      const height = common.height ?? original.props.height;
      return (
        <SkeletonBox
          animation={animation}
          width={width}
          height={height}
          radius={common.radius}
          style={{ ...original.props.style }}
        />
      );
    }
    case 'button':
      // Respect original sizing; default to typical button height
      return (
        <SkeletonBox
          animation={animation}
          radius={common.radius ?? 8}
          width={common.width ?? '100%'}
          height={common.height ?? 36}
          style={{ display: 'inline-block', ...original.props.style }}
        />
      );
    case 'text': {
      const height = common.height ?? 14;
      // Use a realistic default width but allow original width if provided
      const width = common.width ?? '70%';
      return <SkeletonBox animation={animation} height={height} style={{ width, ...original.props.style }} />;
    }
    case 'list': {
      const count = 3;
      const items = Array.from({ length: count }, (_, i) => (
        <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', margin: '8px 0' }}>
          <SkeletonBox animation={animation} width={40} height={40} radius={6} />
          <div style={{ flex: 1 }}>
            <SkeletonBox animation={animation} height={12} style={{ width: '60%' }} />
            <SkeletonBox animation={animation} height={12} style={{ width: '40%', marginTop: 6 }} />
          </div>
        </div>
      ));
      return <div>{items}</div> as any;
    }
    case 'tailwind': {
      // For Tailwind elements, use intelligent defaults based on common classes
      const className = original.props.className || '';
      let width = common.width ?? '100%';
      let height = common.height ?? 24;
      let radius = common.radius ?? 4;

      // Adjust based on common Tailwind patterns
      if (className.includes('btn') || className.includes('button')) {
        height = 40;
        width = 'auto';
        radius = 6;
      } else if (className.includes('card')) {
        height = 120;
        radius = 8;
      } else if (className.includes('text-')) {
        // Extract text size for appropriate height
        if (className.includes('text-xs')) height = 12;
        else if (className.includes('text-sm')) height = 14;
        else if (className.includes('text-lg')) height = 18;
        else if (className.includes('text-xl')) height = 20;
        else if (className.includes('text-2xl')) height = 24;
        else if (className.includes('text-3xl')) height = 30;
        width = '80%';
      }

      return (
        <SkeletonBox
          animation={animation}
          width={width}
          height={height}
          radius={radius}
          style={{ ...original.props.style }}
        />
      );
    }
    case 'container':
    case 'card':
    default:
      // For unknown types, avoid forcing 100% height which may collapse layout
      const height = common.height ?? 24;
      return <SkeletonBox animation={animation} width={common.width} height={height} radius={common.radius} style={{ ...original.props.style }} />;
  }
};

export const skeletonizeTree = (
  node: ReactNode,
  loading: boolean,
  animation: AnimationStyle,
  rulesEngine?: RulesEngine
): ReactNode => {
  if (!loading) return node;

  if (isTextLike(node)) {
    return <SkeletonBox animation={animation} height={12} style={{ width: '60%' }} />;
  }

  if (!isValidElement(node)) return node;

  // Check custom rules first
  if (rulesEngine) {
    const ruleMatch = rulesEngine.matchElement(node);
    if (ruleMatch) {
      return rulesEngine.applyRule(ruleMatch, animation);
    }
  }

  const result = detectNode(node);
  const layoutInfo = analyzeLayout(node);

  // Enhanced container handling with layout preservation
  if (result.type === 'container' && node.props?.children) {
    const children = React.Children.map(node.props.children, (child) => 
      skeletonizeTree(child, true, animation, rulesEngine)
    );
    
    // Preserve layout-specific styles
    const preservedStyle = preserveLayoutStyles(node, layoutInfo);
    return React.cloneElement(node, { 
      ...node.props,
      style: { ...node.props.style, ...preservedStyle }
    }, children);
  }

  return toSkeletonFor(result, node, animation);
};

// Helper function to preserve layout-critical styles
const preserveLayoutStyles = (element: ReactElement, layoutInfo: LayoutInfo): React.CSSProperties => {
  const style = element.props?.style || {};
  const preservedStyle: React.CSSProperties = {};

  // Preserve grid properties
  if (layoutInfo.hasGrid || style.display === 'grid') {
    preservedStyle.display = 'grid';
    if (style.gridTemplateColumns) preservedStyle.gridTemplateColumns = style.gridTemplateColumns;
    if (style.gridTemplateRows) preservedStyle.gridTemplateRows = style.gridTemplateRows;
    if (style.gap) preservedStyle.gap = style.gap;
    if (style.gridGap) preservedStyle.gridGap = style.gridGap;
    if (style.alignItems) preservedStyle.alignItems = style.alignItems;
    if (style.justifyContent) preservedStyle.justifyContent = style.justifyContent;
  }

  // Preserve flex properties
  if (layoutInfo.hasFlex || style.display === 'flex' || style.display === 'inline-flex') {
    preservedStyle.display = style.display;
    if (style.flexDirection) preservedStyle.flexDirection = style.flexDirection;
    if (style.alignItems) preservedStyle.alignItems = style.alignItems;
    if (style.justifyContent) preservedStyle.justifyContent = style.justifyContent;
    if (style.gap) preservedStyle.gap = style.gap;
    if (style.flexWrap) preservedStyle.flexWrap = style.flexWrap;
  }

  // Preserve positioning and spacing
  ['padding', 'margin', 'width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight'].forEach(prop => {
    if (style[prop]) preservedStyle[prop] = style[prop];
  });

  return preservedStyle;
};
