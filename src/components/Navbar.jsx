import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function Navbar() {
  const { cartCount } = useCart()

  return (
    <nav className="navbar">
      <div className="navbar-brand">Mini Store</div>
      <div className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Products
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Cart ({cartCount})
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          About
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
