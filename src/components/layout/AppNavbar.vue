<template>
  <nav class="app-navbar">
    <div class="app-navbar__inner">
      <ul class="app-navbar__list">
        <li><RouterLink to="/" class="app-navbar__link">Главная</RouterLink></li>
        <li class="app-navbar__item--dropdown">
          <RouterLink to="/catalog" class="app-navbar__link">Каталог ▼</RouterLink>
        </li>
        <li><a href="/about" class="app-navbar__link">О компании</a></li>
        <li><a href="/news" class="app-navbar__link">Новости</a></li>
        <li><a href="/delivery" class="app-navbar__link">Доставка и оплата</a></li>
        <li><a href="/contacts" class="app-navbar__link">Контакты</a></li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.app-navbar {
  background: var(--color-primary);
  color: var(--color-text);
  padding: var(--padding-m) 0;
  width: 100%;
  display: flex;
  justify-content: center;
}

.app-navbar__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.app-navbar__list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
}

.app-navbar__link {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-regular);
  color: var(--color-text);
  text-decoration: none;
  padding: var(--padding-xs) 0;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s, opacity 0.2s, color 0.3s;
  opacity: 0.9;
  white-space: nowrap;
  letter-spacing: 0.3px;
}

.app-navbar__link:hover {
  opacity: 1;
  border-bottom-color: var(--color-text);
}

.app-navbar__item--dropdown .app-navbar__link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

@media (max-width: 1024px) {
  .app-navbar {
    display: none !important;
  }
}

@media (max-width: 768px) {
  .app-navbar {
    display: none !important;
  }
}
</style>