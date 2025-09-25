import React, { ReactElement, ReactNode } from 'react';
import { Rule } from '../types';
import { SkeletonBox } from '../components/SkeletonBox';

// Chakra UI component detection and skeleton rules
export const createChakraRules = (): Rule[] => [
  // Layout components
  {
    selector: 'Box',
    options: { template: 'chakra-box' }
  },
  {
    selector: 'Flex',
    options: { template: 'chakra-flex' }
  },
  {
    selector: 'Grid',
    options: { template: 'chakra-grid' }
  },
  {
    selector: 'Stack',
    options: { template: 'chakra-stack' }
  },
  {
    selector: 'VStack',
    options: { template: 'chakra-vstack' }
  },
  {
    selector: 'HStack',
    options: { template: 'chakra-hstack' }
  },
  
  // Typography
  {
    selector: 'Heading',
    options: { template: 'chakra-heading' }
  },
  {
    selector: 'Text',
    options: { template: 'chakra-text' }
  },
  
  // Form components
  {
    selector: 'Input',
    options: { width: '100%', height: 40, radius: 6 }
  },
  {
    selector: 'Textarea',
    options: { width: '100%', height: 80, radius: 6 }
  },
  {
    selector: 'Select',
    options: { width: '100%', height: 40, radius: 6 }
  },
  {
    selector: 'Checkbox',
    options: { width: 16, height: 16, radius: 3 }
  },
  {
    selector: 'Radio',
    options: { width: 16, height: 16, radius: '50%' }
  },
  
  // Button components
  {
    selector: 'Button',
    options: { template: 'chakra-button' }
  },
  {
    selector: 'IconButton',
    options: { width: 40, height: 40, radius: 6 }
  },
  
  // Data display
  {
    selector: 'Avatar',
    options: { template: 'avatar' }
  },
  {
    selector: 'AvatarGroup',
    options: { template: 'avatar-group' }
  },
  {
    selector: 'Badge',
    options: { width: 'auto', height: 20, radius: 12 }
  },
  {
    selector: 'Tag',
    options: { width: 'auto', height: 24, radius: 12 }
  },
  
  // Feedback
  {
    selector: 'Alert',
    options: { template: 'chakra-alert' }
  },
  {
    selector: 'Toast',
    options: { template: 'chakra-toast' }
  },
  
  // Navigation
  {
    selector: 'Breadcrumb',
    options: { template: 'chakra-breadcrumb' }
  },
  {
    selector: 'Tab',
    options: { width: 'auto', height: 40, radius: 6 }
  },
  
  // Overlay
  {
    selector: 'Modal',
    options: { template: 'chakra-modal' }
  },
  {
    selector: 'Popover',
    options: { template: 'chakra-popover' }
  }
];

// Chakra UI-specific skeleton templates
export const createChakraTemplates = (): Map<string, (element: ReactElement, options?: any) => ReactNode> => {
  const templates = new Map();

  // Chakra Box template
  templates.set('chakra-box', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    return React.createElement('div',
      { 
        style: { 
          padding: 16,
          borderRadius: 8,
          border: '1px solid #E2E8F0',
          backgroundColor: '#fff'
        } 
      },
      React.createElement(SkeletonBox, { animation, height: 80, style: { width: '100%' } })
    );
  });

  // Chakra Flex template
  templates.set('chakra-flex', (element: ReactElement, options:any = {}) => {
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

  // Chakra Grid template
  templates.set('chakra-grid', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', columns = 3, rows = 2 } = options;
    const items = Array.from({ length: columns * rows }, (_, i) =>
      React.createElement(SkeletonBox, { 
        key: i, 
        animation, 
        height: 80,
        radius: 8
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

  // Chakra Stack template
  templates.set('chakra-stack', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', itemCount = 3, direction = 'column' } = options;
    const items = Array.from({ length: itemCount }, (_, i) =>
      React.createElement(SkeletonBox, { 
        key: i, 
        animation, 
        height: direction === 'row' ? 60 : 40,
        width: direction === 'row' ? 120 : '100%',
        radius: 6
      })
    );
    
    return React.createElement('div',
      { 
        style: { 
          display: 'flex', 
          flexDirection: direction,
          gap: 16 
        } 
      },
      ...items
    );
  });

  // Chakra VStack template
  templates.set('chakra-vstack', (element: ReactElement, options:any = {}) => {
    return templates.get('chakra-stack')!(element, { ...options, direction: 'column' });
  });

  // Chakra HStack template
  templates.set('chakra-hstack', (element: ReactElement, options:any = {}) => {
    return templates.get('chakra-stack')!(element, { ...options, direction: 'row' });
  });

  // Chakra Heading template
  templates.set('chakra-heading', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', size = 'lg' } = options;
    const heights = {
      '4xl': 72, '3xl': 60, '2xl': 48, 'xl': 36, 'lg': 32, 'md': 28, 'sm': 24, 'xs': 20
    };
    const height = heights[size] || 32;
    
    return React.createElement(SkeletonBox, { 
      animation, 
      height, 
      style: { width: '70%', marginBottom: 16 },
      radius: 4
    });
  });

  // Chakra Text template
  templates.set('chakra-text', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', fontSize = 'md' } = options;
    const heights = {
      'xs': 12, 'sm': 14, 'md': 16, 'lg': 18, 'xl': 20, '2xl': 24
    };
    const height = heights[fontSize] || 16;
    
    return React.createElement(SkeletonBox, { 
      animation, 
      height, 
      style: { width: '85%', marginBottom: 8 },
      radius: 3
    });
  });

  // Chakra Button template
  templates.set('chakra-button', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', size = 'md', variant = 'solid' } = options;
    const heights = { xs: 24, sm: 32, md: 40, lg: 48 };
    const height = heights[size] || 40;
    
    return React.createElement(SkeletonBox, { 
      animation, 
      width: 'auto',
      height,
      radius: 6,
      style: { minWidth: 64, paddingLeft: 16, paddingRight: 16 }
    });
  });

  // Chakra Alert template
  templates.set('chakra-alert', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', status = 'info' } = options;
    const colors = {
      success: '#C6F6D5', error: '#FED7D7', warning: '#FEFCBF', info: '#BEE3F8'
    };
    
    return React.createElement('div',
      { 
        style: { 
          display: 'flex',
          alignItems: 'center',
          padding: 12,
          borderRadius: 6,
          backgroundColor: colors[status] || colors.info,
          gap: 12
        } 
      },
      React.createElement(SkeletonBox, { animation, width: 20, height: 20, radius: '50%' }),
      React.createElement('div', { style: { flex: 1 } },
        React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%' } })
      )
    );
  });

  // Chakra Modal template
  templates.set('chakra-modal', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave' } = options;
    
    return React.createElement('div',
      { 
        style: { 
          maxWidth: 400,
          padding: 24,
          borderRadius: 12,
          backgroundColor: '#fff',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
        } 
      },
      React.createElement(SkeletonBox, { animation, height: 24, style: { width: '60%', marginBottom: 16 } }),
      React.createElement(SkeletonBox, { animation, height: 16, style: { width: '100%', marginBottom: 8 } }),
      React.createElement(SkeletonBox, { animation, height: 16, style: { width: '80%', marginBottom: 24 } }),
      React.createElement('div',
        { style: { display: 'flex', gap: 12, justifyContent: 'flex-end' } },
        React.createElement(SkeletonBox, { animation, width: 80, height: 40, radius: 6 }),
        React.createElement(SkeletonBox, { animation, width: 80, height: 40, radius: 6 })
      )
    );
  });

  // Chakra Breadcrumb template
  templates.set('chakra-breadcrumb', (element: ReactElement, options:any = {}) => {
    const { animation = 'wave', itemCount = 3 } = options;
    const items = [];
    
    for (let i = 0; i < itemCount; i++) {
      items.push(
        React.createElement(SkeletonBox, { 
          key: `item-${i}`, 
          animation, 
          height: 16, 
          width: 60,
          radius: 3
        })
      );
      
      if (i < itemCount - 1) {
        items.push(
          React.createElement('span', 
            { key: `sep-${i}`, style: { margin: '0 8px', color: '#A0AEC0' } }, 
            '/'
          )
        );
      }
    }
    
    return React.createElement('div',
      { style: { display: 'flex', alignItems: 'center' } },
      ...items
    );
  });

  return templates;
};

// Helper to detect Chakra UI components
export const isChakraComponent = (element: ReactElement): boolean => {
  const componentName = typeof element.type === 'function' ? element.type.name : '';
  const chakraComponents = [
    'Box', 'Flex', 'Grid', 'Stack', 'VStack', 'HStack', 'Container',
    'Heading', 'Text', 'Input', 'Textarea', 'Select', 'Checkbox', 'Radio',
    'Button', 'IconButton', 'Avatar', 'AvatarGroup', 'Badge', 'Tag',
    'Alert', 'Toast', 'Breadcrumb', 'Tab', 'Modal', 'Popover'
  ];
  
  return chakraComponents.includes(componentName);
};
