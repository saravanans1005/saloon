import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const services = [
    { name: 'Classic Cut', description: 'A tailored cut, finished with precision and care.', price: 250, duration: 30 },
    { name: 'Skin Fade', description: 'A seamless fade with a clean, defined finish.', price: 350, duration: 45 },
    { name: 'Beard Detailing', description: 'Shape, refine and define your signature beard.', price: 300, duration: 30 },
    { name: 'Hot Towel Treatment', description: 'A restorative hot towel ritual and close finish.', price: 400, duration: 40 }
  ];
  for (const service of services) await prisma.service.upsert({ where: { name: service.name }, update: service, create: service });
  const barbers = [
    { name: 'Arjun', experience: '5+ years', tagline: 'Precision is the art.', instagram: 'https://instagram.com/' },
    { name: 'Vikram', experience: '4+ years', tagline: 'Style speaks louder.', instagram: 'https://instagram.com/' },
    { name: 'Karthik', experience: '6+ years', tagline: 'Look better. Feel better.', instagram: 'https://instagram.com/' }
  ];
  for (const barber of barbers) await prisma.barber.upsert({ where: { name: barber.name }, update: barber, create: barber });
}
main().finally(() => prisma.$disconnect());
