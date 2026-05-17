import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
import Register from './pages/register.jsx'
import Login from './pages/login.jsx'
import Dashboard  from './component/admin/dashboard.jsx'
import ProtectedRoute from './component/protectedRoute.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/home.jsx'
import Rooms from './pages/Rooms.jsx'
import Payments from './pages/payments.jsx'
import Users from './pages/users.jsx'
import Customers from './pages/customers.jsx'
import Bookings from './pages/booking.jsx'
function App() {
  return (

      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/room" element={<Rooms />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
            <Bookings />
            <Payments />
            <Users />
            <Customers />
            <Rooms />
          </ProtectedRoute>
        } />
      </Routes>
      </BrowserRouter>
  )
}

export default App
