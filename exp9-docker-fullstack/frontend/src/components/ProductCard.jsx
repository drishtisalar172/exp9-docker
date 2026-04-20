import React from 'react'

const CAT_COLORS = {
  Electronics: { bg: '#eef2ff', color: '#3730a3' },
  Peripherals:  { bg: '#f0fdf4', color: '#166534' },
  Furniture:    { bg: '#fff7ed', color: '#9a3412' },
}

export default function ProductCard({ product, onDelete, onEdit }) {
  const tag = CAT_COLORS[product.category] || { bg: '#f3f4f6', color: '#374151' }
  const inStock = product.stock > 0

  return (
    <div style={s.card} className="fade-up">
      <div style={s.top}>
        <span style={{ ...s.tag, background: tag.bg, color: tag.color }}>
          {product.category || 'Uncategorized'}
        </span>
        <span style={{ ...s.stock, color: inStock ? 'var(--success)' : 'var(--accent2)' }}>
          {inStock ? `${product.stock} in stock` : 'Out of stock'}
        </span>
      </div>

      <h3 style={s.name}>{product.name}</h3>
      <p style={s.desc}>{product.description || 'No description provided.'}</p>

      <div style={s.bottom}>
        <span style={s.price}>${product.price?.toFixed(2)}</span>
        <div style={s.actions}>
          <button style={s.editBtn} onClick={() => onEdit(product)}>Edit</button>
          <button style={s.delBtn}  onClick={() => onDelete(product.id)}>✕</button>
        </div>
      </div>
    </div>
  )
}

const s = {
  card: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '20px',
    boxShadow: 'var(--shadow)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  tag: {
    fontFamily: 'var(--mono)',
    fontSize: '10px',
    fontWeight: 500,
    letterSpacing: '0.5px',
    padding: '3px 10px',
    borderRadius: '20px',
    textTransform: 'uppercase',
  },
  stock: {
    fontFamily: 'var(--mono)',
    fontSize: '11px',
    fontWeight: 500,
  },
  name: { fontSize: '16px', fontWeight: 700, letterSpacing: '-0.3px' },
  desc: { fontSize: '13px', color: 'var(--muted)', lineHeight: 1.5, flex: 1 },
  bottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' },
  price: {
    fontFamily: 'var(--mono)',
    fontSize: '20px',
    fontWeight: 600,
    color: 'var(--accent)',
    letterSpacing: '-0.5px',
  },
  actions: { display: 'flex', gap: '8px' },
  editBtn: {
    background: 'var(--accent)',
    color: '#fff',
    padding: '6px 16px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 600,
  },
  delBtn: {
    background: 'transparent',
    color: 'var(--accent2)',
    border: '1px solid #fecaca',
    width: '32px', height: '32px',
    borderRadius: '6px',
    fontSize: '14px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
}
