import React, { useState, useEffect, useCallback } from 'react'
import { productApi } from './services/api'
import ProductCard from './components/ProductCard'
import ProductForm from './components/ProductForm'

export default function App() {
  const [products, setProducts] = useState([])
  const [editData, setEditData] = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [saving,   setSaving]   = useState(false)
  const [error,    setError]    = useState(null)
  const [filter,   setFilter]   = useState('All')
  const [apiOk,    setApiOk]    = useState(null)

  const load = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const { data } = await productApi.getAll()
      setProducts(data)
      setApiOk(true)
    } catch {
      setError('Cannot reach backend. Make sure Docker containers are running.')
      setApiOk(false)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const handleSubmit = async (form) => {
    setSaving(true)
    try {
      editData ? await productApi.update(editData.id, form) : await productApi.create(form)
      setEditData(null)
      await load()
    } catch (e) {
      alert(e?.response?.data?.message || 'Error saving product')
    } finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    await productApi.delete(id)
    await load()
  }

  const CATS = ['All', ...new Set(products.map(p => p.category).filter(Boolean))]
  const filtered = filter === 'All' ? products : products.filter(p => p.category === filter)
  const totalValue = products.reduce((s, p) => s + (p.price || 0), 0)

  return (
    <div style={s.page}>

      {/* ── Header ── */}
      <header style={s.header}>
        <div style={s.headerLeft}>
          <div style={s.logo}>
            <span style={s.logoIcon}>🐳</span>
            <div>
              <div style={s.logoName}>EXP9 · Docker Store</div>
              <div style={s.logoSub}>Spring Boot + React + MySQL</div>
            </div>
          </div>
        </div>
        <div style={s.headerRight}>
          <div style={{ ...s.statusDot, background: apiOk === null ? '#f59e0b' : apiOk ? '#22c55e' : '#ef4444' }} />
          <span style={s.statusText}>
            {apiOk === null ? 'Connecting…' : apiOk ? 'API Connected' : 'API Offline'}
          </span>
        </div>
      </header>

      <div style={s.body}>

        {/* ── Sidebar ── */}
        <aside style={s.sidebar}>
          <ProductForm
            onSubmit={handleSubmit}
            editData={editData}
            onCancel={() => setEditData(null)}
            loading={saving}
          />

          {/* Stats */}
          <div style={s.statsBox}>
            <div style={s.statRow}>
              <span style={s.statLabel}>Total Products</span>
              <span style={s.statVal}>{products.length}</span>
            </div>
            <div style={s.statRow}>
              <span style={s.statLabel}>Catalog Value</span>
              <span style={s.statVal}>${totalValue.toFixed(2)}</span>
            </div>
            <div style={s.statRow}>
              <span style={s.statLabel}>Categories</span>
              <span style={s.statVal}>{CATS.length - 1}</span>
            </div>
          </div>

          {/* Docker Info */}
          <div style={s.dockerBox}>
            <div style={s.dockerTitle}>🐳 Running in Docker</div>
            {[
              ['Frontend',  'localhost:80',   '#22c55e'],
              ['Backend',   'localhost:8080', '#3b82f6'],
              ['Database',  'localhost:3306', '#f59e0b'],
            ].map(([svc, port, color]) => (
              <div key={svc} style={s.dockerRow}>
                <span style={{ ...s.dockerDot, background: color }} />
                <span style={s.dockerSvc}>{svc}</span>
                <span style={s.dockerPort}>{port}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* ── Main content ── */}
        <main style={s.main}>

          {/* Filter tabs */}
          <div style={s.toolbar}>
            <div style={s.tabs}>
              {CATS.map(cat => (
                <button
                  key={cat}
                  style={{ ...s.tab, ...(filter === cat ? s.tabActive : {}) }}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button onClick={load} style={s.refreshBtn} disabled={loading}>
              {loading ? '⟳' : '↺'} Refresh
            </button>
          </div>

          {/* Error */}
          {error && (
            <div style={s.error}>
              <strong>⚠ Connection Error</strong><br />
              {error}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div style={s.loadWrap}>
              <div style={s.spinner} />
              <span style={s.loadText}>Loading products…</span>
            </div>
          )}

          {/* Grid */}
          {!loading && !error && (
            <>
              {filtered.length === 0 ? (
                <div style={s.empty}>
                  <div style={s.emptyIcon}>📦</div>
                  <p style={s.emptyTitle}>No products yet</p>
                  <p style={s.emptyHint}>Add your first product using the form</p>
                </div>
              ) : (
                <div style={s.grid}>
                  {filtered.map(p => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onEdit={setEditData}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  )
}

const s = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' },

  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '16px 32px',
    background: 'var(--surface)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky', top: 0, zIndex: 100,
    boxShadow: '0 1px 0 var(--border)',
  },
  headerLeft: { display: 'flex', alignItems: 'center' },
  logo: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoIcon: { fontSize: '28px' },
  logoName: { fontWeight: 700, fontSize: '16px', letterSpacing: '-0.3px' },
  logoSub: { fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--muted)', marginTop: '1px' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '8px' },
  statusDot: { width: '8px', height: '8px', borderRadius: '50%', animation: 'blink 2s infinite' },
  statusText: { fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--muted)' },

  body: { display: 'flex', flex: 1, gap: '0' },

  sidebar: {
    width: '320px',
    minWidth: '320px',
    padding: '24px',
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    position: 'sticky',
    top: '57px',
    height: 'calc(100vh - 57px)',
    overflowY: 'auto',
  },

  statsBox: {
    background: 'var(--bg)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '16px',
  },
  statRow: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)' },
  statLabel: { fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px' },
  statVal: { fontFamily: 'var(--mono)', fontSize: '13px', fontWeight: 600 },

  dockerBox: {
    background: '#0f172a',
    borderRadius: 'var(--radius)',
    padding: '16px',
    color: '#e2e8f0',
  },
  dockerTitle: { fontFamily: 'var(--mono)', fontSize: '12px', marginBottom: '12px', color: '#94a3b8' },
  dockerRow: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' },
  dockerDot: { width: '7px', height: '7px', borderRadius: '50%', flexShrink: 0 },
  dockerSvc: { fontFamily: 'var(--mono)', fontSize: '12px', flex: 1 },
  dockerPort: { fontFamily: 'var(--mono)', fontSize: '11px', color: '#64748b' },

  main: { flex: 1, padding: '24px 32px', overflowY: 'auto' },

  toolbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: '24px',
  },
  tabs: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
  tab: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '6px 16px',
    fontSize: '13px',
    fontWeight: 500,
    color: 'var(--muted)',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  tabActive: {
    background: 'var(--accent)',
    color: '#fff',
    border: '1px solid var(--accent)',
  },
  refreshBtn: {
    background: 'transparent',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '6px 14px',
    fontSize: '13px',
    color: 'var(--muted)',
    cursor: 'pointer',
  },

  error: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: 'var(--radius)',
    padding: '16px',
    color: '#991b1b',
    marginBottom: '24px',
    fontFamily: 'var(--mono)',
    fontSize: '13px',
    lineHeight: 1.6,
  },

  loadWrap: { display: 'flex', alignItems: 'center', gap: '12px', padding: '60px', justifyContent: 'center' },
  spinner: {
    width: '28px', height: '28px',
    border: '2px solid var(--border)',
    borderTopColor: 'var(--accent)',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
  loadText: { fontFamily: 'var(--mono)', fontSize: '13px', color: 'var(--muted)' },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '16px',
  },

  empty: { textAlign: 'center', padding: '80px 40px' },
  emptyIcon: { fontSize: '52px', marginBottom: '16px' },
  emptyTitle: { fontSize: '20px', fontWeight: 700, marginBottom: '8px' },
  emptyHint: { color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: '13px' },
}
