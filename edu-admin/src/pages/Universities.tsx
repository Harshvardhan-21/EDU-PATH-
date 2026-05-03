import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, X, Save, Search, MapPin } from 'lucide-react'
import { getUniversities, createUniversity, updateUniversity, deleteUniversity } from '../api'
import type { University } from '../types'
import { useAuth } from '../context/AuthContext'
import ImageUpload from '../components/ImageUpload'

const emptyForm = { name: '', location: '', state: '', established: '', ranking: '', description: '', website: '', contactEmail: '', contactPhone: '', accreditation: '', facilities: '', tags: '', logo: '', coverImage: '' }

export default function Universities() {
  const { user } = useAuth()
  const isSuperAdmin = user?.role === 'SUPER_ADMIN'
  const [unis, setUnis] = useState<University[]>([])
  const [filtered, setFiltered] = useState<University[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState<'add' | 'edit' | null>(null)
  const [selected, setSelected] = useState<University | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const load = () => { setLoading(true); getUniversities().then(d => { setUnis(d); setFiltered(d) }).finally(() => setLoading(false)) }
  useEffect(() => { load() }, [])
  useEffect(() => {
    setFiltered(search ? unis.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.state.toLowerCase().includes(search.toLowerCase())) : unis)
  }, [search, unis])

  const openAdd = () => { setForm(emptyForm); setSelected(null); setModal('add') }
  const openEdit = (u: University) => {
    setSelected(u)
    setForm({ name: u.name, location: u.location, state: u.state, established: u.established.toString(), ranking: u.ranking.toString(), description: u.description, website: u.website || '', contactEmail: u.contactEmail || '', contactPhone: u.contactPhone || '', accreditation: u.accreditation.join(', '), facilities: u.facilities.join(', '), tags: u.tags.join(', '), logo: u.logo || '', coverImage: u.coverImage || '' })
    setModal('edit')
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ...form, established: Number(form.established), ranking: Number(form.ranking), accreditation: form.accreditation.split(',').map(s => s.trim()).filter(Boolean), facilities: form.facilities.split(',').map(s => s.trim()).filter(Boolean), tags: form.tags.split(',').map(s => s.trim().toUpperCase()).filter(Boolean) }
      if (modal === 'add') { await createUniversity(payload) } else if (selected) { await updateUniversity(selected.id, payload) }
      setModal(null); load()
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this university and all its courses?')) return
    await deleteUniversity(id); load()
  }

  const f = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '2px' }}>Universities</h1>
          <p style={{ color: 'var(--gray)', fontSize: '13px' }}>{filtered.length} universities</p>
        </div>
        {isSuperAdmin && <button className="btn btn-primary" onClick={openAdd}><Plus size={15} /> Add University</button>}
      </div>

      <div className="card" style={{ padding: '12px 16px', marginBottom: '16px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search universities..." className="input" style={{ paddingLeft: '32px' }} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
        {loading ? <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'var(--gray)' }}>Loading...</div> :
          filtered.map((u, i) => (
            <motion.div key={u.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card" style={{ overflow: 'hidden' }}>
              {u.coverImage && <div style={{ height: '120px', overflow: 'hidden', position: 'relative' }}>
                <img src={u.coverImage} alt={u.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
                <div style={{ position: 'absolute', top: '8px', right: '8px', background: 'var(--gradient)', color: 'white', borderRadius: '6px', padding: '2px 8px', fontSize: '11px', fontWeight: 700 }}>Rank #{u.ranking}</div>
              </div>}
              <div style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '15px', marginBottom: '4px' }}>{u.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--gray)', fontSize: '12px', marginBottom: '10px' }}>
                  <MapPin size={11} /> {u.location}, {u.state}
                </div>
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {u.tags.map(t => <span key={t} className={`badge badge-${t.toLowerCase()}`}>{t}</span>)}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: 'var(--gray)' }}>{u.courses?.length || 0} courses · {u._count?.applications || 0} applications</span>
                  {isSuperAdmin && (
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-ghost" style={{ padding: '5px 8px' }} onClick={() => openEdit(u)}><Edit2 size={13} /></button>
                      <button className="btn btn-danger" style={{ padding: '5px 8px' }} onClick={() => handleDelete(u.id)}><Trash2 size={13} /></button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
            onClick={(e: React.MouseEvent) => { if (e.target === e.currentTarget) setModal(null) }}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '600px', maxHeight: '90vh', overflow: 'auto' }}>
              <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '16px' }}>{modal === 'add' ? 'Add University' : 'Edit University'}</h3>
                <button onClick={() => setModal(null)} style={{ background: 'none', color: 'var(--gray)' }}><X size={18} /></button>
              </div>
              <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {[['name', 'University Name', '1/-1'], ['location', 'City/Location', ''], ['state', 'State', ''], ['established', 'Established Year', ''], ['ranking', 'Ranking', ''], ['website', 'Website URL', ''], ['contactEmail', 'Contact Email', ''], ['contactPhone', 'Contact Phone', ''], ['accreditation', 'Accreditations (comma separated)', '1/-1'], ['facilities', 'Facilities (comma separated)', '1/-1'], ['tags', 'Tags: DIPLOMA,GRADUATION,MASTERS,PHD', '1/-1']].map(([key, label, col]) => (
                  <div key={key} style={{ gridColumn: col || 'auto' }}>
                    <label className="label">{label}</label>
                    <input value={form[key as keyof typeof form]} onChange={e => f(key as keyof typeof form, e.target.value)} className="input" placeholder={label as string} />
                  </div>
                ))}

                {/* Cover Image Upload */}
                <div style={{ gridColumn: '1/-1' }}>
                  <ImageUpload
                    label="Cover Image (shown on university card & detail page)"
                    value={form.coverImage}
                    onChange={url => f('coverImage', url)}
                    placeholder="https://... or upload file"
                  />
                </div>

                {/* Logo Upload */}
                <div style={{ gridColumn: '1/-1' }}>
                  <ImageUpload
                    label="University Logo"
                    value={form.logo}
                    onChange={url => f('logo', url)}
                    placeholder="https://... or upload file"
                  />
                </div>

                <div style={{ gridColumn: '1/-1' }}>
                  <label className="label">Description</label>
                  <textarea value={form.description} onChange={e => f('description', e.target.value)} className="input" rows={3} style={{ resize: 'vertical' }} />
                </div>
                <div style={{ gridColumn: '1/-1', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
                  <button className="btn btn-primary" onClick={handleSave} disabled={saving}><Save size={14} /> {saving ? 'Saving...' : 'Save'}</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
