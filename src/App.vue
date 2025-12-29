<script setup lang="ts">
import MainLayout from './layouts/MainLayout.vue';
import { useTheme } from '@/composables/useTheme.ts';
const { initTheme } = useTheme();
initTheme();

</script>

<template>
  <MainLayout />
</template>