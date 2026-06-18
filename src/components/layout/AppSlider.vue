<template>
  <section class="app-slider">
    <div class="app-slider__inner">
      <div class="app-slider__content">
        <div class="app-slider__text">
          <div class="app-slider__slides">
            <div
              v-for="(slide, index) in slides"
              :key="index"
              v-show="currentSlide === index"
              class="app-slider__slide"
            >
              <h2 class="app-slider__title" v-html="slide.title" />
              <p v-if="slide.description" class="app-slider__description">
                {{ slide.description }}
              </p>
            </div>
          </div>

          <button class="app-slider__btn">
            <span class="app-slider__btn-text">Подробнее</span>
            <span class="app-slider__btn-arrow">→</span>
          </button>

          <div class="app-slider__controls">
            <div class="app-slider__pagination">
              <button
                v-for="(slide, index) in slides"
                :key="index"
                class="app-slider__dot"
                :class="{ 'app-slider__dot--active': currentSlide === index }"
                @click="goToSlide(index)"
              />
            </div>
            <span class="app-slider__pagination-numbers">
              {{ String(currentSlide + 1).padStart(2, '0') }}
              <span class="app-slider__pagination-divider">/</span>
              {{ String(slides.length).padStart(2, '0') }}
            </span>
          </div>
        </div>

        <div class="app-slider__image-wrapper">
          <img
            src="@/assets/images/SliderPhoto.png"
            alt="Слайдер"
            class="app-slider__image"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const currentSlide = ref(0)

const slides = [
  {
    title: 'Здесь будет слайдер<br />с различными акциями<br />или специальными<br /><span class="app-slider__highlight">предложениями</span>',
    description: ''
  },
  {
    title: 'Новая коллекция<br />весна-лето 2025<br /><span class="app-slider__highlight">скидки до 50%</span>',
    description: 'Успейте купить по выгодной цене'
  },
  {
    title: 'Эксклюзивные ткани<br />только у нас<br /><span class="app-slider__highlight">прямые поставки</span>',
    description: 'Турецкий текстиль высшего качества'
  },
  {
    title: 'Специальное предложение<br />для оптовых покупателей<br /><span class="app-slider__highlight">индивидуальные условия</span>',
    description: 'Свяжитесь с нашим менеджером'
  },
  {
    title: 'Бесплатная доставка<br />при заказе от 50 000 ₽<br /><span class="app-slider__highlight">по всей России</span>',
    description: 'Доставка в любой регион'
  }
]

let autoSlideInterval: ReturnType<typeof setInterval> | null = null

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

function goToSlide(index: number) {
  currentSlide.value = index
  resetAutoSlide()
}

function resetAutoSlide() {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval)
    autoSlideInterval = null
  }
  startAutoSlide()
}

function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 4000)
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval)
    autoSlideInterval = null
  }
})
</script>

<style scoped>
.app-slider {
  padding: var(--padding-l) 0;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  background: var(--bg-color);
  width: 100%;
}

.app-slider__inner {
  max-width: 1160px;
  width: 100%;
  background: var(--color-secondary);
  border-radius: var(--radius-lg);
  padding: var(--padding-l) var(--padding-xl);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.app-slider__content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--padding-xl);
  flex: 1;
  padding: var(--padding-l) var(--padding-xl);
}

.app-slider__text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--padding-s);
  justify-content: center;
  padding: var(--padding-s) 0;
  margin-left: 120px;
}

.app-slider__slide {
  transition: opacity 0.4s ease;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.app-slider__title {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  line-height: 1.2;
  color: var(--color-text);
  margin: 0 0 var(--padding-xs) 0;
}

.app-slider__highlight {
  color: var(--color-decoration);
}

.app-slider__description {
  font-size: var(--font-size-base);
  opacity: 0.8;
  margin: 0 0 var(--padding-s) 0;
}

.app-slider__btn {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: var(--padding-m);
  margin-top: var(--padding-m);
  background: var(--color-decoration);
  color: var(--color-primary);
  border-radius: var(--radius-lg);
  padding: 16px 32px;
  font-weight: var(--font-weight-extra-bold);
  border: none;
  cursor: pointer;
}

.app-slider__btn-text {
  color: var(--color-primary);
}

.app-slider__btn-arrow {
  font-size: 18px;
  line-height: 1;
  color: var(--color-primary);
}

.app-slider__image-wrapper {
  flex: 0 0 auto;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-right: 120px;
}

.app-slider__image {
  width: 372px;
  height: 397px;
  object-fit: cover;
  display: block;
  border-radius: var(--radius-md) 0 0 var(--radius-md);
  flex-shrink: 0;
}

.app-slider__controls {
  display: flex;
  align-items: center;
  margin-top: var(--padding-l);
}

.app-slider__pagination {
  display: flex;
  align-items: center;
  gap: var(--padding-xs);
}

.app-slider__dot {
  width: 30px;
  height: 3px;
  border-radius: 2px;
  border: none;
  background: var(--color-text);
  opacity: 0.15;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.app-slider__dot--active {
  opacity: 1;
  background: var(--color-decoration);
}

.app-slider__dot:hover {
  opacity: 0.5;
}

.app-slider__dot--active:hover {
  opacity: 1;
}

.app-slider__pagination-numbers {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
  opacity: 0.7;
  margin-left: var(--padding-xs);
}

.app-slider__pagination-divider {
  opacity: 0.5;
  margin: 0 2px;
}

@media (min-width: 698px) and (max-width: 1024px) {
  .app-slider {
    padding: var(--padding-m) 0;
  }

  .app-slider__content {
    padding: var(--padding-m);
    gap: var(--padding-m);
  }

  .app-slider__text {
    flex: 1;
    max-width: 55%;
    margin-left: 0;
  }

  .app-slider__image-wrapper {
    flex: 0 0 auto;
    margin-right: 0;
  }

  .app-slider__image {
    width: 260px;
    height: 280px;
    border-radius: var(--radius-md) 0 0 var(--radius-md);
  }

  .app-slider__title {
    font-size: var(--font-size-xl);
  }

  .app-slider__btn {
    padding: 12px 24px;
    font-size: var(--font-size-sm);
  }
}

@media (max-width: 697px) {
  .app-slider {
    padding: var(--padding-s) 0;
  }

  .app-slider__inner {
    border-radius: var(--radius-md);
  }

  .app-slider__content {
    flex-direction: column;
    gap: var(--padding-l);
    padding: var(--padding-s);
  }

  .app-slider__text {
    align-items: center;
    text-align: center;
    max-width: 100%;
    padding: 0;
    margin-left: 0;
  }

  .app-slider__btn {
    align-self: center;
    padding: 10px 20px;
    font-size: var(--font-size-xs);
  }

  .app-slider__image-wrapper {
    justify-content: center;
    margin-right: 0;
  }

  .app-slider__image {
    width: 55%;
    height: auto;
    aspect-ratio: 372 / 397;
    border-radius: var(--radius-md);
  }

  .app-slider__controls {
    justify-content: center;
  }

  .app-slider__title {
    font-size: var(--font-size-lg);
  }

  .app-slider__description {
    font-size: var(--font-size-sm);
  }

  .app-slider__dot {
    width: 20px;
  }

  .app-slider__pagination-numbers {
    font-size: var(--font-size-xs);
  }

  .app-slider__btn-arrow {
    font-size: 14px;
  }
}
</style>