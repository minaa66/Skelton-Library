import React, { useState, useEffect, useRef } from 'react';
import { ReactElement, ReactNode, isValidElement } from 'react';
import { detectNode } from '../engine/autoDetect';
import { analyzeLayout } from '../analyzers/LayoutAnalyzer';
import { RulesEngine } from '../engine/RulesEngine';

export interface DevToolsConfig {
  enabled: boolean;
  showBoundingBoxes: boolean;
  showElementInfo: boolean;
  showLayoutInfo: boolean;
  showRuleMatches: boolean;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

interface ElementInfo {
  element: ReactElement;
  boundingRect: DOMRect;
  detectionResult: any;
  layoutInfo: any;
  ruleMatch: any;
  path: string[];
}

interface DevToolsOverlayProps {
  children: ReactNode;
  config: DevToolsConfig;
  rulesEngine?: RulesEngine;
}

export const DevToolsOverlay: React.FC<DevToolsOverlayProps> = ({
  children,
  config,
  rulesEngine
}) => {
  const [selectedElement, setSelectedElement] = useState<ElementInfo | null>(null);
  const [hoveredElement, setHoveredElement] = useState<ElementInfo | null>(null);
  const [elementInfos, setElementInfos] = useState<ElementInfo[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!config.enabled) return;

    const analyzeElements = () => {
      if (!containerRef.current) return;

      const elements: ElementInfo[] = [];
      const walker = document.createTreeWalker(
        containerRef.current,
        NodeFilter.SHOW_ELEMENT,
        null
      );

      let node;

      while (node = walker.nextNode()) {
        const element = node as HTMLElement;
        const rect = element.getBoundingClientRect();
        
        if (rect.width > 0 && rect.height > 0) {
          // Try to find corresponding React element
          const reactElement = findReactElement(element);
          if (reactElement) {
            const detectionResult = detectNode(reactElement);
            const layoutInfo = analyzeLayout(reactElement);
            const ruleMatch = rulesEngine?.matchElement(reactElement);
            
            // Build proper hierarchical path
            const path = buildElementPath(element, containerRef.current);
            
            elements.push({
              element: reactElement,
              boundingRect: rect,
              detectionResult,
              layoutInfo,
              ruleMatch,
              path
            });
          }
        }
      }

      setElementInfos(elements);
    };

    analyzeElements();
    
    const resizeObserver = new ResizeObserver(analyzeElements);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [config.enabled, rulesEngine]);

  const buildElementPath = (element: HTMLElement, container: HTMLElement | null): string[] => {
    const path: string[] = [];
    let current: HTMLElement | null = element;
    
    while (current && current !== container && current !== document.body) {
      let pathSegment = current.tagName.toLowerCase();
      
      // Add class names if present
      if (current.className) {
        const classes = current.className.split(' ').filter(cls => cls.trim());
        if (classes.length > 0) {
          pathSegment += '.' + classes.join('.');
        }
      }
      
      // Add id if present
      if (current.id) {
        pathSegment += '#' + current.id;
      }
      
      // Add data attributes for better identification
      const dataAttrs = Array.from(current.attributes)
        .filter(attr => attr.name.startsWith('data-'))
        .map(attr => `[${attr.name}="${attr.value}"]`)
        .join('');
      
      if (dataAttrs) {
        pathSegment += dataAttrs;
      }
      
      path.unshift(pathSegment);
      current = current.parentElement;
    }
    
    return path;
  };

  const findReactElement = (domElement: HTMLElement): ReactElement | null => {
    // This is a simplified approach - in a real implementation,
    // you'd need to traverse the React fiber tree
    const reactKey = Object.keys(domElement).find(key => 
      key.startsWith('__reactInternalInstance') || key.startsWith('__reactFiber')
    );
    
    if (reactKey) {
      const fiber = (domElement as any)[reactKey];
      return fiber?.elementType ? React.createElement(fiber.elementType, fiber.memoizedProps) : null;
    }
    
    return null;
  };

  const handleElementClick = (event: React.MouseEvent) => {
    if (!config.enabled) return;

    event.preventDefault();
    event.stopPropagation();

    const target = event.target as HTMLElement;
    const elementInfo = elementInfos.find(info => {
      const rect = info.boundingRect;
      const x = event.clientX;
      const y = event.clientY;
      return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    });

    if (elementInfo) {
      setSelectedElement(elementInfo);
    }
  };

  const handleElementHover = (event: React.MouseEvent) => {
    if (!config.enabled || !config.showBoundingBoxes) return;

    const target = event.target as HTMLElement;
    const elementInfo = elementInfos.find(info => {
      const rect = info.boundingRect;
      const x = event.clientX;
      const y = event.clientY;
      return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    });

    setHoveredElement(elementInfo || null);
  };

  const renderBoundingBoxes = () => {
    if (!config.showBoundingBoxes) return null;

    return elementInfos.map((info, index) => (
      <div
        key={index}
        style={{
          position: 'fixed',
          left: info.boundingRect.left,
          top: info.boundingRect.top,
          width: info.boundingRect.width,
          height: info.boundingRect.height,
          border: hoveredElement === info ? '2px solid #ff6b6b' : '1px solid #4ecdc4',
          backgroundColor: hoveredElement === info ? 'rgba(255, 107, 107, 0.1)' : 'rgba(78, 205, 196, 0.05)',
          pointerEvents: 'none',
          zIndex: 9998,
          borderRadius: 2
        }}
      />
    ));
  };

  const renderElementTooltip = () => {
    if (!hoveredElement || !config.showElementInfo) return null;

    const { detectionResult, layoutInfo, ruleMatch } = hoveredElement;

    return (
      <div
        style={{
          position: 'fixed',
          left: hoveredElement.boundingRect.right + 10,
          top: hoveredElement.boundingRect.top,
          backgroundColor: '#2d3748',
          color: 'white',
          padding: '8px 12px',
          borderRadius: 6,
          fontSize: 12,
          fontFamily: 'monospace',
          zIndex: 9999,
          maxWidth: 300,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
        }}
      >
        <div><strong>Type:</strong> {detectionResult.type}</div>
        {layoutInfo.hasGrid && <div><strong>Layout:</strong> Grid</div>}
        {layoutInfo.hasFlex && <div><strong>Layout:</strong> Flex</div>}
        {ruleMatch && <div><strong>Rule:</strong> {ruleMatch.rule.selector}</div>}
        <div><strong>Size:</strong> {Math.round(hoveredElement.boundingRect.width)}×{Math.round(hoveredElement.boundingRect.height)}</div>
      </div>
    );
  };

  const renderDevPanel = () => {
    if (!selectedElement) return null;

    const { element, detectionResult, layoutInfo, ruleMatch, path } = selectedElement;
    const positionStyles = {
      'top-left': { top: 20, left: 20 },
      'top-right': { top: 20, right: 20 },
      'bottom-left': { bottom: 20, left: 20 },
      'bottom-right': { bottom: 20, right: 20 }
    };

    return (
      <div
        style={{
          position: 'fixed',
          ...positionStyles[config.position],
          backgroundColor: '#1a202c',
          color: 'white',
          padding: 16,
          borderRadius: 8,
          fontSize: 14,
          fontFamily: 'monospace',
          zIndex: 10000,
          minWidth: 300,
          maxWidth: 400,
          maxHeight: '80vh',
          overflow: 'auto',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ margin: 0, color: '#4ecdc4' }}>Element Inspector</h3>
          <button
            onClick={() => setSelectedElement(null)}
            style={{
              background: 'none',
              border: 'none',
              color: '#a0aec0',
              cursor: 'pointer',
              fontSize: 16
            }}
          >
            ×
          </button>
        </div>

        <div style={{ marginBottom: 12 }}>
          <strong style={{ color: '#ffd93d' }}>Path:</strong>
          <div style={{ color: '#a0aec0', fontSize: 12 }}>{path.join(' > ')}</div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <strong style={{ color: '#ffd93d' }}>Detection Result:</strong>
          <div style={{ marginLeft: 12, marginTop: 4 }}>
            <div><strong>Type:</strong> {detectionResult.type}</div>
            <div><strong>Confidence:</strong> {ruleMatch?.confidence || 'Auto-detected'}</div>
          </div>
        </div>

        {Object.keys(layoutInfo).length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <strong style={{ color: '#ffd93d' }}>Layout Info:</strong>
            <div style={{ marginLeft: 12, marginTop: 4 }}>
              {layoutInfo.hasGrid && <div>✓ Grid Layout</div>}
              {layoutInfo.hasFlex && <div>✓ Flex Layout</div>}
              {layoutInfo.isList && <div>✓ List Layout</div>}
              {layoutInfo.isTable && <div>✓ Table Layout</div>}
              {layoutInfo.gridColumns && <div><strong>Columns:</strong> {layoutInfo.gridColumns}</div>}
              {layoutInfo.flexDirection && <div><strong>Direction:</strong> {layoutInfo.flexDirection}</div>}
            </div>
          </div>
        )}

        {ruleMatch && (
          <div style={{ marginBottom: 12 }}>
            <strong style={{ color: '#ffd93d' }}>Rule Match:</strong>
            <div style={{ marginLeft: 12, marginTop: 4 }}>
              <div><strong>Selector:</strong> {ruleMatch.rule.selector}</div>
              <div><strong>Confidence:</strong> {ruleMatch.confidence}</div>
              {ruleMatch.rule.options?.template && (
                <div><strong>Template:</strong> {ruleMatch.rule.options.template}</div>
              )}
            </div>
          </div>
        )}

        <div>
          <strong style={{ color: '#ffd93d' }}>Element Props:</strong>
          <div style={{ marginLeft: 12, marginTop: 4, fontSize: 12 }}>
            {element.props && Object.keys(element.props).length > 0 ? (
              <pre style={{ 
                backgroundColor: '#2d3748', 
                padding: 8, 
                borderRadius: 4, 
                overflow: 'auto',
                maxHeight: 200
              }}>
                {JSON.stringify(element.props, (key, value) => {
                  // Skip React internal properties and circular references
                  if (key.startsWith('_') || key === 'children' || key === 'ref') {
                    return '[React Internal]';
                  }
                  // Handle functions
                  if (typeof value === 'function') {
                    return '[Function]';
                  }
                  // Handle React elements/nodes
                  if (value && typeof value === 'object' && (value.$$typeof || value._owner)) {
                    return '[React Element]';
                  }
                  return value;
                }, 2)}
              </pre>
            ) : (
              <div style={{ color: '#a0aec0' }}>No props</div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (!config.enabled) {
    return <>{children}</>;
  }

  return (
    <div
      ref={containerRef}
      onClick={handleElementClick}
      onMouseMove={handleElementHover}
      style={{ position: 'relative' }}
    >
      {children}
      
      <div ref={overlayRef} style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9997 }}>
        {renderBoundingBoxes()}
        {renderElementTooltip()}
      </div>
      
      {renderDevPanel()}
    </div>
  );
};

// Hook for managing DevTools state
export const useDevTools = (initialConfig?: Partial<DevToolsConfig>) => {
  const [config, setConfig] = useState<DevToolsConfig>({
    enabled: false,
    showBoundingBoxes: true,
    showElementInfo: true,
    showLayoutInfo: true,
    showRuleMatches: true,
    position: 'bottom-right',
    ...initialConfig
  });

  const toggleDevTools = () => {
    setConfig(prev => ({ ...prev, enabled: !prev.enabled }));
  };

  const updateConfig = (updates: Partial<DevToolsConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  // Add keyboard shortcut to toggle DevTools
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key === 'D') {
        event.preventDefault();
        toggleDevTools();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return {
    config,
    toggleDevTools,
    updateConfig
  };
};
