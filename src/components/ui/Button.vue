<template>
  <button 
    :class="[
      'app-btn',
      `app-btn--${variant}`,
      `app-btn--${size}`,
      { 'app-btn--block': block }
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'decoration'
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
  disabled?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  block: false,
  disabled: false
})

defineEmits<{
  (e: 'click'): void
}>()
</script>

<style scoped>
.app-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: var(--radius-sm);
  font-family: var(--font-family);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  white-space: nowrap;
  gap: var(--padding-xs);
}

.app-btn--sm {
  font-size: var(--font-size-xs);
  padding: var(--padding-xs) var(--padding-m);
  min-height: 32px;
}

.app-btn--md {
  font-size: var(--font-size-sm);
  padding: var(--padding-s) var(--padding-l);
  min-height: 40px;
}

.app-btn--lg {
  font-size: var(--font-size-base);
  padding: var(--padding-m) var(--padding-xl);
  min-height: 48px;
}

.app-btn--block {
  width: 100%;
}

.app-btn--primary {
  background: var(--color-primary);
  color: var(--color-text);
}

.app-btn--primary:hover {
  opacity: 0.85;
}

.app-btn--secondary {
  background: var(--color-secondary);
  color: var(--color-text);
}

.app-btn--secondary:hover {
  opacity: 0.85;
}

.app-btn--ghost {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-text);
}

.app-btn--ghost:hover {
  background: var(--color-primary);
  color: var(--color-text);
  border-color: var(--color-primary);
}

.app-btn--decoration {
  background: var(--color-decoration);
  color: var(--color-primary);
}

.app-btn--decoration:hover {
  opacity: 0.85;
}

.app-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}
</style>