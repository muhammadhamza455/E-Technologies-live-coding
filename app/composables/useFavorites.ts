const STORAGE_KEY = 'favorites'

export function useFavorites() {
  const favorites = useState<number[]>('favorites', () => [])

  function restore() {
    try {
      favorites.value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      favorites.value = []
    }
  }

  function isFavorite(id: number) {
    return favorites.value.includes(id)
  }

  function toggleFavorite(id: number) {
    favorites.value = isFavorite(id)
      ? favorites.value.filter(favId => favId !== id)
      : [...favorites.value, id]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
  }

  return { favorites, isFavorite, toggleFavorite, restore }
}
