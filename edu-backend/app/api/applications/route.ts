import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

// GET /api/applications
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const universityId = searchParams.get('universityId')

    const applications = await prisma.application.findMany({
      where: {
        ...(status && { status: status as any }),
        ...(universityId && { universityId }),
      },
      include: {
        university: { select: { id: true, name: true, location: true } },
        course: { select: { id: true, name: true, level: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return successResponse(applications, `Found ${applications.length} applications`)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to fetch applications', 500)
  }
}

// POST /api/applications - Student form submit
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      fullName, email, phone, dateOfBirth,
      qualification, percentage, preferredCourse,
      preferredUniversity, state, message,
    } = body

    // Validation
    if (!fullName?.trim()) return errorResponse('Full name is required')
    if (!email?.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return errorResponse('Valid email is required')
    if (!phone?.match(/^[6-9]\d{9}$/)) return errorResponse('Valid 10-digit mobile number required')
    if (!qualification) return errorResponse('Qualification is required')
    if (!percentage) return errorResponse('Percentage is required')
    if (!state) return errorResponse('State is required')

    const application = await prisma.application.create({
      data: {
        fullName: fullName.trim(),
        email: email.toLowerCase().trim(),
        phone,
        dateOfBirth,
        qualification,
        percentage,
        preferredCourse,
        state,
        message,
        universityId: preferredUniversity || null,
        status: 'PENDING',
      },
      include: {
        university: { select: { id: true, name: true } },
      },
    })

    return successResponse(application, 'Application submitted successfully! Our team will contact you within 24 hours.', 201)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to submit application', 500)
  }
}
