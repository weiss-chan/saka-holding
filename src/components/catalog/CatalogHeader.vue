<template>
  <div class="catalog-header">
    <h1 class="catalog-header__title">
      Позаботьтесь о себе и своих близких, выбирайте качественные ткани
    </h1>
    <div class="catalog-header__actions">
      <button class="catalog-header__btn catalog-header__btn--filters">
        ФИЛЬТРЫ
      </button>
      <button class="catalog-header__btn catalog-header__btn--reset">
        СБРОСИТЬ ✕
      </button>
      <div class="catalog-header__sort">
        <span class="catalog-header__sort-label">СОРТИРОВКА:</span>
        <button class="catalog-header__sort-btn">По новизне ᐯ</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.catalog-header {
  background: var(--bg-color);
  color: var(--color-primary);
  padding: var(--padding-l) 0;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--padding-l);
}

.catalog-header__title {
  @include heading-1;
  margin: 0 0 var(--padding-m) 0;
}

.catalog-header__actions {
  display: flex;
  align-items: center;
  gap: var(--padding-s);
  flex-wrap: wrap;
}

.catalog-header__btn {
  background: none;
  border: 1px solid var(--color-border);
  padding: var(--padding-xs) var(--padding-m);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  color: var(--color-primary);
  transition: all 0.2s ease;
}

.catalog-header__btn--filters {
  background: var(--color-primary);
  color: var(--color-text);
  border-color: var(--color-primary);
}

.catalog-header__btn--filters:hover {
  opacity: 0.85;
}

.catalog-header__btn--reset:hover {
  background: var(--color-hover);
}

.catalog-header__sort {
  display: flex;
  align-items: center;
  gap: var(--padding-xs);
  font-size: var(--font-size-xs);
  margin-left: var(--padding-s);
}

.catalog-header__sort-label {
  opacity: 0.6;
}

.catalog-header__sort-btn {
  background: none;
  border: none;
  font-weight: var(--font-weight-bold);
  cursor: pointer;
  color: var(--color-primary);
  padding: 0;
}

.catalog-header__sort-btn:hover {
  opacity: 0.7;
}

@media (max-width: 768px) {
  .catalog-header__title {
    @include heading-2;
  }

  .catalog-header__actions {
    gap: var(--padding-xs);
  }

  .catalog-header__btn {
    font-size: 10px;
    padding: 4px 10px;
  }

  .catalog-header__sort {
    font-size: 10px;
    margin-left: 0;
  }
}
</style>