import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Users, ArrowRight } from 'lucide-react';
import { api } from '../lib/api';

const levels = [
  { id: 'all', label: 'All', color: '#4f46e5' },
  { id: 'diploma', label: 'Diploma (After 10th)', color: '#d97706' },
  { id: 'graduation', label: 'Graduation (After 12th)', color: '#2563eb' },
  { id: 'masters', label: 'Masters (PG)', color: '#7c3aed' },
  { id: 'phd', label: 'Ph.D.', color: '#be185d' },
];

function formatINR(n: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}

export default function Courses() {
  const [activeLevel, setActiveLevel] = useState('all');
  const [allCourses, setAllCourses] = useState<any[]>([]);

  useEffect(() => {
    api.getCourses().then(setAllCourses).catch(() => {}).finally(() => {});
  }, []);

  const filtered = activeLevel === 'all'
    ? allCourses
    : allCourses.filter((c: any) => c.level.toLowerCase() === activeLevel.toLowerCase());

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', padding: '60px 0 80px' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ color: '#818cf8', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>All Programs</span>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', color: 'white', marginTop: '8px', marginBottom: '12px' }}>
              Explore <span style={{ background: 'linear-gradient(135deg, #818cf8, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Courses</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px' }}>
              {allCourses.length}+ courses across multiple universities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Level Tabs */}
      <div style={{ background: 'white', boxShadow: 'var(--shadow-sm)', position: 'sticky', top: '72px', zIndex: 100 }}>
        <div className="container" style={{ padding: '0 24px', overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: '4px', padding: '12px 0' }}>
            {levels.map(l => (
              <motion.button
                key={l.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveLevel(l.id)}
                style={{
                  padding: '10px 20px', borderRadius: '10px', fontSize: '13px', fontWeight: 600,
                  whiteSpace: 'nowrap', cursor: 'pointer', transition: 'all 0.2s',
                  background: activeLevel === l.id ? l.color : 'transparent',
                  color: activeLevel === l.id ? 'white' : 'var(--gray)',
                  border: activeLevel === l.id ? 'none' : '1px solid var(--border)',
                }}
              >
                {l.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="container" style={{ padding: '40px 24px' }}>
        <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '24px' }}>
          Showing <strong>{filtered.length}</strong> courses
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {filtered.map((course: any, i: number) => {
            const levelColor = levels.find(l => l.id === course.level.toLowerCase())?.color || '#4f46e5';
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                style={{
                  background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)', transition: 'all 0.3s',
                }}
              >
                <div style={{ height: '6px', background: `linear-gradient(90deg, ${levelColor}, ${levelColor}88)` }} />
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <span className={`badge badge-${course.level.toLowerCase()}`}>{course.level}</span>
                    <span style={{ fontSize: '18px', fontWeight: 800, color: levelColor, fontFamily: 'Poppins' }}>
                      {formatINR(course.totalFee)}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '16px', color: 'var(--dark)', marginBottom: '6px', lineHeight: 1.4 }}>{course.name}</h3>
                  <p style={{ color: 'var(--primary)', fontSize: '13px', fontWeight: 600, marginBottom: '10px' }}>
                    🏛 {course.university?.name}
                  </p>
                  <p style={{ color: 'var(--gray)', fontSize: '13px', lineHeight: 1.6, marginBottom: '14px' }}>{course.description}</p>

                  <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--gray)', fontSize: '12px' }}>
                      <Clock size={12} /> {course.duration}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--gray)', fontSize: '12px' }}>
                      <Users size={12} /> {course.seats} seats
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--gray)', fontSize: '12px' }}>
                      <BookOpen size={12} /> {course.eligibility.split('(')[0].trim()}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Link to={`/universities/${course.university?.id || course.universityId}`} style={{ flex: 1 }}>
                      <button style={{ width: '100%', padding: '9px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--dark)', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>
                        View University
                      </button>
                    </Link>
                    <Link to={`/apply?university=${course.university?.id || course.universityId}&course=${course.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        style={{ padding: '9px 16px', background: 'var(--gradient)', color: 'white', borderRadius: '8px', fontWeight: 600, fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        Apply <ArrowRight size={13} />
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
