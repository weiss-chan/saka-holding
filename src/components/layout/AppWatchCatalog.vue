<template>
  <section class="app-about">
    <div class="app-about__inner">
      <div class="app-about__image-wrapper">
        <img src="@/assets/images/WatchCatalogPhoto.png" alt="О компании" class="app-about__image" />
      </div>
      <div class="app-about__content">
        <h2 class="app-about__title">
          Saka Tekstil – для тех, кто хочет быстро и комфортно получать текстильную продукцию высокого качества по адекватной стоимости
        </h2>
        <ul class="app-about__list">
          <li class="app-about__list-item">
            Предоставляем возможность закупки широкого ассортимента: футер, кулирка, джакарт, флис, рибана и многое другое...
          </li>
          <li class="app-about__list-item">
            Наша компания является надежным поставщиком и производителем турецкого трикотажного полотна по всему миру
          </li>
        </ul>
        <button class="app-about__btn" @click="openModal">
          Смотреть каталог   →
        </button>
      </div>
    </div>
    <AppPriceModal :isOpen="isModalOpen" @close="closeModal" />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppPriceModal from '@/components/ui/AppPriceModal.vue'

const isModalOpen = ref(false)

function openModal() {
  isModalOpen.value = true
}

function closeModal() {
  isModalOpen.value = false
}
</script>

<style scoped>
.app-about {
  background: var(--bg-color);
  color: var(--color-primary);
  padding: var(--padding-xl) 0;
  width: 100%;
  display: flex;
  justify-content: center;
}

.app-about__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
  display: flex;
  align-items: center;
  gap: var(--padding-xl);
}

.app-about__image-wrapper {
  flex: 1;
  display: flex;
  justify-content: flex-start;
}

.app-about__image {
  max-width: 100%;
  height: auto;
  display: block;
  border-radius: var(--radius-md);
}

.app-about__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--padding-m);
}

.app-about__title {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.app-about__list {
  list-style: none;
  padding: 0;
  margin-left: 24px;
  display: flex;
  flex-direction: column;
  gap: var(--padding-s);
}

.app-about__list-item {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-regular);
  color: var(--color-primary);
  opacity: 0.8;
  line-height: 1.5;
  padding-left: var(--padding-m);
  position: relative;
}

.app-about__list-item::before {
  content: '—';
  position: absolute;
  left: 0;
  color: var(--color-decoration);
}

.app-about__btn {
  align-self: flex-start;
  background: var(--color-decoration);
  color: var(--color-secondary);
  border: none;
  border-radius: var(--radius-lg);
  padding: var(--padding-m) var(--padding-l);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  font-family: var(--font-family);
  cursor: pointer;
  margin-top: 24px;
}

.app-about__btn:hover {
  opacity: 0.85;
}

@media (max-width: 1024px) {
  .app-about__inner {
    flex-direction: column;
    gap: var(--padding-l);
  }

  .app-about__image-wrapper {
    justify-content: center;
  }

  .app-about__title {
    font-size: var(--font-size-lg);
  }

  .app-about__btn {
    align-self: center;
  }
}

@media (max-width: 768px) {
  .app-about__inner {
    padding: 0 var(--padding-s);
  }

  .app-about__title {
    font-size: var(--font-size-base);
  }

  .app-about__list-item {
    font-size: var(--font-size-sm);
  }

  .app-about__image {
    max-width: 100%;
  }
}
</style>