import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Phone, Mail, MapPin, Share2, MessageCircle, AtSign, PlayCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--dark)', color: 'white', paddingTop: '60px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', paddingBottom: '40px' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: 42, height: 42, background: 'var(--gradient)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GraduationCap size={24} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '18px', background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>EduPath</div>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', letterSpacing: '1px', textTransform: 'uppercase' }}>Consultancy</div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', lineHeight: 1.8, marginBottom: '20px' }}>
              Your trusted partner for higher education admissions. We help students find the right university and course for their bright future.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[Share2, MessageCircle, AtSign, PlayCircle].map((Icon, i) => (
                <motion.a key={i} href="#" whileHover={{ y: -3, scale: 1.1 }}
                  style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.7)', transition: 'all 0.2s' }}>
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: 'white' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[['Home', '/'], ['Universities', '/universities'], ['Courses', '/courses'], ['About Us', '/about'], ['Apply Now', '/apply'], ['Contact', '/contact']].map(([label, path]) => (
                <Link key={path} to={path}>
                  <motion.span whileHover={{ x: 4 }} style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '14px', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary-light)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                    → {label}
                  </motion.span>
                </Link>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: 'white' }}>Programs</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[['Diploma Courses', 'diploma'], ['Graduation (UG)', 'graduation'], ['Masters (PG)', 'masters'], ['Ph.D. Programs', 'phd']].map(([label, level]) => (
                <Link key={level} to={`/universities?level=${level}`}>
                  <motion.span whileHover={{ x: 4 }} style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '14px', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary-light)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                    → {label}
                  </motion.span>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: 'white' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { Icon: MapPin, text: 'Bathinda, Punjab' },
                { Icon: Phone, text: '+91 91620 38214' },
                { Icon: Mail, text: 'harshvardhanraj332@gmail.com' },
              ].map(({ Icon, text }, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: 32, height: 32, background: 'rgba(79,70,229,0.2)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={14} color="var(--primary-light)" />
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
            © 2025 EduPath Consultancy. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(item => (
              <a key={item} href="#" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary-light)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
