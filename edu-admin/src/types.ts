export type AdminRole = 'SUPER_ADMIN' | 'ADMIN'
export type ApplicationStatus = 'PENDING' | 'CONTACTED' | 'IN_PROGRESS' | 'ADMITTED' | 'REJECTED' | 'CANCELLED'
export type CourseLevel = 'DIPLOMA' | 'GRADUATION' | 'MASTERS' | 'PHD'

export interface AdminUser {
  id: string
  name: string
  email: string
  role: AdminRole
  isActive: boolean
  lastLogin?: string
  createdAt: string
}

export interface AuthState {
  token: string | null
  user: AdminUser | null
}

export interface University {
  id: string
  name: string
  location: string
  state: string
  established: number
  ranking: number
  logo?: string
  coverImage?: string
  description: string
  accreditation: string[]
  facilities: string[]
  website?: string
  contactEmail?: string
  contactPhone?: string
  tags: string[]
  courses: Course[]
  _count?: { applications: number }
}

export interface Course {
  id: string
  name: string
  duration: string
  level: CourseLevel
  eligibility: string
  description: string
  seats: number
  tuitionFee: number
  examFee: number
  registrationFee: number
  otherFee: number
  totalFee: number
  currency: string
  universityId: string
  university?: { id: string; name: string }
}

export interface Application {
  id: string
  fullName: string
  email: string
  phone: string
  dateOfBirth?: string
  qualification: string
  percentage: string
  preferredCourse?: string
  state: string
  message?: string
  status: ApplicationStatus
  consultationCharge?: number
  notes?: string
  createdAt: string
  updatedAt: string
  university?: { id: string; name: string; location: string }
  course?: { id: string; name: string; level: string }
}

export interface SiteContent {
  id: string
  key: string
  value: string
  label: string
  page: string
}

export interface Stats {
  totalUniversities: number
  totalCourses: number
  totalApplications: number
  pendingApplications: number
  admittedApplications: number
  applicationsByStatus: { status: string; count: number }[]
}
