import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEnrollment extends Document {
  userId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  orderId: mongoose.Types.ObjectId;
  purchaseDate: Date;
  validityType: 'lifetime' | 'days';
  validityDays: number;
  expiryDate: Date | null; // null = lifetime
  certificateIssued: boolean;
  certificateId?: string;
  certificateIssuedAt?: Date;
  isActive: boolean;
}

const EnrollmentSchema = new Schema<IEnrollment>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
  purchaseDate: { type: Date, default: Date.now },
  validityType: { type: String, enum: ['lifetime', 'days'], default: 'lifetime' },
  validityDays: { type: Number, default: 0 },
  expiryDate: { type: Date, default: null },
  certificateIssued: { type: Boolean, default: false },
  certificateId: { type: String },
  certificateIssuedAt: { type: Date },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

EnrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });

const Enrollment: Model<IEnrollment> = mongoose.models.Enrollment || mongoose.model<IEnrollment>('Enrollment', EnrollmentSchema);
export default Enrollment;
