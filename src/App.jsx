import { Routes, Route } from 'react-router-dom'
import './luxury-glass.css'
import Navbar from './components/Navbar.jsx'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'
import About from './pages/About.jsx'

function App() {
  return (
    <div className="app-root luxury-theme">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
