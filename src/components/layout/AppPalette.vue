<template>
  <section class="app-palette">
    <div class="app-palette__inner">

      <div class="app-palette__top">
        <h3 class="app-palette__heading">Актуальная палитра "Saka Tekstil <br>из 45+ цветов – поможет решить <br>любые задачи, стоящие перед вами</h3>

        <div class="app-palette__notice">
          <img src="@/assets/images/Warning.svg" alt="" class="app-palette__notice-icon" />
          <span class="app-palette__notice-text">ВНИМАНИЕ! Цветопередача на вашем <br> мониторе может значительно отличаться <br> от оригинального цвета</span>
        </div>
      </div>

      <div class="app-palette__grid">
        <TShirtCard
          v-for="(item, index) in paletteItems"
          :key="index"
          :image-src="item.imageSrc"
          :label="item.label"
        />
      </div>

      <div class="app-palette__section app-palette__section--second">
        <div class="app-palette__top app-palette__top--without-notice">
          <h3 class="app-palette__heading app-palette__heading--left">Сезонная палитра</h3>
        </div>

        <div class="app-palette__grid">
          <TShirtCard
            v-for="(item, index) in paletteItems"
            :key="index"
            :image-src="item.imageSrc"
            :label="item.label"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TShirtCard from '@/components/ui/TShirtCard.vue'

import TShirt1 from '@/assets/images/TShirt1.svg'
import TShirt2 from '@/assets/images/TShirt2.svg'
import TShirt3 from '@/assets/images/TShirt3.svg'
import TShirt4 from '@/assets/images/TShirt4.svg'
import TShirt5 from '@/assets/images/TShirt5.svg'
import TShirt6 from '@/assets/images/TShirt6.svg'
import TShirt7 from '@/assets/images/TShirt7.svg'
import TShirt8 from '@/assets/images/TShirt8.svg'
import TShirt9 from '@/assets/images/TShirt9.svg'
import TShirt10 from '@/assets/images/TShirt10.svg'
import TShirt11 from '@/assets/images/TShirt11.svg'
import TShirt12 from '@/assets/images/TShirt12.svg'

const paletteItems = [
  { imageSrc: TShirt1, label: 'A-104 Dark Grey' },
  { imageSrc: TShirt2, label: 'A-101 Grey' },
  { imageSrc: TShirt3, label: 'A-115 White' },
  { imageSrc: TShirt4, label: 'A-123 Black' },
  { imageSrc: TShirt5, label: 'A-106 Dark Blue' },
  { imageSrc: TShirt6, label: 'A-107 Blue' },
  { imageSrc: TShirt7, label: 'A-118 Light Blue' },
  { imageSrc: TShirt8, label: 'A-135 Orange' },
  { imageSrc: TShirt9, label: 'A-136 Green' },
  { imageSrc: TShirt10, label: 'A-125 Yellow' },
  { imageSrc: TShirt11, label: 'A-201 Purple' },
  { imageSrc: TShirt12, label: 'A-100 Red' }
]
</script>

<style scoped>
.app-palette {
  background: var(--bg-color);
  color: var(--color-primary);
  padding: var(--padding-xl) 0;
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

.app-palette__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.app-palette__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--padding-l);
  margin-bottom: var(--padding-l);
}

.app-palette__top--without-notice {
  justify-content: flex-start;
}

.app-palette__heading {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin: 0;
  text-align: left;
  flex: 1;
}

.app-palette__heading--left {
  text-align: left;
  flex: none;
}

.app-palette__notice {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-primary);
  padding: 10px 28px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
  border: 2px dashed var(--color-decoration);
}

.app-palette__notice-icon{
  margin: 12px;
}
.app-palette__notice-text {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-regular);
  color: var(--color-primary);
  line-height: 1.4;
}

.app-palette__grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: var(--padding-m);
}

.app-palette__section--second {
  margin-top: 32px;
}

@media (max-width: 1024px) {
  .app-palette__top {
    flex-direction: column;
    align-items: stretch;
    gap: var(--padding-s);
  }

  .app-palette__heading {
    text-align: center;
    font-size: var(--font-size-lg);
  }

  .app-palette__heading--left {
    text-align: center;
  }

  .app-palette__notice {
    justify-content: center;
  }

  .app-palette__grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .app-palette__top--without-notice {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .app-palette__inner {
    padding: 0 var(--padding-s);
  }

  .app-palette__grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--padding-s);
  }

  .app-palette__heading {
    font-size: var(--font-size-base);
  }

  .app-palette__notice {
    padding: 8px 12px;
  }

  .app-palette__notice-icon {
    width: 18px;
    height: 18px;
  }

  .app-palette__notice-text {
    font-size: var(--font-size-xs);
  }
}

@media (max-width: 480px) {
  .app-palette__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--padding-xs);
  }
}
</style>