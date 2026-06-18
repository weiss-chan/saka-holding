<template>
  <div class="catalog-page">
    <div class="catalog-page__inner">
      <div class="catalog-page__breadcrumbs">
        <RouterLink to="/" class="catalog-page__breadcrumb">ГЛАВНАЯ</RouterLink>
        <span class="catalog-page__breadcrumb-divider">/</span>
        <span class="catalog-page__breadcrumb catalog-page__breadcrumb--current">КАТАЛОГ</span>
      </div>

      <CatalogHeader />

      <div class="catalog-page__content">
        <aside class="catalog-page__filters">
          <CatalogFilters />
        </aside>
        <main class="catalog-page__grid">
          <CatalogGrid />
        </main>
      </div>

      <div class="catalog-page__latest">
        <AppLatest />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CatalogHeader from '@/components/catalog/CatalogHeader.vue'
import CatalogFilters from '@/components/catalog/CatalogFilters.vue'
import CatalogGrid from '@/components/catalog/CatalogGrid.vue'
import AppLatest from '@/components/layout/AppLatest.vue'
</script>

<style scoped>
.catalog-page {
  background: var(--bg-color);
  color: var(--color-text);
  padding: var(--padding-xl) 0;
  width: 100%;
  display: flex;
  justify-content: center;
}

.catalog-page__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.catalog-page__breadcrumbs {
  display: flex;
  align-items: center;
  gap: var(--padding-xs);
  font-size: var(--font-size-xs);
  margin-bottom: var(--padding-l);
}

.catalog-page__breadcrumb {
    margin-top: 3%;
  color: var(--color-primary);
  opacity: 0.5;
  text-decoration: none;
}

.catalog-page__breadcrumb:hover {
  opacity: 1;
}

.catalog-page__breadcrumb--current {
  opacity: 1;
  font-weight: var(--font-weight-bold);
}

.catalog-page__breadcrumb-divider {
  opacity: 0.3;
}

.catalog-page__content {
  display: flex;
  gap: var(--padding-xl);
  align-items: flex-start;
}

.catalog-page__filters {
  flex: 0 0 260px;
  min-width: 260px;
}

.catalog-page__grid {
  flex: 1;
  min-width: 0;
}

.catalog-page__latest {
  margin-top: var(--padding-xl);
}

@media (max-width: 1024px) {
  .catalog-page__content {
    flex-direction: column;
  }

  .catalog-page__filters {
    flex: 1 1 auto;
    min-width: 0;
    width: 100%;
  }
}
</style>