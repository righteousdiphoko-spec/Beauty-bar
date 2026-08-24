import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { serviceSchema } from "@/lib/validation";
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
  const data = await request.json();
  const parsed = serviceSchema.safeParse(data);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid service update" }, { status: 400 });
  }

  const service = await prisma.service.update({
    where: { id },
    data: {
      name: parsed.data.name,
      description: parsed.data.description,
      category: parsed.data.category,
      price: parsed.data.price,
      duration: parsed.data.duration,
      image: parsed.data.image,
      active: parsed.data.active ?? true,
    },
  });

  return NextResponse.json({ service: { ...service, price: Number(service.price) } });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const allowed = await verifyAuth(request);
  if (!allowed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.service.update({
    where: { id },
    data: { active: false },
  });

  return NextResponse.json({ success: true });
}
