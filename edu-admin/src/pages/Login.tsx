import { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { login as apiLogin } from '../api'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await apiLogin(email, password)
      login(data.token, data.user)
    } catch (err: any) {
      setError(err.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #0f172a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', position: 'relative', overflow: 'hidden' }}>
      {/* Background blobs */}
      {[{ top: '10%', left: '5%', size: 400, color: 'rgba(79,70,229,0.12)' }, { bottom: '10%', right: '5%', size: 350, color: 'rgba(6,182,212,0.1)' }].map((b, i) => (
        <motion.div key={i} animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 6 + i * 2, repeat: Infinity }}
          style={{ position: 'absolute', width: b.size, height: b.size, borderRadius: '50%', background: b.color, filter: 'blur(80px)', top: (b as any).top, left: (b as any).left, bottom: (b as any).bottom, right: (b as any).right }} />
      ))}

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        style={{ background: 'rgba(255,255,255,0.97)', borderRadius: '20px', padding: '40px', width: '100%', maxWidth: '420px', boxShadow: '0 25px 50px rgba(0,0,0,0.3)', position: 'relative', zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ width: 56, height: 56, background: 'var(--gradient)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
            <GraduationCap size={28} color="white" />
          </div>
          <h1 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '4px' }}>EduPath Admin</h1>
          <p style={{ color: 'var(--gray)', fontSize: '13px' }}>Sign in to your admin panel</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '10px', padding: '10px 14px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={16} color="#dc2626" />
            <span style={{ color: '#dc2626', fontSize: '13px' }}>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label className="label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@edupath.com" className="input" style={{ paddingLeft: '36px' }} />
            </div>
          </div>

          <div>
            <label className="label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
              <input type={showPass ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Enter password" className="input" style={{ paddingLeft: '36px', paddingRight: '40px' }} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', color: 'var(--gray)' }}>
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <motion.button type="submit" disabled={loading} whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: 0.98 }}
            className="btn btn-primary" style={{ justifyContent: 'center', padding: '12px', fontSize: '14px', marginTop: '4px' }}>
            {loading ? (
              <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} /> Signing in...</>
            ) : 'Sign In'}
          </motion.button>
        </form>

        <div style={{ marginTop: '24px', padding: '14px', background: 'var(--bg)', borderRadius: '10px', fontSize: '12px', color: 'var(--gray)' }}>
          <div style={{ fontWeight: 600, marginBottom: '6px', color: 'var(--dark)' }}>Demo Credentials:</div>
          <div>🔴 Super Admin: superadmin@edupath.com / superadmin@123</div>
          <div>🔵 Admin: admin@edupath.com / admin@123</div>
        </div>
      </motion.div>
    </div>
  )
}
