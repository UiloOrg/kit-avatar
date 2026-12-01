<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const image =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E%3Crect width=%2240%22 height=%2240%22 fill=%22%234F7CFF%22/%3E%3Ccircle cx=%2220%22 cy=%2216%22 r=%227%22 fill=%22white%22/%3E%3Cpath d=%22M8 36c2-8 8-11 12-11s10 3 12 11%22 fill=%22white%22/%3E%3C/svg%3E';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Image fit</h3>
      <UAvatar :src="image" alt="Sample avatar" name="Sample user" fit="contain" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Load error fallback</h3>
      <UAvatar src="/broken.png" name="Sample user" alt="Sample user" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Alt initial fallback</h3>
      <UAvatar src="/broken.png" alt="Ada Lovelace" />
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
