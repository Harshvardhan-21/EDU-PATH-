import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'

// OPTIONS - CORS preflight
export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

// GET /api/universities - list all with optional filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const level = searchParams.get('level')?.toUpperCase()
    const state = searchParams.get('state')
    const search = searchParams.get('search')

    const universities = await prisma.university.findMany({
      where: {
        ...(level && { tags: { has: level } }),
        ...(state && { state: { equals: state, mode: 'insensitive' } }),
        ...(search && {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { location: { contains: search, mode: 'insensitive' } },
            { state: { contains: search, mode: 'insensitive' } },
          ],
        }),
      },
      include: {
        courses: true,
        _count: { select: { applications: true } },
      },
      orderBy: { ranking: 'asc' },
    })

    return successResponse(universities, `Found ${universities.length} universities`)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to fetch universities', 500)
  }
}

// POST /api/universities - create new university
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name, location, state, established, ranking,
      logo, coverImage, description, accreditation,
      facilities, website, contactEmail, contactPhone, tags,
    } = body

    if (!name || !location || !state || !description) {
      return errorResponse('name, location, state, description are required')
    }

    const university = await prisma.university.create({
      data: {
        name, location, state,
        established: Number(established) || 2000,
        ranking: Number(ranking) || 99,
        logo, coverImage, description,
        accreditation: accreditation || [],
        facilities: facilities || [],
        website, contactEmail, contactPhone,
        tags: tags || [],
      },
    })

    return successResponse(university, 'University created successfully', 201)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to create university', 500)
  }
}
