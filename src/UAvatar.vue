<script lang="ts">
/**
 * 头像尺寸档位，对应 32 / 40 / 56px。
 * @en Avatar size, corresponding to 32 / 40 / 56px.
 */
export type AvatarSize = 'sm' | 'md' | 'lg';

/**
 * 头像形状。
 * @en Avatar shape.
 */
export type AvatarShape = 'circle' | 'square';

/**
 * 头像在线状态。
 * @en Avatar online status.
 */
export type AvatarStatus = 'online' | 'offline' | 'busy';

/**
 * 图片填充方式。
 * @en Image fit.
 */
export type AvatarFit = 'cover' | 'contain' | 'fill' | 'none';

/** 头像属性。 */
export interface Props {
  /**
   * 图片地址；加载失败时回退到文字或插槽。
   * @en Image source; falls back to text or slots when loading fails.
   */
  src?: string;
  /**
   * 响应式图片候选集。
   * @en Responsive image candidate set.
   */
  srcset?: string;
  /**
   * 响应式图片尺寸提示。
   * @en Responsive image sizes hint.
   */
  sizes?: string;
  /**
   * 是否允许拖拽图片。
   * @en Whether the image can be dragged.
   */
  draggable?: boolean;
  /**
   * 图片跨域策略。
   * @en Image cross-origin setting.
   */
  crossOrigin?: 'anonymous' | 'use-credentials' | '';
  /**
   * 图片加载优先级。
   * @en Image loading strategy.
   */
  loading?: 'eager' | 'lazy';
  /**
   * 图片替代文本；为空时整块按装饰性内容处理。
   * @en Alternative text; empty avatars are treated as decorative.
   */
  alt?: string;
  /**
   * 显示名称，用于无图时生成回退文字（取名称后两字）。
   * @en Display name used to derive fallback text (last two characters).
   */
  name?: string;
  /**
   * 尺寸档位或像素值；档位未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   * @en Size token or pixel value; falls back to the global config, then md.
   */
  size?: AvatarSize | number;
  /**
   * 形状。
   * @default 'circle'
   * @en Shape.
   */
  shape?: AvatarShape;
  /**
   * 图片填充方式。
   * @default 'cover'
   * @en Image fit.
   */
  fit?: AvatarFit;
  /**
   * 在线状态点；不传时不渲染。
   * @en Presence dot; omitted when not provided.
   */
  status?: AvatarStatus;
}

/** 头像事件。 */
export interface Emits {
  /** 图片加载失败时触发。 */
  error: [event: Event];
}

/** 头像插槽。 */
export interface Slots {
  /** 无图片时的自定义内容。 */
  default?: () => unknown;
  /** 图片失败或缺失时的回退内容。 */
  fallback?: () => unknown;
  /** 自定义状态点。 */
  status?: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { computed, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  src: '',
  srcset: '',
  sizes: '',
  alt: '',
  name: '',
  draggable: true,
  shape: 'circle',
  fit: 'cover',
  status: undefined,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UAvatar', rawProps);
defineSlots<Slots>();

const SIZE = { sm: 32, md: 40, lg: 56 } as const;
const resolvedSize = useComponentSize(
  props as unknown as { size?: string },
  ['sm', 'md', 'lg'],
  'UAvatar',
);

const failed = ref(false);
watch(
  () => props.src,
  () => {
    failed.value = false;
  },
);

const dimension = computed(() =>
  typeof props.size === 'number' ? props.size : SIZE[resolvedSize.value],
);
const showImage = computed(() => Boolean(props.src) && !failed.value);
const hasAlt = computed(() => props.alt.trim().length > 0);
const fallbackText = computed(() => {
  const name = props.name.trim();
  if (name) return name.length <= 2 ? name : name.slice(-2);
  if (!failed.value) return '';
  const alt = props.alt.trim();
  return alt ? Array.from(alt)[0] : '';
});
const sizeClass = computed(
  () => `u-avatar--${typeof props.size === 'number' ? 'custom' : resolvedSize.value}`,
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
  width: `calc(${dimension.value} * var(--uilo-unit))`,
  height: `calc(${dimension.value} * var(--uilo-unit))`,
}));

const handleError = (event: Event): void => {
  failed.value = true;
  emit('error', event);
};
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
      :srcset="srcset || undefined"
      :sizes="sizes || undefined"
      :draggable="draggable"
      :crossorigin="crossOrigin"
      :loading="loading"
      alt=""
      :style="{ objectFit: fit }"
      @error="handleError"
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
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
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
