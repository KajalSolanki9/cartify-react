import React from 'react'
import { motion } from "framer-motion";
import Navbar from "./components/Navbar"
import {Routes,Route} from "react-router-dom"
import Home from "./pages/Home"

import Cart from "./pages/Cart"
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Checkout from './pages/Checkout'
import Payment from "./pages/Payment";
import PaymentFailed from "./pages/PaymentFailed";
import OrderSuccess from  "./pages/OrderSuccess"
import PrivateRoute from './components/PrivateRoute'
import OrderHistory from './pages/OrderHistory'

const App = () => {
  return (
    <motion.div 
     initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }} > 
    <div className='bg-slate-900'>
      <Navbar/>
    </div>
   
 <Routes>
      <Route path='/' element={<Home/>}/>
 
      <Route path='/cart' element={<Cart/>}/>
      
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password" element={<ResetPassword />} />
  <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          }
        />    
        <Route path="/payment" element={<Payment />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />
<Route path="/order-success" element={<OrderSuccess />} />
<Route path="/orders" element={<OrderHistory />} />

    </Routes>
  
   
    </motion.div>
  )
}

export default App
