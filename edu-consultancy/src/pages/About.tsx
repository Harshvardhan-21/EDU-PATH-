import { motion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Eye, Heart, Award, Users, GraduationCap, Globe, ArrowRight } from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const team = [
  { name: 'Rajesh Kumar', role: 'Founder & CEO', exp: '15+ years', emoji: '👨‍💼' },
  { name: 'Priya Sharma', role: 'Head of Admissions', exp: '10+ years', emoji: '👩‍💼' },
  { name: 'Amit Singh', role: 'Senior Counselor', exp: '8+ years', emoji: '👨‍🏫' },
  { name: 'Neha Gupta', role: 'University Relations', exp: '7+ years', emoji: '👩‍🎓' },
];

const values = [
  { icon: Target, title: 'Our Mission', desc: 'To make quality higher education accessible to every student across India by providing expert guidance and genuine admission support.', color: '#4f46e5' },
  { icon: Eye, title: 'Our Vision', desc: 'To become India\'s most trusted education consultancy, helping 1 million students achieve their academic dreams by 2030.', color: '#06b6d4' },
  { icon: Heart, title: 'Our Values', desc: 'Transparency, integrity, and student-first approach. We charge fees only after successful admission — no upfront hidden costs.', color: '#ef4444' },
];

const achievements = [
  { icon: Users, value: '10,000+', label: 'Students Placed', color: '#4f46e5' },
  { icon: GraduationCap, value: '200+', label: 'Partner Universities', color: '#06b6d4' },
  { icon: Award, value: '98%', label: 'Success Rate', color: '#f59e0b' },
  { icon: Globe, value: '15+', label: 'States Covered', color: '#10b981' },
];

export default function About() {
  return (
    <div style={{ paddingTop: '80px', background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ color: '#818cf8', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>Who We Are</span>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', color: 'white', marginTop: '8px', marginBottom: '16px' }}>
              About <span style={{ background: 'linear-gradient(135deg, #818cf8, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>EduPath</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '17px', maxWidth: '600px', margin: '0 auto', lineHeight: 1.8 }}>
              India's most trusted education consultancy, helping students find the right university since 2010.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>Our Story</span>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 38px)', marginTop: '8px', marginBottom: '20px' }}>
                Started with a <span className="gradient-text">Simple Goal</span>
              </h2>
              <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.9, marginBottom: '16px' }}>
                EduPath Consultancy was founded in 2010 by Rajesh Kumar, a former university professor who saw thousands of deserving students struggle to find the right college due to lack of proper guidance.
              </p>
              <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.9, marginBottom: '16px' }}>
                What started as a small office in New Delhi has grown into a pan-India consultancy with a team of 50+ expert counselors, helping students from 10th pass to Ph.D. aspirants find their perfect academic path.
              </p>
              <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.9 }}>
                We believe every student deserves quality education, regardless of their background. Our transparent fee structure — where we charge only after successful admission — reflects our commitment to student welfare.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {achievements.map((a, i) => (
                  <motion.div key={i} whileHover={{ y: -4 }}
                    style={{ background: 'var(--bg)', borderRadius: 'var(--radius-lg)', padding: '24px', textAlign: 'center', border: '1px solid var(--border)' }}>
                    <div style={{ width: 48, height: 48, background: `${a.color}15`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                      <a.icon size={22} color={a.color} />
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: 800, color: a.color, fontFamily: 'Poppins' }}>{a.value}</div>
                    <div style={{ fontSize: '12px', color: 'var(--gray)', marginTop: '4px' }}>{a.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>What <span className="gradient-text">Drives Us</span></h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {values.map((v, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} whileHover={{ y: -6 }}
                style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '32px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
                <div style={{ width: 56, height: 56, background: `${v.color}15`, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <v.icon size={26} color={v.color} />
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '12px', color: 'var(--dark)' }}>{v.title}</h3>
                <p style={{ color: 'var(--gray)', fontSize: '14px', lineHeight: 1.8 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>The People</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginTop: '8px' }}>Meet Our <span className="gradient-text">Expert Team</span></h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {team.map((member, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} whileHover={{ y: -6 }}
                style={{ background: 'var(--bg)', borderRadius: 'var(--radius-lg)', padding: '32px 24px', textAlign: 'center', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '56px', marginBottom: '16px' }}>{member.emoji}</div>
                <h3 style={{ fontSize: '17px', color: 'var(--dark)', marginBottom: '4px' }}>{member.name}</h3>
                <p style={{ color: 'var(--primary)', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>{member.role}</p>
                <p style={{ color: 'var(--gray)', fontSize: '12px' }}>{member.exp} experience</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'var(--gradient)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 style={{ fontSize: 'clamp(26px, 4vw, 40px)', color: 'white', marginBottom: '16px' }}>Ready to Begin Your Journey?</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', marginBottom: '32px' }}>Join 10,000+ students who trusted EduPath for their admissions</p>
            <Link to="/apply">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{ background: 'white', color: 'var(--primary)', padding: '14px 36px', borderRadius: '50px', fontWeight: 700, fontSize: '16px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                Apply Now <ArrowRight size={18} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
