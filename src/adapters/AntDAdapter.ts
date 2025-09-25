import React, { ReactElement, ReactNode } from 'react';
import { Rule } from '../types';
import { SkeletonBox } from '../components/SkeletonBox';

// Ant Design component detection and skeleton rules
export const createAntDRules = (): Rule[] => [
  // Layout components
  {
    selector: 'Card',
    options: { template: 'antd-card' }
  },
  {
    selector: 'Row',
    options: { template: 'antd-row' }
  },
  {
    selector: 'Col',
    options: { template: 'antd-col' }
  },
  
  // Navigation
  {
    selector: 'Menu',
    options: { template: 'antd-menu' }
  },
  {
    selector: 'Breadcrumb',
    options: { template: 'antd-breadcrumb' }
  },
  {
    selector: 'Steps',
    options: { template: 'antd-steps' }
  },
  
  // Data Entry
  {
    selector: 'Input',
    options: { width: '100%', height: 32, radius: 6 }
  },
  {
    selector: 'TextArea',
    options: { width: '100%', height: 80, radius: 6 }
  },
  {
    selector: 'Select',
    options: { width: '100%', height: 32, radius: 6 }
  },
  {
    selector: 'DatePicker',
    options: { width: '100%', height: 32, radius: 6 }
  },
  {
    selector: 'TimePicker',
    options: { width: '100%', height: 32, radius: 6 }
  },
  {
    selector: 'Checkbox',
    options: { width: 16, height: 16, radius: 2 }
  },
  {
    selector: 'Radio',
    options: { width: 16, height: 16, radius: '50%' }
  },
  {
    selector: 'Switch',
    options: { width: 44, height: 22, radius: 11 }
  },
  
  // Data Display
  {
    selector: 'Table',
    options: { template: 'antd-table' }
  },
  {
    selector: 'List',
    options: { template: 'antd-list' }
  },
  {
    selector: 'Avatar',
    options: { template: 'avatar' }
  },
  {
    selector: 'Badge',
    options: { width: 'auto', height: 20, radius: 10 }
  },
  {
    selector: 'Tag',
    options: { width: 'auto', height: 22, radius: 4 }
  },
  {
    selector: 'Tooltip',
    options: { template: 'antd-tooltip' }
  },
  {
    selector: 'Popover',
    options: { template: 'antd-popover' }
  },
  {
    selector: 'Descriptions',
    options: { template: 'antd-descriptions' }
  },
  
  // Feedback
  {
    selector: 'Alert',
    options: { template: 'antd-alert' }
  },
  {
    selector: 'Message',
    options: { template: 'antd-message' }
  },
  {
    selector: 'Notification',
    options: { template: 'antd-notification' }
  },
  {
    selector: 'Progress',
    options: { template: 'antd-progress' }
  },
  {
    selector: 'Spin',
    options: { width: 32, height: 32, radius: '50%' }
  },
  
  // General
  {
    selector: 'Button',
    options: { template: 'antd-button' }
  },
  {
    selector: 'Typography',
    options: { template: 'antd-typography' }
  },
  {
    selector: 'Divider',
    options: { width: '100%', height: 1, radius: 0 }
  }
];

// Ant Design-specific skeleton templates
export const createAntDTemplates = (): Map<string, (element: ReactElement, options?: any) => ReactNode> => {
  const templates = new Map();

  // Ant Design Card template
  templates.set('antd-card', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', hasActions = true } = options;
    return React.createElement('div',
      { 
        style: { 
          padding: 24,
          borderRadius: 8,
          border: '1px solid #d9d9d9',
          backgroundColor: '#fff',
          boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px 0 rgba(0, 0, 0, 0.02)'
        } 
      },
      React.createElement(SkeletonBox, { animation, height: 20, style: { width: '40%', marginBottom: 16 } }),
      React.createElement(SkeletonBox, { animation, height: 120, style: { marginBottom: 16, borderRadius: 6 } }),
      React.createElement(SkeletonBox, { animation, height: 16, style: { width: '100%', marginBottom: 8 } }),
      React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%', marginBottom: hasActions ? 16 : 0 } }),
      hasActions && React.createElement('div',
        { style: { display: 'flex', gap: 8, paddingTop: 16, borderTop: '1px solid #f0f0f0' } },
        React.createElement(SkeletonBox, { animation, width: 64, height: 32, radius: 6 }),
        React.createElement(SkeletonBox, { animation, width: 64, height: 32, radius: 6 })
      )
    );
  });

  // Ant Design Table template
  templates.set('antd-table', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', rows = 5, columns = 4 } = options;
    
    // Header row
    const headerCells = Array.from({ length: columns }, (_, i) =>
      React.createElement('th',
        { 
          key: i, 
          style: { 
            padding: '16px', 
            textAlign: 'left', 
            backgroundColor: '#fafafa',
            borderBottom: '1px solid #f0f0f0',
            fontWeight: 500
          } 
        },
        React.createElement(SkeletonBox, { animation, height: 16, style: { width: '70%' } })
      )
    );
    
    // Data rows
    const dataRows = Array.from({ length: rows }, (_, rowIndex) => {
      const cells = Array.from({ length: columns }, (_, colIndex) =>
        React.createElement('td',
          { 
            key: colIndex, 
            style: { 
              padding: '16px', 
              borderBottom: rowIndex === rows - 1 ? 'none' : '1px solid #f0f0f0' 
            } 
          },
          React.createElement(SkeletonBox, { animation, height: 14, style: { width: '80%' } })
        )
      );
      
      return React.createElement('tr', { key: rowIndex }, ...cells);
    });
    
    return React.createElement('div',
      { style: { border: '1px solid #f0f0f0', borderRadius: 8, overflow: 'hidden' } },
      React.createElement('table',
        { style: { width: '100%', borderCollapse: 'collapse' } },
        React.createElement('thead', {}, React.createElement('tr', {}, ...headerCells)),
        React.createElement('tbody', {}, ...dataRows)
      )
    );
  });

  // Ant Design List template
  templates.set('antd-list', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', itemCount = 4, hasAvatar = true, hasActions = true } = options;
    const items = Array.from({ length: itemCount }, (_, i) =>
      React.createElement('div',
        { 
          key: i, 
          style: { 
            padding: '12px 0', 
            borderBottom: i === itemCount - 1 ? 'none' : '1px solid #f0f0f0',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 16
          } 
        },
        hasAvatar && React.createElement(SkeletonBox, { animation, width: 40, height: 40, radius: '50%' }),
        React.createElement('div',
          { style: { flex: 1 } },
          React.createElement(SkeletonBox, { animation, height: 16, style: { width: '60%', marginBottom: 8 } }),
          React.createElement(SkeletonBox, { animation, height: 14, style: { width: '90%', marginBottom: 4 } }),
          React.createElement(SkeletonBox, { animation, height: 14, style: { width: '70%' } })
        ),
        hasActions && React.createElement('div',
          { style: { display: 'flex', gap: 8 } },
          React.createElement(SkeletonBox, { animation, width: 32, height: 32, radius: 4 }),
          React.createElement(SkeletonBox, { animation, width: 32, height: 32, radius: 4 })
        )
      )
    );
    
    return React.createElement('div',
      { style: { border: '1px solid #f0f0f0', borderRadius: 8, padding: '0 24px' } },
      ...items
    );
  });

  // Ant Design Button template
  templates.set('antd-button', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', size = 'middle', type = 'default' } = options;
    const heights = { large: 40, middle: 32, small: 24 };
    const height = heights[size] || 32;
    
    return React.createElement(SkeletonBox, { 
      animation, 
      width: 'auto',
      height,
      radius: 6,
      style: { minWidth: 64, paddingLeft: 15, paddingRight: 15 }
    });
  });

  // Ant Design Typography template
  templates.set('antd-typography', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', level = 1, type = 'title' } = options;
    
    if (type === 'title') {
      const heights = { 1: 38, 2: 30, 3: 24, 4: 20, 5: 16 };
      const height = heights[level] || 24;
      return React.createElement(SkeletonBox, { 
        animation, 
        height, 
        style: { width: '60%', marginBottom: 16 },
        radius: 4
      });
    }
    
    if (type === 'paragraph') {
      return React.createElement('div', {},
        React.createElement(SkeletonBox, { animation, height: 16, style: { width: '100%', marginBottom: 8 } }),
        React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%' } })
      );
    }
    
    return React.createElement(SkeletonBox, { 
      animation, 
      height: 16, 
      style: { width: '70%' },
      radius: 3
    });
  });

  // Ant Design Alert template
  templates.set('antd-alert', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', type = 'info', showIcon = true } = options;
    const colors = {
      success: '#f6ffed', info: '#e6f7ff', warning: '#fffbe6', error: '#fff2f0'
    };
    const borderColors = {
      success: '#b7eb8f', info: '#91d5ff', warning: '#ffe58f', error: '#ffccc7'
    };
    
    return React.createElement('div',
      { 
        style: { 
          display: 'flex',
          alignItems: 'flex-start',
          padding: '8px 15px',
          borderRadius: 6,
          backgroundColor: colors[type] || colors.info,
          border: `1px solid ${borderColors[type] || borderColors.info}`,
          gap: 8
        } 
      },
      showIcon && React.createElement(SkeletonBox, { animation, width: 16, height: 16, radius: 2 }),
      React.createElement('div', { style: { flex: 1 } },
        React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%' } })
      )
    );
  });

  // Ant Design Menu template
  templates.set('antd-menu', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', itemCount = 5, mode = 'vertical' } = options;
    const items = Array.from({ length: itemCount }, (_, i) =>
      React.createElement('div',
        { 
          key: i, 
          style: { 
            padding: '5px 24px',
            height: 40,
            display: 'flex',
            alignItems: 'center',
            borderBottom: mode === 'horizontal' ? 'none' : '1px solid #f0f0f0'
          } 
        },
        React.createElement(SkeletonBox, { animation, width: 16, height: 16, radius: 2, style: { marginRight: 8 } }),
        React.createElement(SkeletonBox, { animation, height: 14, style: { width: '60%' } })
      )
    );
    
    return React.createElement('div',
      { 
        style: { 
          border: '1px solid #f0f0f0',
          borderRadius: mode === 'vertical' ? 8 : 0,
          backgroundColor: '#fff',
          display: mode === 'horizontal' ? 'flex' : 'block'
        } 
      },
      ...items
    );
  });

  // Ant Design Progress template
  templates.set('antd-progress', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', type = 'line', percent = 60 } = options;
    
    if (type === 'circle') {
      return React.createElement('div',
        { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 } },
        React.createElement(SkeletonBox, { animation, width: 120, height: 120, radius: '50%' }),
        React.createElement(SkeletonBox, { animation, height: 16, width: 40 })
      )
    }
    
    return React.createElement('div',
      { style: { width: '100%' } },
      React.createElement('div',
        { 
          style: { 
            height: 8,
            backgroundColor: '#f5f5f5',
            borderRadius: 4,
            overflow: 'hidden'
          } 
        },
        React.createElement(SkeletonBox, { 
          animation, 
          height: 8, 
          style: { width: `${percent}%` },
          radius: 0
        })
      )
    );
  });

  return templates;
};

// Helper to detect Ant Design components
export const isAntDComponent = (element: ReactElement): boolean => {
  const componentName = typeof element.type === 'function' ? element.type.name : '';
  const antdComponents = [
    'Card', 'Row', 'Col', 'Menu', 'Breadcrumb', 'Steps',
    'Input', 'TextArea', 'Select', 'DatePicker', 'TimePicker', 'Checkbox', 'Radio', 'Switch',
    'Table', 'List', 'Avatar', 'Badge', 'Tag', 'Tooltip', 'Popover', 'Descriptions',
    'Alert', 'Message', 'Notification', 'Progress', 'Spin',
    'Button', 'Typography', 'Divider'
  ];
  
  return antdComponents.includes(componentName);
};
