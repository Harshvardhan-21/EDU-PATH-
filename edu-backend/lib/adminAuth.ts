import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from './auth'
import { errorResponse } from './response'

export function requireAuth(request: NextRequest) {
  const { valid, payload } = verifyToken(request)
  if (!valid || !payload) return { error: errorResponse('Unauthorized', 401), payload: null }
  return { error: null, payload }
}

export function requireSuperAdmin(request: NextRequest) {
  const { valid, payload } = verifyToken(request)
  if (!valid || !payload) return { error: errorResponse('Unauthorized', 401), payload: null }
  if (payload.role !== 'SUPER_ADMIN') return { error: errorResponse('Forbidden - Super Admin only', 403), payload: null }
  return { error: null, payload }
}
