import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Universities', path: '/universities' },
  { label: 'Courses', path: '/courses' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Check if current page has a dark hero (home page) — on other pages navbar should always be solid
  const isHomePage = location.pathname === '/';
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    // Reset scroll state when navigating
    setScrolled(window.scrollY > 20);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: '0',
          background: isTransparent
            ? 'transparent'
            : 'rgba(255,255,255,0.97)',
          backdropFilter: isTransparent ? 'none' : 'blur(20px)',
          boxShadow: isTransparent ? 'none' : '0 2px 20px rgba(0,0,0,0.08)',
          transition: 'all 0.3s ease',
          borderBottom: isTransparent ? 'none' : '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '68px',
          }}
        >
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              style={{
                width: 40,
                height: 40,
                background: 'var(--gradient)',
                borderRadius: '11px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <GraduationCap size={22} color="white" />
            </motion.div>
            <div>
              <div style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 800,
                fontSize: '18px',
                color: isTransparent ? '#ffffff' : 'var(--primary)',
                lineHeight: 1.1,
                letterSpacing: '-0.3px',
              }}>
                EduPath
              </div>
              <div style={{
                fontSize: '9px',
                color: isTransparent ? 'rgba(255,255,255,0.65)' : 'var(--gray)',
                fontWeight: 600,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
              }}>
                Consultancy
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link key={link.path} to={link.path} style={{ textDecoration: 'none' }}>
                  <motion.div
                    whileHover={{ y: -1 }}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '14px',
                      color: isActive
                        ? 'var(--primary)'
                        : isTransparent
                          ? 'rgba(255,255,255,0.9)'
                          : 'var(--dark)',
                      background: isActive
                        ? 'rgba(79, 70, 229, 0.1)'
                        : 'transparent',
                      transition: 'all 0.2s',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = 'var(--primary)';
                        (e.currentTarget as HTMLElement).style.background = 'rgba(79,70,229,0.07)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = isTransparent ? 'rgba(255,255,255,0.9)' : 'var(--dark)';
                        (e.currentTarget as HTMLElement).style.background = 'transparent';
                      }
                    }}
                  >
                    {link.label}
                  </motion.div>
                </Link>
              );
            })}

            <Link to="/apply" style={{ marginLeft: '8px', textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  background: 'var(--gradient)',
                  color: 'white',
                  padding: '10px 22px',
                  borderRadius: '50px',
                  fontWeight: 600,
                  fontSize: '14px',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(79,70,229,0.35)',
                  whiteSpace: 'nowrap',
                }}
              >
                Apply Now
              </motion.button>
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-btn"
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: isTransparent ? 'white' : 'var(--dark)',
              padding: '8px',
              cursor: 'pointer',
              borderRadius: '8px',
            }}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(15, 23, 42, 0.98)',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px',
            }}
          >
            <button
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                width: 40,
                height: 40,
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={22} />
            </button>

            {/* Logo in mobile menu */}
            <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 40, height: 40, background: 'var(--gradient)', borderRadius: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GraduationCap size={22} color="white" />
              </div>
              <span style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '20px', color: 'white' }}>EduPath</span>
            </div>

            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={link.path}
                  style={{
                    color: location.pathname === link.path ? 'var(--primary-light)' : 'rgba(255,255,255,0.9)',
                    fontSize: '22px',
                    fontWeight: 600,
                    fontFamily: 'Poppins, sans-serif',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{ marginTop: '8px' }}
            >
              <Link to="/apply" style={{ textDecoration: 'none' }}>
                <button style={{
                  background: 'var(--gradient)', color: 'white', padding: '12px 36px',
                  borderRadius: '50px', fontWeight: 700, fontSize: '16px', border: 'none', cursor: 'pointer',
                }}>
                  Apply Now
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}
            >
              <Phone size={14} />
              <span>+91 91620 38214</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 861px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
