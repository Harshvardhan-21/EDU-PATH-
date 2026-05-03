import { successResponse } from '@/lib/response'

export async function GET() {
  return successResponse({
    name: 'EduPath Consultancy API',
    version: '1.0.0',
    endpoints: {
      universities: '/api/universities',
      courses: '/api/courses',
      applications: '/api/applications',
    },
  }, 'EduPath API is running 🚀')
}
