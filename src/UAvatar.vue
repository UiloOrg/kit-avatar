<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { computed, ref, watch } from 'vue';

import type { Props, Slots } from './avatar.types';

const props = withDefaults(defineProps<Props>(), {
  src: '',
  alt: '',
  name: '',
  shape: 'circle',
  fit: 'cover',
  status: undefined,
});
defineSlots<Slots>();

const SIZE = { sm: 32, md: 40, lg: 56 } as const;
const size = useComponentSize(props as unknown as { size?: string }, ['sm', 'md', 'lg']);

const failed = ref(false);
watch(
  () => props.src,
  () => {
    failed.value = false;
  },
);

const dimension = computed(() => (typeof props.size === 'number' ? props.size : SIZE[size.value]));
const showImage = computed(() => Boolean(props.src) && !failed.value);
const hasAlt = computed(() => props.alt.trim().length > 0);
const fallbackText = computed(() => {
  const name = props.name.trim();
  if (!name) return '';
  return name.length <= 2 ? name : name.slice(-2);
});
const sizeClass = computed(
  () => `u-avatar--${typeof props.size === 'number' ? 'custom' : size.value}`,
);
const rootAttrs = computed<Record<string, string | boolean>>(() => {
  const attrs: Record<string, string | boolean> = {};
  if (hasAlt.value) {
    attrs.role = 'img';
    attrs['aria-label'] = props.alt;
  } else {
    attrs['aria-hidden'] = true;
  }
  return attrs;
});
const rootStyle = computed(() => ({
  width: `${dimension.value}px`,
  height: `${dimension.value}px`,
}));
</script>

<template>
  <span
    class="u-avatar"
    :class="[`u-avatar--${shape}`, sizeClass]"
    :style="rootStyle"
    v-bind="rootAttrs"
  >
    <img
      v-if="showImage"
      class="u-avatar__image"
      :src="src"
      :alt="alt"
      :style="{ objectFit: fit }"
      @error="failed = true"
    />
    <slot v-else name="fallback">
      <span v-if="fallbackText" class="u-avatar__text">{{ fallbackText }}</span>
      <slot />
    </slot>
    <span
      v-if="status"
      class="u-avatar__status"
      :class="`u-avatar__status--${status}`"
      aria-hidden="true"
    />
    <slot name="status" />
  </span>
</template>

<style scoped>
.u-avatar {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  overflow: visible;
  background: var(--uilo-color-brand-600);
  color: var(--uilo-color-white);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  line-height: var(--uilo-line-height-none);
  user-select: none;
}

.u-avatar--circle {
  border-radius: var(--uilo-radius-full);
}

.u-avatar--square {
  border-radius: var(--uilo-radius-md);
}

.u-avatar__image {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.u-avatar__text {
  pointer-events: none;
}

.u-avatar__status {
  position: absolute;
  right: 0;
  bottom: 0;
  width: calc(var(--uilo-space-2) + var(--uilo-space-1) / 2);
  height: calc(var(--uilo-space-2) + var(--uilo-space-1) / 2);
  border: calc(var(--uilo-space-1) / 2) solid var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-state-success);
}

.u-avatar__status--offline {
  background: var(--uilo-color-text-secondary);
}

.u-avatar__status--busy {
  background: var(--uilo-color-state-danger);
}
</style>
