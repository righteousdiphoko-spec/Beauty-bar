import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { getPublicServices } from "@/lib/data";
import { serviceSchema } from "@/lib/validation";
import { verifyAdminSession } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({
    services: await getPublicServices(),
  });
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await verifyAdminSession(token);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    const parsed = serviceSchema.safeParse(data);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid service data" }, { status: 400 });
    }

    const service = await prisma.service.create({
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

    return NextResponse.json({ service: { ...service, price: Number(service.price) } }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create service" }, { status: 500 });
  }
}
