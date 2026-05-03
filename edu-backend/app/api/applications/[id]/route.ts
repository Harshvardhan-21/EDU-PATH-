import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

// GET /api/applications/:id
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const application = await prisma.application.findUnique({
      where: { id },
      include: {
        university: true,
        course: true,
      },
    })
    if (!application) return errorResponse('Application not found', 404)
    return successResponse(application)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to fetch application', 500)
  }
}

// PATCH /api/applications/:id - Update status, add notes, set charge
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { status, notes, consultationCharge } = body

    const application = await prisma.application.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(notes !== undefined && { notes }),
        ...(consultationCharge !== undefined && { consultationCharge: Number(consultationCharge) }),
      },
      include: {
        university: { select: { id: true, name: true } },
        course: { select: { id: true, name: true } },
      },
    })

    return successResponse(application, 'Application updated successfully')
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to update application', 500)
  }
}

// DELETE /api/applications/:id
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.application.delete({ where: { id } })
    return successResponse(null, 'Application deleted')
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to delete application', 500)
  }
}
