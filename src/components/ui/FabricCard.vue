<template>
  <div class="fabric-card">
    <div class="fabric-card__image-wrapper">
      <img :src="imageSrc" :alt="title" class="fabric-card__image" />
    </div>
    <div class="fabric-card__content">
      <h4 class="fabric-card__title">{{ title }}</h4>
      <div class="fabric-card__details">
        <span class="fabric-card__price">{{ price }} $</span>
        <span class="fabric-card__width">{{ width }} см</span>
      </div>
      <Button variant="decoration" size="sm" class="fabric-card__btn">
        Подробнее →
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/ui/Button.vue'

defineProps<{
  imageSrc: string
  title: string
  price: string
  width: string
}>()
</script>

<style scoped>
.fabric-card {
  width: 260px;
  background: var(--bg-color);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: 0 2px 8px var(--color-shadow);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.fabric-card__image-wrapper {
  width: 260px;
  height: 260px;
  overflow: hidden;
}

.fabric-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.fabric-card__content {
  padding: var(--padding-s) var(--padding-m);
  display: flex;
  flex-direction: column;
  gap: var(--padding-xs);
  background: var(--bg-color);
  flex: 1;
}

.fabric-card__title {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-primary);
  margin: 0;
}

.fabric-card__details {
  display: flex;
  align-items: center;
  gap: var(--padding-s);
}

.fabric-card__price {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.fabric-card__width {
  font-size: var(--font-size-xs);
  color: var(--color-primary);
  opacity: 0.6;
}

.fabric-card__btn {
  align-self: flex-start;
  margin-top: var(--padding-xs);
  padding: var(--padding-xs) var(--padding-s) !important;
  font-size: var(--font-size-xs) !important;
}

@media (max-width: 768px) {
  .fabric-card {
    width: 100%;
  }

  .fabric-card__image-wrapper {
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
  }

  .fabric-card__content {
    padding: var(--padding-xs) var(--padding-s);
  }

  .fabric-card__title {
    font-size: var(--font-size-xs);
  }

  .fabric-card__price {
    font-size: var(--font-size-sm);
  }

  .fabric-card__btn {
    font-size: 10px !important;
    padding: 2px var(--padding-xs) !important;
  }
}
</style>