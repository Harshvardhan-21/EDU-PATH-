import { NextRequest } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'
import { requireSuperAdmin } from '@/lib/adminAuth'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

export async function POST(request: NextRequest) {
  const { error } = requireSuperAdmin(request)
  if (error) return error

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) return errorResponse('No file provided')

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return errorResponse('Only JPG, PNG, WEBP images allowed')
    }

    // Max 5MB
    if (file.size > 5 * 1024 * 1024) {
      return errorResponse('File size must be under 5MB')
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Generate unique filename
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

    const uploadDir = join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadDir, { recursive: true })
    await writeFile(join(uploadDir, filename), buffer)

    const url = `http://localhost:4000/uploads/${filename}`

    return successResponse({ url, filename }, 'File uploaded successfully')
  } catch (err) {
    console.error('Upload error:', err)
    return errorResponse('Upload failed', 500)
  }
}
