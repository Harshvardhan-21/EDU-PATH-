import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, X, Save, Search } from 'lucide-react'
import { getCourses, getUniversities, createCourse, updateCourse, deleteCourse } from '../api'
import type { Course, University } from '../types'
import { useAuth } from '../context/AuthContext'

const levels = ['DIPLOMA', 'GRADUATION', 'MASTERS', 'PHD']
const emptyForm = { name: '', duration: '', level: 'GRADUATION', eligibility: '', description: '', seats: '', tuitionFee: '', examFee: '', registrationFee: '', otherFee: '', universityId: '' }

function formatINR(n: number) { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n) }

export default function Courses() {
  const { user } = useAuth()
  const isSuperAdmin = user?.role === 'SUPER_ADMIN'
  const [courses, setCourses] = useState<Course[]>([])
  const [unis, setUnis] = useState<University[]>([])
  const [filtered, setFiltered] = useState<Course[]>([])
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<'add' | 'edit' | null>(null)
  const [selected, setSelected] = useState<Course | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const load = () => { setLoading(true); Promise.all([getCourses(), getUniversities()]).then(([c, u]) => { setCourses(c); setUnis(u); setFiltered(c) }).finally(() => setLoading(false)) }
  useEffect(() => { load() }, [])
  useEffect(() => {
    let f = courses
    if (search) f = f.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.university?.name?.toLowerCase().includes(search.toLowerCase()))
    if (levelFilter !== 'ALL') f = f.filter(c => c.level === levelFilter)
    setFiltered(f)
  }, [search, levelFilter, courses])

  const openAdd = () => { setForm(emptyForm); setSelected(null); setModal('add') }
  const openEdit = (c: Course) => {
    setSelected(c)
    setForm({ name: c.name, duration: c.duration, level: c.level, eligibility: c.eligibility, description: c.description, seats: c.seats.toString(), tuitionFee: c.tuitionFee.toString(), examFee: c.examFee.toString(), registrationFee: c.registrationFee.toString(), otherFee: c.otherFee.toString(), universityId: c.universityId })
    setModal('edit')
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ...form, seats: Number(form.seats), tuitionFee: Number(form.tuitionFee), examFee: Number(form.examFee), registrationFee: Number(form.registrationFee), otherFee: Number(form.otherFee) }
      if (modal === 'add') { await createCourse(payload) } else if (selected) { await updateCourse(selected.id, payload) }
      setModal(null); load()
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this course?')) return
    await deleteCourse(id); load()
  }

  const f = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }))
  const totalFee = Number(form.tuitionFee || 0) + Number(form.examFee || 0) + Number(form.registrationFee || 0) + Number(form.otherFee || 0)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '2px' }}>Courses</h1>
          <p style={{ color: 'var(--gray)', fontSize: '13px' }}>{filtered.length} courses</p>
        </div>
        {isSuperAdmin && <button className="btn btn-primary" onClick={openAdd}><Plus size={15} /> Add Course</button>}
      </div>

      <div className="card" style={{ padding: '12px 16px', marginBottom: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..." className="input" style={{ paddingLeft: '32px' }} />
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['ALL', ...levels].map(l => (
            <button key={l} onClick={() => setLevelFilter(l)} className={`badge badge-${l.toLowerCase()}`}
              style={{ cursor: 'pointer', border: levelFilter === l ? '2px solid currentColor' : '2px solid transparent', padding: '5px 12px' }}>{l}</button>
          ))}
        </div>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        {loading ? <div style={{ padding: '40px', textAlign: 'center', color: 'var(--gray)' }}>Loading...</div> : (
          <table>
            <thead>
              <tr><th>Course Name</th><th>University</th><th>Level</th><th>Duration</th><th>Seats</th><th>Total Fee</th><th>Eligibility</th>{isSuperAdmin && <th>Actions</th>}</tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td><div style={{ fontWeight: 600, fontSize: '13px' }}>{c.name}</div></td>
                  <td style={{ fontSize: '12px', color: 'var(--gray)' }}>{c.university?.name}</td>
                  <td><span className={`badge badge-${c.level.toLowerCase()}`}>{c.level}</span></td>
                  <td style={{ fontSize: '12px' }}>{c.duration}</td>
                  <td style={{ fontSize: '12px' }}>{c.seats}</td>
                  <td style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)' }}>{formatINR(c.totalFee)}</td>
                  <td style={{ fontSize: '11px', color: 'var(--gray)', maxWidth: '160px' }}>{c.eligibility}</td>
                  {isSuperAdmin && (
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button className="btn btn-ghost" style={{ padding: '5px 8px' }} onClick={() => openEdit(c)}><Edit2 size={13} /></button>
                        <button className="btn btn-danger" style={{ padding: '5px 8px' }} onClick={() => handleDelete(c.id)}><Trash2 size={13} /></button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: 'var(--gray)' }}>No courses found</td></tr>}
            </tbody>
          </table>
        )}
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
            onClick={(e: React.MouseEvent) => { if (e.target === e.currentTarget) setModal(null) }}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '580px', maxHeight: '90vh', overflow: 'auto' }}>
              <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '16px' }}>{modal === 'add' ? 'Add Course' : 'Edit Course'}</h3>
                <button onClick={() => setModal(null)} style={{ background: 'none', color: 'var(--gray)' }}><X size={18} /></button>
              </div>
              <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div style={{ gridColumn: '1/-1' }}>
                  <label className="label">University</label>
                  <select value={form.universityId} onChange={e => f('universityId', e.target.value)} className="input">
                    <option value="">Select University</option>
                    {unis.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </select>
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label className="label">Course Name</label>
                  <input value={form.name} onChange={e => f('name', e.target.value)} className="input" placeholder="e.g. B.Tech Computer Science" />
                </div>
                <div>
                  <label className="label">Level</label>
                  <select value={form.level} onChange={e => f('level', e.target.value)} className="input">
                    {levels.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Duration</label>
                  <input value={form.duration} onChange={e => f('duration', e.target.value)} className="input" placeholder="e.g. 4 Years" />
                </div>
                <div>
                  <label className="label">Seats</label>
                  <input type="number" value={form.seats} onChange={e => f('seats', e.target.value)} className="input" />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label className="label">Eligibility</label>
                  <input value={form.eligibility} onChange={e => f('eligibility', e.target.value)} className="input" placeholder="e.g. 12th PCM + JEE" />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label className="label">Description</label>
                  <textarea value={form.description} onChange={e => f('description', e.target.value)} className="input" rows={2} style={{ resize: 'vertical' }} />
                </div>
                <div style={{ gridColumn: '1/-1', background: 'var(--bg)', borderRadius: '10px', padding: '14px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--dark)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Fee Structure (₹)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    {[['tuitionFee', 'Tuition Fee'], ['examFee', 'Exam Fee'], ['registrationFee', 'Registration Fee'], ['otherFee', 'Other Charges']].map(([k, l]) => (
                      <div key={k}>
                        <label className="label">{l}</label>
                        <input type="number" value={form[k as keyof typeof form]} onChange={e => f(k as keyof typeof form, e.target.value)} className="input" placeholder="0" />
                      </div>
                    ))}
                  </div>
                  {totalFee > 0 && <div style={{ marginTop: '10px', padding: '8px 12px', background: 'white', borderRadius: '8px', fontSize: '13px', fontWeight: 700, color: 'var(--primary)' }}>Total: {formatINR(totalFee)}</div>}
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
