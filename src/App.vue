<template>
  <div id="app">
    <AppHeader :isDark="isDark" @toggle-theme="toggleTheme" />
    <RouterView />
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import { RouterView } from 'vue-router'

const isDark = ref(false)

function toggleTheme(dark: boolean) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark-theme', dark)
}
</script>

<style>
@import '@/assets/styles/main.scss';

#app {
  background: var(--bg-color);
  color: var(--color-text);
  min-height: 100vh;
}
</style>