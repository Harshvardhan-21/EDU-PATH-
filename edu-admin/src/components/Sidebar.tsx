import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, GraduationCap, BookOpen, FileText, Users, Settings, LogOut, Shield } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['SUPER_ADMIN', 'ADMIN'] },
  { to: '/applications', icon: FileText, label: 'Applications', roles: ['SUPER_ADMIN', 'ADMIN'] },
  { to: '/universities', icon: GraduationCap, label: 'Universities', roles: ['SUPER_ADMIN', 'ADMIN'] },
  { to: '/courses', icon: BookOpen, label: 'Courses', roles: ['SUPER_ADMIN', 'ADMIN'] },
  { to: '/content', icon: Settings, label: 'Site Content', roles: ['SUPER_ADMIN'] },
  { to: '/users', icon: Users, label: 'Admin Users', roles: ['SUPER_ADMIN'] },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  const allowed = navItems.filter(n => n.roles.includes(user?.role || ''))

  return (
    <aside style={{ width: 'var(--sidebar-w)', background: 'var(--dark)', minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100 }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: 36, height: 36, background: 'var(--gradient)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <GraduationCap size={20} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '15px', color: 'white' }}>EduPath</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px', textTransform: 'uppercase' }}>Admin Panel</div>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: 34, height: 34, background: user?.role === 'SUPER_ADMIN' ? 'linear-gradient(135deg,#be185d,#7c3aed)' : 'linear-gradient(135deg,#2563eb,#06b6d4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Shield size={16} color="white" />
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
          <div style={{ fontSize: '11px', color: user?.role === 'SUPER_ADMIN' ? '#f9a8d4' : '#93c5fd' }}>{user?.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Admin'}</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px', overflowY: 'auto' }}>
        {allowed.map(item => (
          <NavLink key={item.to} to={item.to}>
            {({ isActive }: { isActive: boolean }) => (
              <motion.div whileHover={{ x: 3 }}
              style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', marginBottom: '2px', background: isActive ? 'rgba(79,70,229,0.25)' : 'transparent', color: isActive ? 'white' : 'rgba(255,255,255,0.55)', fontSize: '13px', fontWeight: isActive ? 600 : 400, transition: 'all 0.2s', borderLeft: isActive ? '3px solid var(--primary-light)' : '3px solid transparent' }}>
                <item.icon size={16} />
                {item.label}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 10px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <motion.button whileHover={{ x: 3 }} onClick={handleLogout}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', width: '100%', background: 'transparent', color: 'rgba(255,255,255,0.5)', fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s' }}
          onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(239,68,68,0.1)' }}
          onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.background = 'transparent' }}>
          <LogOut size={16} />
          Sign Out
        </motion.button>
      </div>
    </aside>
  )
}
