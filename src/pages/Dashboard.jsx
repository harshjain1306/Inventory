import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'http://localhost:8000/api/v1'

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, customers: 0, orders: 0, revenue: 0, lowStock: [], recentOrders: [] })

  useEffect(() => {
    const fetch = async () => {
      const [p, c, o] = await Promise.all([
        axios.get(`${API}/products/`),
        axios.get(`${API}/customers/`),
        axios.get(`${API}/orders/`),
      ])
      const revenue = o.data.filter(x => x.status !== 'cancelled').reduce((s, x) => s + x.total_amount, 0)
      const lowStock = p.data.filter(x => x.stock <= 5)
      setStats({ products: p.data.length, customers: c.data.length, orders: o.data.length, revenue, lowStock, recentOrders: o.data.slice(-5).reverse() })
    }
    fetch()
  }, [])

  const statusColors = { pending: '#fef9c3', confirmed: '#dcfce7', cancelled: '#fee2e2' }
  const statusText = { pending: '#854d0e', confirmed: '#166534', cancelled: '#991b1b' }

  return (
    <div>
      <h1 style={styles.title}>Dashboard</h1>
      <div style={styles.grid}>
        {[
          { label: 'Total Products', value: stats.products, icon: '📦', color: '#4f46e5' },
          { label: 'Total Customers', value: stats.customers, icon: '👥', color: '#0ea5e9' },
          { label: 'Total Orders', value: stats.orders, icon: '🛒', color: '#f59e0b' },
          { label: 'Total Revenue', value: `₹${stats.revenue.toFixed(2)}`, icon: '💰', color: '#10b981' },
        ].map(card => (
          <div key={card.label} style={styles.card}>
            <div style={{ ...styles.iconBox, background: card.color }}>{card.icon}</div>
            <div>
              <div style={styles.cardValue}>{card.value}</div>
              <div style={styles.cardLabel}>{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.row}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Recent Orders</h2>
          {stats.recentOrders.length === 0 ? <p style={styles.empty}>No orders yet</p> : (
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  {['Order ID', 'Total', 'Status'].map(h => <th key={h} style={styles.th}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map(o => (
                  <tr key={o.id} style={styles.tr}>
                    <td style={styles.td}>#{o.id}</td>
                    <td style={styles.td}>₹{o.total_amount}</td>
                    <td style={styles.td}>
                      <span style={{ ...styles.badge, background: statusColors[o.status], color: statusText[o.status] }}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>⚠️ Low Stock Products</h2>
          {stats.lowStock.length === 0
            ? <p style={styles.empty}>All products have sufficient stock</p>
            : stats.lowStock.map(p => (
              <div key={p.id} style={styles.lowStockItem}>
                <span>{p.name}</span>
                <span style={{ ...styles.badge, background: '#fee2e2', color: '#991b1b' }}>Stock: {p.stock}</span>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

const styles = {
  title: { fontSize: 24, fontWeight: 700, color: '#1e293b', marginBottom: 24 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 },
  card: { background: '#fff', borderRadius: 12, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  iconBox: { width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 },
  cardValue: { fontSize: 22, fontWeight: 700, color: '#1e293b' },
  cardLabel: { fontSize: 13, color: '#64748b', marginTop: 2 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 },
  section: { background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  sectionTitle: { fontSize: 16, fontWeight: 600, color: '#1e293b', marginBottom: 16, marginTop: 0 },
  empty: { color: '#94a3b8', fontSize: 14 },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#f8fafc' },
  th: { padding: '10px 12px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#64748b' },
  tr: { borderTop: '1px solid #f1f5f9' },
  td: { padding: '10px 12px', fontSize: 14, color: '#1e293b' },
  badge: { padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
  lowStockItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9', fontSize: 14 },
}