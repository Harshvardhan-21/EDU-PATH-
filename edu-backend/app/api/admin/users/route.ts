import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'
import { requireSuperAdmin } from '@/lib/adminAuth'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

export async function GET(request: NextRequest) {
  const { error } = requireSuperAdmin(request)
  if (error) return error

  const users = await prisma.adminUser.findMany({
    select: { id: true, name: true, email: true, role: true, isActive: true, lastLogin: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  })
  return successResponse(users)
}

export async function POST(request: NextRequest) {
  const { error } = requireSuperAdmin(request)
  if (error) return error

  try {
    const { name, email, password, role } = await request.json()
    if (!name || !email || !password) return errorResponse('name, email, password required')

    const hashed = await bcrypt.hash(password, 10)
    const user = await prisma.adminUser.create({
      data: { name, email: email.toLowerCase(), password: hashed, role: role || 'ADMIN' },
      select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
    })
    return successResponse(user, 'User created', 201)
  } catch (e: any) {
    if (e.code === 'P2002') return errorResponse('Email already exists')
    return errorResponse('Failed to create user', 500)
  }
}
