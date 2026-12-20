import { ref, watch, onWatcherCleanup } from 'vue'
import { getRoomById } from '@/api/rooms'

export function useRoom(roomId) {
  const room = ref(null)
  const isLoading = ref(true)

  watch(
    roomId,
    async (id) => {
      let isStale = false
      onWatcherCleanup(() => {
        isStale = true
      })

      isLoading.value = true
      room.value = null

      try {
        const result = await getRoomById(id)
        if (isStale) return
        room.value = result
      } finally {
        if (!isStale) isLoading.value = false
      }
    },
    { immediate: true },
  )

  return { room, isLoading }
}
