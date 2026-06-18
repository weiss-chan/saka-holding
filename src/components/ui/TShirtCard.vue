<template>
  <div class="tshirt-card">
    <img :src="imageSrc" :alt="label" class="tshirt-card__image" />
    <span class="tshirt-card__label">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  imageSrc: string
  label: string
}>()
</script>

<style scoped>
.tshirt-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--padding-xs);
  text-align: center;
}

.tshirt-card__image {
  width: 100%;
  max-width: 120px;
  height: auto;
  display: block;
}

.tshirt-card__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  color: var(--color-primary);
  opacity: 0.85;
  line-height: 1.2;
}
</style>