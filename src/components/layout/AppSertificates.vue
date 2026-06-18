<template>
  <section class="app-sertificates">
    <div class="app-sertificates__inner">
      <h2 class="app-sertificates__heading">Saka Tekstil дорожит своей репутацией</h2>
      <div class="app-sertificates__slider">
        <button class="app-sertificates__arrow app-sertificates__arrow--prev" @click="prevSlide">
          ‹
        </button>
        <div class="app-sertificates__track-wrapper">
          <div class="app-sertificates__track" :style="{ transform: `translateX(-${currentSlide * (100 / 3)}%)` }">
            <div
              v-for="(item, index) in certificates"
              :key="index"
              class="app-sertificates__item"
            >
              <img :src="item.imageSrc" :alt="`Сертификат ${index + 1}`" class="app-sertificates__image" />
            </div>
          </div>
        </div>
        <button class="app-sertificates__arrow app-sertificates__arrow--next" @click="nextSlide">
          ›
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import Sertificate1 from '@/assets/images/Sertificate1.png'
import Sertificate2 from '@/assets/images/Sertificate2.png'
import Sertificate3 from '@/assets/images/Sertificate3.png'
import Sertificate4 from '@/assets/images/Sertificate4.png'
import Sertificate5 from '@/assets/images/Sertificate5.png'
import Sertificate6 from '@/assets/images/Sertificate6.png'

const certificates = [
  { imageSrc: Sertificate1 },
  { imageSrc: Sertificate2 },
  { imageSrc: Sertificate3 },
  { imageSrc: Sertificate4 },
  { imageSrc: Sertificate5 },
  { imageSrc: Sertificate6 }
]

const currentSlide = ref(0)

function nextSlide() {
  if (currentSlide.value < certificates.length - 3) {
    currentSlide.value++
  } else {
    currentSlide.value = 0
  }
}

function prevSlide() {
  if (currentSlide.value > 0) {
    currentSlide.value--
  } else {
    currentSlide.value = certificates.length - 3
  }
}
</script>

<style scoped>
.app-sertificates {
  background: var(--bg-color);
  color: var(--color-text);
  padding: var(--padding-xl) 0;
  width: 100%;
  display: flex;
  justify-content: center;
}

.app-sertificates__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.app-sertificates__heading {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: var(--padding-l);
  margin-top: 24px;
  text-align: center;
}

.app-sertificates__slider {
  display: flex;
  align-items: center;
  gap: var(--padding-m);
  position: relative;
}

.app-sertificates__track-wrapper {
  overflow: hidden;
  flex: 1;
}

.app-sertificates__track {
  display: flex;
  transition: transform 0.4s ease;
}

.app-sertificates__item {
  flex: 0 0 calc(100% / 3);
  padding: 0 var(--padding-xs);
  box-sizing: border-box;
}

.app-sertificates__image {
  width: 100%;
  height: auto;
  display: block;
  border-radius: var(--radius-md);
  box-shadow: 0 2px 8px var(--color-shadow);
}

.app-sertificates__arrow {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.1);
  color: #000000;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
  z-index: 2;
}

.app-sertificates__arrow:hover {
  background: rgba(0, 0, 0, 0.2);
}

@media (max-width: 1024px) {
  .app-sertificates__item {
    flex: 0 0 calc(100% / 2);
  }

  .app-sertificates__heading {
    font-size: var(--font-size-lg);
  }
}

@media (max-width: 768px) {
  .app-sertificates__inner {
    padding: 0 var(--padding-s);
  }

  .app-sertificates__item {
    flex: 0 0 100%;
  }

  .app-sertificates__heading {
    font-size: var(--font-size-base);
  }

  .app-sertificates__arrow {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }

  .app-sertificates__slider {
    gap: var(--padding-xs);
  }
}
</style>