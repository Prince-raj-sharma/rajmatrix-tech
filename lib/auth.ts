import jwt from 'jsonwebtoken';
import { JWTPayload } from '@/types';
import { NextRequest } from 'next/server';
import dbConnect from './db';
import User from '@/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}

export function getTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return request.cookies.get('token')?.value || null;
}

export async function getCurrentUser(request: NextRequest) {
  const token = getTokenFromRequest(request);
  if (!token) return null;
  return verifyToken(token);
}

/**
 * Server-side auth guard for API routes
 */
export async function requireAuth(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) {
    return { error: 'Unauthorized', status: 401 };
  }
  return { user };
}

/**
 * Require admin role
 */
export async function requireAdmin(request: NextRequest) {
  const auth = await requireAuth(request);
  if ('error' in auth) return auth;
  if (auth.user.role !== 'admin') {
    return { error: 'Admin access required', status: 403 };
  }
  return { user: auth.user };
}

/**
 * Require that the user has purchased the specific item
 */
export async function requirePurchase(
  request: NextRequest,
  itemId: string,
  type: 'course' | 'pdf'
) {
  const auth = await requireAuth(request);
  if ('error' in auth) return auth;

  const { hasUserPurchased } = await import('./access');
  const purchased = await hasUserPurchased(auth.user.userId, itemId, type);

  if (!purchased) {
    return { error: 'Purchase required to access this content', status: 403 };
  }

  return { user: auth.user };
}

export function setAuthCookie(token: string, maxAge = 60 * 60 * 24 * 7) {
  return {
    name: 'token',
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge,
  };
}
