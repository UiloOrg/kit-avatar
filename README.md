# UAvatar 头像

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

图片头像与文字回退，支持尺寸、形状与在线状态。

- 分类：基础
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-avatar
```

按需引入样式：

```ts
import '@uilo/kit-avatar/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const avatar =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%234F7CFF"/><circle cx="40" cy="32" r="14" fill="white"/><rect x="18" y="50" width="44" height="22" rx="11" fill="white"/></svg>';
</script>

<template>
  <div class="example-row">
    <UAvatar :src="avatar" :size="72" shape="circle" status="online" alt="示例头像" />
    <UAvatar :src="avatar" size="lg" status="busy" alt="示例头像" />
    <UAvatar name="王小明" size="md" />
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

### 属性

| 属性      | 类型           | 默认值     | 说明                                               |
| --------- | -------------- | ---------- | -------------------------------------------------- |
| `src?`    | `string`       | `—`        | 图片地址；加载失败时回退到文字或插槽。             |
| `alt?`    | `string`       | `—`        | 图片替代文本；为空时整块按装饰性内容处理。         |
| `name?`   | `string`       | `—`        | 显示名称，用于无图时生成回退文字（取名称后两字）。 |
| `size?`   | `AvatarSize    | number`    | `'md'`                                             | 尺寸档位或像素值。 |
| `shape?`  | `AvatarShape`  | `'circle'` | 形状。                                             |
| `fit?`    | `AvatarFit`    | `'cover'`  | 图片填充方式。                                     |
| `status?` | `AvatarStatus` | `—`        | 在线状态点；不传时不渲染。                         |

### 插槽

| 插槽       | 说明                         |
| ---------- | ---------------------------- |
| `default`  | 无图片时的自定义内容。       |
| `fallback` | 图片失败或缺失时的回退内容。 |
| `status`   | 自定义状态点。               |

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：FeaturesDemo
- `StatesDemo.vue`：状态
