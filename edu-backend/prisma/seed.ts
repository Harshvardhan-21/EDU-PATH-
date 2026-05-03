import { PrismaClient, CourseLevel } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clear existing data
  await prisma.application.deleteMany()
  await prisma.course.deleteMany()
  await prisma.university.deleteMany()

  const universities = [
    {
      name: 'Delhi University',
      location: 'New Delhi',
      state: 'Delhi',
      established: 1922,
      ranking: 1,
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6b/University_of_Delhi.svg/200px-University_of_Delhi.svg.png',
      coverImage: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
      description: 'University of Delhi is one of the premier universities of India, known for its high academic standards, diverse student community, and vibrant campus life.',
      accreditation: ['NAAC A++', 'UGC Recognized', 'NIRF Ranked'],
      facilities: ['Library', 'Sports Complex', 'Hostel', 'Labs', 'Cafeteria', 'Wi-Fi Campus'],
      website: 'https://www.du.ac.in',
      contactEmail: 'admissions@du.ac.in',
      contactPhone: '+91-11-27667853',
      tags: ['GRADUATION', 'MASTERS', 'PHD'],
      courses: [
        { name: 'B.Sc. (Hons) Computer Science', duration: '3 Years', level: CourseLevel.GRADUATION, eligibility: '12th Pass with PCM (Min 60%)', description: 'A comprehensive undergraduate program covering core CS concepts.', seats: 120, tuitionFee: 18000, examFee: 3000, registrationFee: 1500, otherFee: 2500, totalFee: 25000 },
        { name: 'M.Sc. Computer Science', duration: '2 Years', level: CourseLevel.MASTERS, eligibility: 'B.Sc. CS / BCA with Min 55%', description: 'Advanced postgraduate program in Computer Science.', seats: 60, tuitionFee: 22000, examFee: 4000, registrationFee: 2000, otherFee: 3000, totalFee: 31000 },
        { name: 'Ph.D. Computer Science', duration: '3-5 Years', level: CourseLevel.PHD, eligibility: 'Masters Degree with Min 55% + NET/JRF', description: 'Research-focused doctoral program in Computer Science.', seats: 20, tuitionFee: 30000, examFee: 5000, registrationFee: 3000, otherFee: 4000, totalFee: 42000 },
      ],
    },
    {
      name: 'IIT Bombay',
      location: 'Mumbai',
      state: 'Maharashtra',
      established: 1958,
      ranking: 2,
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/1/1d/IIT_Bombay_Logo.svg/200px-IIT_Bombay_Logo.svg.png',
      coverImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
      description: 'IIT Bombay is one of the most prestigious engineering institutes in India, offering world-class education in technology and sciences.',
      accreditation: ['NAAC A++', 'NBA Accredited', 'QS World Ranked'],
      facilities: ['Research Labs', 'Innovation Hub', 'Hostel', 'Sports', 'Medical Center'],
      website: 'https://www.iitb.ac.in',
      contactEmail: 'admissions@iitb.ac.in',
      contactPhone: '+91-22-25722545',
      tags: ['GRADUATION', 'MASTERS', 'PHD'],
      courses: [
        { name: 'B.Tech Computer Science', duration: '4 Years', level: CourseLevel.GRADUATION, eligibility: '12th PCM + JEE Advanced', description: "Premier B.Tech program at one of India's top engineering institutes.", seats: 80, tuitionFee: 100000, examFee: 5000, registrationFee: 3000, otherFee: 12000, totalFee: 120000 },
        { name: 'M.Tech Computer Science', duration: '2 Years', level: CourseLevel.MASTERS, eligibility: 'B.Tech/B.E. + GATE Score', description: 'Advanced M.Tech program with research opportunities.', seats: 40, tuitionFee: 50000, examFee: 5000, registrationFee: 3000, otherFee: 8000, totalFee: 66000 },
        { name: 'Ph.D. Engineering', duration: '4-6 Years', level: CourseLevel.PHD, eligibility: 'M.Tech/M.Sc. + GATE/NET', description: 'World-class doctoral research program.', seats: 30, tuitionFee: 20000, examFee: 3000, registrationFee: 2000, otherFee: 5000, totalFee: 30000 },
      ],
    },
    {
      name: 'Amity University',
      location: 'Noida',
      state: 'Uttar Pradesh',
      established: 2005,
      ranking: 8,
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e5/Amity_University_logo.svg/200px-Amity_University_logo.svg.png',
      coverImage: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800',
      description: 'Amity University is a leading private university offering diverse programs across multiple disciplines with strong industry connections.',
      accreditation: ['NAAC A+', 'UGC Recognized', 'ISO 9001:2015'],
      facilities: ['Smart Classrooms', 'Incubation Center', 'Hostel', 'Gym', 'Auditorium'],
      website: 'https://www.amity.edu',
      contactEmail: 'admissions@amity.edu',
      contactPhone: '+91-120-4392000',
      tags: ['DIPLOMA', 'GRADUATION', 'MASTERS', 'PHD'],
      courses: [
        { name: 'Diploma in Computer Applications', duration: '1 Year', level: CourseLevel.DIPLOMA, eligibility: '10th Pass (Min 50%)', description: 'Foundation diploma program for computer applications.', seats: 100, tuitionFee: 45000, examFee: 3000, registrationFee: 2000, otherFee: 5000, totalFee: 55000 },
        { name: 'BCA (Bachelor of Computer Applications)', duration: '3 Years', level: CourseLevel.GRADUATION, eligibility: '12th Pass (Min 50%)', description: 'Comprehensive BCA program with industry exposure.', seats: 150, tuitionFee: 85000, examFee: 5000, registrationFee: 3000, otherFee: 7000, totalFee: 100000 },
        { name: 'MBA (Master of Business Administration)', duration: '2 Years', level: CourseLevel.MASTERS, eligibility: 'Graduation + CAT/MAT/XAT', description: 'Industry-oriented MBA with global exposure.', seats: 120, tuitionFee: 200000, examFee: 8000, registrationFee: 5000, otherFee: 12000, totalFee: 225000 },
      ],
    },
    {
      name: 'Savitribai Phule Pune University',
      location: 'Pune',
      state: 'Maharashtra',
      established: 1949,
      ranking: 5,
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/0e/Savitribai_Phule_Pune_University_Logo.png/200px-Savitribai_Phule_Pune_University_Logo.png',
      coverImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
      description: 'One of the premier universities in Maharashtra, offering quality education across science, arts, commerce, and technology.',
      accreditation: ['NAAC A', 'UGC Recognized', 'NIRF Ranked'],
      facilities: ['Central Library', 'Research Centers', 'Hostel', 'Sports Ground', 'Labs'],
      website: 'https://www.unipune.ac.in',
      contactEmail: 'admissions@unipune.ac.in',
      contactPhone: '+91-20-25601099',
      tags: ['DIPLOMA', 'GRADUATION', 'MASTERS', 'PHD'],
      courses: [
        { name: 'Diploma in Engineering', duration: '3 Years', level: CourseLevel.DIPLOMA, eligibility: '10th Pass with Science & Math (Min 45%)', description: 'Polytechnic diploma in various engineering branches.', seats: 200, tuitionFee: 35000, examFee: 2500, registrationFee: 1500, otherFee: 4000, totalFee: 43000 },
        { name: 'B.Com (Bachelor of Commerce)', duration: '3 Years', level: CourseLevel.GRADUATION, eligibility: '12th Pass Commerce (Min 45%)', description: 'Comprehensive commerce program with accounting and finance focus.', seats: 300, tuitionFee: 15000, examFee: 2000, registrationFee: 1000, otherFee: 2000, totalFee: 20000 },
        { name: 'M.Com (Master of Commerce)', duration: '2 Years', level: CourseLevel.MASTERS, eligibility: 'B.Com with Min 50%', description: 'Advanced commerce program with specializations.', seats: 100, tuitionFee: 18000, examFee: 2500, registrationFee: 1500, otherFee: 3000, totalFee: 25000 },
        { name: 'Ph.D. Commerce & Management', duration: '3-5 Years', level: CourseLevel.PHD, eligibility: 'Masters with Min 55% + NET/SET', description: 'Research program in Commerce and Management.', seats: 25, tuitionFee: 25000, examFee: 4000, registrationFee: 2500, otherFee: 3500, totalFee: 35000 },
      ],
    },
    {
      name: 'Manipal Academy of Higher Education',
      location: 'Manipal',
      state: 'Karnataka',
      established: 1953,
      ranking: 6,
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e5/Manipal_Academy_of_Higher_Education_logo.png/200px-Manipal_Academy_of_Higher_Education_logo.png',
      coverImage: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800',
      description: 'Manipal is a globally recognized university known for its medical, engineering, and management programs with strong international collaborations.',
      accreditation: ['NAAC A++', 'QS World Ranked', 'Times Higher Education Ranked'],
      facilities: ['Hospital', 'Research Labs', 'International Hostel', 'Sports Complex', 'Innovation Center'],
      website: 'https://manipal.edu',
      contactEmail: 'admissions@manipal.edu',
      contactPhone: '+91-820-2922001',
      tags: ['GRADUATION', 'MASTERS', 'PHD'],
      courses: [
        { name: 'MBBS (Bachelor of Medicine)', duration: '5.5 Years', level: CourseLevel.GRADUATION, eligibility: '12th PCB + NEET', description: 'Premier medical degree program at Kasturba Medical College.', seats: 150, tuitionFee: 1200000, examFee: 10000, registrationFee: 5000, otherFee: 35000, totalFee: 1250000 },
        { name: 'B.Tech Information Technology', duration: '4 Years', level: CourseLevel.GRADUATION, eligibility: '12th PCM + MET/JEE', description: 'Industry-aligned B.Tech program with global placements.', seats: 120, tuitionFee: 250000, examFee: 8000, registrationFee: 5000, otherFee: 17000, totalFee: 280000 },
        { name: 'M.Tech Data Science', duration: '2 Years', level: CourseLevel.MASTERS, eligibility: 'B.Tech/B.E. + GATE', description: 'Cutting-edge M.Tech in Data Science and AI.', seats: 60, tuitionFee: 180000, examFee: 6000, registrationFee: 4000, otherFee: 10000, totalFee: 200000 },
      ],
    },
    {
      name: 'Jawaharlal Nehru University',
      location: 'New Delhi',
      state: 'Delhi',
      established: 1969,
      ranking: 3,
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/b/b3/JNU_logo.png/200px-JNU_logo.png',
      coverImage: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800',
      description: 'JNU is renowned for its academic excellence in social sciences, humanities, and sciences, with a vibrant intellectual environment.',
      accreditation: ['NAAC A++', 'UGC Recognized', 'NIRF Top 3'],
      facilities: ['Central Library', 'Research Centers', 'Hostel', 'Health Center', 'Cultural Center'],
      website: 'https://www.jnu.ac.in',
      contactEmail: 'admissions@jnu.ac.in',
      contactPhone: '+91-11-26742676',
      tags: ['MASTERS', 'PHD'],
      courses: [
        { name: 'M.A. International Relations', duration: '2 Years', level: CourseLevel.MASTERS, eligibility: 'Graduation in any stream + JNUEE', description: 'Prestigious M.A. program in International Relations.', seats: 50, tuitionFee: 8000, examFee: 1500, registrationFee: 1000, otherFee: 2000, totalFee: 12500 },
        { name: 'Ph.D. Social Sciences', duration: '3-6 Years', level: CourseLevel.PHD, eligibility: 'Masters with Min 55% + JNUEE/NET', description: 'World-class doctoral research in Social Sciences.', seats: 30, tuitionFee: 10000, examFee: 2000, registrationFee: 1500, otherFee: 2500, totalFee: 16000 },
      ],
    },
  ]

  for (const uniData of universities) {
    const { courses, ...uniFields } = uniData
    const university = await prisma.university.create({
      data: uniFields,
    })
    for (const course of courses) {
      await prisma.course.create({
        data: { ...course, universityId: university.id },
      })
    }
    console.log(`✅ Created: ${university.name}`)
  }

  console.log('✅ Seeding complete!')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
