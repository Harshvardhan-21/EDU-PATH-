import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Check, X } from 'lucide-react'
import { getSiteContent, updateSiteContent } from '../api'
import type { SiteContent } from '../types'

const pageLabels: Record<string, string> = { home: '🏠 Home Page', about: '👥 About Page', contact: '📞 Contact Page', settings: '⚙️ Settings' }

export default function SiteContentPage() {
  const [content, setContent] = useState<SiteContent[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<string | null>(null)
  const [editVal, setEditVal] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState<string | null>(null)

  useEffect(() => { getSiteContent().then(setContent).finally(() => setLoading(false)) }, [])

  const startEdit = (item: SiteContent) => { setEditing(item.key); setEditVal(item.value) }
  const cancelEdit = () => { setEditing(null); setEditVal('') }

  const handleSave = async (key: string) => {
    setSaving(true)
    try {
      await updateSiteContent(key, editVal)
      setContent(prev => prev.map(c => c.key === key ? { ...c, value: editVal } : c))
      setEditing(null)
      setSaved(key)
      setTimeout(() => setSaved(null), 2000)
    } finally { setSaving(false) }
  }

  const grouped = content.reduce((acc, item) => {
    if (!acc[item.page]) acc[item.page] = []
    acc[item.page].push(item)
    return acc
  }, {} as Record<string, SiteContent[]>)

  if (loading) return <div style={{ padding: '40px', textAlign: 'center', color: 'var(--gray)' }}>Loading...</div>

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '4px' }}>Site Content</h1>
        <p style={{ color: 'var(--gray)', fontSize: '13px' }}>Edit website text content — changes reflect on the frontend immediately after refresh.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {Object.entries(grouped).map(([page, items]) => (
          <motion.div key={page} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
            <div className="card-header">
              <h3 style={{ fontSize: '15px', fontWeight: 700 }}>{pageLabels[page] || page}</h3>
              <span style={{ fontSize: '12px', color: 'var(--gray)' }}>{items.length} items</span>
            </div>
            <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {items.map(item => (
                <div key={item.key} style={{ background: 'var(--bg)', borderRadius: '10px', padding: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--dark)' }}>{item.label}</span>
                      <span style={{ fontSize: '10px', color: 'var(--gray)', marginLeft: '8px', fontFamily: 'monospace', background: 'white', padding: '1px 6px', borderRadius: '4px', border: '1px solid var(--border)' }}>{item.key}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {editing === item.key ? (
                        <>
                          <button className="btn btn-primary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => handleSave(item.key)} disabled={saving}>
                            {saving ? '...' : <><Check size={12} /> Save</>}
                          </button>
                          <button className="btn btn-ghost" style={{ padding: '4px 8px' }} onClick={cancelEdit}><X size={12} /></button>
                        </>
                      ) : (
                        <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => startEdit(item)}>
                          <Edit2 size={12} /> Edit
                        </button>
                      )}
                    </div>
                  </div>
                  {editing === item.key ? (
                    item.value.length > 80 ? (
                      <textarea value={editVal} onChange={e => setEditVal(e.target.value)} className="input" rows={3} style={{ resize: 'vertical', background: 'white' }} />
                    ) : (
                      <input value={editVal} onChange={e => setEditVal(e.target.value)} className="input" style={{ background: 'white' }} />
                    )
                  ) : (
                    <div style={{ fontSize: '13px', color: saved === item.key ? 'var(--success)' : 'var(--dark)', padding: '8px 10px', background: 'white', borderRadius: '8px', border: `1px solid ${saved === item.key ? 'var(--success)' : 'var(--border)'}`, transition: 'all 0.3s' }}>
                      {saved === item.key && <Check size={12} style={{ marginRight: '6px', color: 'var(--success)' }} />}
                      {item.value}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
