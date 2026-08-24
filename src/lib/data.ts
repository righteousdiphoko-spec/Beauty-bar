import { prisma } from "@/lib/db";

const fallbackServices = [
  {
    id: "fallback-signature-wash",
    name: "Signature Hair Wash & Blow Dry",
    description: "A refreshing wash with tailored styling for smooth, polished results.",
    category: "Hair",
    price: 220,
    duration: 45,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    active: true,
  },
  {
    id: "fallback-conditioning-treatment",
    name: "Deep Conditioning Treatment",
    description: "Nourishing treatment that restores softness, shine and moisture balance.",
    category: "Hair",
    price: 280,
    duration: 60,
    image: "https://images.unsplash.com/photo-1521590832167-7ac2e3d0f3d9?auto=format&fit=crop&w=900&q=80",
    active: true,
  },
  {
    id: "fallback-luxury-styling",
    name: "Luxury Hair Styling",
    description: "Perfect for events or a fresh, elegant finish that lasts beautifully.",
    category: "Hair",
    price: 360,
    duration: 75,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80",
    active: true,
  },
  {
    id: "fallback-haircut-shape-up",
    name: "Haircut & Shape Up",
    description: "Professional shaping and finishing for a refreshed, polished silhouette.",
    category: "Hair",
    price: 300,
    duration: 50,
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    active: true,
  },
];

export async function getPublicServices() {
  try {
    const services = await prisma.service.findMany({
      where: { active: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    });

    return services.map((service) => ({
      ...service,
      price: Number(service.price),
    }));
  } catch (error) {
    console.warn("Using fallback services because the database is unavailable.", error);
    return fallbackServices;
  }
}

export async function getAllServices() {
  const services = await prisma.service.findMany({
    where: {},
    orderBy: { createdAt: "desc" },
  });

  return services.map((service) => ({
    ...service,
    price: Number(service.price),
  }));
}

export async function getBusinessHours() {
  return prisma.businessHours.findMany({
    orderBy: { dayOfWeek: "asc" },
  });
}

export async function getBlockedDates() {
  return prisma.blockedDate.findMany({
    orderBy: { date: "asc" },
  });
}
