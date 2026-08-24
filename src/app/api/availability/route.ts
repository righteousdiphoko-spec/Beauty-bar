import { NextRequest, NextResponse } from "next/server";

import { getAvailableTimes } from "@/lib/availability";
import { z } from "zod";

const querySchema = z.object({
  serviceId: z.string().min(1),
  date: z.string().min(1),
});

export async function GET(request: NextRequest) {
  const searchParams = new URL(request.url).searchParams;
  const parsed = querySchema.safeParse({
    serviceId: searchParams.get("serviceId"),
    date: searchParams.get("date"),
  });

  if (!parsed.success) {
    return NextResponse.json({ error: "Missing service or date" }, { status: 400 });
  }

  try {
    const slots = await getAvailableTimes(parsed.data.serviceId, parsed.data.date);
    return NextResponse.json({ slots });
  } catch {
    return NextResponse.json({ error: "Unable to load availability" }, { status: 500 });
  }
}
