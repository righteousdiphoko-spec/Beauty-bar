import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

export function getAuthSecret() {
  return process.env.AUTH_SECRET ?? "dev-secret-change-me";
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function signAdminSession(email: string) {
  const secret = new TextEncoder().encode(getAuthSecret());

  return new SignJWT({ email, type: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyAdminSession(token: string) {
  const secret = new TextEncoder().encode(getAuthSecret());
  const { payload } = await jwtVerify(token, secret);

  if (payload.type !== "admin" || typeof payload.email !== "string") {
    throw new Error("Invalid admin session");
  }

  return payload.email;
}

export async function signCustomerSession(email: string) {
  const secret = new TextEncoder().encode(getAuthSecret());

  return new SignJWT({ email, type: "customer" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);
}

export async function verifyCustomerSession(token: string) {
  const secret = new TextEncoder().encode(getAuthSecret());
  const { payload } = await jwtVerify(token, secret);

  if (payload.type !== "customer" || typeof payload.email !== "string") {
    throw new Error("Invalid customer session");
  }

  return payload.email;
}
