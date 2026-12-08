<script setup lang="ts">
defineProps<{ id: number }>()

const { isFavorite, toggleFavorite } = useFavorites()
</script>

<template>
  <button
    type="button"
    class="favorite"
    :class="{ 'favorite--active': isFavorite(id) }"
    :aria-label="isFavorite(id) ? 'Remove from favorites' : 'Add to favorites'"
    @click.prevent="toggleFavorite(id)"
  >
    {{ isFavorite(id) ? '★' : '☆' }}
  </button>
</template>
