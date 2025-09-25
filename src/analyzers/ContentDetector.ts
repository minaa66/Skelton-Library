import { ReactNode } from 'react';

// Placeholder for richer content detection (avatars, banners, etc.)
export type ContentKind = 'avatar' | 'banner' | 'text' | 'button' | 'image' | 'unknown';

export const detectContentKind = (_node: ReactNode): ContentKind => {
  return 'unknown';
};
