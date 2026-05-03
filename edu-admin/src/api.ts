const BASE = 'http://localhost:4000/api'

function getToken() {
  return localStorage.getItem('admin_token')
}

function headers(extra: Record<string, string> = {}) {
  const token = getToken()
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  }
}

async function req<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { ...options, headers: headers() })
  const data = await res.json()
  if (!data.success) throw new Error(data.message || 'Request failed')
  return data.data
}

// Auth
export const login = (email: string, password: string) =>
  req<{ token: string; user: any }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })

export const getMe = () => req<any>('/auth/me')

// Stats
export const getStats = () => req<any>('/stats')

// Universities
export const getUniversities = (params?: string) => req<any[]>(`/universities${params ? '?' + params : ''}`)
export const getUniversity = (id: string) => req<any>(`/universities/${id}`)
export const createUniversity = (data: any) => req<any>('/universities', { method: 'POST', body: JSON.stringify(data) })
export const updateUniversity = (id: string, data: any) => req<any>(`/universities/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
export const deleteUniversity = (id: string) => req<any>(`/universities/${id}`, { method: 'DELETE' })

// Courses
export const getCourses = (params?: string) => req<any[]>(`/courses${params ? '?' + params : ''}`)
export const createCourse = (data: any) => req<any>('/courses', { method: 'POST', body: JSON.stringify(data) })
export const updateCourse = (id: string, data: any) => req<any>(`/courses/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
export const deleteCourse = (id: string) => req<any>(`/courses/${id}`, { method: 'DELETE' })

// Applications
export const getApplications = (params?: string) => req<any[]>(`/applications${params ? '?' + params : ''}`)
export const getApplication = (id: string) => req<any>(`/applications/${id}`)
export const updateApplication = (id: string, data: any) => req<any>(`/applications/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
export const deleteApplication = (id: string) => req<any>(`/applications/${id}`, { method: 'DELETE' })

// Admin Users
export const getAdminUsers = () => req<any[]>('/admin/users')
export const createAdminUser = (data: any) => req<any>('/admin/users', { method: 'POST', body: JSON.stringify(data) })
export const updateAdminUser = (id: string, data: any) => req<any>(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
export const deleteAdminUser = (id: string) => req<any>(`/admin/users/${id}`, { method: 'DELETE' })

// Site Content
export const getSiteContent = (page?: string) => req<any[]>(`/admin/content${page ? '?page=' + page : ''}`)
export const updateSiteContent = (key: string, value: string) =>
  req<any>('/admin/content', { method: 'PATCH', body: JSON.stringify({ key, value }) })

// File Upload
export async function uploadImage(file: File, token: string): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)
  const res = await fetch(`${BASE}/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.message || 'Upload failed')
  return data.data.url
}
