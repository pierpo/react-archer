---
id: troubleshooting
title: Troubleshooting
sidebar_position: 4
---

# Troubleshooting

## My arrows don't re-render correctly

Try using the `refreshScreen` instance method on your `ArcherContainer`. You can
access it through the [ref of the component](https://react.dev/learn/manipulating-the-dom-with-refs).

Call `refreshScreen` when the event you need is triggered (`onScroll`, etc.):

```tsx
import { useRef } from 'react';
import { ArcherContainer, ArcherContainerRef } from 'react-archer';

function App() {
  const archerRef = useRef<ArcherContainerRef>(null);

  return (
    <div onScroll={() => archerRef.current?.refreshScreen()}>
      <ArcherContainer ref={archerRef}>{/* ... */}</ArcherContainer>
    </div>
  );
}
```

## Cannot find module `react-archer/lib/...`

Since the type declarations are bundled into a single file, deep imports from
`react-archer/lib/...` no longer resolve. Import the types from the package root
instead:

| Before | After |
| - | - |
| `import { RelationType } from 'react-archer/lib/types'` | `import type { RelationType } from 'react-archer'` |
| `import { AnchorPositionType } from 'react-archer/lib/types'` | `import type { AnchorPositionType } from 'react-archer'` |
| `import { ArcherContainerHandle } from 'react-archer/lib/ArcherContainer/ArcherContainer.types'` | `import type { ArcherContainerRef } from 'react-archer'` |

`ArcherContainerHandle` is still exported from the root as a deprecated alias of
`ArcherContainerRef`. See [Types](./api/types.md#importing-the-types) for the full
list.
