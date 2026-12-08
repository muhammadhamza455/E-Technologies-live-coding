<script setup lang="ts">
import type { Product } from '~/types/product'

const { data, status, error, refresh } = useFetch<{ products: Product[] }>(
  'https://dummyjson.com/products?limit=20',
)

const search = ref('')

const filteredProducts = computed(() => {
  const products = data.value?.products || []
  const term = search.value.trim().toLowerCase()
  return products.filter(product => product.title.toLowerCase().includes(term))
})
</script>

<template>
  <div>
    <h1>Products</h1>

    <input
      v-model="search"
      type="search"
      class="search"
      placeholder="Search products by title"
      aria-label="Search products by title"
    >

    <p v-if="status === 'pending'" class="message">
      Loading products...
    </p>

    <div v-else-if="error" class="message">
      <p>Could not load products.</p>
      <button type="button" class="button" @click="refresh()">
        Try again
      </button>
    </div>

    <p v-else-if="!filteredProducts.length" class="message">
      No products found.
    </p>

    <div v-else class="grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>
