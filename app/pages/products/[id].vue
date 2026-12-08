<script setup lang="ts">
import type { Product } from '~/types/product'

const route = useRoute()

const { data: product, status, error } = useFetch<Product>(
  `https://dummyjson.com/products/${route.params.id}`,
)
</script>

<template>
  <div>
    <NuxtLink to="/" class="back">
      Back to products
    </NuxtLink>

    <p v-if="status === 'pending'" class="message">
      Loading product...
    </p>

    <p v-else-if="error || !product" class="message">
      Product not found.
    </p>

    <article v-else class="detail">
      <img :src="product.thumbnail" :alt="product.title" class="detail__image">
      <div>
        <h1>{{ product.title }}</h1>
        <p class="detail__price">${{ product.price }}</p>
        <p class="detail__rating">★ {{ product.rating }}</p>
        <p>{{ product.description }}</p>
        <FavoriteButton :id="product.id" />
      </div>
    </article>
  </div>
</template>
