import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

// GET /api/universities/:id
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const university = await prisma.university.findUnique({
      where: { id },
      include: {
        courses: { orderBy: { level: 'asc' } },
        _count: { select: { applications: true } },
      },
    })
    if (!university) return errorResponse('University not found', 404)
    return successResponse(university)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to fetch university', 500)
  }
}

// PATCH /api/universities/:id
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()

    const university = await prisma.university.update({
      where: { id },
      data: body,
    })
    return successResponse(university, 'University updated successfully')
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to update university', 500)
  }
}

// DELETE /api/universities/:id
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.university.delete({ where: { id } })
    return successResponse(null, 'University deleted successfully')
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to delete university', 500)
  }
}
