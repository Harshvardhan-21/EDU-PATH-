import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'
import { requireSuperAdmin } from '@/lib/adminAuth'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = requireSuperAdmin(request)
  if (error) return error
  const { id } = await params
  const body = await request.json()
  const data: any = {}
  if (body.name) data.name = body.name
  if (body.role) data.role = body.role
  if (body.isActive !== undefined) data.isActive = body.isActive
  if (body.password) data.password = await bcrypt.hash(body.password, 10)

  const user = await prisma.adminUser.update({
    where: { id },
    data,
    select: { id: true, name: true, email: true, role: true, isActive: true },
  })
  return successResponse(user, 'User updated')
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { error } = requireSuperAdmin(request)
  if (error) return error
  const { id } = await params
  await prisma.adminUser.delete({ where: { id } })
  return successResponse(null, 'User deleted')
}
