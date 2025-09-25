import React, { ReactElement, ReactNode } from 'react';
import { Rule } from '../types';
import { SkeletonBox } from '../components/SkeletonBox';

// MUI component detection and skeleton rules
export const createMUIRules = (): Rule[] => [
  // Card components
  {
    selector: 'Card',
    options: { template: 'mui-card' }
  },
  {
    selector: 'CardContent',
    options: { template: 'card-content' }
  },
  
  // Avatar components
  {
    selector: 'Avatar',
    options: { template: 'avatar' }
  },
  {
    selector: 'AvatarGroup',
    options: { template: 'avatar-group' }
  },
  
  // List components
  {
    selector: 'List',
    options: { template: 'mui-list' }
  },
  {
    selector: 'ListItem',
    options: { template: 'list-item' }
  },
  {
    selector: 'ListItemText',
    options: { template: 'list-item-text' }
  },
  
  // Button components
  {
    selector: 'Button',
    options: { width: 'auto', height: 36, radius: 4 }
  },
  {
    selector: 'IconButton',
    options: { width: 40, height: 40, radius: '50%' }
  },
  {
    selector: 'Fab',
    options: { width: 56, height: 56, radius: '50%' }
  },
  
  // Input components
  {
    selector: 'TextField',
    options: { template: 'mui-textfield' }
  },
  {
    selector: 'Select',
    options: { width: '100%', height: 56, radius: 4 }
  },
  
  // Typography
  {
    selector: 'Typography',
    options: { template: 'mui-typography' }
  },
  
  // Table components
  {
    selector: 'Table',
    options: { template: 'mui-table' }
  },
  {
    selector: 'TableRow',
    options: { template: 'table-row' }
  },
  
  // Chip components
  {
    selector: 'Chip',
    options: { width: 'auto', height: 32, radius: 16 }
  },
  
  // Paper/Surface
  {
    selector: 'Paper',
    options: { template: 'mui-paper' }
  }
];

// MUI-specific skeleton templates
export const createMUITemplates = (): Map<string, (element: ReactElement, options?: any) => ReactNode> => {
  const templates = new Map();

  // MUI Card template
  templates.set('mui-card', (element: ReactElement, options: any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement('div',
      { 
        style: { 
          padding: 16, 
          borderRadius: 4, 
          boxShadow: '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
          backgroundColor: '#fff'
        } 
      },
      React.createElement(SkeletonBox, { animation, height: 140, style: { marginBottom: 16, borderRadius: 4 } }),
      React.createElement(SkeletonBox, { animation, height: 20, style: { width: '60%', marginBottom: 8 } }),
      React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%', marginBottom: 16 } }),
      React.createElement('div',
        { style: { display: 'flex', gap: 8 } },
        React.createElement(SkeletonBox, { animation, width: 64, height: 36, radius: 4 }),
        React.createElement(SkeletonBox, { animation, width: 80, height: 36, radius: 4 })
      )
    );
  });

  // MUI TextField template
  templates.set('mui-textfield', (element: ReactElement, options: any = {}) => {
    const { animation = 'wave', variant = 'outlined' } = options;
    const height = variant === 'standard' ? 48 : 56;
    return React.createElement('div',
      { style: { marginBottom: 16 } },
      React.createElement(SkeletonBox, { animation, height: 16, style: { width: '30%', marginBottom: 8 } }),
      React.createElement(SkeletonBox, { animation, width: '100%', height, radius: variant === 'outlined' ? 4 : 0 })
    );
  });

  // MUI Typography template
  templates.set('mui-typography', (element: ReactElement, options: any = {}) => {
    const { animation = 'wave', variant = 'body1' } = options;
    const heights = {
      h1: 96, h2: 60, h3: 48, h4: 34, h5: 24, h6: 20,
      subtitle1: 16, subtitle2: 14, body1: 16, body2: 14,
      caption: 12, overline: 10
    };
    const height = heights[variant] || 16;
    const width = variant.startsWith('h') ? '80%' : '90%';
    
    return React.createElement(SkeletonBox, { 
      animation, 
      height, 
      style: { width, marginBottom: variant.startsWith('h') ? 16 : 8 } 
    });
  });

  // MUI List template
  templates.set('mui-list', (element: ReactElement, options: any = {}) => {
    const { animation = 'wave', itemCount = 3 } = options;
    const items = Array.from({ length: itemCount }, (_, i) =>
      React.createElement('div',
        { key: i, style: { padding: '8px 16px', borderBottom: '1px solid #e0e0e0' } },
        React.createElement('div',
          { style: { display: 'flex', alignItems: 'center', gap: 16 } },
          React.createElement(SkeletonBox, { animation, width: 40, height: 40, radius: '50%' }),
          React.createElement('div',
            { style: { flex: 1 } },
            React.createElement(SkeletonBox, { animation, height: 16, style: { width: '70%', marginBottom: 4 } }),
            React.createElement(SkeletonBox, { animation, height: 14, style: { width: '50%' } })
          )
        )
      )
    );
    
    return React.createElement('div',
      { style: { border: '1px solid #e0e0e0', borderRadius: 4 } },
      ...items
    );
  });

  // MUI Table template
  templates.set('mui-table', (element: ReactElement, options: any = {}) => {
    const { animation = 'wave', rows = 5, columns = 4 } = options;
    
    // Header row
    const headerCells = Array.from({ length: columns }, (_, i) =>
      React.createElement('th',
        { key: i, style: { padding: '16px', textAlign: 'left', borderBottom: '2px solid #e0e0e0' } },
        React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%' } })
      )
    );
    
    // Data rows
    const dataRows = Array.from({ length: rows }, (_, rowIndex) => {
      const cells = Array.from({ length: columns }, (_, colIndex) =>
        React.createElement('td',
          { key: colIndex, style: { padding: '16px', borderBottom: '1px solid #e0e0e0' } },
          React.createElement(SkeletonBox, { animation, height: 14, style: { width: '70%' } })
        )
      );
      
      return React.createElement('tr', { key: rowIndex }, ...cells);
    });
    
    return React.createElement('table',
      { style: { width: '100%', borderCollapse: 'collapse' } },
      React.createElement('thead', {}, React.createElement('tr', {}, ...headerCells)),
      React.createElement('tbody', {}, ...dataRows)
    );
  });

  // MUI Paper template
  templates.set('mui-paper', (element: ReactElement, options: any = {}) => {
    const { animation = 'wave', elevation = 1 } = options;
    const shadows = {
      0: 'none',
      1: '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
      2: '0px 3px 1px -2px rgba(0,0,0,0.2), 0px 2px 2px 0px rgba(0,0,0,0.14), 0px 1px 5px 0px rgba(0,0,0,0.12)',
      3: '0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)'
    };
    
    return React.createElement('div',
      { 
        style: { 
          padding: 16,
          borderRadius: 4,
          boxShadow: shadows[Math.min(elevation, 3)],
          backgroundColor: '#fff'
        } 
      },
      React.createElement(SkeletonBox, { animation, height: 100, style: { width: '100%' } })
    );
  });

  return templates;
};

// Helper to detect MUI components
export const isMUIComponent = (element: ReactElement): boolean => {
  const componentName = typeof element.type === 'function' ? element.type.name : '';
  const muiComponents = [
    'Card', 'CardContent', 'CardActions', 'CardHeader', 'CardMedia',
    'Avatar', 'AvatarGroup', 'List', 'ListItem', 'ListItemText', 'ListItemIcon',
    'Button', 'IconButton', 'Fab', 'TextField', 'Select', 'Typography',
    'Table', 'TableRow', 'TableCell', 'TableHead', 'TableBody',
    'Chip', 'Paper', 'Box', 'Container', 'Grid'
  ];
  
  return muiComponents.includes(componentName);
};
