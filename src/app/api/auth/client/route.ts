import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { hashPassword, signCustomerSession, verifyCustomerSession, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/db";

const clientAuthSchema = z.object({
  action: z.enum(["login", "register"]),
  name: z.string().trim().min(2, "Please enter your name.").optional(),
  email: z.string().trim().email("Please use a valid email address."),
  phone: z.string().trim().min(8, "Please enter a valid phone number.").optional(),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

function withCustomerCookie(response: NextResponse, email: string) {
  return signCustomerSession(email).then((token) => {
    response.cookies.set("customer_token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  });
}

export async function POST(request: NextRequest) {
  const parsed = clientAuthSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid account details" }, { status: 400 });
  }

  try {
    const email = parsed.data.email.toLowerCase();
    const existingCustomer = await prisma.customer.findUnique({ where: { email } });

    if (parsed.data.action === "login") {
      if (!existingCustomer?.passwordHash || !(await verifyPassword(parsed.data.password, existingCustomer.passwordHash))) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }

      return withCustomerCookie(NextResponse.json({ success: true }), email);
    }

    if (existingCustomer?.passwordHash) {
      return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
    }

    if (!parsed.data.name || !parsed.data.phone) {
      return NextResponse.json({ error: "Name and phone are required to create an account" }, { status: 400 });
    }

    const passwordHash = await hashPassword(parsed.data.password);
    await prisma.customer.upsert({
      where: { email },
      update: { name: parsed.data.name, phone: parsed.data.phone, passwordHash },
      create: { email, name: parsed.data.name, phone: parsed.data.phone, passwordHash },
    });

    return withCustomerCookie(NextResponse.json({ success: true }, { status: 201 }), email);
  } catch {
    return NextResponse.json({ error: "Client accounts are temporarily unavailable. Check the database connection and run `npx prisma db push`." }, { status: 503 });
  }
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get("customer_token")?.value;
  if (!token) return NextResponse.json({ customer: null });

  try {
    const email = await verifyCustomerSession(token);
    const customer = await prisma.customer.findUnique({ where: { email }, select: { name: true, email: true, phone: true } });
    return NextResponse.json({ customer });
  } catch {
    return NextResponse.json({ customer: null });
  }
}