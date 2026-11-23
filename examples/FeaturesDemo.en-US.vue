<script setup lang="ts">
import { UAvatar } from '@uilo/kit-avatar';

const image =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22%3E%3Crect width=%2240%22 height=%2240%22 fill=%22%234F7CFF%22/%3E%3Ccircle cx=%2220%22 cy=%2216%22 r=%227%22 fill=%22white%22/%3E%3Cpath d=%22M8 36c2-8 8-11 12-11s10 3 12 11%22 fill=%22white%22/%3E%3C/svg%3E';
</script>

<template>
  <UAvatar :src="image" alt="Sample avatar" name="Sample user" fit="contain" />
</template>
