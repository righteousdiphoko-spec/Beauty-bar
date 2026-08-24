import { prisma } from "@/lib/db";

function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function stringifyDate(date: Date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function getFallbackTimes(serviceId: string, dateString: string) {
  const durations: Record<string, number> = {
    "fallback-signature-wash": 45,
    "fallback-conditioning-treatment": 60,
    "fallback-luxury-styling": 75,
    "fallback-haircut-shape-up": 50,
  };
  const duration = durations[serviceId];
  if (!duration) return [];

  const date = new Date(`${dateString}T00:00:00`);
  const dayOfWeek = date.getDay();
  if (dayOfWeek === 0) return [];

  const openingMinutes = dayOfWeek === 6 ? 9 * 60 : 8 * 60;
  const closingMinutes = dayOfWeek === 6 ? 15 * 60 : 17 * 60;
  const slots: string[] = [];

  for (let current = openingMinutes; current + duration <= closingMinutes; current += 30) {
    slots.push(minutesToTime(current));
  }

  return slots;
}

export async function getAvailableTimes(serviceId: string, dateString: string) {
  try {
    const service = await prisma.service.findUnique({
      where: { id: serviceId },
    });

    if (!service || !service.active) {
      return getFallbackTimes(serviceId, dateString);
    }

    const targetDate = new Date(`${dateString}T00:00:00`);
    const dayOfWeek = targetDate.getDay();
    const businessHours = await prisma.businessHours.findUnique({
      where: { dayOfWeek },
    });

    if (!businessHours || !businessHours.enabled) {
      return [];
    }

    const blockedDate = await prisma.blockedDate.findUnique({
      where: { date: targetDate },
    });

    if (blockedDate) {
      return [];
    }

    const existingAppointments = await prisma.appointment.findMany({
      where: {
        appointmentDate: targetDate,
        status: { in: ["Pending", "Approved"] },
      },
      select: { startTime: true, endTime: true },
    });

    const startMinutes = timeToMinutes(businessHours.openingTime);
    const endMinutes = timeToMinutes(businessHours.closingTime);
    const interval = businessHours.appointmentInterval || 30;
    const durationMinutes = service.duration;

    const slots: string[] = [];

    for (let current = startMinutes; current + durationMinutes <= endMinutes; current += interval) {
      const slotTime = minutesToTime(current);
      const slotEnd = minutesToTime(current + durationMinutes);

      const hasConflict = existingAppointments.some((appointment) => {
        const existingStart = timeToMinutes(appointment.startTime);
        const existingEnd = timeToMinutes(appointment.endTime);
        const proposedStart = current;
        const proposedEnd = current + durationMinutes;

        return proposedStart < existingEnd && proposedEnd > existingStart;
      });

      if (!hasConflict) {
        slots.push(slotTime);
      }
    }

    return slots;
  } catch {
    return getFallbackTimes(serviceId, dateString);
  }
}

export async function getAvailabilitySummary(dateString: string) {
  const date = new Date(`${dateString}T00:00:00`);
  const services = await prisma.service.findMany({ where: { active: true } });
  const results = await Promise.all(
    services.map(async (service) => ({
      serviceId: service.id,
      serviceName: service.name,
      slots: await getAvailableTimes(service.id, stringifyDate(date)),
    })),
  );

  return results;
}
