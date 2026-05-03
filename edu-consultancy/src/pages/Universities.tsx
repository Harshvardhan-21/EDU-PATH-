import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Star, ArrowRight } from 'lucide-react';
import { api } from '../lib/api';

const levels: { id: string; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'diploma', label: 'Diploma' },
  { id: 'graduation', label: 'Graduation' },
  { id: 'masters', label: 'Masters' },
  { id: 'phd', label: 'Ph.D.' },
];

export default function Universities() {
  const [searchParams] = useSearchParams();
  const initialLevel = searchParams.get('level') || 'all';

  const [universities, setUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeLevel, setActiveLevel] = useState(initialLevel);
  const [selectedState, setSelectedState] = useState('All States');

  useEffect(() => {
    api.getUniversities().then(data => { setUniversities(data); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  // Update level when URL param changes
  useEffect(() => {
    const level = searchParams.get('level') || 'all';
    setActiveLevel(level);
  }, [searchParams]);

  const states = useMemo(() => ['All States', ...Array.from(new Set(universities.map((u: any) => u.state))).sort()], [universities]);

  const filtered = useMemo(() => {
    return universities.filter((u: any) => {
      const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.location.toLowerCase().includes(search.toLowerCase());
      const matchLevel = activeLevel === 'all' || u.tags.map((t: string) => t.toLowerCase()).includes(activeLevel.toLowerCase());
      const matchState = selectedState === 'All States' || u.state === selectedState;
      return matchSearch && matchLevel && matchState;
    });
  }, [search, activeLevel, selectedState, universities]);

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', padding: '60px 0 80px', position: 'relative', overflow: 'hidden' }}>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', top: '-80px', right: '-80px', width: '300px', height: '300px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span style={{ color: '#818cf8', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>Explore</span>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', color: 'white', marginTop: '8px', marginBottom: '12px' }}>
              Partner <span style={{ background: 'linear-gradient(135deg, #818cf8, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Universities</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px' }}>
              Discover {universities.length}+ top universities across India
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <div style={{ background: 'white', boxShadow: 'var(--shadow-sm)', position: 'sticky', top: '72px', zIndex: 100 }}>
        <div className="container" style={{ padding: '16px 24px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search universities..."
                style={{ width: '100%', padding: '10px 12px 10px 36px', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '14px', background: 'var(--bg)', color: 'var(--dark)' }} />
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {levels.map(l => (
                <motion.button key={l.id} whileTap={{ scale: 0.95 }} onClick={() => setActiveLevel(l.id)}
                  style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: 600, border: activeLevel === l.id ? 'none' : '1px solid var(--border)', background: activeLevel === l.id ? 'var(--gradient)' : 'transparent', color: activeLevel === l.id ? 'white' : 'var(--gray)', cursor: 'pointer', transition: 'all 0.2s' }}>
                  {l.label}
                </motion.button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Filter size={16} color="var(--gray)" />
              <select value={selectedState} onChange={e => setSelectedState(e.target.value)}
                style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px', color: 'var(--dark)', background: 'var(--bg)', cursor: 'pointer' }}>
                {states.map(s => <option key={s as string}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container" style={{ padding: '40px 24px' }}>
        <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '24px' }}>
          Showing <strong>{filtered.length}</strong> universities
        </p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              style={{ width: 40, height: 40, border: '3px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', margin: '0 auto' }} />
          </div>
        ) : filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ color: 'var(--dark)', marginBottom: '8px' }}>No universities found</h3>
            <p style={{ color: 'var(--gray)' }}>Try adjusting your filters</p>
          </motion.div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
            {filtered.map((uni: any, i: number) => (
              <motion.div key={uni.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -6 }}
                style={{ background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow)', border: '1px solid var(--border)', transition: 'all 0.3s' }}>
                <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                  <img src={uni.coverImage} alt={uni.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
                  <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--gradient)', borderRadius: '8px', padding: '4px 10px', fontSize: '12px', fontWeight: 700, color: 'white' }}>Rank #{uni.ranking}</div>
                  <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', borderRadius: '8px', padding: '4px 10px', fontSize: '11px', fontWeight: 600, color: 'var(--dark)' }}>Est. {uni.established}</div>
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '17px', marginBottom: '6px', color: 'var(--dark)' }}>{uni.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--gray)', fontSize: '13px', marginBottom: '12px' }}>
                    <MapPin size={13} /> {uni.location}, {uni.state}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                    {uni.tags.map((tag: string) => (
                      <span key={tag} className={`badge badge-${tag.toLowerCase()}`}>{tag}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                    {(uni.accreditation || []).slice(0, 2).map((acc: string) => (
                      <div key={acc} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg)', borderRadius: '6px', padding: '3px 8px', fontSize: '11px', color: 'var(--gray)' }}>
                        <Star size={10} color="#f59e0b" fill="#f59e0b" /> {acc}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', color: 'var(--gray)' }}>{(uni.courses || []).length} courses available</span>
                    <Link to={`/universities/${uni.id}`}>
                      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        style={{ background: 'var(--gradient)', color: 'white', padding: '8px 18px', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        Details <ArrowRight size={14} />
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
