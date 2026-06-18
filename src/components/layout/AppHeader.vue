<template>
  <header class="app-header">
    <div class="app-header__top">
      <div class="app-header__container">
        <div class="app-header__left">
          <Logo />
          <div class="app-header__brands">
            <img src="@/assets/images/SAKA.svg" alt="SAKA" class="app-header__brand-logo" />
            <img src="@/assets/images/TORTEX.svg" alt="TORTEX" class="app-header__brand-logo" />
            <img src="@/assets/images/EROS.svg" alt="EROS" class="app-header__brand-logo" />
          </div>
        </div>

        <div class="app-header__description">Производитель турецкого трикотажного полотна</div>

        <div class="app-header__right">
          <div class="app-header__icon-wrapper" @click="openCartModal">
            <img src="@/assets/images/basket.svg" alt="Корзина" class="app-header__icon" />
          </div>

          <div class="app-header__user" @click="openUserModal">
            <img src="@/assets/images/user.svg" alt="Пользователь" class="app-header__icon" />
            <span class="app-header__user-text">Войти</span>
          </div>

          <div class="app-header__phone-wrapper">
            <img src="@/assets/images/PhoneCall.svg" alt="Телефон" class="app-header__icon" />
            <div class="app-header__phone-block">
              <a href="tel:+902125470826" class="app-header__phone-number">+90 212 547 08 26</a>
              <span class="app-header__phone-callback">Заказать звонок</span>
            </div>
          </div>

          <div class="app-header__theme-buttons">
            <button 
              class="app-header__theme-btn app-header__theme-btn--sun"
              :class="{ 'app-header__theme-btn--active': !isDark }"
              @click="$emit('toggle-theme', false)"
            >
              ☀️
            </button>
            <button 
              class="app-header__theme-btn app-header__theme-btn--moon"
              :class="{ 'app-header__theme-btn--active': isDark }"
              @click="$emit('toggle-theme', true)"
            >
              🌙
            </button>
          </div>
        </div>

        <button class="app-header__burger" @click="toggleMenu">
          <span class="app-header__burger-line"></span>
          <span class="app-header__burger-line"></span>
          <span class="app-header__burger-line"></span>
        </button>
      </div>
    </div>

    <AppNavbar />
    <AppPromo />
    <AppUserModal :isOpen="isUserModalOpen" @close="closeUserModal" />
    <AppBasketModal :isOpen="isCartModalOpen" @close="closeCartModal" />
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Logo from '@/components/ui/Logo.vue'
import AppNavbar from './AppNavbar.vue'
import AppPromo from './AppPromo.vue'
import AppUserModal from '@/components/ui/AppUserModal.vue'
import AppBasketModal from '@/components/ui/AppBasketModal.vue'

defineProps<{
  isDark?: boolean
}>()

defineEmits<{
  (e: 'toggle-theme', isDark: boolean): void
}>()

const isUserModalOpen = ref(false)
const isCartModalOpen = ref(false)

function openUserModal() {
  isUserModalOpen.value = true
}

function closeUserModal() {
  isUserModalOpen.value = false
}

function openCartModal() {
  isCartModalOpen.value = true
}

function closeCartModal() {
  isCartModalOpen.value = false
}

function toggleMenu() {
}
</script>

<style scoped>
.app-header {
  background: var(--color-secondary);
  color: var(--color-text);
  padding: var(--padding-s) 0 0 0;
  font-family: var(--font-family);
  transition: background 0.3s, color 0.3s;
}

.app-header__top {
  width: 100%;
  display: flex;
  justify-content: center;
}

.app-header__container {
  max-width: 1160px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--padding-m);
  padding: 0 var(--padding-l);
}

.app-header__left {
  display: flex;
  align-items: center;
  gap: var(--padding-l);
  flex-shrink: 0;
}

.app-header__brands {
  display: flex;
  gap: var(--padding-l);
  flex-shrink: 0;
}

.app-header__brand-logo {
  height: 48px;
  width: 48px;
  object-fit: contain;
  display: block;
}

.app-header__description {
  font-size: var(--font-size-xs);
  color: var(--color-text);
  opacity: 0.7;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color 0.3s;
}

.app-header__right {
  display: flex;
  align-items: center;
  gap: var(--padding-m);
  flex-shrink: 0;
}

.app-header__icon-wrapper {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  cursor: pointer;
}

.app-header__icon {
  width: auto;
  height: auto;
  display: block;
}

.app-header__user {
  display: flex;
  align-items: center;
  gap: var(--padding-xs);
  cursor: pointer;
  flex-shrink: 0;
}

.app-header__user-text {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-regular);
  color: var(--color-text);
  opacity: 0.85;
  transition: color 0.3s;
}

.app-header__user:hover .app-header__user-text {
  opacity: 1;
}

.app-header__phone-wrapper {
  display: flex;
  align-items: flex-start;
  gap: var(--padding-xs);
  flex-shrink: 0;
}

.app-header__phone-block {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.app-header__phone-number {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.3s;
}

.app-header__phone-number:hover {
  opacity: 0.85;
}

.app-header__phone-callback {
  font-size: var(--font-size-xs);
  color: var(--color-text);
  opacity: 0.7;
  text-decoration: underline;
  cursor: pointer;
  transition: opacity 0.2s, color 0.3s;
}

.app-header__phone-callback:hover {
  opacity: 1;
}

.app-header__theme-buttons {
  display: flex;
  gap: 4px;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  padding: 4px;
  transition: background 0.3s;
  flex-shrink: 0;
}

.app-header__theme-btn {
  border: none;
  background: none;
  cursor: pointer;
  font-family: var(--font-family);
  padding: 0;
  font-size: 18px;
  padding: var(--padding-xs) var(--padding-s);
  border-radius: var(--radius-full);
  transition: all 0.3s ease;
  color: var(--color-text);
  opacity: 0.5;
  line-height: 1;
}

.app-header__theme-btn--active {
  background: var(--color-secondary);
  opacity: 1;
  transform: scale(1.05);
}

.app-header__theme-btn:hover {
  opacity: 0.8;
  transform: scale(1.05);
}

.app-header__theme-btn--active:hover {
  opacity: 1;
}

.app-header__burger {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--padding-xs);
}

.app-header__burger-line {
  width: 28px;
  height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  transition: all 0.3s ease;
}

/* ========== ПЛАНШЕТ (698px — 1024px) ========== */
@media (min-width: 698px) and (max-width: 1024px) {
  .app-header__container {
    gap: var(--padding-s);
    padding: 0 var(--padding-m);
  }

  .app-header__brand-logo {
    height: 40px;
    width: 40px;
  }

  .app-header__description {
    display: none !important;
  }

  .app-header__right {
    display: none !important;
  }

  .app-header__burger {
    display: flex !important;
  }

  .app-header__left {
    gap: var(--padding-m);
  }

  .app-header__brands {
    gap: var(--padding-s);
  }
}

/* ========== ТЕЛЕФОН (до 698px) ========== */
@media (max-width: 697px) {
  .app-header__container {
    gap: var(--padding-xs);
    padding: 0 var(--padding-s);
  }

  .app-header__brand-logo {
    height: 32px;
    width: 32px;
  }

  .app-header__description {
    display: none !important;
  }

  .app-header__right {
    display: none !important;
  }

  .app-header__burger {
    display: flex !important;
  }

  .app-header__burger-line {
    width: 24px;
  }

  .app-header__left {
    gap: var(--padding-s);
  }

  .app-header__brands {
    gap: var(--padding-xs);
  }
}
</style>