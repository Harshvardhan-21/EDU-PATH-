import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, X, Save, Shield, User, Mail, Lock, ToggleLeft, ToggleRight } from 'lucide-react'
import { getAdminUsers, createAdminUser, updateAdminUser, deleteAdminUser } from '../api'
import type { AdminUser } from '../types'
import { useAuth } from '../context/AuthContext'

const emptyForm = { name: '', email: '', password: '', role: 'ADMIN' }

export default function AdminUsers() {
  const { user: currentUser } = useAuth()
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<'add' | 'edit' | null>(null)
  const [selected, setSelected] = useState<AdminUser | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const load = () => { setLoading(true); getAdminUsers().then(setUsers).finally(() => setLoading(false)) }
  useEffect(() => { load() }, [])

  const openAdd = () => { setForm(emptyForm); setSelected(null); setModal('add') }
  const openEdit = (u: AdminUser) => { setSelected(u); setForm({ name: u.name, email: u.email, password: '', role: u.role }); setModal('edit') }

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload: any = { name: form.name, role: form.role }
      if (modal === 'add') { payload.email = form.email; payload.password = form.password; await createAdminUser(payload) }
      else if (selected) { if (form.password) payload.password = form.password; await updateAdminUser(selected.id, payload) }
      setModal(null); load()
    } finally { setSaving(false) }
  }

  const handleToggle = async (u: AdminUser) => {
    if (u.id === currentUser?.id) return alert("Can't deactivate yourself")
    await updateAdminUser(u.id, { isActive: !u.isActive }); load()
  }

  const handleDelete = async (u: AdminUser) => {
    if (u.id === currentUser?.id) return alert("Can't delete yourself")
    if (!confirm(`Delete user ${u.name}?`)) return
    await deleteAdminUser(u.id); load()
  }

  const f = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '2px' }}>Admin Users</h1>
          <p style={{ color: 'var(--gray)', fontSize: '13px' }}>Manage admin access and roles</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={15} /> Add User</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {loading ? <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'var(--gray)' }}>Loading...</div> :
          users.map((u, i) => (
            <motion.div key={u.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: 42, height: 42, background: u.role === 'SUPER_ADMIN' ? 'linear-gradient(135deg,#be185d,#7c3aed)' : 'linear-gradient(135deg,#2563eb,#06b6d4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Shield size={18} color="white" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{u.name} {u.id === currentUser?.id && <span style={{ fontSize: '10px', color: 'var(--primary)', background: '#ede9fe', padding: '1px 6px', borderRadius: '4px', marginLeft: '4px' }}>You</span>}</div>
                    <span className={`badge badge-${u.role.toLowerCase()}`}>{u.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Admin'}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button className="btn btn-ghost" style={{ padding: '5px 8px' }} onClick={() => openEdit(u)}><Edit2 size={13} /></button>
                  {u.id !== currentUser?.id && <button className="btn btn-danger" style={{ padding: '5px 8px' }} onClick={() => handleDelete(u)}><Trash2 size={13} /></button>}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--gray)' }}>
                  <Mail size={12} /> {u.email}
                </div>
                {u.lastLogin && <div style={{ fontSize: '11px', color: 'var(--gray)' }}>Last login: {new Date(u.lastLogin).toLocaleString('en-IN')}</div>}
                <div style={{ fontSize: '11px', color: 'var(--gray)' }}>Created: {new Date(u.createdAt).toLocaleDateString('en-IN')}</div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                <span style={{ fontSize: '12px', color: u.isActive ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                  {u.isActive ? '● Active' : '● Inactive'}
                </span>
                {u.id !== currentUser?.id && (
                  <button onClick={() => handleToggle(u)} style={{ background: 'none', color: u.isActive ? 'var(--danger)' : 'var(--success)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {u.isActive ? <><ToggleRight size={16} /> Deactivate</> : <><ToggleLeft size={16} /> Activate</>}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
            onClick={(e: React.MouseEvent) => { if (e.target === e.currentTarget) setModal(null) }}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '420px' }}>
              <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '16px' }}>{modal === 'add' ? 'Add Admin User' : 'Edit User'}</h3>
                <button onClick={() => setModal(null)} style={{ background: 'none', color: 'var(--gray)' }}><X size={18} /></button>
              </div>
              <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label className="label">Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                    <input value={form.name} onChange={e => f('name', e.target.value)} className="input" style={{ paddingLeft: '32px' }} placeholder="Full name" />
                  </div>
                </div>
                {modal === 'add' && (
                  <div>
                    <label className="label">Email</label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                      <input type="email" value={form.email} onChange={e => f('email', e.target.value)} className="input" style={{ paddingLeft: '32px' }} placeholder="email@edupath.com" />
                    </div>
                  </div>
                )}
                <div>
                  <label className="label">{modal === 'edit' ? 'New Password (leave blank to keep)' : 'Password'}</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                    <input type="password" value={form.password} onChange={e => f('password', e.target.value)} className="input" style={{ paddingLeft: '32px' }} placeholder="Password" />
                  </div>
                </div>
                <div>
                  <label className="label">Role</label>
                  <select value={form.role} onChange={e => f('role', e.target.value)} className="input">
                    <option value="ADMIN">Admin (View Only)</option>
                    <option value="SUPER_ADMIN">Super Admin (Full Access)</option>
                  </select>
                </div>
                <div style={{ background: 'var(--bg)', borderRadius: '8px', padding: '10px 12px', fontSize: '12px', color: 'var(--gray)' }}>
                  <strong>Admin:</strong> View dashboard, applications, universities, courses<br />
                  <strong>Super Admin:</strong> Full CRUD access + content management + user management
                </div>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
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
