<template>
  <article class="card">
    <div class="card__image" :style="{ backgroundImage: `url(${imageSrc})` }">
      <button class="card__arrow-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </button>
      <div class="card__overlay">
        <h3 class="card__title">{{ title }}</h3>
      </div>
    </div>
    <div class="card__content">
      <p class="card__description">{{ description }}</p>
      <time class="card__date">{{ date }}</time>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  imageSrc?: string
  title?: string
  description?: string
  date?: string
}>()
</script>

<style scoped>
.card {
  width: 100%;
  max-width: 360px;
  height: 400px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-secondary);
  display: flex;
  flex-direction: column;
}

.card__image {
  width: 100%;
  height: 240px;
  background-size: cover;
  background-position: top center;
  background-repeat: no-repeat;
  position: relative;
}

.card__arrow-btn {
  position: absolute;
  top: var(--padding-m);
  right: var(--padding-m);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: var(--color-decoration);
  color: var(--color-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.card__arrow-btn:hover {
  background: var(--color-primary);
  color: var(--color-text);
}

.card__arrow-btn svg {
  width: 20px;
  height: 20px;
}

.card__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--padding-s) var(--padding-l);
  margin: 12px 32px 0px 0px;
  font-size: var(--font-size-md);
}

.card__title {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: #ffffff;
  margin: 0;
  line-height: 1.2;
}

.card__content {
  flex: 1;
  padding: var(--padding-m) var(--padding-l);
  background: var(--color-secondary);
  display: flex;
  flex-direction: column;
  gap: var(--padding-xs);
}

.card__description {
  font-size: 14px;
  color: var(--color-text);
  font-weight: var(--font-weight-regular);
  margin: 12px 32px 0px 0px;
}

.card__date {
  font-size: var(--font-size-xs);
  color: var(--color-text);
  opacity: 0.5;
  margin-top: auto;
}

@media (max-width: 768px) {
  .card {
    width: 100%;
    height: 340px;
    max-width: 100%;
  }

  .card__image {
    height: 180px;
  }

  .card__overlay {
    padding: var(--padding-xs) var(--padding-m);
    margin: 8px 16px 0px 0px;
  }

  .card__content {
    padding: var(--padding-s) var(--padding-m);
  }

  .card__title {
    font-size: var(--font-size-sm);
  }

  .card__description {
    font-size: 10px;
    margin: 8px 16px 0px 0px;
  }

  .card__date {
    font-size: 10px;
  }

  .card__arrow-btn {
    top: var(--padding-s);
    right: var(--padding-s);
    width: 32px;
    height: 32px;
  }

  .card__arrow-btn svg {
    width: 16px;
    height: 16px;
  }
}
</style>