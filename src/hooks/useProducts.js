import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'https://dummyjson.com/products'

/**
 * @returns {Object} products, loading, error, categories
 */
export const useProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await axios.get(API_URL)
        setProducts(response.data.products)
      } catch (err) {
        setError(err.message || 'Failed to fetch products')
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const categories = [...new Set(products.map((product) => product.category))].sort()

  return { products, loading, error, categories }
}

