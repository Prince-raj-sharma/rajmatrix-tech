import dbConnect from './db';
import Order from '@/models/Order';
import User from '@/models/User';
import { Types } from 'mongoose';
import cloudinary from './cloudinary';

export interface AuthUser {
  userId: string;
  email: string;
  role: 'user' | 'admin';
}

/**
 * Strict purchase verification
 */
export async function hasUserPurchased(userId: string, itemId: string, type: 'course' | 'pdf'): Promise<boolean> {
  await dbConnect();
  
  // Verify user exists
  const user = await User.findById(userId);
  if (!user) return false;

  const order = await Order.findOne({
    userId: new Types.ObjectId(userId),
    itemId: new Types.ObjectId(itemId),
    type,
    status: 'paid',
  });

  return !!order;
}

/**
 * Full database validation before serving content
 */
export async function validateContentAccess(
  userId: string | null,
  itemId: string,
  type: 'course' | 'pdf'
): Promise<{ allowed: boolean; reason?: string; user?: any; enrollment?: any }> {
  await dbConnect();

  if (!userId) {
    return { allowed: false, reason: 'Authentication required' };
  }

  const user = await User.findById(userId);
  if (!user) {
    return { allowed: false, reason: 'User not found' };
  }

  const hasPurchased = await hasUserPurchased(userId, itemId, type);
  
  if (!hasPurchased) {
    return { allowed: false, reason: 'Purchase required', user };
  }

  // For courses, also check Enrollment expiry
  if (type === 'course') {
    const { isEnrollmentActive, getEnrollmentWithRemainingDays } = await import('./enrollment');
    const isActive = await isEnrollmentActive(userId, itemId);
    
    if (!isActive) {
      return { allowed: false, reason: 'Course access has expired', user };
    }

    const enrollment = await getEnrollmentWithRemainingDays(userId, itemId);
    return { allowed: true, user, enrollment };
  }

  return { allowed: true, user };
}

/**
 * Generate protected (time-limited) Cloudinary URL for video
 * Never expose raw videoUrl
 */
export function generateProtectedVideoUrl(publicId: string, expiresInSeconds = 3600): string {
  const expiresAt = Math.floor(Date.now() / 1000) + expiresInSeconds;

  return cloudinary.url(publicId, {
    resource_type: 'video',
    type: 'upload',
    sign_url: true,
    expires_at: expiresAt,
    secure: true,
  });
}

/**
 * Generate protected PDF URL (signed, time-limited)
 */
export function generateProtectedPdfUrl(publicId: string, expiresInSeconds = 600): string {
  const expiresAt = Math.floor(Date.now() / 1000) + expiresInSeconds;

  return cloudinary.url(publicId, {
    resource_type: 'raw',
    type: 'upload',
    sign_url: true,
    expires_at: expiresAt,
    secure: true,
    attachment: true, // Force download
  });
}

/**
 * Extract public_id from full Cloudinary URL
 */
export function getPublicIdFromUrl(url: string): string | null {
  try {
    const match = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[^/.]+)?$/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}
