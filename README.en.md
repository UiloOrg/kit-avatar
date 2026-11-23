# UAvatar Avatar

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Image avatar with text fallback, sizes, shapes and presence.

- Category：Basic
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-avatar
```

Import styles：

```ts
import '@uilo/kit-avatar/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const avatar =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%234F7CFF"/><circle cx="40" cy="32" r="14" fill="white"/><rect x="18" y="50" width="44" height="22" rx="11" fill="white"/></svg>';
</script>

<template>
  <div class="example-row">
    <UAvatar :src="avatar" :size="72" shape="circle" status="online" alt="Example avatar" />
    <UAvatar :src="avatar" size="lg" status="busy" alt="Example avatar" />
    <UAvatar name="Wang" size="md" />
    <UAvatar name="An" shape="square" status="offline" alt="An" />
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
```

## API

### Props

| Prop      | Type           | Default    | Description                                                      |
| --------- | -------------- | ---------- | ---------------------------------------------------------------- |
| `src?`    | `string`       | `—`        | Image source; falls back to text or slots when loading fails.    |
| `alt?`    | `string`       | `—`        | Alternative text; empty avatars are treated as decorative.       |
| `name?`   | `string`       | `—`        | Display name used to derive fallback text (last two characters). |
| `size?`   | `AvatarSize    | number`    | `'md'`                                                           | Size token or pixel value. |
| `shape?`  | `AvatarShape`  | `'circle'` | Shape.                                                           |
| `fit?`    | `AvatarFit`    | `'cover'`  | Image fit.                                                       |
| `status?` | `AvatarStatus` | `—`        | Presence dot; omitted when not provided.                         |

### Slots

| Slot       | Description                                           |
| ---------- | ----------------------------------------------------- |
| `default`  | Custom content when no image is shown.                |
| `fallback` | Fallback content when the image is missing or failed. |
| `status`   | Custom presence indicator.                            |

## Examples

- `BasicDemo.en-US.vue`: Sizes, shapes and presence
- `FeaturesDemo.en-US.vue`: Image fit
- `StatesDemo.en-US.vue`: Image, text fallback and custom slots
