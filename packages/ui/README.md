# @sunyfg/ui

Shared React component library for the monorepo.

## Components

- **Button** — Primary, secondary, and outline variants with sm/md/lg sizes.
- **Card** — Simple card container with optional title.

## Usage

```tsx
import { Button, Card } from '@sunyfg/ui';
import '@sunyfg/ui/styles.css';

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
pnpm --filter @sunyfg/ui build
```
