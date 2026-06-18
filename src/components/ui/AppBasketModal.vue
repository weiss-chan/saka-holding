<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
    <div class="modal modal--cart">
      <button class="modal__close" @click="closeModal">✕</button>
      <h2 class="modal__title">Корзина</h2>

      <div class="cart-items">
        <div class="cart-item" v-for="(item, index) in cartItems" :key="index">
          <img :src="item.image" alt="Ткань" class="cart-item__image" />
          <div class="cart-item__info">
            <span class="cart-item__name">{{ item.name }}</span>
            <div class="cart-item__controls">
              <button class="cart-item__btn cart-item__btn--minus" @click="decrement(index)">−</button>
              <span class="cart-item__count">{{ item.count }}</span>
              <button class="cart-item__btn cart-item__btn--plus" @click="increment(index)">+</button>
            </div>
          </div>
          <span class="cart-item__price">{{ item.price }} ₽</span>
        </div>
      </div>

      <form class="modal__form" @submit.prevent="handleSubmit">
        <div class="modal__form-group">
          <input type="email" placeholder="E-Mail" class="modal__input" />
        </div>
        <div class="modal__form-group">
          <input type="tel" placeholder="+7 (____) ____-____-____" class="modal__input" />
        </div>
        <Button variant="decoration" size="md" type="submit" class="modal__btn">
          Оформить заказ
        </Button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import BusketFabric from '@/assets/images/BasketFabric.png'

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const cartItems = ref([
  { name: 'Футер 2-х нитка диагональ', count: 3, price: 450, image: BusketFabric },
  { name: 'Футер 2-х нитка диагональ', count: 16, price: 4650, image: BusketFabric },
  { name: 'Футер 2-х нитка диагональ', count: 1, price: 305005, image: BusketFabric }
])

function increment(index: number) {
  cartItems.value[index].count++
}

function decrement(index: number) {
  if (cartItems.value[index].count > 1) {
    cartItems.value[index].count--
  }
}

function closeModal() {
  emit('close')
}

function handleSubmit() {
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal {
  background: var(--bg-color);
  border-radius: var(--radius-lg);
  padding: 40px 48px 32px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal__close {
  position: absolute;
  top: 12px;
  right: 16px;
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: var(--color-primary);
  opacity: 0.3;
  transition: opacity 0.2s ease;
  padding: 0;
  line-height: 1;
}

.modal__close:hover {
  opacity: 1;
}

.modal__title {
  font-size: 28px;
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin: 0 0 24px 0;
  text-align: center;
}

.modal__form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
}

.modal__form-group {
  width: 100%;
}

.modal__input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-base);
  font-family: var(--font-family);
  color: var(--color-primary);
  background: var(--bg-color);
  transition: border-color 0.2s ease;
}

.modal__input::placeholder {
  color: var(--color-primary);
  opacity: 0.3;
}

.modal__input:focus {
  outline: none;
  border-color: var(--color-primary);
}

.modal__btn {
  width: 100%;
  margin-top: 4px;
  padding: 12px !important;
  font-size: var(--font-size-base) !important;
  color: var(--color-primary) !important;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 20px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-border);
}

.cart-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.cart-item__image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.cart-item__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cart-item__name {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-primary);
}

.cart-item__controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cart-item__btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--bg-color);
  color: var(--color-primary);
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.cart-item__btn:hover {
  border-color: var(--color-primary);
}

.cart-item__count {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-primary);
  min-width: 24px;
  text-align: center;
}

.cart-item__price {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  white-space: nowrap;
}

@media (max-width: 480px) {
  .modal {
    margin: var(--padding-s);
    padding: 28px 20px 24px;
  }

  .modal__title {
    font-size: 24px;
  }

  .modal__close {
    top: 8px;
    right: 12px;
    font-size: 24px;
  }

  .cart-item {
    flex-wrap: wrap;
    gap: 10px;
  }

  .cart-item__image {
    width: 50px;
    height: 50px;
  }

  .cart-item__price {
    margin-left: auto;
  }
}
</style>