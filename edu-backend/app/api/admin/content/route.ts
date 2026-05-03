import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'
import { requireAuth, requireSuperAdmin } from '@/lib/adminAuth'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

export async function GET(request: NextRequest) {
  const { error } = requireAuth(request)
  if (error) return error
  const { searchParams } = new URL(request.url)
  const page = searchParams.get('page')
  const content = await prisma.siteContent.findMany({
    where: page ? { page } : undefined,
    orderBy: [{ page: 'asc' }, { key: 'asc' }],
  })
  return successResponse(content)
}

export async function PATCH(request: NextRequest) {
  const { error } = requireSuperAdmin(request)
  if (error) return error
  try {
    const { key, value } = await request.json()
    if (!key || value === undefined) return errorResponse('key and value required')
    const content = await prisma.siteContent.update({
      where: { key },
      data: { value },
    })
    return successResponse(content, 'Content updated')
  } catch {
    return errorResponse('Failed to update content', 500)
  }
}
