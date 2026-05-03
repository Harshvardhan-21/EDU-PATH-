import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, Star, Clock, Users, BookOpen, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { api } from '../lib/api';
import type { CourseLevel } from '../types';

const levelColors: Record<CourseLevel, { bg: string; color: string }> = {
  diploma: { bg: '#fef3c7', color: '#d97706' },
  graduation: { bg: '#dbeafe', color: '#2563eb' },
  masters: { bg: '#ede9fe', color: '#7c3aed' },
  phd: { bg: '#fce7f3', color: '#be185d' },
};

function formatINR(amount: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

export default function UniversityDetail() {
  const { id } = useParams<{ id: string }>();
  const [university, setUniversity] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      api.getUniversity(id).then(setUniversity).catch(() => setUniversity(null)).finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <div style={{ paddingTop: '120px', textAlign: 'center', minHeight: '60vh' }}>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          style={{ width: 40, height: 40, border: '3px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', margin: '0 auto' }} />
      </div>
    );
  }

  if (!university) {
    return (
      <div style={{ paddingTop: '120px', textAlign: 'center', minHeight: '60vh' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🏫</div>
        <h2 style={{ color: 'var(--dark)', marginBottom: '8px' }}>University not found</h2>
        <Link to="/universities" className="btn-primary" style={{ marginTop: '16px', display: 'inline-flex' }}>
          Back to Universities
        </Link>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px', background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Cover */}
      <div style={{ position: 'relative', height: '360px', overflow: 'hidden' }}>
        <img src={university.coverImage} alt={university.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)' }} />

        <div className="container" style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', width: '100%' }}>
          <Link to="/universities" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginBottom: '16px' }}>
            <ArrowLeft size={16} /> Back to Universities
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
              {university.tags.map((tag: string) => (
                <span key={tag} className={`badge badge-${tag}`}>{tag}</span>
              ))}
            </div>
            <h1 style={{ color: 'white', fontSize: 'clamp(24px, 4vw, 40px)', marginBottom: '8px' }}>{university.name}</h1>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={14} /> {university.location}, {university.state}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>Est. {university.established}</span>
              <span style={{ color: '#f59e0b', fontSize: '14px', fontWeight: 700 }}>Rank #{university.ranking}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px', alignItems: 'start' }}>
          {/* Main Content */}
          <div>
            {/* About */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '28px', marginBottom: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '14px', color: 'var(--dark)' }}>About University</h2>
              <p style={{ color: 'var(--gray)', lineHeight: 1.8, fontSize: '15px' }}>{university.description}</p>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
                {university.accreditation.map((acc: string) => (
                  <div key={acc} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--bg)', borderRadius: '8px', padding: '6px 12px', fontSize: '12px', fontWeight: 600, color: 'var(--dark)' }}>
                    <Star size={12} color="#f59e0b" fill="#f59e0b" /> {acc}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Facilities */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '28px', marginBottom: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--dark)' }}>Campus Facilities</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '10px' }}>
                {university.facilities.map((f: string) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg)', borderRadius: '8px', padding: '10px 14px' }}>
                    <CheckCircle size={16} color="var(--success)" />
                    <span style={{ fontSize: '13px', color: 'var(--dark)', fontWeight: 500 }}>{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Courses & Fee Structure */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h2 style={{ fontSize: '22px', marginBottom: '20px', color: 'var(--dark)' }}>Courses & Fee Structure</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {university.courses.map((course: any, i: number) => {
                  const colors = levelColors[(course.level as string).toUpperCase() as CourseLevel] || { bg: '#f1f5f9', color: '#64748b' };
                  return (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i }}
                      style={{ background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}
                    >
                      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                            <span style={{ background: colors.bg, color: colors.color, padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>
                              {course.level}
                            </span>
                          </div>
                          <h3 style={{ fontSize: '17px', color: 'var(--dark)', marginBottom: '4px' }}>{course.name}</h3>
                          <p style={{ color: 'var(--gray)', fontSize: '13px' }}>{course.description}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--primary)', fontFamily: 'Poppins' }}>
                            {formatINR(course.totalFee)}
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--gray)' }}>per year (approx)</div>
                        </div>
                      </div>

                      <div style={{ padding: '16px 24px', background: 'var(--bg)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                          {[
                            { icon: Clock, label: 'Duration', value: course.duration },
                            { icon: Users, label: 'Seats', value: `${course.seats} seats` },
                            { icon: BookOpen, label: 'Eligibility', value: course.eligibility },
                          ].map(({ icon: Icon, label, value }) => (
                            <div key={label}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--gray)', fontSize: '11px', marginBottom: '2px' }}>
                                <Icon size={12} /> {label}
                              </div>
                              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--dark)' }}>{value}</div>
                            </div>
                          ))}
                        </div>

                        {/* Fee Breakdown */}
                        <div style={{ background: 'white', borderRadius: '10px', padding: '14px', border: '1px solid var(--border)' }}>
                          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--dark)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Fee Breakdown
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {[
                              ['Tuition Fee', course.tuitionFee],
                              ['Exam Fee', course.examFee],
                              ['Registration Fee', course.registrationFee],
                              ['Other Charges', course.otherFee],
                            ].map(([label, amount]) => (
                              <div key={label as string} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                <span style={{ color: 'var(--gray)' }}>{label}</span>
                                <span style={{ color: 'var(--dark)', fontWeight: 500 }}>{formatINR(amount as number)}</span>
                              </div>
                            ))}
                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '8px', marginTop: '4px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                              <span style={{ color: 'var(--dark)' }}>Total</span>
                              <span style={{ color: 'var(--primary)', fontSize: '15px' }}>{formatINR(course.totalFee)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div style={{ position: 'sticky', top: '100px' }}>
            {/* Apply Card */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '20px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '6px', color: 'var(--dark)' }}>Interested in {university.name}?</h3>
              <p style={{ color: 'var(--gray)', fontSize: '13px', marginBottom: '20px' }}>Get expert guidance and apply through us for guaranteed admission.</p>
              <Link to={`/apply?university=${university.id}`}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
                >
                  Apply Now <ArrowRight size={16} />
                </motion.button>
              </Link>
              <a href="tel:+919876543210" style={{ display: 'block', marginTop: '10px' }}>
                <button style={{ width: '100%', padding: '12px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '10px', color: 'var(--dark)', fontWeight: 600, fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Phone size={16} color="var(--primary)" /> Call for Guidance
                </button>
              </a>
            </motion.div>

            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
              style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '16px', marginBottom: '16px', color: 'var(--dark)' }}>University Contact</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { Icon: Phone, text: university.contactPhone },
                  { Icon: Mail, text: university.contactEmail },
                  { Icon: Globe, text: university.website, link: university.website },
                ].map(({ Icon, text, link }, i) => (
                  <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: 32, height: 32, background: 'rgba(79,70,229,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={14} color="var(--primary)" />
                    </div>
                    {link ? (
                      <a href={link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '13px', wordBreak: 'break-all' }}>{text}</a>
                    ) : (
                      <span style={{ color: 'var(--gray)', fontSize: '13px' }}>{text}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .container > div[style*="grid-template-columns: 1fr 340px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
