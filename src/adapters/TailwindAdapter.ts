import React, { ReactElement, ReactNode } from 'react';
import { Rule } from '../types';
import { SkeletonBox } from '../components/SkeletonBox';

// Tailwind CSS class-based detection and skeleton rules
export const createTailwindRules = (): Rule[] => [
  // Layout components
  {
    selector: '.card',
    options: { template: 'tailwind-card' }
  },
  {
    selector: '.flex',
    options: { template: 'tailwind-flex' }
  },
  {
    selector: '.grid',
    options: { template: 'tailwind-grid' }
  },
  {
    selector: '.container',
    options: { template: 'tailwind-container' }
  },
  
  // Form components
  {
    selector: '.btn',
    options: { template: 'tailwind-button' }
  },
  {
    selector: '.btn-primary',
    options: { template: 'tailwind-button-primary' }
  },
  {
    selector: '.btn-secondary',
    options: { template: 'tailwind-button-secondary' }
  },
  {
    selector: 'input[type="text"]',
    options: { width: '100%', height: 40, radius: 6 }
  },
  {
    selector: 'input[type="email"]',
    options: { width: '100%', height: 40, radius: 6 }
  },
  {
    selector: 'input[type="password"]',
    options: { width: '100%', height: 40, radius: 6 }
  },
  {
    selector: 'textarea',
    options: { width: '100%', height: 80, radius: 6 }
  },
  {
    selector: 'select',
    options: { width: '100%', height: 40, radius: 6 }
  },
  
  // Typography
  {
    selector: '.text-xs',
    options: { height: 12, width: '60%' }
  },
  {
    selector: '.text-sm',
    options: { height: 14, width: '70%' }
  },
  {
    selector: '.text-base',
    options: { height: 16, width: '80%' }
  },
  {
    selector: '.text-lg',
    options: { height: 18, width: '75%' }
  },
  {
    selector: '.text-xl',
    options: { height: 20, width: '70%' }
  },
  {
    selector: '.text-2xl',
    options: { height: 24, width: '65%' }
  },
  {
    selector: '.text-3xl',
    options: { height: 30, width: '60%' }
  },
  {
    selector: '.text-4xl',
    options: { height: 36, width: '55%' }
  },
  {
    selector: '.text-5xl',
    options: { height: 48, width: '50%' }
  },
  {
    selector: '.text-6xl',
    options: { height: 60, width: '45%' }
  },
  
  // Headings
  {
    selector: 'h1',
    options: { template: 'tailwind-heading-1' }
  },
  {
    selector: 'h2',
    options: { template: 'tailwind-heading-2' }
  },
  {
    selector: 'h3',
    options: { template: 'tailwind-heading-3' }
  },
  {
    selector: 'h4',
    options: { template: 'tailwind-heading-4' }
  },
  {
    selector: 'h5',
    options: { template: 'tailwind-heading-5' }
  },
  {
    selector: 'h6',
    options: { template: 'tailwind-heading-6' }
  },
  
  // Components
  {
    selector: '.avatar',
    options: { template: 'avatar' }
  },
  {
    selector: '.badge',
    options: { width: 'auto', height: 20, radius: 10 }
  },
  {
    selector: '.alert',
    options: { template: 'tailwind-alert' }
  },
  {
    selector: '.modal',
    options: { template: 'tailwind-modal' }
  },
  {
    selector: '.dropdown',
    options: { template: 'tailwind-dropdown' }
  },
  {
    selector: '.navbar',
    options: { template: 'tailwind-navbar' }
  },
  {
    selector: '.breadcrumb',
    options: { template: 'tailwind-breadcrumb' }
  },
  {
    selector: '.pagination',
    options: { template: 'tailwind-pagination' }
  },
  {
    selector: '.table',
    options: { template: 'tailwind-table' }
  },
  {
    selector: '.list-group',
    options: { template: 'tailwind-list' }
  },
  
  // Utility classes
  {
    selector: '.rounded',
    options: { radius: 4 }
  },
  {
    selector: '.rounded-md',
    options: { radius: 6 }
  },
  {
    selector: '.rounded-lg',
    options: { radius: 8 }
  },
  {
    selector: '.rounded-xl',
    options: { radius: 12 }
  },
  {
    selector: '.rounded-full',
    options: { radius: '50%' }
  },
  
  // Shadow elements (treated as elevated containers)
  {
    selector: '.shadow',
    options: { shape: 'rounded', radius: 4 }
  },
  {
    selector: '.shadow-md',
    options: { shape: 'rounded', radius: 6 }
  },
  {
    selector: '.shadow-lg',
    options: { shape: 'rounded', radius: 8 }
  }
];

// Tailwind CSS-specific skeleton templates
export const createTailwindTemplates = (): Map<string, (element: ReactElement, options?: any) => ReactNode> => {
  const templates = new Map();

  // Tailwind Card template
  templates.set('tailwind-card', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement('div',
      { 
        style: { 
          padding: 24,
          borderRadius: 8,
          backgroundColor: '#fff',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          border: '1px solid #e5e7eb'
        } 
      },
      React.createElement(SkeletonBox, { animation, height: 20, style: { width: '60%', marginBottom: 16 } }),
      React.createElement(SkeletonBox, { animation, height: 120, style: { marginBottom: 16, borderRadius: 6 } }),
      React.createElement(SkeletonBox, { animation, height: 16, style: { width: '100%', marginBottom: 8 } }),
      React.createElement(SkeletonBox, { animation, height: 16, style: { width: '85%', marginBottom: 16 } }),
      React.createElement('div',
        { style: { display: 'flex', gap: 12 } },
        React.createElement(SkeletonBox, { animation, width: 80, height: 36, radius: 6 }),
        React.createElement(SkeletonBox, { animation, width: 80, height: 36, radius: 6 })
      )
    );
  });

  // Tailwind Flex template
  templates.set('tailwind-flex', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', itemCount = 3 } = options;
    const items = Array.from({ length: itemCount }, (_, i) =>
      React.createElement(SkeletonBox, { 
        key: i, 
        animation, 
        height: 60, 
        style: { flex: 1, marginRight: i < itemCount - 1 ? 16 : 0 } 
      })
    );
    
    return React.createElement('div',
      { style: { display: 'flex', alignItems: 'center', gap: 16 } },
      ...items
    );
  });

  // Tailwind Grid template
  templates.set('tailwind-grid', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', columns = 3, rows = 2 } = options;
    const items = Array.from({ length: columns * rows }, (_, i) =>
      React.createElement(SkeletonBox, { 
        key: i, 
        animation, 
        height: 80,
        radius: 6
      })
    );
    
    return React.createElement('div',
      { 
        style: { 
          display: 'grid', 
          gridTemplateColumns: `repeat(${columns}, 1fr)`, 
          gap: 16 
        } 
      },
      ...items
    );
  });

  // Tailwind Button templates
  templates.set('tailwind-button', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      width: 'auto',
      height: 40,
      radius: 6,
      style: { 
        minWidth: 80, 
        paddingLeft: 16, 
        paddingRight: 16,
        backgroundColor: '#f3f4f6'
      }
    });
  });

  templates.set('tailwind-button-primary', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      width: 'auto',
      height: 40,
      radius: 6,
      style: { 
        minWidth: 80, 
        paddingLeft: 16, 
        paddingRight: 16,
        backgroundColor: '#3b82f6'
      }
    });
  });

  templates.set('tailwind-button-secondary', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      width: 'auto',
      height: 40,
      radius: 6,
      style: { 
        minWidth: 80, 
        paddingLeft: 16, 
        paddingRight: 16,
        backgroundColor: '#6b7280'
      }
    });
  });

  // Tailwind Heading templates
  templates.set('tailwind-heading-1', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      height: 60, 
      style: { width: '70%', marginBottom: 24 },
      radius: 4
    });
  });

  templates.set('tailwind-heading-2', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      height: 48, 
      style: { width: '75%', marginBottom: 20 },
      radius: 4
    });
  });

  templates.set('tailwind-heading-3', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      height: 36, 
      style: { width: '80%', marginBottom: 16 },
      radius: 4
    });
  });

  templates.set('tailwind-heading-4', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      height: 28, 
      style: { width: '85%', marginBottom: 12 },
      radius: 4
    });
  });

  templates.set('tailwind-heading-5', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      height: 24, 
      style: { width: '90%', marginBottom: 10 },
      radius: 4
    });
  });

  templates.set('tailwind-heading-6', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement(SkeletonBox, { 
      animation, 
      height: 20, 
      style: { width: '95%', marginBottom: 8 },
      radius: 4
    });
  });

  // Tailwind Alert template
  templates.set('tailwind-alert', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', type = 'info' } = options;
    const colors = {
      success: '#d1fae5', error: '#fee2e2', warning: '#fef3c7', info: '#dbeafe'
    };
    const borderColors = {
      success: '#10b981', error: '#ef4444', warning: '#f59e0b', info: '#3b82f6'
    };
    
    return React.createElement('div',
      { 
        style: { 
          display: 'flex',
          alignItems: 'center',
          padding: 16,
          borderRadius: 8,
          backgroundColor: colors[type] || colors.info,
          borderLeft: `4px solid ${borderColors[type] || borderColors.info}`,
          gap: 12
        } 
      },
      React.createElement(SkeletonBox, { animation, width: 20, height: 20, radius: '50%' }),
      React.createElement('div', { style: { flex: 1 } },
        React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%' } })
      )
    );
  });

  // Tailwind Table template
  templates.set('tailwind-table', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', rows = 5, columns = 4 } = options;
    
    // Header row
    const headerCells = Array.from({ length: columns }, (_, i) =>
      React.createElement('th',
        { 
          key: i, 
          style: { 
            padding: '12px 16px', 
            textAlign: 'left', 
            backgroundColor: '#f9fafb',
            borderBottom: '1px solid #e5e7eb',
            fontWeight: 600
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
              padding: '12px 16px', 
              borderBottom: rowIndex === rows - 1 ? 'none' : '1px solid #e5e7eb' 
            } 
          },
          React.createElement(SkeletonBox, { animation, height: 14, style: { width: '75%' } })
        )
      );
      
      return React.createElement('tr', { key: rowIndex }, ...cells);
    });
    
    return React.createElement('div',
      { style: { border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' } },
      React.createElement('table',
        { style: { width: '100%', borderCollapse: 'collapse' } },
        React.createElement('thead', {}, React.createElement('tr', {}, ...headerCells)),
        React.createElement('tbody', {}, ...dataRows)
      )
    );
  });

  // Tailwind Navbar template
  templates.set('tailwind-navbar', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', itemCount = 5 } = options;
    const items = Array.from({ length: itemCount }, (_, i) =>
      React.createElement(SkeletonBox, { 
        key: i, 
        animation, 
        height: 16, 
        width: 80,
        radius: 4
      })
    );
    
    return React.createElement('div',
      { 
        style: { 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          backgroundColor: '#fff',
          borderBottom: '1px solid #e5e7eb',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
        } 
      },
      React.createElement(SkeletonBox, { animation, height: 24, width: 120, radius: 4 }),
      React.createElement('div', { style: { display: 'flex', gap: 24 } }, ...items)
    );
  });

  // Tailwind List template
  templates.set('tailwind-list', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', itemCount = 4 } = options;
    const items = Array.from({ length: itemCount }, (_, i) =>
      React.createElement('div',
        { 
          key: i, 
          style: { 
            padding: '12px 16px', 
            borderBottom: i === itemCount - 1 ? 'none' : '1px solid #e5e7eb',
            display: 'flex',
            alignItems: 'center',
            gap: 12
          } 
        },
        React.createElement(SkeletonBox, { animation, width: 32, height: 32, radius: '50%' }),
        React.createElement('div',
          { style: { flex: 1 } },
          React.createElement(SkeletonBox, { animation, height: 16, style: { width: '60%', marginBottom: 4 } }),
          React.createElement(SkeletonBox, { animation, height: 14, style: { width: '40%' } })
        )
      )
    );
    
    return React.createElement('div',
      { style: { border: '1px solid #e5e7eb', borderRadius: 8, backgroundColor: '#fff' } },
      ...items
    );
  });

  return templates;
};

// Helper to detect Tailwind CSS classes
export const hasTailwindClasses = (element: HTMLElement): boolean => {
  const classList = Array.from(element.classList);
  const tailwindClasses = [
    // Layout
    'flex', 'grid', 'container', 'card',
    // Typography
    'text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl',
    // Components
    'btn', 'btn-primary', 'btn-secondary', 'avatar', 'badge', 'alert', 'modal', 'dropdown', 'navbar', 'breadcrumb', 'pagination', 'table', 'list-group',
    // Utilities
    'rounded', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-full',
    'shadow', 'shadow-md', 'shadow-lg',
    // Common Tailwind prefixes
    'bg-', 'text-', 'border-', 'p-', 'm-', 'w-', 'h-', 'max-', 'min-'
  ];
  
  return classList.some(className => 
    tailwindClasses.includes(className) || 
    tailwindClasses.some(prefix => className.startsWith(prefix))
  );
};

// Helper to get Tailwind class-based rules for an element
export const getTailwindRulesForElement = (element: HTMLElement): Rule[] => {
  const rules: Rule[] = [];
  const classList = Array.from(element.classList);
  
  // Check for specific component classes
  if (classList.includes('card')) {
    rules.push({ selector: '.card', options: { template: 'tailwind-card' } });
  }
  if (classList.includes('btn')) {
    if (classList.includes('btn-primary')) {
      rules.push({ selector: '.btn-primary', options: { template: 'tailwind-button-primary' } });
    } else if (classList.includes('btn-secondary')) {
      rules.push({ selector: '.btn-secondary', options: { template: 'tailwind-button-secondary' } });
    } else {
      rules.push({ selector: '.btn', options: { template: 'tailwind-button' } });
    }
  }
  if (classList.includes('alert')) {
    rules.push({ selector: '.alert', options: { template: 'tailwind-alert' } });
  }
  if (classList.includes('table')) {
    rules.push({ selector: '.table', options: { template: 'tailwind-table' } });
  }
  if (classList.includes('navbar')) {
    rules.push({ selector: '.navbar', options: { template: 'tailwind-navbar' } });
  }
  
  // Check for typography classes
  const textSizes = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl'];
  textSizes.forEach(size => {
    if (classList.includes(size)) {
      const heights = {
        'text-xs': 12, 'text-sm': 14, 'text-base': 16, 'text-lg': 18, 'text-xl': 20,
        'text-2xl': 24, 'text-3xl': 30, 'text-4xl': 36, 'text-5xl': 48, 'text-6xl': 60
      };
      rules.push({ 
        selector: `.${size}`, 
        options: { height: heights[size], width: '80%' } 
      });
    }
  });
  
  return rules;
};
