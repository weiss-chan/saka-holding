<template>
  <div class="catalog-filters">
    <div class="catalog-filters__price">
      <div class="catalog-filters__price-track" @click="handleTrackClick">
        <div class="catalog-filters__price-line">
          <div class="catalog-filters__price-fill" :style="{ width: fillWidth + '%' }"></div>
        </div>
        <div
          class="catalog-filters__price-thumb"
          :style="{ left: thumbPosition + '%' }"
          @mousedown="startDrag"
          @touchstart="startDrag"
        ></div>
      </div>
      <div class="catalog-filters__price-labels">
        <span class="catalog-filters__price-label">{{ minPrice }}₽</span>
        <span class="catalog-filters__price-label">{{ maxPrice }}₽</span>
      </div>
    </div>

    <div class="catalog-filters__group">
      <div class="catalog-filters__group-header">
        <h4 class="catalog-filters__group-title">Качество</h4>
        <span class="catalog-filters__group-arrow">ᐳ</span>
      </div>
    </div>

    <div class="catalog-filters__group">
      <div class="catalog-filters__group-header">
        <h4 class="catalog-filters__group-title">Тип полотна</h4>
        <span class="catalog-filters__group-arrow">ᐯ</span>
      </div>
      <ul class="catalog-filters__list">
        <li v-for="item in fabricTypes" :key="item">
          <label class="catalog-filters__checkbox">
            <input type="checkbox" />
            <span>{{ item }}</span>
          </label>
        </li>
      </ul>
    </div>

    <div class="catalog-filters__group">
      <div class="catalog-filters__group-header">
        <h4 class="catalog-filters__group-title">Цвет</h4>
        <span class="catalog-filters__group-arrow">ᐯ</span>
      </div>
      <div class="catalog-filters__colors-grid">
        <button
          v-for="color in allColors"
          :key="color"
          class="catalog-filters__color"
          :style="{ background: color }"
        />
      </div>
    </div>

    <div class="catalog-filters__group">
      <div class="catalog-filters__group-header">
        <h4 class="catalog-filters__group-title">Цвет</h4>
        <span class="catalog-filters__group-arrow">ᐯ</span>
      </div>
      <ul class="catalog-filters__list">
        <li v-for="item in colorItems" :key="item.name">
          <label class="catalog-filters__color-checkbox">
            <span
              class="catalog-filters__color-dot"
              :style="{ background: item.color }"
            />
            <span>{{ item.name }}</span>
          </label>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'

const minPrice = ref(0)
const maxPrice = ref(10000)
const currentValue = ref(5000)
const isDragging = ref(false)

const fabricTypes = [
  'Кулирная гладь',
  'Рибана',
  'Пике',
  'Интерлок',
  'Футер 2-х нитка',
  'Футер 3-х нитка',
  'Кашкорсе к 2х нитке',
  'Кашкорсе к 3х нитке',
  'Double Face'
]

const allColors = [
  '#F5DC41', '#007C7A', '#263669', '#4A7AB8', '#B2092C',
  '#B5A0C9', '#FC8B23', '#C8C8C8', '#DBC08D', '#FFF',
  '#B5A0C9', '#FC8B23', '#BFA470', '#F5DC41', '#007C7A'
]

const colorItems = [
  { name: 'Желтый', color: '#F5DC41' },
  { name: 'Темно-зеленый', color: '#007C7A' },
  { name: 'Синий', color: '#263669' },
  { name: 'Темно-голубой', color: '#4A7AB8' },
  { name: 'Красно-пурпурно-бордовый', color: '#B2092C' },
  { name: 'Нежненький', color: '#B5A0C9' }
]

const thumbPosition = computed(() => {
  return ((currentValue.value - minPrice.value) / (maxPrice.value - minPrice.value)) * 100
})

const fillWidth = computed(() => {
  return thumbPosition.value
})

function updateValue(clientX: number) {
  const track = document.querySelector('.catalog-filters__price-track')
  if (!track) return
  const rect = track.getBoundingClientRect()
  const percent = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1)
  currentValue.value = Math.round(minPrice.value + percent * (maxPrice.value - minPrice.value))
}

function handleTrackClick(event: MouseEvent) {
  updateValue(event.clientX)
}

function startDrag(event: MouseEvent | TouchEvent) {
  isDragging.value = true
  const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX
  updateValue(clientX)
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchmove', onDrag)
  document.addEventListener('touchend', stopDrag)
}

function onDrag(event: MouseEvent | TouchEvent) {
  if (!isDragging.value) return
  const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX
  updateValue(clientX)
}

function stopDrag() {
  isDragging.value = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('touchend', stopDrag)
}

onUnmounted(() => {
  stopDrag()
})
</script>

<style scoped>
.catalog-filters {
  background: var(--bg-color);
  color: var(--color-primary);
  display: flex;
  flex-direction: column;
  gap: var(--padding-l);
}

.catalog-filters__price {
  display: flex;
  flex-direction: column;
  gap: var(--padding-xs);
}

.catalog-filters__price-track {
  position: relative;
  height: 6px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 3px;
  cursor: pointer;
}

.catalog-filters__price-line {
  position: relative;
  width: 100%;
  height: 100%;
}

.catalog-filters__price-fill {
  height: 100%;
  background: var(--color-decoration);
  border-radius: 3px;
  transition: width 0.1s ease;
}

.catalog-filters__price-thumb {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--color-decoration);
  border: 2px solid var(--color-text);
  cursor: pointer;
  transition: left 0.1s ease;
}

.catalog-filters__price-labels {
  display: flex;
  justify-content: space-between;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.catalog-filters__price-label {
  color: var(--color-primary);
}

.catalog-filters__group {
  background: rgba(0, 0, 0, 0.06);
  border-radius: var(--radius-md);
  padding: var(--padding-m);
}

.catalog-filters__group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.catalog-filters__group-title {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin: 0;
}

.catalog-filters__group-arrow {
  font-size: var(--font-size-xs);
  color: var(--color-primary);
  opacity: 0.4;
  cursor: pointer;
  transition: opacity 0.2s;
}

.catalog-filters__group-arrow:hover {
  opacity: 1;
}

.catalog-filters__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--padding-xs);
  margin-top: var(--padding-xs);
}

.catalog-filters__checkbox {
  display: flex;
  align-items: center;
  gap: var(--padding-xs);
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.2s;
}

.catalog-filters__checkbox:hover {
  opacity: 1;
}

.catalog-filters__checkbox input[type="checkbox"] {
  width: 14px;
  height: 14px;
  accent-color: var(--color-primary);
  cursor: pointer;
  flex-shrink: 0;
}

.catalog-filters__colors-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: var(--padding-xs);
  margin-top: var(--padding-xs);
}

.catalog-filters__color {
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  border: 2px solid var(--color-border);
  cursor: pointer;
  transition: border-color 0.2s, transform 0.2s;
  padding: 0;
  width: 100%;
}

.catalog-filters__color:hover {
  border-color: var(--color-primary);
  transform: scale(1.05);
}

.catalog-filters__color-checkbox {
  display: flex;
  align-items: center;
  gap: var(--padding-xs);
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.2s;
}

.catalog-filters__color-checkbox:hover {
  opacity: 1;
}

.catalog-filters__color-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  flex-shrink: 0;
}

@media (max-width: 1024px) {
  .catalog-filters {
    display: none !important;
  }
}

@media (max-width: 768px) {
  .catalog-filters {
    display: none !important;
  }
}
</style>