import axios from 'axios'
import { useState } from 'react'
import { Routes, Route } from 'react-router'
import { HomePage } from './pages/home/HomePage.jsx'
import { CheckoutPage } from './pages/checkout/CheckoutPage.jsx'
import { OrdersPage } from './pages/orders/OrdersPage.jsx'
import { TrackingPage } from './pages/TrackingPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const getCartItems = async () => {
      const response = await axios.get('/api/cart-items?expand=product');
      setCart(response.data);
    }
      
    getCartItems();    
  },[]);

  return (
    <Routes>
     <Route path='/' element={<HomePage cart={cart} />} />
     <Route path='/checkout' element={<CheckoutPage cart={cart} />} />
     <Route path='/orders' element={<OrdersPage cart={cart} />} />
     <Route path='/tracking/:orderId/:productId' element={<TrackingPage cart={cart} />} />
     <Route path='*' element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
