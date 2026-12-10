import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "mh_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const EPHEMERAL_SECRET = crypto.randomBytes(32).toString("hex");

function getAdminPassword(): string | null {
  const pwd = process.env.ADMIN_PASSWORD?.trim();
  return pwd && pwd.length > 0 ? pwd : null;
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    EPHEMERAL_SECRET
  );
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

function signToken(payload: string): string {
  const hmac = crypto.createHmac("sha256", getSessionSecret());
  hmac.update(payload);
  return `${payload}.${hmac.digest("hex")}`;
}

function verifyToken(token: string): boolean {
  const dotIdx = token.lastIndexOf(".");
  if (dotIdx <= 0) return false;
  const payload = token.slice(0, dotIdx);
  const expected = signToken(payload);

  const a = Buffer.from(token, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  const parts = payload.split(":");
  if (parts.length !== 3 || parts[0] !== "admin") return false;
  const issuedAt = Number(parts[1]);
  if (!Number.isFinite(issuedAt)) return false;
  if (Date.now() - issuedAt > SESSION_TTL_MS || issuedAt > Date.now() + 60_000) {
    return false;
  }

  return true;
}

export function checkPasswordMatches(input: string): {
  ok: boolean;
  configured: boolean;
} {
  const expected = getAdminPassword();
  if (!expected) {
    return { ok: false, configured: false };
  }
  const match = crypto.timingSafeEqual(sha256(input), sha256(expected));
  return { ok: match, configured: true };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!getAdminPassword()) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyToken(token);
}

export async function createAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = `admin:${Date.now()}:${nonce}`;
  const value = signToken(payload);
  cookieStore.set(COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
