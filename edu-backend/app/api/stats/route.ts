import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

// GET /api/stats - Dashboard stats
export async function GET() {
  try {
    const [
      totalUniversities,
      totalCourses,
      totalApplications,
      pendingApplications,
      admittedApplications,
      applicationsByStatus,
    ] = await Promise.all([
      prisma.university.count(),
      prisma.course.count(),
      prisma.application.count(),
      prisma.application.count({ where: { status: 'PENDING' } }),
      prisma.application.count({ where: { status: 'ADMITTED' } }),
      prisma.application.groupBy({
        by: ['status'],
        _count: { status: true },
      }),
    ])

    return successResponse({
      totalUniversities,
      totalCourses,
      totalApplications,
      pendingApplications,
      admittedApplications,
      applicationsByStatus: applicationsByStatus.map(s => ({
        status: s.status,
        count: s._count.status,
      })),
    })
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to fetch stats', 500)
  }
}
