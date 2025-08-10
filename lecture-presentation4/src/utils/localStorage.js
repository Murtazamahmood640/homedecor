export const getWishlist = () => {
  try {
    const wishlist = localStorage.getItem("homestyler-wishlist")
    return wishlist ? JSON.parse(wishlist) : []
  } catch (error) {
    console.error("Error getting wishlist:", error)
    return []
  }
}

export const addToWishlist = (product) => {
  try {
    const wishlist = getWishlist()
    const exists = wishlist.find((item) => item.id === product.id)

    if (!exists) {
      wishlist.push(product)
      localStorage.setItem("homestyler-wishlist", JSON.stringify(wishlist))
      return true
    }
    return false
  } catch (error) {
    console.error("Error adding to wishlist:", error)
    return false
  }
}

export const removeFromWishlist = (productId) => {
  try {
    const wishlist = getWishlist()
    const filtered = wishlist.filter((item) => item.id !== productId)
    localStorage.setItem("homestyler-wishlist", JSON.stringify(filtered))
    return true
  } catch (error) {
    console.error("Error removing from wishlist:", error)
    return false
  }
}

export const isInWishlist = (productId) => {
  const wishlist = getWishlist()
  return wishlist.some((item) => item.id === productId)
}
