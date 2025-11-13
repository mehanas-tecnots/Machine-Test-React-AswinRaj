import { useCart } from '../context/CartContext'
import './ProductCard.css'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const isInStock = product.stock > 0

  const handleAddToCart = () => {
    if (isInStock) {
      addToCart(product)
    }
  }

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />
        {!isInStock && <div className="out-of-stock-badge">Out of Stock</div>}
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-rating">
          <span className="rating-stars">⭐</span>
          <span className="rating-value">{product.rating}</span>
        </div>
        <div className="product-footer">
          <p className="product-price">${product.price.toFixed(2)}</p>
          <button
            className={`add-to-cart-btn ${!isInStock ? 'disabled' : ''}`}
            onClick={handleAddToCart}
            disabled={!isInStock}
          >
            {isInStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

