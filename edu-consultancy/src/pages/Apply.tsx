import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Send, User, Mail, Phone, Calendar, BookOpen, GraduationCap, MapPin, MessageSquare } from 'lucide-react';
import { api } from '../lib/api';
import type { StudentForm } from '../types';

const qualifications = [
  '10th Pass', '12th Pass (Science)', '12th Pass (Commerce)', '12th Pass (Arts)',
  'Diploma', 'Graduation (B.A.)', 'Graduation (B.Sc.)', 'Graduation (B.Com.)',
  'Graduation (B.Tech/B.E.)', 'Graduation (BCA)', 'Graduation (Other)',
  'Post Graduation (M.A.)', 'Post Graduation (M.Sc.)', 'Post Graduation (M.Com.)',
  'Post Graduation (M.Tech)', 'Post Graduation (MBA)', 'Post Graduation (Other)',
];

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal',
];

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

const labelStyle = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 600,
  color: 'var(--dark)',
  marginBottom: '6px',
};

export default function Apply() {
  const [searchParams] = useSearchParams();
  const preselectedUniversity = searchParams.get('university') || '';

  const [universities, setUniversities] = useState<any[]>([]);

  useEffect(() => {
    api.getUniversities().then(setUniversities).catch(() => {});
  }, []);

  const [form, setForm] = useState<StudentForm>({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    qualification: '',
    percentage: '',
    preferredCourse: '',
    preferredUniversity: preselectedUniversity,
    state: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<StudentForm>>({});

  const validate = () => {
    const e: Partial<StudentForm> = {};
    if (!form.fullName.trim()) e.fullName = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Valid 10-digit mobile number required';
    if (!form.qualification) e.qualification = 'Please select qualification';
    if (!form.percentage) e.percentage = 'Percentage is required';
    if (!form.state) e.state = 'Please select your state';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          dateOfBirth: form.dateOfBirth || undefined,
          qualification: form.qualification,
          percentage: form.percentage,
          preferredCourse: form.preferredCourse || undefined,
          preferredUniversity: form.preferredUniversity || undefined,
          state: form.state,
          message: form.message || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Submission failed');
      }
      setSubmitted(true);
    } catch (err: any) {
      setErrors({ fullName: err.message || 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof StudentForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  if (submitted) {
    return (
      <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '60px 40px', textAlign: 'center', maxWidth: '480px', boxShadow: 'var(--shadow-xl)' }}
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ width: 80, height: 80, background: 'linear-gradient(135deg, #10b981, #06b6d4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}
          >
            <CheckCircle size={40} color="white" />
          </motion.div>
          <h2 style={{ fontSize: '28px', color: 'var(--dark)', marginBottom: '12px' }}>Application Submitted!</h2>
          <p style={{ color: 'var(--gray)', fontSize: '15px', lineHeight: 1.7, marginBottom: '8px' }}>
            Thank you, <strong>{form.fullName}</strong>! Your application has been received.
          </p>
          <p style={{ color: 'var(--gray)', fontSize: '14px', lineHeight: 1.7, marginBottom: '32px' }}>
            Our expert counselor will contact you within <strong>24 hours</strong> on <strong>{form.phone}</strong> to discuss your admission options.
          </p>
          <div style={{ background: 'var(--bg)', borderRadius: '12px', padding: '16px', marginBottom: '28px', textAlign: 'left' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--gray)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>Application Summary</div>
            {[
              ['Name', form.fullName],
              ['Email', form.email],
              ['Phone', form.phone],
              ['Qualification', form.qualification],
              ['Percentage', `${form.percentage}%`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ color: 'var(--gray)' }}>{k}</span>
                <span style={{ color: 'var(--dark)', fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => { setSubmitted(false); setForm({ fullName: '', email: '', phone: '', dateOfBirth: '', qualification: '', percentage: '', preferredCourse: '', preferredUniversity: '', state: '', message: '' }); }}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Submit Another Application
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', padding: '60px 0 80px' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ color: '#818cf8', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px' }}>Get Started</span>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', color: 'white', marginTop: '8px', marginBottom: '12px' }}>
              Apply for <span style={{ background: 'linear-gradient(135deg, #818cf8, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Admission</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '16px' }}>
              Fill the form below and our team will guide you to the best university
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container" style={{ padding: '40px 24px', maxWidth: '800px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '40px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}
        >
          <h2 style={{ fontSize: '22px', color: 'var(--dark)', marginBottom: '6px' }}>Student Inquiry Form</h2>
          <p style={{ color: 'var(--gray)', fontSize: '14px', marginBottom: '32px' }}>All fields marked with * are required</p>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

              {/* Full Name */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={e => handleChange('fullName', e.target.value)}
                    style={{ ...inputStyle, borderColor: errors.fullName ? 'var(--danger)' : 'var(--border)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = errors.fullName ? 'var(--danger)' : 'var(--border)'}
                  />
                </div>
                {errors.fullName && <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px' }}>{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>Email Address *</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    style={{ ...inputStyle, borderColor: errors.email ? 'var(--danger)' : 'var(--border)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = errors.email ? 'var(--danger)' : 'var(--border)'}
                  />
                </div>
                {errors.email && <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px' }}>{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Mobile Number *</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={e => handleChange('phone', e.target.value)}
                    style={{ ...inputStyle, borderColor: errors.phone ? 'var(--danger)' : 'var(--border)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = errors.phone ? 'var(--danger)' : 'var(--border)'}
                  />
                </div>
                {errors.phone && <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px' }}>{errors.phone}</p>}
              </div>

              {/* Date of Birth */}
              <div>
                <label style={labelStyle}>Date of Birth</label>
                <div style={{ position: 'relative' }}>
                  <Calendar size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                  <input
                    type="date"
                    value={form.dateOfBirth}
                    onChange={e => handleChange('dateOfBirth', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              </div>

              {/* State */}
              <div>
                <label style={labelStyle}>State *</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)', zIndex: 1 }} />
                  <select
                    value={form.state}
                    onChange={e => handleChange('state', e.target.value)}
                    style={{ ...inputStyle, appearance: 'none', borderColor: errors.state ? 'var(--danger)' : 'var(--border)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = errors.state ? 'var(--danger)' : 'var(--border)'}
                  >
                    <option value="">Select your state</option>
                    {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                {errors.state && <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px' }}>{errors.state}</p>}
              </div>

              {/* Qualification */}
              <div>
                <label style={labelStyle}>Highest Qualification *</label>
                <div style={{ position: 'relative' }}>
                  <GraduationCap size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)', zIndex: 1 }} />
                  <select
                    value={form.qualification}
                    onChange={e => handleChange('qualification', e.target.value)}
                    style={{ ...inputStyle, appearance: 'none', borderColor: errors.qualification ? 'var(--danger)' : 'var(--border)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = errors.qualification ? 'var(--danger)' : 'var(--border)'}
                  >
                    <option value="">Select qualification</option>
                    {qualifications.map(q => <option key={q} value={q}>{q}</option>)}
                  </select>
                </div>
                {errors.qualification && <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px' }}>{errors.qualification}</p>}
              </div>

              {/* Percentage */}
              <div>
                <label style={labelStyle}>Percentage / CGPA *</label>
                <div style={{ position: 'relative' }}>
                  <BookOpen size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                  <input
                    type="text"
                    placeholder="e.g. 75% or 8.5 CGPA"
                    value={form.percentage}
                    onChange={e => handleChange('percentage', e.target.value)}
                    style={{ ...inputStyle, borderColor: errors.percentage ? 'var(--danger)' : 'var(--border)' }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = errors.percentage ? 'var(--danger)' : 'var(--border)'}
                  />
                </div>
                {errors.percentage && <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px' }}>{errors.percentage}</p>}
              </div>

              {/* Preferred University */}
              <div>
                <label style={labelStyle}>Preferred University</label>
                <div style={{ position: 'relative' }}>
                  <GraduationCap size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)', zIndex: 1 }} />
                  <select
                    value={form.preferredUniversity}
                    onChange={e => handleChange('preferredUniversity', e.target.value)}
                    style={{ ...inputStyle, appearance: 'none' }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  >
                    <option value="">No preference / Suggest me</option>
                    {universities.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </select>
                </div>
              </div>

              {/* Preferred Course */}
              <div>
                <label style={labelStyle}>Preferred Course</label>
                <div style={{ position: 'relative' }}>
                  <BookOpen size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                  <input
                    type="text"
                    placeholder="e.g. B.Tech, MBA, M.Sc..."
                    value={form.preferredCourse}
                    onChange={e => handleChange('preferredCourse', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              </div>

              {/* Message */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Additional Message</label>
                <div style={{ position: 'relative' }}>
                  <MessageSquare size={16} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--gray)' }} />
                  <textarea
                    placeholder="Tell us about your goals, budget, or any specific requirements..."
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                    rows={4}
                    style={{ ...inputStyle, padding: '12px 16px 12px 44px', resize: 'vertical', lineHeight: 1.6 }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div style={{ background: 'rgba(79,70,229,0.05)', border: '1px solid rgba(79,70,229,0.15)', borderRadius: '10px', padding: '14px 16px', marginTop: '24px', marginBottom: '24px' }}>
              <p style={{ color: 'var(--gray)', fontSize: '12px', lineHeight: 1.7 }}>
                📋 By submitting this form, you agree that our counselors may contact you via phone/email/WhatsApp. A consultation fee will be charged only after successful admission. Your data is 100% secure and will not be shared with third parties.
              </p>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '16px', opacity: loading ? 0.8 : 1 }}
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }}
                  />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={18} /> Submit Application
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
