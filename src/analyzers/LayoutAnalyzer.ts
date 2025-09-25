import React, { ReactNode, ReactElement, isValidElement } from 'react';

export interface LayoutInfo {
  hasGrid?: boolean;
  hasFlex?: boolean;
  isList?: boolean;
  isTable?: boolean;
  gridColumns?: string;
  gridRows?: string;
  flexDirection?: string;
  gap?: string | number;
  alignItems?: string;
  justifyContent?: string;
}

export const analyzeLayout = (node: ReactNode): LayoutInfo => {
  if (!isValidElement(node)) {
    return {};
  }

  const element = node as ReactElement;
  const style = element.props?.style || {};
  const className = element.props?.className || '';
  const tagName = typeof element.type === 'string' ? element.type.toLowerCase() : '';

  const layoutInfo: LayoutInfo = {};

  // Detect grid layouts
  if (style.display === 'grid' || style.display === 'inline-grid') {
    layoutInfo.hasGrid = true;
    layoutInfo.gridColumns = style.gridTemplateColumns;
    layoutInfo.gridRows = style.gridTemplateRows;
    layoutInfo.gap = style.gap || style.gridGap;
    layoutInfo.alignItems = style.alignItems;
    layoutInfo.justifyContent = style.justifyContent;
  }

  // Detect flex layouts
  if (style.display === 'flex' || style.display === 'inline-flex') {
    layoutInfo.hasFlex = true;
    layoutInfo.flexDirection = style.flexDirection;
    layoutInfo.gap = style.gap;
    layoutInfo.alignItems = style.alignItems;
    layoutInfo.justifyContent = style.justifyContent;
  }

  // Detect common grid/flex patterns from class names
  if (className.includes('grid') || className.includes('Grid')) {
    layoutInfo.hasGrid = true;
  }
  if (className.includes('flex') || className.includes('Flex')) {
    layoutInfo.hasFlex = true;
  }

  // Detect list layouts
  if (['ul', 'ol', 'dl'].includes(tagName)) {
    layoutInfo.isList = true;
  }

  // Detect table layouts
  if (['table', 'tbody', 'thead', 'tr'].includes(tagName) || style.display === 'table') {
    layoutInfo.isTable = true;
  }

  // Analyze children for layout patterns
  if (element.props?.children) {
    const children = React.Children.toArray(element.props.children);
    
    // If has many similar children, likely a list or grid
    if (children.length > 2) {
      const firstChild = children[0];
      if (isValidElement(firstChild)) {
        const firstChildType = firstChild.type;
        const allSameType = children.every(child => 
          isValidElement(child) && child.type === firstChildType
        );
        
        if (allSameType) {
          // If parent has grid styles or many children in rows, it's likely a grid
          if (layoutInfo.hasGrid || children.length > 6) {
            layoutInfo.hasGrid = true;
          } else {
            layoutInfo.isList = true;
          }
        }
      }
    }
  }

  return layoutInfo;
};

// Helper to detect if an element should preserve its layout structure
export const shouldPreserveLayout = (element: ReactElement): boolean => {
  const layoutInfo = analyzeLayout(element);
  return !!(layoutInfo.hasGrid || layoutInfo.hasFlex || layoutInfo.isList || layoutInfo.isTable);
};

// Helper to extract layout-critical CSS properties
export const getLayoutCriticalStyles = (element: ReactElement): React.CSSProperties => {
  const style = element.props?.style || {};
  const layoutInfo = analyzeLayout(element);
  const criticalStyles: React.CSSProperties = {};

  // Always preserve display
  if (style.display) {
    criticalStyles.display = style.display;
  }

  // Grid-specific properties
  if (layoutInfo.hasGrid) {
    const gridProps = [
      'gridTemplateColumns', 'gridTemplateRows', 'gridTemplateAreas',
      'gap', 'gridGap', 'rowGap', 'columnGap',
      'alignItems', 'justifyContent', 'alignContent', 'justifyItems'
    ];
    gridProps.forEach(prop => {
      if (style[prop]) criticalStyles[prop] = style[prop];
    });
  }

  // Flex-specific properties
  if (layoutInfo.hasFlex) {
    const flexProps = [
      'flexDirection', 'flexWrap', 'gap',
      'alignItems', 'justifyContent', 'alignContent'
    ];
    flexProps.forEach(prop => {
      if (style[prop]) criticalStyles[prop] = style[prop];
    });
  }

  // Spacing and sizing that affects layout
  const spacingProps = [
    'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
    'margin', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
    'width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight'
  ];
  spacingProps.forEach(prop => {
    if (style[prop]) criticalStyles[prop] = style[prop];
  });

  return criticalStyles;
};
