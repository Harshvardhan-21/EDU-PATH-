import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Eye, Edit2, Trash2, X, Save, Phone, Mail, MapPin, BookOpen } from 'lucide-react'
import { getApplications, updateApplication, deleteApplication } from '../api'
import type { Application, ApplicationStatus } from '../types'
import { useAuth } from '../context/AuthContext'

const statuses: ApplicationStatus[] = ['PENDING', 'CONTACTED', 'IN_PROGRESS', 'ADMITTED', 'REJECTED', 'CANCELLED']

export default function Applications() {
  const { user } = useAuth()
  const isSuperAdmin = user?.role === 'SUPER_ADMIN'
  const [apps, setApps] = useState<Application[]>([])
  const [filtered, setFiltered] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [selected, setSelected] = useState<Application | null>(null)
  const [editMode, setEditMode] = useState(false)
  const [editData, setEditData] = useState({ status: '', notes: '', consultationCharge: '' })
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    getApplications().then(data => { setApps(data); setFiltered(data) }).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  useEffect(() => {
    let f = apps
    if (search) f = f.filter(a => a.fullName.toLowerCase().includes(search.toLowerCase()) || a.email.toLowerCase().includes(search.toLowerCase()) || a.phone.includes(search))
    if (statusFilter !== 'ALL') f = f.filter(a => a.status === statusFilter)
    setFiltered(f)
  }, [search, statusFilter, apps])

  const openDetail = (app: Application) => {
    setSelected(app)
    setEditData({ status: app.status, notes: app.notes || '', consultationCharge: app.consultationCharge?.toString() || '' })
    setEditMode(false)
  }

  const handleSave = async () => {
    if (!selected) return
    setSaving(true)
    try {
      const updated = await updateApplication(selected.id, {
        status: editData.status,
        notes: editData.notes,
        consultationCharge: editData.consultationCharge ? Number(editData.consultationCharge) : undefined,
      })
      setApps(prev => prev.map(a => a.id === selected.id ? { ...a, ...updated } : a))
      setSelected({ ...selected, ...updated })
      setEditMode(false)
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this application?')) return
    await deleteApplication(id)
    setApps(prev => prev.filter(a => a.id !== id))
    setSelected(null)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '2px' }}>Applications</h1>
          <p style={{ color: 'var(--gray)', fontSize: '13px' }}>{filtered.length} of {apps.length} applications</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '14px 16px', marginBottom: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email, phone..." className="input" style={{ paddingLeft: '32px' }} />
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['ALL', ...statuses].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`badge badge-${s.toLowerCase()}`}
              style={{ cursor: 'pointer', border: statusFilter === s ? '2px solid currentColor' : '2px solid transparent', padding: '5px 12px' }}>
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ overflowX: 'auto' }}>
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--gray)' }}>Loading...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Phone</th>
                <th>Qualification</th>
                <th>State</th>
                <th>University</th>
                <th>Status</th>
                <th>Charge</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(app => (
                <tr key={app.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{app.fullName}</div>
                    <div style={{ fontSize: '11px', color: 'var(--gray)' }}>{app.email}</div>
                  </td>
                  <td style={{ fontSize: '12px' }}>{app.phone}</td>
                  <td style={{ fontSize: '12px', maxWidth: '140px' }}>{app.qualification}</td>
                  <td style={{ fontSize: '12px' }}>{app.state}</td>
                  <td style={{ fontSize: '12px', color: 'var(--gray)' }}>{app.university?.name || '—'}</td>
                  <td><span className={`badge badge-${app.status.toLowerCase()}`}>{app.status.replace('_', ' ')}</span></td>
                  <td style={{ fontSize: '12px' }}>{app.consultationCharge ? `₹${app.consultationCharge.toLocaleString('en-IN')}` : '—'}</td>
                  <td style={{ fontSize: '11px', color: 'var(--gray)' }}>{new Date(app.createdAt).toLocaleDateString('en-IN')}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-ghost" style={{ padding: '5px 8px' }} onClick={() => openDetail(app)}><Eye size={13} /></button>
                      {isSuperAdmin && <button className="btn btn-danger" style={{ padding: '5px 8px' }} onClick={() => handleDelete(app.id)}><Trash2 size={13} /></button>}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={9} style={{ textAlign: 'center', padding: '40px', color: 'var(--gray)' }}>No applications found</td></tr>}
            </tbody>
          </table>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
            onClick={(e: React.MouseEvent) => { if (e.target === e.currentTarget) setSelected(null) }}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '560px', maxHeight: '90vh', overflow: 'auto' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '16px' }}>Application Details</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {isSuperAdmin && !editMode && <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => setEditMode(true)}><Edit2 size={13} /> Edit</button>}
                  {editMode && <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={handleSave} disabled={saving}><Save size={13} /> {saving ? 'Saving...' : 'Save'}</button>}
                  <button onClick={() => setSelected(null)} style={{ background: 'none', color: 'var(--gray)', padding: '4px' }}><X size={18} /></button>
                </div>
              </div>
              <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Student Info */}
                <div style={{ background: 'var(--bg)', borderRadius: '10px', padding: '16px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{selected.fullName}</div>
                  {[{ icon: Mail, text: selected.email }, { icon: Phone, text: selected.phone }, { icon: MapPin, text: selected.state }, { icon: BookOpen, text: `${selected.qualification} — ${selected.percentage}` }].map(({ icon: Icon, text }, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <Icon size={13} color="var(--gray)" />
                      <span style={{ fontSize: '13px', color: 'var(--dark)' }}>{text}</span>
                    </div>
                  ))}
                  {selected.message && <div style={{ marginTop: '10px', padding: '10px', background: 'white', borderRadius: '8px', fontSize: '13px', color: 'var(--gray)', fontStyle: 'italic' }}>"{selected.message}"</div>}
                </div>

                {/* Status & Charge */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label className="label">Status</label>
                    {editMode ? (
                      <select value={editData.status} onChange={e => setEditData(p => ({ ...p, status: e.target.value }))} className="input">
                        {statuses.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                      </select>
                    ) : <span className={`badge badge-${selected.status.toLowerCase()}`}>{selected.status.replace('_', ' ')}</span>}
                  </div>
                  <div>
                    <label className="label">Consultation Charge (₹)</label>
                    {editMode ? (
                      <input type="number" value={editData.consultationCharge} onChange={e => setEditData(p => ({ ...p, consultationCharge: e.target.value }))} className="input" placeholder="e.g. 5000" />
                    ) : <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--primary)' }}>{selected.consultationCharge ? `₹${selected.consultationCharge.toLocaleString('en-IN')}` : 'Not set'}</div>}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="label">Internal Notes</label>
                  {editMode ? (
                    <textarea value={editData.notes} onChange={e => setEditData(p => ({ ...p, notes: e.target.value }))} className="input" rows={3} placeholder="Add notes about this student..." style={{ resize: 'vertical' }} />
                  ) : <div style={{ fontSize: '13px', color: selected.notes ? 'var(--dark)' : 'var(--gray)', background: 'var(--bg)', padding: '10px', borderRadius: '8px', minHeight: '60px' }}>{selected.notes || 'No notes added'}</div>}
                </div>

                {isSuperAdmin && !editMode && (
                  <button className="btn btn-danger" style={{ justifyContent: 'center' }} onClick={() => handleDelete(selected.id)}>
                    <Trash2 size={14} /> Delete Application
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
