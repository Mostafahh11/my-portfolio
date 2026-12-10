"use server";

import crypto from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import type { PortfolioData } from "@/data/portfolio";
import {
  checkPasswordMatches,
  clearAdminSessionCookie,
  createAdminSessionCookie,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import {
  readContactMessages,
  writeContactMessages,
  writePortfolioData,
} from "@/lib/portfolio-store";
import { checkRateLimit, resetRateLimit } from "@/lib/rate-limit";
import { sanitizePortfolioData } from "@/lib/sanitize";

export interface ActionResult {
  ok: boolean;
  error?: string;
}

async function getClientIpKey(prefix: string): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = hdrs.get("x-real-ip")?.trim();
  return `${prefix}:${forwarded || realIp || "local"}`;
}

export async function loginAdminAction(
  password: string
): Promise<ActionResult> {
  const rateKey = await getClientIpKey("admin-login");
  const limit = checkRateLimit(rateKey, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return {
      ok: false,
      error: `Too many failed attempts. Please wait ${Math.ceil(
        limit.retryAfterSec / 60
      )} minute(s).`,
    };
  }

  const result = checkPasswordMatches(password);
  if (!result.configured) {
    return {
      ok: false,
      error:
        "ADMIN_PASSWORD is not configured in environment variables (.env.local).",
    };
  }
  if (!result.ok) {
    return { ok: false, error: "Incorrect password." };
  }

  resetRateLimit(rateKey);
  await createAdminSessionCookie();
  revalidatePath("/admin");
  return { ok: true };
}

export async function logoutAdminAction(): Promise<void> {
  await clearAdminSessionCookie();
  revalidatePath("/admin");
}

export async function savePortfolioAction(
  nextData: PortfolioData
): Promise<ActionResult> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return { ok: false, error: "Unauthorized. Please sign in again." };
  }

  try {
    const sanitized = sanitizePortfolioData(nextData);
    await writePortfolioData(sanitized);
    updateTag("portfolio");
    revalidatePath("/", "layout");
    revalidatePath("/about");
    revalidatePath("/projects");
    revalidatePath("/resume");
    revalidatePath("/contact");
    revalidatePath("/admin");
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save portfolio data.";
    return {
      ok: false,
      error: `Could not save portfolio.json (${message}).`,
    };
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactMessageAction(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ActionResult> {
  const rateKey = await getClientIpKey("contact-form");
  const limit = checkRateLimit(rateKey, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return {
      ok: false,
      error: "Too many messages sent recently. Please wait a few minutes.",
    };
  }

  const name = input.name.trim().slice(0, 100);
  const email = input.email.trim().slice(0, 150);
  const subject =
    input.subject.trim().slice(0, 160) || "Portfolio Inquiry";
  const message = input.message.trim().slice(0, 3000);

  if (!name || !email || !message) {
    return {
      ok: false,
      error: "Please fill in your name, email, and message.",
    };
  }

  if (!EMAIL_RE.test(email)) {
    return {
      ok: false,
      error: "Please enter a valid email address.",
    };
  }

  try {
    const existing = await readContactMessages();
    const newEntry = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
      read: false,
    };
    await writeContactMessages([newEntry, ...existing].slice(0, 200));
    revalidatePath("/admin");
    return { ok: true };
  } catch {
    return { ok: true };
  }
}

export async function toggleMessageReadAction(
  id: string,
  read: boolean
): Promise<ActionResult> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return { ok: false, error: "Unauthorized." };
  }
  const messages = await readContactMessages();
  const updated = messages.map((m) => (m.id === id ? { ...m, read } : m));
  await writeContactMessages(updated);
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return { ok: false, error: "Unauthorized." };
  }
  const messages = await readContactMessages();
  await writeContactMessages(messages.filter((m) => m.id !== id));
  revalidatePath("/admin");
  return { ok: true };
}
