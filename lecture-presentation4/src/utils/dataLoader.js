export const loadDesigns = async () => {
  try {
    const response = await fetch("/data/designs.json")
    const data = await response.json()
    return data.designs
  } catch (error) {
    console.error("Error loading designs:", error)
    return []
  }
}

export const loadProducts = async () => {
  try {
    const response = await fetch("/data/products.json")
    const data = await response.json()
    return data.products
  } catch (error) {
    console.error("Error loading products:", error)
    return []
  }
}

export const loadDesigners = async () => {
  try {
    const response = await fetch("/data/designers.json")
    const data = await response.json()
    return data.designers
  } catch (error) {
    console.error("Error loading designers:", error)
    return []
  }
}

export const loadReviews = async () => {
  try {
    const response = await fetch("/data/reviews.json")
    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error loading reviews:", error)
    return { productReviews: [], designReviews: [] }
  }
}
