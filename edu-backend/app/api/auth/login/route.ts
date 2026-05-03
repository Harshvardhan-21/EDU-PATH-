import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'
import { signToken } from '@/lib/auth'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()
    if (!email || !password) return errorResponse('Email and password required')

    const user = await prisma.adminUser.findUnique({ where: { email: email.toLowerCase() } })
    if (!user) return errorResponse('Invalid credentials', 401)
    if (!user.isActive) return errorResponse('Account disabled', 403)

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return errorResponse('Invalid credentials', 401)

    const token = signToken({ id: user.id, email: user.email, role: user.role })

    await prisma.adminUser.update({ where: { id: user.id }, data: { lastLogin: new Date() } })

    return successResponse({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    }, 'Login successful')
  } catch (error) {
    console.error(error)
    return errorResponse('Login failed', 500)
  }
}
