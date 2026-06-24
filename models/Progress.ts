import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  completedLessons: number;
  totalLessons: number;
  percentage: number;
  lastAccessed: Date;
  completed: boolean;
}

const ProgressSchema = new Schema<IProgress>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  completedLessons: { type: Number, default: 0 },
  totalLessons: { type: Number, default: 10 },
  percentage: { type: Number, default: 0, min: 0, max: 100 },
  lastAccessed: { type: Date, default: Date.now },
  completed: { type: Boolean, default: false },
}, { timestamps: true });

// Ensure one progress per user+course
ProgressSchema.index({ userId: 1, courseId: 1 }, { unique: true });

const Progress: Model<IProgress> = mongoose.models.Progress || mongoose.model<IProgress>('Progress', ProgressSchema);

export default Progress;
