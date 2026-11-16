<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const avatar =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%2322C55E"/><circle cx="40" cy="32" r="14" fill="white"/><rect x="18" y="50" width="44" height="22" rx="11" fill="white"/></svg>';
</script>

<template>
  <div class="example-stack">
    <UAvatar :src="avatar" size="lg" alt="Example avatar" />
    <UAvatar name="Wang" size="lg" />
    <UAvatar size="lg" alt="Custom content">
      <UAvatar name="In" size="sm" />
    </UAvatar>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
