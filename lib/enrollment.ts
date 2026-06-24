import dbConnect from './db';
import Enrollment from '@/models/Enrollment';
import Order from '@/models/Order';
import Course from '@/models/Course';
import { Types } from 'mongoose';

export function calculateExpiryDate(purchaseDate: Date, validityType: 'lifetime' | 'days', validityDays: number): Date | null {
  if (validityType === 'lifetime') return null;
  const expiry = new Date(purchaseDate);
  expiry.setDate(expiry.getDate() + validityDays);
  return expiry;
}

export async function createEnrollmentAfterPayment(orderId: string) {
  await dbConnect();

  const order = await Order.findById(orderId);
  if (!order || order.status !== 'paid' || order.type !== 'course') return null;

  const course = await Course.findById(order.itemId);
  if (!course) return null;

  const existing = await Enrollment.findOne({ userId: order.userId, courseId: course._id });
  if (existing) return existing;

  const purchaseDate = new Date();
  const expiryDate = calculateExpiryDate(
    purchaseDate,
    course.validityType,
    course.validityDays
  );

  const enrollment = await Enrollment.create({
    userId: order.userId,
    courseId: course._id,
    orderId: order._id,
    purchaseDate,
    validityType: course.validityType,
    validityDays: course.validityDays,
    expiryDate,
    certificateIssued: false,
    isActive: true,
  });

  return enrollment;
}

export async function isEnrollmentActive(userId: string, courseId: string): Promise<boolean> {
  await dbConnect();
  const enrollment = await Enrollment.findOne({ userId: new Types.ObjectId(userId), courseId: new Types.ObjectId(courseId) });
  if (!enrollment) return false;

  if (!enrollment.isActive) return false;
  if (enrollment.validityType === 'lifetime') return true;

  if (enrollment.expiryDate && new Date() > enrollment.expiryDate) {
    enrollment.isActive = false;
    await enrollment.save();
    return false;
  }
  return true;
}

export async function getEnrollmentWithRemainingDays(userId: string, courseId: string) {
  await dbConnect();
  const enrollment = await Enrollment.findOne({ userId: new Types.ObjectId(userId), courseId: new Types.ObjectId(courseId) });
  if (!enrollment) return null;

  let remainingDays: number | null = null;

  if (enrollment.validityType === 'days' && enrollment.expiryDate) {
    const diff = enrollment.expiryDate.getTime() - Date.now();
    remainingDays = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  return {
    ...enrollment.toObject(),
    remainingDays,
    isExpired: remainingDays === 0,
  };
}
