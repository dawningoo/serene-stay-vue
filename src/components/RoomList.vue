<script setup>
import { ref, onMounted } from 'vue'
import RoomCard from './RoomCard.vue'
import { getRooms } from '@/api/rooms'

const rooms = ref([])

onMounted(async () => {
  rooms.value = await getRooms()
})
</script>

<template>
  <section id="rooms" class="rooms">
    <div class="container">
      <div class="rooms__heading">
        <span>OUR ROOMS</span>
        <h2>精選房型</h2>
        <p>不同的旅程，同樣的舒適，找到最適合您的房間。</p>
      </div>
      <ul class="rooms__list">
        <RoomCard v-for="room in rooms" :key="room.id" :room="room" />
      </ul>
      <div class="rooms__more">
        <RouterLink class="rooms__cta" to="/rooms">查看全部房型</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.rooms {
  margin-bottom: var(--space-80);

  &__heading {
    text-align: center;
    margin-bottom: var(--space-24);

    span,
    p {
      font-weight: var(--font-weight-bold);
      color: var(--color-text-secondary);
    }

    h2 {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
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
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  &__more {
    text-align: center;
    margin-top: var(--space-32);
  }

  &__cta {
    color: var(--color-primary);
    border: 1px solid var(--color-primary);
    border-radius: var(--radius-full);
    transition:
      color 300ms ease,
      background-color 300ms ease;
    display: inline-block;
    padding: var(--space-8) var(--space-32);

    &:hover {
      color: var(--color-text-light);
      background-color: var(--color-primary);
    }
  }
}
</style>
