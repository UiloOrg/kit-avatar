<script setup lang="ts">
import { ref } from 'vue';

import { UAvatar } from '@uilo/kit-avatar';

const avatarImage =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%2322C55E"/></svg>';
const src = ref('/broken.png');

const switchImage = (): void => {
  src.value = avatarImage;
};
</script>

<template>
  <section id="coverage-avatar">
    <UAvatar :src="src" name="重试" alt="重试头像" status="online" />
    <button id="coverage-avatar-switch" type="button" @click="switchImage">切换头像图片</button>
  </section>
</template>
