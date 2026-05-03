const BASE = 'http://localhost:4000/api'

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  const data = await res.json()
  if (!data.success) throw new Error(data.message)
  return data.data
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok || !data.success) throw new Error(data.message || 'Request failed')
  return data.data
}

export const api = {
  getUniversities: (params?: string) => get<any[]>(`/universities${params ? '?' + params : ''}`),
  getUniversity: (id: string) => get<any>(`/universities/${id}`),
  getCourses: (params?: string) => get<any[]>(`/courses${params ? '?' + params : ''}`),
  submitApplication: (body: unknown) => post<any>('/applications', body),
}
