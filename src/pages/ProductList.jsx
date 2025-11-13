import { useState, useMemo } from 'react'
import { useProducts } from '../hooks/useProducts'
import { useDebounce } from '../hooks/useDebounce'
import ProductCard from '../components/ProductCard'
import Notification from '../components/Notification'
import './ProductList.css'

const ProductList = () => {
  const { products, loading, error, categories } = useProducts()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')

 
  const debouncedSearchTerm = useDebounce(searchTerm, 300)

 
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products

 
    if (debouncedSearchTerm) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      )
    }

 
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    const sorted = [...filtered]
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating-high':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return sorted
  }, [products, debouncedSearchTerm, selectedCategory, sortBy])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">Error: {error}</p>
        <p className="error-subtitle">Please try refreshing the page.</p>
      </div>
    )
  }

  return (
    <div className="product-list-page">
      <Notification />
      <div className="page-header">
        <h2>Products</h2>
        <p className="product-count">
          Showing {filteredAndSortedProducts.length} of {products.length} products
        </p>
      </div>

      <div className="filters-container">
        <div className="filter-group">
          <label htmlFor="search">Search Products</label>
          <input
            id="search"
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort">Sort By</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating-high">Rating: High to Low</option>
          </select>
        </div>
      </div>

      {filteredAndSortedProducts.length === 0 ? (
        <div className="no-results">
          <p>No products found matching.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductList

