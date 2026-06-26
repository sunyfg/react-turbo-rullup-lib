# @repo/ui

Shared React component library for the monorepo.

## Components

- **Button** — Primary, secondary, and outline variants with sm/md/lg sizes.
- **Card** — Simple card container with optional title.

## Usage

```tsx
import { Button, Card } from '@repo/ui';
import '@repo/ui/styles.css';

function Example() {
  return (
    <Card title="Hello">
      <Button variant="primary">Click me</Button>
    </Card>
  );
}
```

## Build

```bash
pnpm --filter @repo/ui build
```
