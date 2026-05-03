import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { successResponse, errorResponse, corsHeaders } from '@/lib/response'
import { CourseLevel } from '@prisma/client'

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() })
}

// GET /api/courses
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const level = searchParams.get('level')?.toUpperCase() as CourseLevel | undefined
    const universityId = searchParams.get('universityId')
    const search = searchParams.get('search')

    const courses = await prisma.course.findMany({
      where: {
        ...(level && { level }),
        ...(universityId && { universityId }),
        ...(search && {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
          ],
        }),
      },
      include: {
        university: {
          select: { id: true, name: true, location: true, state: true, ranking: true },
        },
      },
      orderBy: [{ level: 'asc' }, { totalFee: 'asc' }],
    })

    return successResponse(courses, `Found ${courses.length} courses`)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to fetch courses', 500)
  }
}

// POST /api/courses
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name, duration, level, eligibility, description,
      seats, tuitionFee, examFee, registrationFee, otherFee, universityId,
    } = body

    if (!name || !level || !universityId) {
      return errorResponse('name, level, universityId are required')
    }

    const totalFee = Number(tuitionFee) + Number(examFee) + Number(registrationFee) + Number(otherFee)

    const course = await prisma.course.create({
      data: {
        name, duration, level: level.toUpperCase() as CourseLevel,
        eligibility, description,
        seats: Number(seats),
        tuitionFee: Number(tuitionFee),
        examFee: Number(examFee),
        registrationFee: Number(registrationFee),
        otherFee: Number(otherFee),
        totalFee,
        universityId,
      },
      include: { university: true },
    })

    return successResponse(course, 'Course created successfully', 201)
  } catch (error) {
    console.error(error)
    return errorResponse('Failed to create course', 500)
  }
}
