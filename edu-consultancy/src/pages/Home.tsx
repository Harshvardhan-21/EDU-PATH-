import { motion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  GraduationCap, BookOpen, Award, Users, ArrowRight,
  CheckCircle, Star, TrendingUp, Globe, Phone
} from 'lucide-react';
import { api } from '../lib/api';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const stats = [
  { icon: Users, value: '10,000+', label: 'Students Placed', color: '#4f46e5' },
  { icon: GraduationCap, value: '200+', label: 'Partner Universities', color: '#06b6d4' },
  { icon: Award, value: '98%', label: 'Success Rate', color: '#f59e0b' },
  { icon: Globe, value: '15+', label: 'States Covered', color: '#10b981' },
];

const levels = [
  { id: 'diploma', label: 'Diploma', icon: BookOpen, desc: 'After 10th Pass', color: '#f59e0b', bg: '#fef3c7' },
  { id: 'graduation', label: 'Graduation', icon: GraduationCap, desc: 'After 12th Pass', color: '#2563eb', bg: '#dbeafe' },
  { id: 'masters', label: 'Masters', icon: Award, desc: 'After Graduation', color: '#7c3aed', bg: '#ede9fe' },
  { id: 'phd', label: 'Ph.D.', icon: TrendingUp, desc: 'After Masters', color: '#be185d', bg: '#fce7f3' },
];

const steps = [
  { num: '01', title: 'Fill the Form', desc: 'Submit your details and academic qualifications through our simple online form.' },
  { num: '02', title: 'Expert Consultation', desc: 'Our team will contact you within 24 hours to discuss the best options for you.' },
  { num: '03', title: 'University Selection', desc: 'We shortlist the best universities matching your profile and budget.' },
  { num: '04', title: 'Admission Done!', desc: 'We handle all paperwork and ensure your admission is confirmed successfully.' },
];

export default function Home() {
  const [universities, setUniversities] = useState<any[]>([]);

  useEffect(() => {
    api.getUniversities().then(setUniversities).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}>
        {/* Animated background blobs */}
        {[
          { top: '10%', left: '5%', size: 400, color: 'rgba(79,70,229,0.15)' },
          { top: '50%', right: '5%', size: 350, color: 'rgba(6,182,212,0.12)' },
          { bottom: '10%', left: '30%', size: 300, color: 'rgba(245,158,11,0.08)' },
        ].map((blob, i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 6 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: blob.size,
              height: blob.size,
              borderRadius: '50%',
              background: blob.color,
              filter: 'blur(80px)',
              top: blob.top,
              left: (blob as any).left,
              right: (blob as any).right,
              bottom: (blob as any).bottom,
            }}
          />
        ))}

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: 'rgba(79,70,229,0.2)', border: '1px solid rgba(79,70,229,0.4)',
                  borderRadius: '50px', padding: '6px 16px', marginBottom: '24px',
                }}
              >
                <Star size={14} color="#818cf8" fill="#818cf8" />
                <span style={{ color: '#818cf8', fontSize: '13px', fontWeight: 600 }}>India's #1 Education Consultancy</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: 'white', marginBottom: '20px', lineHeight: 1.15 }}
              >
                Shape Your{' '}
                <span style={{ background: 'linear-gradient(135deg, #818cf8, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Academic
                </span>{' '}
                Future Today
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{ color: 'rgba(255,255,255,0.7)', fontSize: '17px', lineHeight: 1.8, marginBottom: '32px', maxWidth: '500px' }}
              >
                From Diploma to Ph.D. — we guide students after 10th & 12th to the best universities across India. Expert counseling, guaranteed admissions.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}
              >
                <Link to="/apply" className="btn-primary" style={{ fontSize: '16px', padding: '14px 32px' }}>
                  Apply Now <ArrowRight size={18} />
                </Link>
                <Link to="/universities" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', fontSize: '16px', padding: '14px 32px' }}>
                  Explore Universities
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}
              >
                {['Free Consultation', 'Expert Guidance', '100% Genuine'].map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle size={16} color="#10b981" />
                    <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right - Floating Cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ position: 'relative', height: '500px' }}
              className="hero-right"
            >
              {/* Main card */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute', top: '50px', left: '50%', transform: 'translateX(-50%)',
                  background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.15)', borderRadius: '24px',
                  padding: '32px', width: '320px', textAlign: 'center',
                }}
              >
                <div style={{ width: 64, height: 64, background: 'var(--gradient)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <GraduationCap size={32} color="white" />
                </div>
                <h3 style={{ color: 'white', fontSize: '20px', marginBottom: '8px' }}>Get Admitted</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>200+ universities across India</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginTop: '16px' }}>
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} color="#f59e0b" fill="#f59e0b" />)}
                </div>
              </motion.div>

              {/* Floating stat cards */}
              {[
                { top: '20px', left: '0px', label: 'Students Placed', value: '10K+', color: '#4f46e5', delay: 1 },
                { bottom: '80px', right: '0px', label: 'Success Rate', value: '98%', color: '#10b981', delay: 1.5 },
                { bottom: '20px', left: '20px', label: 'Universities', value: '200+', color: '#f59e0b', delay: 2 },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: card.delay }}
                  style={{
                    position: 'absolute', top: card.top, left: (card as any).left, right: (card as any).right, bottom: (card as any).bottom,
                    background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)', borderRadius: '16px',
                    padding: '16px 20px', minWidth: '130px',
                  }}
                >
                  <div style={{ fontSize: '22px', fontWeight: 800, color: card.color, fontFamily: 'Poppins' }}>{card.value}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{card.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Wave */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 0', background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                style={{
                  background: 'white', borderRadius: 'var(--radius-lg)', padding: '28px 24px',
                  textAlign: 'center', boxShadow: 'var(--shadow)', border: '1px solid var(--border)',
                }}
              >
                <div style={{ width: 52, height: 52, background: `${stat.color}15`, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <stat.icon size={24} color={stat.color} />
                </div>
                <div style={{ fontSize: '32px', fontWeight: 800, color: stat.color, fontFamily: 'Poppins', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ color: 'var(--gray)', fontSize: '14px', marginTop: '6px' }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Levels */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px' }}>Programs We Offer</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginTop: '8px', marginBottom: '16px' }}>
              Find the Right <span className="gradient-text">Program</span> for You
            </h2>
            <p style={{ color: 'var(--gray)', maxWidth: '500px', margin: '0 auto', fontSize: '16px' }}>
              Whether you just passed 10th or 12th, or looking for higher studies — we have options for everyone.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {levels.map((level, i) => (
              <motion.div
                key={level.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
                style={{
                  background: 'white', borderRadius: 'var(--radius-lg)', padding: '32px 24px',
                  border: `2px solid ${level.bg}`, cursor: 'pointer', transition: 'all 0.3s',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div style={{ width: 60, height: 60, background: level.bg, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <level.icon size={28} color={level.color} />
                </div>
                <h3 style={{ fontSize: '22px', marginBottom: '6px', color: 'var(--dark)' }}>{level.label}</h3>
                <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '20px' }}>{level.desc}</p>
                <Link to={`/universities?level=${level.id}`}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', color: level.color, fontWeight: 600, fontSize: '14px' }}
                  >
                    Explore Universities <ArrowRight size={16} />
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="section-padding" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px' }}>Top Institutions</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginTop: '8px', marginBottom: '16px' }}>
              Our Partner <span className="gradient-text">Universities</span>
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
            {universities.slice(0, 6).map((uni, i) => (
              <motion.div
                key={uni.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                style={{
                  background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                  boxShadow: 'var(--shadow)', border: '1px solid var(--border)', transition: 'all 0.3s',
                }}
              >
                <div style={{ height: '160px', overflow: 'hidden', position: 'relative' }}>
                  <img src={uni.coverImage} alt={uni.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
                  <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', borderRadius: '8px', padding: '4px 10px', fontSize: '12px', fontWeight: 700, color: 'var(--primary)' }}>
                    Rank #{uni.ranking}
                  </div>
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '17px', marginBottom: '4px', color: 'var(--dark)' }}>{uni.name}</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '13px', marginBottom: '12px' }}>📍 {uni.location}, {uni.state}</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                    {uni.tags.map((tag: string) => (
                      <span key={tag} className={`badge badge-${tag.toLowerCase()}`}>{tag}</span>
                    ))}
                  </div>
                  <Link to={`/universities/${uni.id}`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        width: '100%', padding: '10px', background: 'var(--bg)', border: '1px solid var(--border)',
                        borderRadius: '10px', color: 'var(--primary)', fontWeight: 600, fontSize: '14px',
                        cursor: 'pointer', transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = 'white'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.color = 'var(--primary)'; }}
                    >
                      View Details →
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/universities" className="btn-primary">
              View All Universities <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px' }}>Simple Process</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', marginTop: '8px' }}>
              How It <span className="gradient-text">Works</span>
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px', position: 'relative' }}>
            {steps.map((step, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                style={{ textAlign: 'center', position: 'relative' }}
              >
                <div style={{
                  width: 72, height: 72, background: 'var(--gradient)', borderRadius: '20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px', fontSize: '24px', fontWeight: 800, color: 'white',
                  fontFamily: 'Poppins', boxShadow: '0 8px 24px rgba(79,70,229,0.3)',
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontSize: '18px', marginBottom: '10px', color: 'var(--dark)' }}>{step.title}</h3>
                <p style={{ color: 'var(--gray)', fontSize: '14px', lineHeight: 1.7 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)', position: 'relative', overflow: 'hidden' }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '50%' }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: 'white', marginBottom: '16px' }}>
              Ready to Start Your Journey?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '17px', marginBottom: '36px', maxWidth: '500px', margin: '0 auto 36px' }}>
              Fill out our form today and our expert counselors will guide you to the perfect university.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/apply">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ background: 'white', color: 'var(--primary)', padding: '14px 36px', borderRadius: '50px', fontWeight: 700, fontSize: '16px', cursor: 'pointer', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}
                >
                  Apply Now — It's Free!
                </motion.button>
              </Link>
              <a href="tel:+919162038214">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  style={{ background: 'transparent', color: 'white', padding: '14px 36px', borderRadius: '50px', fontWeight: 600, fontSize: '16px', border: '2px solid rgba(255,255,255,0.6)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Phone size={18} /> Call Us Now
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .hero-right { display: none !important; }
        }
      `}</style>
    </div>
  );
}
