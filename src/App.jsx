import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Customers from './pages/Customers'
import Orders from './pages/Orders'

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <div style={styles.layout}>
        <nav style={styles.sidebar}>
          <h2 style={styles.logo}>📦 Inventory</h2>
          <NavLink to="/" style={navStyle} end>🏠 Dashboard</NavLink>
          <NavLink to="/products" style={navStyle}>📦 Products</NavLink>
          <NavLink to="/customers" style={navStyle}>👥 Customers</NavLink>
          <NavLink to="/orders" style={navStyle}>🛒 Orders</NavLink>
        </nav>
        <main style={styles.main}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

const navStyle = ({ isActive }) => ({
  display: 'block', padding: '10px 16px', marginBottom: 4,
  borderRadius: 8, textDecoration: 'none',
  background: isActive ? '#4f46e5' : 'transparent',
  color: isActive ? '#fff' : '#cbd5e1', fontWeight: 500,
})

const styles = {
  layout: { display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', background: '#f1f5f9' },
  sidebar: { width: 200, background: '#1e293b', padding: '24px 12px', display: 'flex', flexDirection: 'column' },
  logo: { color: '#fff', marginBottom: 24, fontSize: 18, paddingLeft: 8 },
  main: { flex: 1, padding: 32, overflowY: 'auto' },
}