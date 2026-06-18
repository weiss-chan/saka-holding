<template>
  <section class="app-latest">
    <div class="app-latest__inner">
      <h2 class="app-latest__heading">Недавно просмотренные</h2>

      <div class="app-latest__slider">
        <button class="app-latest__arrow app-latest__arrow--prev" @click="prevSlide">
          ‹
        </button>

        <div class="app-latest__track-wrapper">
          <div class="app-latest__track" :style="{ transform: `translateX(-${currentSlide * (100 / 3)}%)` }">
            <div
              v-for="(item, index) in items"
              :key="index"
              class="app-latest__item"
            >
              <FabricCard
                :image-src="item.imageSrc"
                :title="item.title"
                :price="item.price"
                :width="item.width"
              />
            </div>
          </div>
        </div>

        <button class="app-latest__arrow app-latest__arrow--next" @click="nextSlide">
          ›
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import FabricCard from '@/components/ui/FabricCard.vue'

import Fabric1 from '@/assets/images/Fabric1.png'
import Fabric2 from '@/assets/images/Fabric2.png'
import Fabric3 from '@/assets/images/Fabric3.png'
import Fabric4 from '@/assets/images/Fabric4.png'
import Fabric5 from '@/assets/images/Fabric5.png'
import Fabric6 from '@/assets/images/Fabric6.png'

const items = [
  { imageSrc: Fabric1, title: 'Кулинарная гладь', price: '11,4', width: '180' },
  { imageSrc: Fabric2, title: 'Кулинарная гладь', price: '13', width: '180' },
  { imageSrc: Fabric3, title: 'Кулинарная гладь', price: '122,4', width: '180' },
  { imageSrc: Fabric4, title: 'Кулинарная гладь', price: '13,84', width: '180' },
  { imageSrc: Fabric5, title: 'Кулинарная гладь', price: '11,4', width: '180' },
  { imageSrc: Fabric6, title: 'Кулинарная гладь', price: '13', width: '180' }
]

const currentSlide = ref(0)

function nextSlide() {
  if (currentSlide.value < items.length - 3) {
    currentSlide.value++
  } else {
    currentSlide.value = 0
  }
}

function prevSlide() {
  if (currentSlide.value > 0) {
    currentSlide.value--
  } else {
    currentSlide.value = items.length - 3
  }
}
</script>

<style scoped>
.app-latest {
  background: var(--bg-color);
  color: var(--color-text);
  padding: var(--padding-xl) 0;
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 48px;
}

.app-latest__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.app-latest__heading {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin: 0 0 var(--padding-l) 0;
  text-align: left;
}

.app-latest__slider {
  display: flex;
  align-items: center;
  gap: var(--padding-m);
  position: relative;
}

.app-latest__track-wrapper {
  overflow: hidden;
  flex: 1;
}

.app-latest__track {
  display: flex;
  transition: transform 0.4s ease;
  gap: 4px;
}

.app-latest__item {
  flex: 0 0 calc(100% / 3);
  padding: 0;
  box-sizing: border-box;
}

.app-latest__arrow {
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

.app-latest__arrow:hover {
  background: rgba(0, 0, 0, 0.2);
}

@media (min-width: 698px) and (max-width: 1024px) {
  .app-latest__item {
    flex: 0 0 calc(50% - var(--padding-xs));
    padding: 0 var(--padding-xs);
  }

  .app-latest__heading {
    font-size: var(--font-size-lg);
  }

  .app-latest__track {
    gap: 0;
  }
}

@media (max-width: 697px) {
  .app-latest__inner {
    padding: 0 var(--padding-s);
  }

  .app-latest__item {
    flex: 0 0 100%;
    padding: 0;
  }

  .app-latest__heading {
    font-size: var(--font-size-base);
  }

  .app-latest__arrow {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }

  .app-latest__slider {
    gap: var(--padding-xs);
  }

  .app-latest__track {
    gap: 0;
  }
}
</style>