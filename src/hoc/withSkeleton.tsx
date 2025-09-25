import React from 'react';
import { useSkeleton } from '../hooks/useSkeleton';

export function withSkeleton<P extends object>(Component: React.ComponentType<P>) {
  const Wrapped: React.FC<P & { loading?: boolean }> = ({ loading, ...props }) => {
    const content = <Component {...(props as P)} />;
    const result = useSkeleton(content, !!loading);
    return <>{result}</>;
  };
  Wrapped.displayName = `withSkeleton(${Component.displayName || Component.name || 'Component'})`;
  return Wrapped;
}
