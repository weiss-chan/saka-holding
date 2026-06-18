<template>
  <div class="catalog-grid">
    <div class="catalog-grid__inner">
      <div class="catalog-grid__list">
        <FabricCard
          v-for="(item, index) in items"
          :key="index"
          :image-src="item.imageSrc"
          :title="item.title"
          :price="item.price"
          :width="item.width"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FabricCard from '@/components/ui/FabricCard.vue'

import Fabric1 from '@/assets/images/Fabric1.png'
import Fabric2 from '@/assets/images/Fabric2.png'
import Fabric3 from '@/assets/images/Fabric3.png'
import Fabric4 from '@/assets/images/Fabric4.png'
import Fabric5 from '@/assets/images/Fabric1.png'
import Fabric6 from '@/assets/images/Fabric2.png'
import Fabric7 from '@/assets/images/Fabric3.png'
import Fabric8 from '@/assets/images/Fabric4.png'
import Fabric9 from '@/assets/images/Fabric1.png'
import Fabric10 from '@/assets/images/Fabric2.png'
import Fabric11 from '@/assets/images/Fabric3.png'
import Fabric12 from '@/assets/images/Fabric4.png'

const items = [
  { imageSrc: Fabric1, title: 'Кулинарная гладь', price: '13', width: '180' },
  { imageSrc: Fabric2, title: 'Кулинарная гладь', price: '122,4', width: '180' },
  { imageSrc: Fabric3, title: 'Кулинарная гладь', price: '13,84', width: '180' },
  { imageSrc: Fabric4, title: 'Кулинарная гладь', price: '11,4', width: '180' },
  { imageSrc: Fabric5, title: 'Кулинарная гладь', price: '13', width: '180' },
  { imageSrc: Fabric6, title: 'Кулинарная гладь', price: '122,4', width: '180' },
  { imageSrc: Fabric7, title: 'Кулинарная гладь', price: '13', width: '180' },
  { imageSrc: Fabric8, title: 'Кулинарная гладь', price: '122,4', width: '180' },
  { imageSrc: Fabric9, title: 'Кулинарная гладь', price: '13,84', width: '180' },
  { imageSrc: Fabric10, title: 'Кулинарная гладь', price: '11,4', width: '180' },
  { imageSrc: Fabric11, title: 'Кулинарная гладь', price: '13', width: '180' },
  { imageSrc: Fabric12, title: 'Кулинарная гладь', price: '122,4', width: '180' }
]
</script>

<style scoped>
.catalog-grid {
  padding: var(--padding-l) 0;
  background: var(--bg-color);
}

.catalog-grid__inner {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 var(--padding-l);
}

.catalog-grid__list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--padding-l);
}

@media (max-width: 697px) {
  .catalog-grid__inner {
    padding: 0 var(--padding-s);
  }

  .catalog-grid__list {
    grid-template-columns: 1fr;
    gap: var(--padding-s);
  }

  .catalog-grid__list > *:nth-child(n+5) {
    display: none;
  }
}

@media (min-width: 698px) and (max-width: 1024px) {
  .catalog-grid__list {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--padding-m);
  }

  .catalog-grid__list > *:nth-child(n+5) {
    display: none;
  }
}
</style>