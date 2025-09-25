# @auto-skeleton/react

Intelligent auto-detection skeleton loading for React/Next.js. Zero-config, theme-aware, accessible by default.

## Quick Start

Install (peer deps: react, react-dom).

```bash
npm i @auto-skeleton/react
```

Wrap your app (optional, for global defaults):

```tsx
import { SkeletonProvider } from '@auto-skeleton/react';

export default function App({ children }) {
  return <SkeletonProvider>{children}</SkeletonProvider>;
}
```

Use the hook for zero-config skeletons:

```tsx
import { useSkeleton } from '@auto-skeleton/react';

function MyComponent() {
  const loading = true;
  return useSkeleton(
    <div>
      <h1>Title</h1>
      <img src="/image.jpg" width={300} height={180} />
      <p>Some description here</p>
    </div>,
    loading
  );
}
```

Or wrap a component with the HOC:

```tsx
import { withSkeleton } from '@auto-skeleton/react';

const MyCard = (props) => (
  <div className="card">
    <img src="/img.jpg" />
    <h3>Product</h3>
    <p>$19.99</p>
    <button>Add</button>
  </div>
);

export default withSkeleton(MyCard);
```

## Features

- Auto-detects text, image, button, list, and container elements
- Preserves layout for containers by skeletonizing children
- Theme-aware with light/dark via `prefers-color-scheme`
- Accessible: skeletons are `aria-hidden` with no focusable elements
- Small API: Provider + `useSkeleton` + `withSkeleton` + `SkeletonBox`

## Options

Use provider props or per-call options:

```tsx
<SkeletonProvider theme="system" animation="wave" strategy="preserve-layout" />

useSkeleton(content, loading, { animation: 'pulse' });
```

## Roadmap

- Rules engine for custom selectors and templates
- Advanced layout preservation (grid/flex capture)
- Adapters for MUI/Chakra/AntD
- DevTools overlay to inspect auto-detection

## License

MIT
