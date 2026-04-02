import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { seedData } from './data/seed'
import Menu from './pages/Menu'
import Carrinho from './pages/Carrinho'
import Cozinha from './pages/Cozinha'

seedData()

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="grain-overlay" />
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/cozinha" element={<Cozinha />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
