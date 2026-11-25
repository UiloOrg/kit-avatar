# UAvatar Avatar

English | [简体中文](https://github.com/UiloOrg/kit-avatar/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Image avatar with text fallback, sizes, shapes and presence.

- Category：Basic
- Since：0.1.0
- Repository：[UiloOrg/kit-avatar](https://github.com/UiloOrg/kit-avatar)

## Install

```bash
pnpm add @uilo/kit-avatar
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
    <section class="demo-item">
      <h3 class="demo-item__title">Example avatar</h3>
      <UAvatar :src="avatar" :size="72" shape="circle" status="online" alt="Example avatar" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Example avatar 2</h3>
      <UAvatar :src="avatar" size="lg" status="busy" alt="Example avatar" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Medium size</h3>
      <UAvatar name="Wang" size="md" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Text avatar</h3>
      <UAvatar name="An" shape="square" status="offline" alt="An" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Sizes, shapes and presence
- `FeaturesDemo.en-US.vue`: Image fit
- `StatesDemo.en-US.vue`: Image, text fallback and custom slots

## API

### Props

| Prop      | Type                   | Default    | Description                                                          |
| --------- | ---------------------- | ---------- | -------------------------------------------------------------------- |
| `src?`    | `string`               | `—`        | Image source; falls back to text or slots when loading fails.        |
| `alt?`    | `string`               | `—`        | Alternative text; empty avatars are treated as decorative.           |
| `name?`   | `string`               | `—`        | Display name used to derive fallback text (last two characters).     |
| `size?`   | `AvatarSize \| number` | `'md'`     | Size token or pixel value; falls back to the global config, then md. |
| `shape?`  | `AvatarShape`          | `'circle'` | Shape.                                                               |
| `fit?`    | `AvatarFit`            | `'cover'`  | Image fit.                                                           |
| `status?` | `AvatarStatus`         | `—`        | Presence dot; omitted when not provided.                             |

### Slots

| Slot       | Payload | Description                                           |
| ---------- | ------- | ----------------------------------------------------- |
| `default`  | —       | Custom content when no image is shown.                |
| `fallback` | —       | Fallback content when the image is missing or failed. |
| `status`   | —       | Custom presence indicator.                            |

### Type definitions

#### `AvatarSize`

头像尺寸档位，对应 32 / 40 / 56px。

```ts
'sm' | 'md' | 'lg';
```

#### `AvatarShape`

头像形状。

```ts
'circle' | 'square';
```

#### `AvatarFit`

图片填充方式。

```ts
'cover' | 'contain' | 'fill' | 'none';
```

#### `AvatarStatus`

头像在线状态。

```ts
'online' | 'offline' | 'busy';
```
