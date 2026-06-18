<template>
  <section class="app-fabrics">
    <div class="app-fabrics__inner">
      <h2 class="app-fabrics__heading">Выбирайте из множества разновидностей тканей</h2>
      <div class="app-fabrics__grid">
        <div
          v-for="(item, index) in fabrics"
          :key="index"
          class="app-fabrics__item"
          :class="`app-fabrics__item--${index + 1}`"
          :style="{ backgroundImage: `url(${item.imageSrc})` }"
        >
          <span class="app-fabrics__name">{{ item.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Fabric1 from '@/assets/images/ChangeFabric1.png'
import Fabric2 from '@/assets/images/ChangeFabric2.png'
import Fabric3 from '@/assets/images/ChangeFabric3.png'
import Fabric4 from '@/assets/images/ChangeFabric4.png'
import Fabric5 from '@/assets/images/ChangeFabric5.png'
import Fabric6 from '@/assets/images/ChangeFabric6.png'

const fabrics = [
  { imageSrc: Fabric1, name: 'Футер 3-х Нитка' },
  { imageSrc: Fabric2, name: 'Фирен Терри' },
  { imageSrc: Fabric3, name: 'Вискоза' },
  { imageSrc: Fabric4, name: 'Пике' },
  { imageSrc: Fabric5, name: 'Кулинарная гладь' },
  { imageSrc: Fabric6, name: 'Бифлекс' }
]
</script>

<style scoped>
.app-fabrics {
  margin-top: 50px;
  background: var(--color-secondary);
  color: var(--color-text);
  padding: var(--padding-xl) 0;
  width: 100%;
  display: flex;
  justify-content: center;
}

.app-fabrics__inner {
  max-width: 1160px;
  width: 100%;
  padding: 0 var(--padding-l);
}

.app-fabrics__heading {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  margin-bottom: var(--padding-l);
  text-align: start;
  margin-top: 120px;
}

.app-fabrics__grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--padding-l);
  margin-bottom: 120px;
}

.app-fabrics__item {
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  border-radius: var(--radius-md);
  padding: var(--padding-m);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  text-align: left;
  position: relative;
  min-height: 140px;
}

.app-fabrics__item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: var(--radius-md);
  background: rgba(0, 0, 0, 0.2);
}

.app-fabrics__item--1 {
  width: 460px;
  height: 210px;
}

.app-fabrics__item--2 {
  width: 260px;
  height: 210px;
}

.app-fabrics__item--3 {
  width: 360px;
  height: 210px;
}

.app-fabrics__item--4 {
  width: 260px;
  height: 210px;
}

.app-fabrics__item--5 {
  width: 360px;
  height: 210px;
}

.app-fabrics__item--6 {
  width: 460px;
  height: 210px;
}

.app-fabrics__name {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  color: var(--color-primary);
  background: var(--color-decoration);
  padding: 4px 12px;
  border-radius: var(--radius-sm);
  position: relative;
  z-index: 1;
  line-height: 1.3;
}

@media (max-width: 1024px) {
  .app-fabrics__grid {
    gap: var(--padding-m);
    justify-content: center;
  }

  .app-fabrics__item--1,
  .app-fabrics__item--2,
  .app-fabrics__item--3,
  .app-fabrics__item--4,
  .app-fabrics__item--5,
  .app-fabrics__item--6 {
    width: 280px;
    height: 160px;
  }

  .app-fabrics__heading {
    font-size: var(--font-size-xl);
  }

  .app-fabrics__item {
    min-height: 120px;
    padding: var(--padding-m);
  }

  .app-fabrics__name {
    font-size: var(--font-size-sm);
  }
}

@media (max-width: 768px) {
  .app-fabrics__inner {
    padding: 0 var(--padding-s);
  }

  .app-fabrics__grid {
    gap: var(--padding-s);
  }

  .app-fabrics__item--1,
  .app-fabrics__item--2,
  .app-fabrics__item--3,
  .app-fabrics__item--4,
  .app-fabrics__item--5,
  .app-fabrics__item--6 {
    width: 160px;
    height: 120px;
  }

  .app-fabrics__item {
    min-height: 100px;
    padding: var(--padding-s);
  }

  .app-fabrics__heading {
    font-size: var(--font-size-lg);
  }

  .app-fabrics__name {
    font-size: var(--font-size-xs);
  }
}

@media (max-width: 480px) {
  .app-fabrics__grid {
    gap: var(--padding-xs);
  }

  .app-fabrics__item--1,
  .app-fabrics__item--2,
  .app-fabrics__item--3,
  .app-fabrics__item--4,
  .app-fabrics__item--5,
  .app-fabrics__item--6 {
    width: 140px;
    height: 100px;
  }

  .app-fabrics__item {
    min-height: 80px;
    padding: var(--padding-xs);
  }

  .app-fabrics__name {
    font-size: 10px;
    padding: 2px 8px;
    font-weight: 800;
  }
}
</style>