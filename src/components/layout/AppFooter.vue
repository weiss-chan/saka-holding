<template>
  <footer class="app-footer">
    <div class="app-footer__inner">
      <div class="app-footer__top">
        <div class="app-footer__col">
          <Logo />
        </div>

        <div class="app-footer__col">
          <h4 class="app-footer__heading">Навигация</h4>
          <ul class="app-footer__list">
            <li><a href="/catalog" class="app-footer__link">Каталог</a></li>
            <li><a href="/about" class="app-footer__link">О компании</a></li>
            <li><a href="/news" class="app-footer__link">Новости</a></li>
            <li><a href="/delivery" class="app-footer__link">Доставка и оплата</a></li>
            <li><a href="/contacts" class="app-footer__link">Контакты</a></li>
            <li><a href="/cart" class="app-footer__link">Корзина</a></li>
          </ul>
        </div>

        <div class="app-footer__col">
          <h4 class="app-footer__heading">Информация</h4>
          <ul class="app-footer__list">
            <li><a href="/help" class="app-footer__link">Помощь</a></li>
            <li><a href="/blog" class="app-footer__link">Блог</a></li>
            <li><a href="/faq" class="app-footer__link">Вопрос-ответ</a></li>
            <li><a href="/privacy" class="app-footer__link">Политика конфиденциальности</a></li>
            <li><a href="/sitemap" class="app-footer__link">Карта сайта</a></li>
          </ul>
        </div>

        <div class="app-footer__col app-footer__col--subscribe">
          <h4 class="app-footer__heading">Следите за новостями</h4>
          <form class="app-footer__form" @submit.prevent="handleSubmit">
            <input type="email" placeholder="Ваш E-mail" class="app-footer__input" />
            <Button variant="decoration" size="sm" type="submit" class="app-footer__btn">
              Отправить
            </Button>
          </form>
          <div class="app-footer__phone-wrapper">
            <img src="@/assets/images/PhoneCall.svg" alt="Телефон" class="app-footer__phone-icon" />
            <a href="tel:+902125470826" class="app-footer__phone">+90 212 547 08 26</a>
          </div>
        </div>
      </div>

      <div class="app-footer__bottom">
        <div class="app-footer__social">
          <span class="app-footer__social-label">Напишите нам, <br> мы онлайн:</span>
          <div class="app-footer__social-icons">
            <a href="#" class="app-footer__social-link">
              <img src="@/assets/images/VK.svg" alt="VK" class="app-footer__social-icon" />
            </a>
            <a href="#" class="app-footer__social-link">
              <img src="@/assets/images/WhatsApp.svg" alt="WhatsApp" class="app-footer__social-icon" />
            </a>
            <a href="#" class="app-footer__social-link">
              <img src="@/assets/images/Telegram.svg" alt="Telegram" class="app-footer__social-icon" />
            </a>
            <a href="#" class="app-footer__social-link">
              <img src="@/assets/images/Instagram.svg" alt="Instagram" class="app-footer__social-icon" />
            </a>
          </div>
        </div>
        <p class="app-footer__copy">Copyright © 2023 Сака Текстиль. Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import Logo from '@/components/ui/Logo.vue'
import Button from '@/components/ui/Button.vue'

function handleSubmit() {
}
</script>

<style scoped>
.app-footer {
  background: var(--color-secondary);
  color: var(--color-text);
  padding: var(--padding-xl) 0;
  width: 100%;
  display: flex;
  justify-content: center;
}

.app-footer__inner {
  margin-top: 38px;
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.app-footer__top {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: var(--padding-xl);
  margin-bottom: var(--padding-xl);
  padding-bottom: var(--padding-m);
  border-bottom: 1px solid var(--color-border);
}

.app-footer__col {
  display: flex;
  flex-direction: column;
  gap: var(--padding-s);
}

.app-footer__heading {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  margin: 0 0 var(--padding-xs) 0;
}

.app-footer__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--padding-xs);
}

.app-footer__link {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-text);
  opacity: 0.7;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.app-footer__link:hover {
  opacity: 1;
}

.app-footer__form {
  display: flex;
  gap: var(--padding-xs);
}

.app-footer__input {
  flex: 1;
  padding: var(--padding-xs) var(--padding-s);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-family: var(--font-family);
  color: var(--color-text);
  background: transparent;
  transition: border-color 0.2s ease;
}

.app-footer__input::placeholder {
  color: var(--color-text);
  opacity: 0.5;
}

.app-footer__input:focus {
  outline: none;
  border-color: var(--color-decoration);
}

.app-footer__btn {
  flex-shrink: 0;
  white-space: nowrap;
  color: var(--color-primary) !important;
}

.app-footer__phone-wrapper {
  display: flex;
  align-items: center;
  gap: var(--padding-xs);
  margin-top: var(--padding-xs);
}

.app-footer__phone-icon {
  width: 24px;
  height: 24px;
  display: block;
}

.app-footer__phone {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  text-decoration: none;
}

.app-footer__phone:hover {
  opacity: 0.85;
}

.app-footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--padding-s);
}

.app-footer__social {
  display: flex;
  align-items: center;
  gap: var(--padding-m);
}

.app-footer__social-label {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  opacity: 0.8;
}

.app-footer__social-icons {
  display: flex;
  gap: 6px;
}

.app-footer__social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text);
  text-decoration: none;
}

.app-footer__social-icon {
  margin: 5px;
}

.app-footer__copy {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-text);
  opacity: 0.6;
  margin: 0;
}

@media (max-width: 697px) {
  .app-footer__inner {
    padding: 0 var(--padding-s);
  }

  .app-footer__top {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--padding-m);
  }

  .app-footer__bottom {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .app-footer__social {
    flex-direction: column;
    gap: var(--padding-xs);
  }

  .app-footer__form {
    flex-direction: column;
  }

  .app-footer__btn {
    width: 100%;
  }
}

@media (min-width: 698px) and (max-width: 1024px) {
  .app-footer__top {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--padding-l);
  }

  .app-footer__col:nth-child(1) {
    grid-column: 1 / 2;
    grid-row: 1 / 2;
  }

  .app-footer__col:nth-child(2) {
    grid-column: 2 / 3;
    grid-row: 1 / 2;
  }

  .app-footer__col:nth-child(3) {
    grid-column: 3 / 4;
    grid-row: 1 / 2;
  }

  .app-footer__col:nth-child(4) {
    grid-column: 1 / 4;
    grid-row: 2 / 3;
  }
}

@media (min-width: 1025px) {
  .app-footer__top {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: var(--padding-xl);
  }
}
</style>