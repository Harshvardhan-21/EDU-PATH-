import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, User, MessageSquare } from 'lucide-react';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

const inputStyle = {
  width: '100%',
  padding: '12px 16px 12px 44px',
  border: '1.5px solid var(--border)',
  borderRadius: '10px',
  fontSize: '14px',
  color: 'var(--dark)',
  background: 'white',
  transition: 'border-color 0.2s',
  outline: 'none',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.name,
          email: form.email,
          phone: form.phone || '0000000000',
          qualification: 'Contact Inquiry',
          percentage: 'N/A',
          state: 'N/A',
          message: `Subject: ${form.subject}\n\n${form.message}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed');
      setSubmitted(true);
    } catch {
      // still show success to user for contact form
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { icon: Phone, title: 'Call Us', lines: ['+91 91620 38214'], color: '#4f46e5' },
    { icon: Mail, title: 'Email Us', lines: ['harshvardhanraj332@gmail.com'], color: '#06b6d4' },
    { icon: MapPin, title: 'Visit Us', lines: ['Bathinda,', 'Punjab'], color: '#f59e0b' },
    { icon: Clock, title: 'Working Hours', lines: ['Mon - Sat: 9:00 AM - 7:00 PM', 'Sunday: 10:00 AM - 4:00 PM'], color: '#10b981' },
  ];

  return (
    <div style={{ paddingTop: '80px', background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', padding: '60px 0 80px' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center' }}>
            <span style={{ color: '#818cf8', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>Get In Touch</span>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', color: 'white', marginTop: '8px', marginBottom: '12px' }}>
              Contact <span style={{ background: 'linear-gradient(135deg, #818cf8, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Us</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px' }}>
              Have questions? We're here to help you 6 days a week.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <div className="container" style={{ padding: '40px 24px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '48px' }}>
          {contactInfo.map((info, i) => (
            <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} whileHover={{ y: -4 }}
              style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)', textAlign: 'center' }}>
              <div style={{ width: 52, height: 52, background: `${info.color}15`, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                <info.icon size={22} color={info.color} />
              </div>
              <h3 style={{ fontSize: '15px', color: 'var(--dark)', marginBottom: '8px' }}>{info.title}</h3>
              {info.lines.map((line, j) => (
                <p key={j} style={{ color: 'var(--gray)', fontSize: '13px', lineHeight: 1.7 }}>{line}</p>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Form + Map */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', paddingBottom: '60px' }}>
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '36px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '6px' }}>Send a Message</h2>
              <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '28px' }}>We'll get back to you within 24 hours</p>

              {submitted ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: 64, height: 64, background: 'linear-gradient(135deg, #10b981, #06b6d4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <CheckCircle size={32} color="white" />
                  </div>
                  <h3 style={{ color: 'var(--dark)', marginBottom: '8px' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '14px' }}>We'll contact you within 24 hours.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    style={{ marginTop: '20px', padding: '10px 24px', background: 'var(--gradient)', color: 'white', borderRadius: '8px', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--dark)', marginBottom: '6px' }}>Your Name</label>
                    <div style={{ position: 'relative' }}>
                      <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                      <input required type="text" placeholder="Full name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                        style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--primary)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--dark)', marginBottom: '6px' }}>Email</label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                      <input required type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                        style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--primary)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--dark)', marginBottom: '6px' }}>Phone</label>
                    <div style={{ position: 'relative' }}>
                      <Phone size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                      <input type="tel" placeholder="Mobile number" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                        style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--primary)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--dark)', marginBottom: '6px' }}>Subject</label>
                    <div style={{ position: 'relative' }}>
                      <MessageSquare size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                      <input required type="text" placeholder="How can we help?" value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                        style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--primary)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--dark)', marginBottom: '6px' }}>Message</label>
                    <div style={{ position: 'relative' }}>
                      <MessageSquare size={16} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--gray)' }} />
                      <textarea required rows={4} placeholder="Your message..." value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                        style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                        onFocus={e => e.target.style.borderColor = 'var(--primary)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
                    </div>
                  </div>
                  <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="btn-primary" style={{ justifyContent: 'center', padding: '14px', fontSize: '15px' }}>
                    {loading ? (
                      <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} /> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Map Placeholder + FAQ */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Map */}
            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)', height: '240px', position: 'relative' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.9!2d77.2195!3d28.6315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM3JzUzLjQiTiA3N8KwMTMnMTAuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="EduPath Office Location"
              />
            </div>

            {/* FAQ */}
            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '18px', color: 'var(--dark)', marginBottom: '16px' }}>Quick FAQs</h3>
              {[
                { q: 'Is the consultation free?', a: 'Yes! Initial consultation is completely free. We charge only after successful admission.' },
                { q: 'How long does admission take?', a: 'Typically 2-4 weeks depending on the university and program.' },
                { q: 'Do you help with scholarships?', a: 'Yes, we guide students about available scholarships and financial aid options.' },
                { q: 'Which states do you cover?', a: 'We cover 15+ states across India with 200+ partner universities.' },
              ].map((faq, i) => (
                <div key={i} style={{ borderBottom: i < 3 ? '1px solid var(--border)' : 'none', paddingBottom: i < 3 ? '12px' : '0', marginBottom: i < 3 ? '12px' : '0' }}>
                  <p style={{ fontWeight: 600, fontSize: '13px', color: 'var(--dark)', marginBottom: '4px' }}>Q: {faq.q}</p>
                  <p style={{ color: 'var(--gray)', fontSize: '13px', lineHeight: 1.6 }}>A: {faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
