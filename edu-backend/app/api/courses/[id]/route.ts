import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const course = await prisma.course.findUnique({
      where: { id },
      include: { university: true },
    })
    if (!course) return errorResponse('Course not found', 404)
    return successResponse(course)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to fetch course', 500)
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()

    // Recalculate total if fee fields changed
    if (body.tuitionFee || body.examFee || body.registrationFee || body.otherFee) {
      const existing = await prisma.course.findUnique({ where: { id } })
      if (existing) {
        body.totalFee =
          Number(body.tuitionFee ?? existing.tuitionFee) +
          Number(body.examFee ?? existing.examFee) +
          Number(body.registrationFee ?? existing.registrationFee) +
          Number(body.otherFee ?? existing.otherFee)
      }
    }

    const course = await prisma.course.update({ where: { id }, data: body })
    return successResponse(course, 'Course updated')
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to update course', 500)
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.course.delete({ where: { id } })
    return successResponse(null, 'Course deleted')
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to delete course', 500)
  }
}
