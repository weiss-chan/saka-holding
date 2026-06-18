<template>
  <section class="app-feedback">
    <div class="app-feedback__inner">
      <div class="app-feedback__content">
        <h2 class="app-feedback__title">Фабрика «Saka Tekstil» осуществляет прокрас <br>текстиля на заказ на самых выгодных условиях</h2>
        <p class="app-feedback__subtitle">Просто оставьте заявку на сайте и мы свяжемся с вами в ближайшее время</p>

        <form class="app-feedback__form" @submit.prevent="handleSubmit">
          <div class="app-feedback__row">
            <div class="app-feedback__form-group">
              <input type="text" placeholder="Ваше имя" class="app-feedback__input" />
            </div>

            <div class="app-feedback__form-group">
              <input type="tel" placeholder="+7 (______) ______ ______" class="app-feedback__input" />
            </div>

            <div class="app-feedback__form-group">
              <input type="email" placeholder="Ваш E-mail" class="app-feedback__input" />
            </div>

            <Button variant="decoration" size="md" type="submit" class="app-feedback__btn">
              Отправить →
            </Button>
          </div>

          <div class="app-feedback__checkbox-group">
            <p class="app-feedback__checkbox-label">
              Нажимая на кнопку вы даете свое согласие на обработку персональных данных. Гарантируем! Спам не будет!
            </p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Button from '@/components/ui/Button.vue'

function handleSubmit() {
}
</script>

<style scoped>
.app-feedback {
  background: var(--bg-color);
  color: var(--color-primary);
  padding: var(--padding-xl) 0;
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

.app-feedback__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.app-feedback__content {
  width: 100%;
  background: var(--color-secondary);
  border-radius: var(--radius-lg);
  padding: 32px;
}

.app-feedback__title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semi-bold);
  color: var(--color-text);
  margin: 0 0 var(--padding-s) 0;
  text-align: center;
}

.app-feedback__subtitle {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-regular);
  color: var(--color-text);
  opacity: 0.8;
  margin: 0 0 var(--padding-l) 0;
  text-align: center;
}

.app-feedback__form {
  display: flex;
  flex-direction: column;
  gap: var(--padding-s);
}

.app-feedback__row {
  display: flex;
  align-items: center;
  gap: var(--padding-s);
}

.app-feedback__form-group {
  flex: 1;
}

.app-feedback__input {
  width: 100%;
  padding: var(--padding-s) var(--padding-m);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-base);
  font-family: var(--font-family);
  color: var(--color-text);
  background: transparent;
  transition: border-color 0.2s ease;
}

.app-feedback__input::placeholder {
  color: var(--color-text);
  opacity: 0.5;
}

.app-feedback__input:focus {
  outline: none;
  border-color: var(--color-decoration);
}

.app-feedback__btn {
  flex-shrink: 0;
  white-space: nowrap;
  color: var(--color-primary) !important;
  font-weight: var(--font-weight-semi-bold);
}

.app-feedback__checkbox-group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--padding-xs);
  margin-top: var(--padding-xs);
}

.app-feedback__checkbox-label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-regular);
  color: var(--color-text);
  opacity: 0.8;
  line-height: 1.4;
  text-align: center;
  margin: 0;
}

@media (max-width: 1024px) {
  .app-feedback__row {
    flex-wrap: wrap;
  }

  .app-feedback__form-group {
    flex: 1 1 calc(33.33% - var(--padding-s));
    min-width: 180px;
  }

  .app-feedback__btn {
    flex: 0 0 auto;
  }
}

@media (max-width: 768px) {
  .app-feedback__inner {
    padding: 0 var(--padding-s);
  }

  .app-feedback__content {
    padding: var(--padding-m);
  }

  .app-feedback__row {
    flex-direction: column;
    gap: var(--padding-s);
  }

  .app-feedback__form-group {
    flex: 1 1 100%;
    min-width: unset;
    width: 100%;
  }

  .app-feedback__btn {
    width: 100%;
  }

  .app-feedback__title {
    font-size: var(--font-size-lg);
  }

  .app-feedback__subtitle {
    font-size: var(--font-size-sm);
  }

  .app-feedback__input {
    font-size: var(--font-size-sm);
    padding: var(--padding-xs) var(--padding-s);
  }

  .app-feedback__checkbox-label {
    font-size: 10px;
  }
}
</style>