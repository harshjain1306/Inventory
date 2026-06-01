import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const API = 'http://localhost:8000/api/v1'

export default function Products() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ name: '', sku: '', description: '', price: '', stock: '' })
  const [showForm, setShowForm] = useState(false)

  const fetchProducts = async () => {
    const res = await axios.get(`${API}/products/`)
    setProducts(res.data)
  }

  useEffect(() => { fetchProducts() }, [])

  const handleSubmit = async () => {
    try {
      await axios.post(`${API}/products/`, { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) })
      toast.success('Product created!')
      setForm({ name: '', sku: '', description: '', price: '', stock: '' })
      setShowForm(false)
      fetchProducts()
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Error creating product')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    await axios.delete(`${API}/products/${id}`)
    toast.success('Deleted!')
    fetchProducts()
  }

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Products</h1>
        <button style={styles.btn} onClick={() => setShowForm(!showForm)}>+ Add Product</button>
      </div>

      {showForm && (
        <div style={styles.form}>
          <h3>New Product</h3>
          {['name', 'sku', 'description', 'price', 'stock'].map(field => (
            <input key={field} style={styles.input} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} />
          ))}
          <button style={styles.btn} onClick={handleSubmit}>Save Product</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            {['ID', 'Name', 'SKU', 'Price', 'Stock', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} style={styles.tr}>
              <td style={styles.td}>{p.id}</td>
              <td style={styles.td}>{p.name}</td>
              <td style={styles.td}><span style={styles.badge}>{p.sku}</span></td>
              <td style={styles.td}>₹{p.price}</td>
              <td style={styles.td}>
                <span style={{ ...styles.badge, background: p.stock > 0 ? '#dcfce7' : '#fee2e2', color: p.stock > 0 ? '#166534' : '#991b1b' }}>
                  {p.stock}
                </span>
              </td>
              <td style={styles.td}>
                <button style={styles.deleteBtn} onClick={() => handleDelete(p.id)}>Delete</button>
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
  badge: { background: '#f1f5f9', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500 },
  deleteBtn: { background: '#fee2e2', color: '#991b1b', border: 'none', padding: '6px 14px', borderRadius: 6, cursor: 'pointer', fontWeight: 500 },
}