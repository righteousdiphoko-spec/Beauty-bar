import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { verifyAdminSession } from "@/lib/auth";

async function verifyAuth(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;
  if (!token) return false;

  try {
    await verifyAdminSession(token);
    return true;
  } catch {
    return false;
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const allowed = await verifyAuth(request);
  if (!allowed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const status = body.status;

  if (!status || !["Pending", "Approved", "Rejected", "Cancelled", "Completed"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const appointment = await prisma.appointment.update({
    where: { id },
    data: { status },
    include: { customer: true, service: true },
  });

  return NextResponse.json({
    appointment: {
      ...appointment,
      service: { ...appointment.service, price: Number(appointment.service.price) },
    },
  });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const allowed = await verifyAuth(request);
  if (!allowed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.appointment.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
