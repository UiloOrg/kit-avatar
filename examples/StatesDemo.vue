<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const avatar =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%2322C55E"/><circle cx="40" cy="32" r="14" fill="white"/><rect x="18" y="50" width="44" height="22" rx="11" fill="white"/></svg>';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">基础头像</h3>
      <UAvatar :src="avatar" size="lg" alt="示例头像" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">大尺寸</h3>
      <UAvatar name="王小明" size="lg" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义内容</h3>
      <UAvatar size="lg" alt="自定义内容">
        <UAvatar name="内" size="sm" />
      </UAvatar>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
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
