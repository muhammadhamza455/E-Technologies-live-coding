<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{ product: Product }>()
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/products/${product.id}`" class="card__link">
      <img :src="product.thumbnail" :alt="product.title" class="card__image">
      <h2 class="card__title">{{ product.title }}</h2>
      <p class="card__price">${{ product.price }}</p>
    </NuxtLink>
    <FavoriteButton :id="product.id" class="card__favorite" />
  </article>
</template>
