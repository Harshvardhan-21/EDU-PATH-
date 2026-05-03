import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'
import { verifyToken } from '@/lib/auth'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

export async function GET(request: NextRequest) {
  try {
    const { valid, payload } = verifyToken(request)
    if (!valid || !payload) return errorResponse('Unauthorized', 401)

    const user = await prisma.adminUser.findUnique({
      where: { id: payload.id },
      select: { id: true, name: true, email: true, role: true, isActive: true, lastLogin: true, createdAt: true },
    })
    if (!user) return errorResponse('User not found', 404)
    return successResponse(user)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed', 500)
  }
}
