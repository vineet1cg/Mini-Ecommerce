import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

function Products() {
  const { addToCart } = useCart()
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const fetchProducts = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch('https://fakestoreapi.com/products', {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }
        const data = await response.json()
        setProducts(data)
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setError('Could not load products. Please try again.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
    return () => controller.abort()
  }, [])

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(products.map((item) => item.category)))]
  }, [products])

  const filtered = useMemo(() => {
    return selectedCategory === 'All'
      ? products
      : products.filter((item) => item.category === selectedCategory)
  }, [products, selectedCategory])

  const currency = useMemo(() => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
  }, [])

  if (loading) {
    return <div className="status-message">Loading...</div>
  }

  if (error) {
    return <div className="status-message error">{error}</div>
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Products</h1>
        <div className="filter">
          <label htmlFor="category-select">Category</label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="products-grid fade-in-grid">
        {filtered.map((product) => (
          <div key={product.id} className="product-card glass-card">
            <div className="product-image-wrapper">
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
            </div>
            <h2 className="product-title">
              {product.title.length > 40
                ? `${product.title.slice(0, 37)}...`
                : product.title}
            </h2>
            <p className="product-category">{product.category}</p>
            <div className="product-footer">
              <span className="product-price">{currency.format(product.price)}</span>
              <button
                type="button"
                className="btn-pill add-to-cart-button"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
