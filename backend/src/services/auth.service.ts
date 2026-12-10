import { createHmac, timingSafeEqual } from "node:crypto";
import type { Request, Response } from "express";
import { env } from "../config/env";

const COOKIE_NAME = "gameedu_session";
const SESSION_DURATION_SECONDS = 12 * 60 * 60;
const REMEMBERED_SESSION_DURATION_SECONDS = 30 * 24 * 60 * 60;

interface SessionPayload {
  username: string;
  expiresAt: number;
}

function safeCompare(actual: string, expected: string): boolean {
  const actualBuffer = Buffer.from(actual);
  const expectedBuffer = Buffer.from(expected);
  return actualBuffer.length === expectedBuffer.length && timingSafeEqual(actualBuffer, expectedBuffer);
}

function sign(payload: string): string {
  return createHmac("sha256", env.auth.sessionSecret).update(payload).digest("base64url");
}

function getCookieValue(req: Request): string | undefined {
  const cookies = req.headers.cookie?.split(";") ?? [];
  const cookie = cookies.map((value) => value.trim()).find((value) => value.startsWith(`${COOKIE_NAME}=`));
  return cookie?.slice(COOKIE_NAME.length + 1);
}

export function verifyCredentials(username: string, password: string): boolean {
  return safeCompare(username, env.auth.username) && safeCompare(password, env.auth.password);
}

export function setSessionCookie(res: Response, username: string, remember: boolean): void {
  const duration = remember ? REMEMBERED_SESSION_DURATION_SECONDS : SESSION_DURATION_SECONDS;
  const payload = Buffer.from(JSON.stringify({
    username,
    expiresAt: Date.now() + duration * 1000,
  })).toString("base64url");
  const token = `${payload}.${sign(payload)}`;
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${duration}${secure}`,
  );
}

export function clearSessionCookie(res: Response): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`);
}

export function getSessionUsername(req: Request): string | null {
  const token = getCookieValue(req);
  if (!token) return null;

  const [payload, signature, ...extra] = token.split(".");
  if (!payload || !signature || extra.length > 0) return null;

  const expectedSignature = sign(payload);
  if (!safeCompare(signature, expectedSignature)) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionPayload;
    if (
      typeof session.username !== "string" ||
      typeof session.expiresAt !== "number" ||
      session.expiresAt <= Date.now() ||
      session.username !== env.auth.username
    ) {
      return null;
    }

    return session.username;
  } catch {
    return null;
  }
}
