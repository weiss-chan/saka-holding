<template>
  <section class="app-promo">
    <div class="app-promo__inner">
      <ul class="app-promo__list">
        <li class="app-promo__item app-promo__item--highlight">
          <span class="app-promo__label app-promo__label--highlight">Акции</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric1.svg" alt="Кулинарная гладь" class="app-promo__icon" />
          <span class="app-promo__label">Кулинарная гладь</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric2.svg" alt="Футер" class="app-promo__icon" />
          <span class="app-promo__label">Футер</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric3.svg" alt="Кашкорс, рибана" class="app-promo__icon" />
          <span class="app-promo__label">Кашкорсе, рибана</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric4.svg" alt="Пик" class="app-promo__icon" />
          <span class="app-promo__label">Пике</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric5.svg" alt="Интерлок" class="app-promo__icon" />
          <span class="app-promo__label">Интерлок</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric6.svg" alt="Капитоний" class="app-promo__icon" />
          <span class="app-promo__label">Капитоний</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric7.svg" alt="Селиан" class="app-promo__icon" />
          <span class="app-promo__label">Селаник</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric8.svg" alt="Веллер" class="app-promo__icon" />
          <span class="app-promo__label">Велюр</span>
        </li>

        <li class="app-promo__item">
          <img src="@/assets/images/HeaderFabric9.svg" alt="Вискоза" class="app-promo__icon" />
          <span class="app-promo__label">Вискоза</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.app-promo {
  background: var(--color-secondary);
  color: var(--color-text);
  width: 100%;
  display: flex;
  justify-content: center;
}

.app-promo__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.app-promo__list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
  gap: var(--padding-xs);
}

.app-promo__item {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
  text-align: center;
  padding: var(--padding-xs) 0;
}

.app-promo__item--highlight {
  flex: 0 0 auto;
  padding: 0;
  margin-right: 32px;
  align-self: stretch;
}

.app-promo__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-regular);
  color: var(--color-text);
  opacity: 0.85;
  white-space: nowrap;
  transition: opacity 0.2s, color 0.3s;
}

.app-promo__label--highlight {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background: var(--color-decoration);
  color: var(--color-secondary);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
  padding: 8px 40px 8px 24px;
  clip-path: polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%);
  opacity: 1;
  white-space: nowrap;
  min-height: 44px;
}

.app-promo__item:hover .app-promo__label:not(.app-promo__label--highlight) {
  opacity: 1;
}

.app-promo__icon {
  height: 30px;
  width: auto;
  display: block;
  object-fit: contain;
}

@media (max-width: 1024px) {
  .app-promo {
    display: none !important;
  }
}

@media (max-width: 768px) {
  .app-promo {
    display: none !important;
  }
}
</style>