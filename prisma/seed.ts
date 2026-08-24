import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 10);

  await prisma.adminUser.upsert({
    where: { email: "admin@tshimosbeauty.co.za" },
    update: { passwordHash },
    create: {
      email: "admin@tshimosbeauty.co.za",
      passwordHash,
    },
  });

  const services = [
    {
      name: "Signature Hair Wash & Blow Dry",
      description: "A refreshing wash with tailored styling for smooth, polished results.",
      category: "Hair",
      price: 220,
      duration: 45,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Deep Conditioning Treatment",
      description: "Nourishing treatment that restores softness, shine and moisture balance.",
      category: "Hair",
      price: 280,
      duration: 60,
      image: "https://images.unsplash.com/photo-1521590832167-7ac2e3d0f3d9?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Luxury Hair Styling",
      description: "Perfect for events or a fresh, elegant finish that lasts beautifully.",
      category: "Hair",
      price: 360,
      duration: 75,
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Haircut & Shape Up",
      description: "Professional shaping and finishing for a refreshed, polished silhouette.",
      category: "Hair",
      price: 300,
      duration: 50,
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    },
  ];

  for (const service of services) {
    const existing = await prisma.service.findFirst({
      where: {
        name: service.name,
        category: service.category,
      },
    });

    if (existing) {
      await prisma.service.update({
        where: { id: existing.id },
        data: service,
      });
    } else {
      await prisma.service.create({ data: service });
    }
  }

  const days = [
    { dayOfWeek: 1, openingTime: "08:00", closingTime: "17:00", appointmentInterval: 30, enabled: true },
    { dayOfWeek: 2, openingTime: "08:00", closingTime: "17:00", appointmentInterval: 30, enabled: true },
    { dayOfWeek: 3, openingTime: "08:00", closingTime: "17:00", appointmentInterval: 30, enabled: true },
    { dayOfWeek: 4, openingTime: "08:00", closingTime: "17:00", appointmentInterval: 30, enabled: true },
    { dayOfWeek: 5, openingTime: "08:00", closingTime: "17:00", appointmentInterval: 30, enabled: true },
    { dayOfWeek: 6, openingTime: "09:00", closingTime: "15:00", appointmentInterval: 30, enabled: true },
  ];

  for (const day of days) {
    await prisma.businessHours.upsert({
      where: { dayOfWeek: day.dayOfWeek },
      update: day,
      create: day,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
