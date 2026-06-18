<template>
  <section class="app-cards">
    <div class="app-cards__inner">
      <h2 class="app-cards__heading">Новости</h2>
      <div class="app-cards__grid">
        <Card
          v-for="(item, index) in displayedCards"
          :key="index"
          :image-src="item.imageSrc"
          :title="item.title"
          :description="item.description"
          :date="item.date"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Card from '@/components/ui/Card.vue'

import CardImage1 from '@/assets/images/CardImage1.png'
import CardImage2 from '@/assets/images/CardImage2.png'
import CardImage3 from '@/assets/images/CardImage3.png'
import CardImage4 from '@/assets/images/CardImage4.png'
import CardImage5 from '@/assets/images/CardImage5.png'
import CardImage6 from '@/assets/images/CardImage6.png'

const allCards = [
  {
    imageSrc: CardImage1,
    title: 'Пример текста для заголовка новости',
    description: 'Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости',
    date: '31.03.2022'
  },
  {
    imageSrc: CardImage2,
    title: 'Пример текста для заголовка новости',
    description: 'Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости',
    date: '31.03.2022'
  },
  {
    imageSrc: CardImage3,
    title: 'Пример текста для заголовка новости',
    description: 'Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости',
    date: '31.03.2022'
  },
  {
    imageSrc: CardImage4,
    title: 'Пример текста для заголовка новости',
    description: 'Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости',
    date: '31.03.2022'
  },
  {
    imageSrc: CardImage5,
    title: 'Пример текста для заголовка новости',
    description: 'Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости',
    date: '31.03.2022'
  },
  {
    imageSrc: CardImage6,
    title: 'Пример текста для заголовка новости',
    description: 'Здесь будет находиться небольшое триггерное описание или краткий дискриптор новости',
    date: '31.03.2022'
  }
]

const displayedCards = allCards.slice(0, 6)
</script>

<style scoped>
.app-cards {
  padding: var(--padding-xl) 0;
  background: var(--bg-color);
}

.app-cards__inner {
  max-width: 1160px;
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--padding-l);
}

.app-cards__heading {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  margin-bottom: var(--padding-l);
}

.app-cards__grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--padding-l);
  justify-content: center;
}

.app-cards__grid > * {
  flex: 0 0 calc(33.333% - var(--padding-l));
  max-width: calc(33.333% - var(--padding-l));
}

@media (max-width: 697px) {
  .app-cards__inner {
    padding: 0 var(--padding-s);
  }

  .app-cards__grid {
    gap: var(--padding-s);
  }

  .app-cards__grid > * {
    flex: 0 0 100%;
    max-width: 100%;
  }

  .app-cards__heading {
    font-size: var(--font-size-xl);
    text-align: center;
  }

  .app-cards__grid > *:nth-child(n+2) {
    display: none;
  }
}

@media (min-width: 698px) and (max-width: 1024px) {
  .app-cards__grid > * {
    flex: 0 0 calc(50% - var(--padding-l));
    max-width: calc(50% - var(--padding-l));
  }

  .app-cards__grid > *:nth-child(n+3) {
    display: none;
  }

  .app-cards__heading {
    font-size: var(--font-size-xl);
  }
}

@media (min-width: 1025px) {
  .app-cards__grid > * {
    flex: 0 0 calc(33.333% - var(--padding-l));
    max-width: calc(33.333% - var(--padding-l));
  }

  .app-cards__grid > *:nth-child(n+4) {
    display: flex;
  }
}
</style>