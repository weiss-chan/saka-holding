<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
    <div class="modal">
      <button class="modal__close" @click="closeModal">✕</button>
      <h2 class="modal__title">Вход</h2>
      <form class="modal__form" @submit.prevent="handleLogin">
        <div class="modal__form-group">
          <input type="text" placeholder="Логин" class="modal__input" />
        </div>
        <div class="modal__form-group">
          <input type="password" placeholder="Пароль" class="modal__input" />
        </div>
        <Button variant="decoration" size="md" type="submit" class="modal__btn">
          Войти
        </Button>
      </form>
      <div class="modal__links">
        <a href="#" class="modal__link modal__link--forgot">Забыли пароль?</a>
        <a href="#" class="modal__link modal__link--register">Зарегистрироваться</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/ui/Button.vue'

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

function closeModal() {
  emit('close')
}

function handleLogin() {
  // логика входа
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
  max-width: 420px;
  width: 100%;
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

.modal__links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
}

.modal__link {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-regular);
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.modal__link--forgot {
  color: var(--color-primary);
  opacity: 0.5;
  text-decoration: underline;
}

.modal__link--forgot:hover {
  opacity: 1;
}

.modal__link--register {
  color: var(--color-decoration);
  font-weight: var(--font-weight-medium);
}

.modal__link--register:hover {
  opacity: 0.8;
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
}
</style>