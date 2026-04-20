import React, { useState, useEffect } from 'react'

const EMPTY = { name: '', description: '', price: '', stock: '', category: 'Electronics' }
const CATS  = ['Electronics', 'Peripherals', 'Furniture', 'Software', 'Other']

export default function ProductForm({ onSubmit, editData, onCancel, loading }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    setForm(editData
      ? { ...editData, price: editData.price?.toString(), stock: editData.stock?.toString() }
      : EMPTY)
  }, [editData])

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = e => {
    e.preventDefault()
    onSubmit({ ...form, price: parseFloat(form.price), stock: parseInt(form.stock, 10) })
  }

  const isEdit = !!editData

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div style={s.pill}>{isEdit ? '✎ EDIT' : '+ NEW'}</div>
        <h2 style={s.title}>{isEdit ? 'Edit Product' : 'Add Product'}</h2>
      </div>

      <form onSubmit={submit} style={s.form}>
        {[
          { name: 'name',        label: 'Product Name',  type: 'text',   placeholder: 'e.g. MacBook Pro' },
          { name: 'description', label: 'Description',   type: 'text',   placeholder: 'Short description' },
          { name: 'price',       label: 'Price ($)',      type: 'number', placeholder: '99.99' },
          { name: 'stock',       label: 'Stock Qty',      type: 'number', placeholder: '10' },
        ].map(({ name, label, type, placeholder }) => (
          <div key={name} style={s.field}>
            <label style={s.label}>{label}</label>
            <input
              style={s.input}
              type={type} name={name}
              value={form[name]} onChange={handle}
              placeholder={placeholder}
              required={name === 'name' || name === 'price'}
              step={name === 'price' ? '0.01' : undefined}
              min={name === 'price' || name === 'stock' ? '0' : undefined}
            />
          </div>
        ))}

        <div style={s.field}>
          <label style={s.label}>Category</label>
          <select style={{ ...s.input, ...s.sel }} name="category" value={form.category} onChange={handle}>
            {CATS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div style={s.btns}>
          {isEdit && (
            <button type="button" onClick={onCancel} style={s.cancel}>Cancel</button>
          )}
          <button type="submit" disabled={loading} style={s.submit}>
            {loading ? 'Saving…' : isEdit ? '✓ Update' : '+ Add Product'}
          </button>
        </div>
      </form>
    </div>
  )
}

const s = {
  wrap: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '24px',
    boxShadow: 'var(--shadow)',
  },
  header: { marginBottom: '20px' },
  pill: {
    display: 'inline-block',
    fontFamily: 'var(--mono)',
    fontSize: '10px',
    letterSpacing: '1.5px',
    background: 'var(--accent)',
    color: '#fff',
    padding: '3px 10px',
    borderRadius: '20px',
    marginBottom: '8px',
  },
  title: { fontSize: '18px', fontWeight: 700, letterSpacing: '-0.3px' },
  form:  { display: 'flex', flexDirection: 'column', gap: '14px' },
  field: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: {
    fontFamily: 'var(--mono)',
    fontSize: '10px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    color: 'var(--muted)',
  },
  input: {
    background: 'var(--bg)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '10px 12px',
    fontSize: '14px',
    color: 'var(--text)',
    width: '100%',
    transition: 'border-color 0.2s',
  },
  sel: { appearance: 'none', cursor: 'pointer' },
  btns: { display: 'flex', gap: '10px', marginTop: '4px' },
  submit: {
    flex: 1,
    background: 'var(--accent)',
    color: '#fff',
    padding: '11px',
    borderRadius: '8px',
    fontWeight: 600,
    fontSize: '14px',
  },
  cancel: {
    background: 'transparent',
    color: 'var(--muted)',
    border: '1px solid var(--border)',
    padding: '11px 18px',
    borderRadius: '8px',
    fontSize: '14px',
  },
}
