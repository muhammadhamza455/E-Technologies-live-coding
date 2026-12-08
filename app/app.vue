<script setup lang="ts">
const { restore } = useFavorites()

onMounted(restore)
</script>

<template>
  <div>
    <header class="header">
      <NuxtLink to="/" class="brand">Product Explorer</NuxtLink>
    </header>
    <main class="container">
      <NuxtPage />
    </main>
  </div>
</template>
