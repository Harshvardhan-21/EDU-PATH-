import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding admin users...')

  const superAdminPass = await bcrypt.hash('superadmin@123', 10)
  const adminPass = await bcrypt.hash('admin@123', 10)

  await prisma.adminUser.upsert({
    where: { email: 'superadmin@edupath.com' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'superadmin@edupath.com',
      password: superAdminPass,
      role: 'SUPER_ADMIN',
    },
  })
  console.log('✅ Super Admin created: superadmin@edupath.com / superadmin@123')

  await prisma.adminUser.upsert({
    where: { email: 'admin@edupath.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@edupath.com',
      password: adminPass,
      role: 'ADMIN',
    },
  })
  console.log('✅ Admin created: admin@edupath.com / admin@123')

  // Seed default site content
  const contents = [
    { key: 'hero_title', value: 'Shape Your Academic Future Today', label: 'Hero Title', page: 'home' },
    { key: 'hero_subtitle', value: 'From Diploma to Ph.D. — we guide students after 10th & 12th to the best universities across India.', label: 'Hero Subtitle', page: 'home' },
    { key: 'hero_badge', value: "India's #1 Education Consultancy", label: 'Hero Badge Text', page: 'home' },
    { key: 'stats_students', value: '10,000+', label: 'Students Placed Count', page: 'home' },
    { key: 'stats_universities', value: '200+', label: 'Partner Universities Count', page: 'home' },
    { key: 'stats_success', value: '98%', label: 'Success Rate', page: 'home' },
    { key: 'stats_states', value: '15+', label: 'States Covered', page: 'home' },
    { key: 'about_story', value: 'EduPath Consultancy was founded in 2010 by Rajesh Kumar, a former university professor who saw thousands of deserving students struggle to find the right college due to lack of proper guidance.', label: 'About Story Text', page: 'about' },
    { key: 'contact_address', value: 'Bathinda, Punjab', label: 'Office Address', page: 'contact' },
    { key: 'contact_phone', value: '+91 91620 38214', label: 'Contact Phone', page: 'contact' },
    { key: 'contact_email', value: 'harshvardhanraj332@gmail.com', label: 'Contact Email', page: 'contact' },
    { key: 'consultation_charge', value: '5000', label: 'Default Consultation Charge (INR)', page: 'settings' },
  ]

  for (const c of contents) {
    await prisma.siteContent.upsert({
      where: { key: c.key },
      update: {},
      create: c,
    })
  }
  console.log('✅ Site content seeded')
  console.log('\n🎉 Admin setup complete!')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
