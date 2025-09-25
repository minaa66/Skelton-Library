import React from 'react';

// Applies CSS class that triggers wave animation defined in styles/animations.css
export const WaveAnimation: React.FC<React.PropsWithChildren> = ({ children }) => (
  <div className="ask-wave">{children}</div>
);
