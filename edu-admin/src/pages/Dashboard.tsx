import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, FileText, Clock, CheckCircle } from 'lucide-react'
import { getStats, getApplications } from '../api'
import type { Stats, Application } from '../types'

const statusColors: Record<string, string> = {
  PENDING: '#f59e0b', CONTACTED: '#3b82f6', IN_PROGRESS: '#8b5cf6',
  ADMITTED: '#10b981', REJECTED: '#ef4444', CANCELLED: '#94a3b8',
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [recent, setRecent] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getStats(), getApplications()])
      .then(([s, apps]) => { setStats(s); setRecent(apps.slice(0, 8)) })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        style={{ width: 36, height: 36, border: '3px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%' }} />
    </div>
  )

  const statCards = [
    { label: 'Total Universities', value: stats?.totalUniversities, icon: GraduationCap, color: '#4f46e5', bg: '#ede9fe' },
    { label: 'Total Courses', value: stats?.totalCourses, icon: BookOpen, color: '#0891b2', bg: '#cffafe' },
    { label: 'Total Applications', value: stats?.totalApplications, icon: FileText, color: '#059669', bg: '#d1fae5' },
    { label: 'Pending Review', value: stats?.pendingApplications, icon: Clock, color: '#d97706', bg: '#fef3c7' },
    { label: 'Admitted', value: stats?.admittedApplications, icon: CheckCircle, color: '#10b981', bg: '#d1fae5' },
  ]

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '4px' }}>Dashboard</h1>
        <p style={{ color: 'var(--gray)', fontSize: '13px' }}>Welcome back! Here's what's happening.</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
        {statCards.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -3 }} className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '12px', color: 'var(--gray)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>{card.label}</p>
                <p style={{ fontSize: '28px', fontWeight: 800, color: card.color, fontFamily: 'Poppins' }}>{card.value ?? 0}</p>
              </div>
              <div style={{ width: 42, height: 42, background: card.bg, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <card.icon size={20} color={card.color} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '20px' }}>
        {/* Recent Applications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card">
          <div className="card-header">
            <h3 style={{ fontSize: '15px', fontWeight: 700 }}>Recent Applications</h3>
            <span style={{ fontSize: '12px', color: 'var(--gray)' }}>Latest 8</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Qualification</th>
                  <th>State</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(app => (
                  <tr key={app.id}>
                    <td>
                      <div style={{ fontWeight: 600, fontSize: '13px' }}>{app.fullName}</div>
                      <div style={{ fontSize: '11px', color: 'var(--gray)' }}>{app.email}</div>
                    </td>
                    <td style={{ fontSize: '12px', color: 'var(--gray)' }}>{app.qualification}</td>
                    <td style={{ fontSize: '12px' }}>{app.state}</td>
                    <td>
                      <span className={`badge badge-${app.status.toLowerCase()}`}>{app.status.replace('_', ' ')}</span>
                    </td>
                    <td style={{ fontSize: '11px', color: 'var(--gray)' }}>{new Date(app.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
                {recent.length === 0 && (
                  <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--gray)', padding: '32px' }}>No applications yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Status Breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card">
          <div className="card-header">
            <h3 style={{ fontSize: '15px', fontWeight: 700 }}>Application Status</h3>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {stats?.applicationsByStatus.length === 0 && (
              <p style={{ color: 'var(--gray)', fontSize: '13px', textAlign: 'center', padding: '20px 0' }}>No data yet</p>
            )}
            {stats?.applicationsByStatus.map(s => {
              const total = stats.totalApplications || 1
              const pct = Math.round((s.count / total) * 100)
              return (
                <div key={s.status}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--dark)' }}>{s.status.replace('_', ' ')}</span>
                    <span style={{ fontSize: '12px', color: 'var(--gray)' }}>{s.count} ({pct}%)</span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg)', borderRadius: '3px', overflow: 'hidden' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: 0.5 }}
                      style={{ height: '100%', background: statusColors[s.status] || '#94a3b8', borderRadius: '3px' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
