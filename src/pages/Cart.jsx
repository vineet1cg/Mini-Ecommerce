import { useMemo } from 'react'
import { useCart } from '../context/CartContext.jsx'

function Cart() {
  const { items, totalPrice } = useCart()
  const currency = useMemo(() => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
  }, [])

  if (!items.length) {
    return <div className="status-message">Cart is empty</div>
  }

  const totalItems = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Cart</h1>
        <div className="cart-summary glass-card">
          <span>Items: {totalItems}</span>
          <span>Total: {currency.format(totalPrice)}</span>
        </div>
      </div>
      <div className="cart-list">
        {items.map((item) => (
          <div key={item.id} className="cart-item glass-card">
            <div className="cart-item-image-wrapper">
              <img
                src={item.image}
                alt={item.title}
                className="cart-item-image"
              />
            </div>
            <div className="cart-item-info">
              <h2 className="cart-item-title">{item.title}</h2>
              <p className="cart-item-price">
                {currency.format(item.price)} × {item.quantity}
              </p>
              <p className="cart-item-subtotal">
                Subtotal: {currency.format(item.price * item.quantity)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Cart
