import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const API = 'http://localhost:8000/api/v1'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [customerId, setCustomerId] = useState('')
  const [items, setItems] = useState([{ product_id: '', quantity: 1 }])

  const fetchAll = async () => {
    const [o, c, p] = await Promise.all([
      axios.get(`${API}/orders/`),
      axios.get(`${API}/customers/`),
      axios.get(`${API}/products/`),
    ])
    setOrders(o.data); setCustomers(c.data); setProducts(p.data)
  }

  useEffect(() => { fetchAll() }, [])

  const addItem = () => setItems([...items, { product_id: '', quantity: 1 }])
  const updateItem = (i, field, val) => {
    const updated = [...items]; updated[i][field] = val; setItems(updated)
  }

  const handleSubmit = async () => {
    try {
      await axios.post(`${API}/orders/`, {
        customer_id: parseInt(customerId),
        items: items.map(i => ({ product_id: parseInt(i.product_id), quantity: parseInt(i.quantity) }))
      })
      toast.success('Order created!')
      setShowForm(false); setCustomerId(''); setItems([{ product_id: '', quantity: 1 }])
      fetchAll()
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Error creating order')
    }
  }

  const statusColors = { pending: '#fef9c3', confirmed: '#dcfce7', cancelled: '#fee2e2' }
  const statusText = { pending: '#854d0e', confirmed: '#166534', cancelled: '#991b1b' }

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Orders</h1>
        <button style={styles.btn} onClick={() => setShowForm(!showForm)}>+ New Order</button>
      </div>

      {showForm && (
        <div style={styles.form}>
          <h3>New Order</h3>
          <select style={styles.input} value={customerId} onChange={e => setCustomerId(e.target.value)}>
            <option value="">Select Customer</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <select style={{ ...styles.input, marginBottom: 0, flex: 2 }} value={item.product_id} onChange={e => updateItem(i, 'product_id', e.target.value)}>
                <option value="">Select Product</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.stock})</option>)}
              </select>
              <input style={{ ...styles.input, marginBottom: 0, flex: 1 }} type="number" min="1" placeholder="Qty"
                value={item.quantity} onChange={e => updateItem(i, 'quantity', e.target.value)} />
            </div>
          ))}
          <button style={{ ...styles.btn, background: '#0ea5e9', marginBottom: 12 }} onClick={addItem}>+ Add Item</button>
          <br />
          <button style={styles.btn} onClick={handleSubmit}>Place Order</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            {['ID', 'Customer', 'Items', 'Total', 'Status'].map(h => <th key={h} style={styles.th}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} style={styles.tr}>
              <td style={styles.td}>#{o.id}</td>
              <td style={styles.td}>{customers.find(c => c.id === o.customer_id)?.name || o.customer_id}</td>
              <td style={styles.td}>{o.items?.length || 0} item(s)</td>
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
    </div>
  )
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 24, fontWeight: 700, color: '#1e293b' },
  btn: { background: '#4f46e5', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  form: { background: '#fff', padding: 24, borderRadius: 12, marginBottom: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  input: { display: 'block', width: '100%', marginBottom: 12, padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, boxSizing: 'border-box' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  thead: { background: '#f8fafc' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#64748b' },
  tr: { borderTop: '1px solid #f1f5f9' },
  td: { padding: '12px 16px', fontSize: 14, color: '#1e293b' },
  badge: { padding: '3px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
}