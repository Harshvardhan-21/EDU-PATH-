export type CourseLevel = 'diploma' | 'graduation' | 'masters' | 'phd';

export interface FeeStructure {
  tuitionFee: number;
  examFee: number;
  registrationFee: number;
  otherFee: number;
  total: number;
  currency: string;
}

export interface Course {
  id: string;
  name: string;
  duration: string;
  level: CourseLevel;
  eligibility: string;
  feeStructure: FeeStructure;
  seats: number;
  description: string;
}

export interface University {
  id: string;
  name: string;
  location: string;
  state: string;
  established: number;
  ranking: number;
  logo: string;
  coverImage: string;
  description: string;
  accreditation: string[];
  courses: Course[];
  facilities: string[];
  website: string;
  contactEmail: string;
  contactPhone: string;
  tags: CourseLevel[];
}

export interface StudentForm {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  qualification: string;
  percentage: string;
  preferredCourse: string;
  preferredUniversity: string;
  state: string;
  message: string;
}
