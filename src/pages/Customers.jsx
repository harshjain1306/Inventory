import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const API = 'http://localhost:8000/api/v1'

export default function Customers() {
  const [customers, setCustomers] = useState([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [showForm, setShowForm] = useState(false)

  const fetchCustomers = async () => {
    const res = await axios.get(`${API}/customers/`)
    setCustomers(res.data)
  }

  useEffect(() => { fetchCustomers() }, [])

  const handleSubmit = async () => {
    try {
      await axios.post(`${API}/customers/`, form)
      toast.success('Customer created!')
      setForm({ name: '', email: '', phone: '', address: '' })
      setShowForm(false)
      fetchCustomers()
    } catch (e) {
      toast.error(e.response?.data?.detail || 'Error creating customer')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this customer?')) return
    await axios.delete(`${API}/customers/${id}`)
    toast.success('Deleted!')
    fetchCustomers()
  }

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Customers</h1>
        <button style={styles.btn} onClick={() => setShowForm(!showForm)}>+ Add Customer</button>
      </div>

      {showForm && (
        <div style={styles.form}>
          <h3>New Customer</h3>
          {['name', 'email', 'phone', 'address'].map(field => (
            <input key={field} style={styles.input} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} />
          ))}
          <button style={styles.btn} onClick={handleSubmit}>Save Customer</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            {['ID', 'Name', 'Email', 'Phone', 'Address', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id} style={styles.tr}>
              <td style={styles.td}>{c.id}</td>
              <td style={styles.td}>{c.name}</td>
              <td style={styles.td}>{c.email}</td>
              <td style={styles.td}>{c.phone || '-'}</td>
              <td style={styles.td}>{c.address || '-'}</td>
              <td style={styles.td}>
                <button style={styles.deleteBtn} onClick={() => handleDelete(c.id)}>Delete</button>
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
  deleteBtn: { background: '#fee2e2', color: '#991b1b', border: 'none', padding: '6px 14px', borderRadius: 6, cursor: 'pointer', fontWeight: 500 },
}