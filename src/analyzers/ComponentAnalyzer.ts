import { ReactElement } from 'react';
import { detectNode } from '../engine/autoDetect';
import { AutoDetectResult } from '../types';

// Thin adapter around existing auto-detection; will be expanded later
export const analyzeComponent = (element: ReactElement): AutoDetectResult => {
  return detectNode(element);
};
