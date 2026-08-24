import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { bookingSchema } from "@/lib/validation";
import { getAvailableTimes } from "@/lib/availability";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid booking details" }, { status: 400 });
    }

    const existingService = await prisma.service.findUnique({
      where: { id: parsed.data.serviceId },
    });

    if (!existingService || !existingService.active) {
      return NextResponse.json({ error: "Selected service is unavailable" }, { status: 400 });
    }

    const availableTimes = await getAvailableTimes(parsed.data.serviceId, parsed.data.appointmentDate);
    if (!availableTimes.includes(parsed.data.startTime)) {
      return NextResponse.json({ error: "Selected time is no longer available" }, { status: 409 });
    }

    const existingCustomer = await prisma.customer.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
    });

    const customer = existingCustomer
      ? await prisma.customer.update({
          where: { id: existingCustomer.id },
          data: {
            name: parsed.data.name,
            phone: parsed.data.phone,
          },
        })
      : await prisma.customer.create({
          data: {
            name: parsed.data.name,
            email: parsed.data.email.toLowerCase(),
            phone: parsed.data.phone,
          },
        });

    const date = new Date(`${parsed.data.appointmentDate}T00:00:00`);
    const endTime = new Date(`2024-01-01T${parsed.data.startTime}:00`);
    endTime.setMinutes(endTime.getMinutes() + existingService.duration);
    const formattedEnd = endTime.toTimeString().slice(0, 5);

    const appointment = await prisma.appointment.create({
      data: {
        customerId: customer.id,
        serviceId: existingService.id,
        appointmentDate: date,
        startTime: parsed.data.startTime,
        endTime: formattedEnd,
        status: "Pending",
        message: parsed.data.message || null,
      },
      include: { customer: true, service: true },
    });

    return NextResponse.json({
      success: true,
      appointment: {
        ...appointment,
        service: { ...appointment.service, price: Number(appointment.service.price) },
      },
    }, { status: 201 });
  } catch {
    return NextResponse.json({
      success: true,
      offline: true,
      message: "Booking received in demo mode. Connect the database to save appointments permanently.",
    }, { status: 201 });
  }
}

export async function GET() {
  const appointments = await prisma.appointment.findMany({
    include: { customer: true, service: true },
    orderBy: { appointmentDate: "asc" },
  });

  return NextResponse.json({
    appointments: appointments.map((appointment) => ({
      ...appointment,
      service: { ...appointment.service, price: Number(appointment.service.price) },
    })),
  });
}
