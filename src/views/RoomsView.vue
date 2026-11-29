<script setup>
import { ref, onMounted, computed } from 'vue'
import RoomCard from '@/components/RoomCard.vue'
import { getRooms } from '@/api/rooms'

const rooms = ref([])
const isLoading = ref(true)

onMounted(async () => {
  rooms.value = await getRooms()
  isLoading.value = false
})

const selectedGuests = ref(0)
const sortOrder = ref('default')

const filteredRooms = computed(() => {
  if (selectedGuests.value === 0) {
    return rooms.value
  }
  return rooms.value.filter((room) => selectedGuests.value <= room.maxGuests)
})

const sortedRooms = computed(() => {
  if (sortOrder.value === 'default') {
    return filteredRooms.value
  }
  const result = [...filteredRooms.value]
  if (sortOrder.value === 'asc') {
    result.sort((a, b) => a.price - b.price)
  }
  if (sortOrder.value === 'desc') {
    result.sort((a, b) => b.price - a.price)
  }
  return result
})
</script>

<template>
  <div class="rooms">
    <div class="container">
      <h1 class="rooms__title">全部房型</h1>
      <div class="rooms__filters">
        <div class="rooms__filter">
          <label for="selectedGuests">入住人數</label>
          <select v-model.number="selectedGuests" id="selectedGuests">
            <option :value="0">不限</option>
            <option :value="1">1位</option>
            <option :value="2">2位</option>
            <option :value="3">3位</option>
            <option :value="4">4位</option>
          </select>
        </div>
        <div class="rooms__filter">
          <label for="sortOrder">排序方式</label>
          <select v-model="sortOrder" id="sortOrder">
            <option value="default">推薦</option>
            <option value="asc">價格↑</option>
            <option value="desc">價格↓</option>
          </select>
        </div>
      </div>
      <p v-if="isLoading" role="status">載入中…</p>
      <p v-else-if="filteredRooms.length === 0">找不到符合條件的房型</p>
      <ul v-else class="rooms__list">
        <RoomCard v-for="room in sortedRooms" :key="room.id" :room="room" />
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.rooms {
  margin: var(--space-24) auto var(--space-80);

  &__filters {
    display: grid;
    gap: var(--space-24);
    margin-bottom: var(--space-32);

    @include up(sm) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  &__filter {
    display: grid;
    gap: var(--space-8);
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);

    label {
      font-weight: var(--font-weight-bold);
    }

    select {
      padding: var(--space-8);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-8);
      font: inherit;
    }
  }

  &__list {
    display: grid;
    gap: var(--space-24);
    grid-template-columns: minmax(0, 1fr);

    @include up(sm) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @include up(lg) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  &__title {
    font-size: var(--font-size-2xl);
    text-align: center;
    padding-bottom: var(--space-8);
    margin-bottom: var(--space-32);
    border-bottom: 1px solid var(--color-border);
  }
}
</style>
