import './App.css'
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dresses from './pages/Dresses'
import Heels from './pages/Heels'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Bags from './pages/Bags'
import Jewellery from './pages/Jewellery'
import Watches from './pages/Watches'
import Checkout from './pages/Checkout'
import Wishlist from './pages/Wishlist'
import Account from './pages/Account'

export default function App() {
  const { pathname, search } = useLocation()
  useEffect(() => {
  window.scrollTo(0, 0)
}, [pathname, search])

  return <>
    <div className="loader" aria-hidden="true">ELVÉRA</div>
    <Navbar />
    <main key={pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dresses" element={<Dresses />} />
        <Route path="/heels" element={<Heels />} />
        <Route path="/bags" element={<Bags />} />
        <Route path="/jewellery" element={<Jewellery />} />
        <Route path="/watches" element={<Watches />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/shop" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account" element={<Account />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </main>
    <Footer />
  </>
}
