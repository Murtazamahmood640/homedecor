export const formatPrice = (price) => {
  return `₹${price.toLocaleString("en-IN")}`
}

export const formatRating = (rating) => {
  return Number.parseFloat(rating).toFixed(1)
}

export const searchItems = (items, searchTerm) => {
  if (!searchTerm) return items

  return items.filter(
    (item) =>
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase()),
  )
}

export const filterByCategory = (items, category) => {
  if (!category || category === "all") return items
  return items.filter((item) => item.category === category)
}

export const sortItems = (items, sortBy) => {
  const sorted = [...items]

  switch (sortBy) {
    case "name":
      return sorted.sort((a, b) => (a.name || a.title).localeCompare(b.name || b.title))
    case "price-low":
      return sorted.sort((a, b) => (a.price || a.cost) - (b.price || b.cost))
    case "price-high":
      return sorted.sort((a, b) => (b.price || b.cost) - (a.price || a.cost))
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating)
    default:
      return sorted
  }
}

export const generateStars = (rating) => {
  const stars = []
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0

  for (let i = 0; i < fullStars; i++) {
    stars.push("★")
  }

  if (hasHalfStar) {
    stars.push("☆")
  }

  while (stars.length < 5) {
    stars.push("☆")
  }

  return stars.join("")
}

export const calculateWishlistTotal = (wishlistItems) => {
  return wishlistItems.reduce((total, item) => total + (item.price || 0), 0)
}
