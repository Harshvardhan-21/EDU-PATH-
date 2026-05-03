import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Upload, X, Image } from 'lucide-react'
import { uploadImage } from '../api'
import { useAuth } from '../context/AuthContext'

interface Props {
  value: string
  onChange: (url: string) => void
  label?: string
  placeholder?: string
}

export default function ImageUpload({ value, onChange, label = 'Image', placeholder = 'Paste image URL or upload' }: Props) {
  const { token } = useAuth()
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [mode, setMode] = useState<'url' | 'upload'>('url')
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !token) return
    setError('')
    setUploading(true)
    try {
      const url = await uploadImage(file, token)
      onChange(url)
    } catch (err: any) {
      setError(err.message || 'Upload failed')
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div>
      <label className="label">{label}</label>

      {/* Mode Toggle */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
        {(['url', 'upload'] as const).map(m => (
          <button key={m} type="button" onClick={() => setMode(m)}
            style={{ padding: '4px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', border: 'none', background: mode === m ? 'var(--primary)' : 'var(--bg)', color: mode === m ? 'white' : 'var(--gray)', transition: 'all 0.2s' }}>
            {m === 'url' ? '🔗 URL' : '📁 Upload'}
          </button>
        ))}
      </div>

      {mode === 'url' ? (
        <div style={{ position: 'relative' }}>
          <Image size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
          <input
            value={value}
            onChange={e => onChange(e.target.value)}
            className="input"
            style={{ paddingLeft: '32px' }}
            placeholder={placeholder}
          />
        </div>
      ) : (
        <div>
          <input ref={fileRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp"
            onChange={handleFile} style={{ display: 'none' }} />
          <motion.button type="button" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
            onClick={() => fileRef.current?.click()} disabled={uploading}
            style={{ width: '100%', padding: '12px', border: '2px dashed var(--border)', borderRadius: '10px', background: 'var(--bg)', cursor: uploading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--gray)', fontSize: '13px', transition: 'all 0.2s' }}
            onMouseEnter={e => { if (!uploading) { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)' } }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--gray)' }}>
            {uploading ? (
              <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ width: 16, height: 16, border: '2px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%' }} />
                Uploading...</>
            ) : (
              <><Upload size={16} /> Click to upload (JPG, PNG, WEBP · max 5MB)</>
            )}
          </motion.button>
          {error && <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '4px' }}>{error}</p>}
        </div>
      )}

      {/* Preview */}
      {value && (
        <div style={{ marginTop: '10px', position: 'relative', display: 'inline-block' }}>
          <img src={value} alt="Preview"
            style={{ width: '100%', maxHeight: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--border)' }}
            onError={e => { e.currentTarget.style.display = 'none' }} />
          <button type="button" onClick={() => onChange('')}
            style={{ position: 'absolute', top: '6px', right: '6px', background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}>
            <X size={12} />
          </button>
        </div>
      )}
    </div>
  )
}
