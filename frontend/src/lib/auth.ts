import crypto from "crypto";
import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  if (process.env.ADMIN_SESSION_SECRET) {
    return process.env.ADMIN_SESSION_SECRET;
  }

  // Fallback for local monorepo dev: read ADMIN_SESSION_SECRET or MONGODB_URI from backend/.env
  const backendEnvPath = path.resolve(process.cwd(), "../backend/.env");
  if (fs.existsSync(backendEnvPath)) {
    const raw = fs.readFileSync(backendEnvPath, "utf8");
    const secretMatch = raw.match(
      /^ADMIN_SESSION_SECRET=(?:"([^"]+)"|'([^']+)'|([^\r\n]+))/m
    );
    if (secretMatch) {
      const val = (secretMatch[1] || secretMatch[2] || secretMatch[3] || "").trim();
      if (val) return val;
    }
    const mongoMatch = raw.match(
      /^MONGODB_URI=(?:"([^"]+)"|'([^']+)'|([^\r\n]+))/m
    );
    if (mongoMatch) {
      const uri = (mongoMatch[1] || mongoMatch[2] || mongoMatch[3] || "").trim();
      if (uri) {
        return crypto
          .createHash("sha256")
          .update(`mantech_session::${uri}`)
          .digest("hex");
      }
    }
  }

  throw new Error("ADMIN_SESSION_SECRET is not configured on the server.");
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const keyBuffer = Buffer.from(key, "hex");
  const derivedBuffer = crypto.scryptSync(password, salt, 64);
  if (keyBuffer.length !== derivedBuffer.length) return false;
  return crypto.timingSafeEqual(keyBuffer, derivedBuffer);
}

export interface SessionPayload {
  email: string;
  role: string;
  iat: number;
  exp: number;
}

export function createAdminSessionToken(email: string, role: string): string {
  const secret = getSessionSecret();
  const now = Date.now();
  const payload: SessionPayload = {
    email,
    role,
    iat: now,
    exp: now + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("hex");
  return `${payloadB64}.${signature}`;
}

export function verifyAdminSessionToken(
  token: string | undefined | null
): SessionPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, signature] = parts;
  if (!payloadB64 || !signature) return null;

  try {
    const secret = getSessionSecret();
    const expectedSig = crypto
      .createHmac("sha256", secret)
      .update(payloadB64)
      .digest("hex");

    const sigBuf = Buffer.from(signature, "hex");
    const expectedBuf = Buffer.from(expectedSig, "hex");
    if (sigBuf.length !== expectedBuf.length || sigBuf.length === 0) {
      return null;
    }
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as SessionPayload;

    if (!decoded.email || !decoded.exp || Date.now() > decoded.exp) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

export function getAuthenticatedAdmin(req: NextRequest): SessionPayload | null {
  const token = req.cookies.get("mantech_admin_session")?.value;
  return verifyAdminSessionToken(token);
}

export function requireAdminSession(req: NextRequest): NextResponse | null {
  const session = getAuthenticatedAdmin(req);
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized: Valid admin session required." },
      { status: 401 }
    );
  }
  return null;
}
