import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICourse extends Document {
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  categoryType: 'predefined' | 'custom';
  customCategoryName?: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  level: string;
  instructor: string;
  isPublished: boolean;

  // Validity
  validityType: 'lifetime' | 'days';
  validityDays: number; // 0 for lifetime

  // Certificate
  certificateEnabled: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  categoryType: { type: String, enum: ['predefined', 'custom'], default: 'predefined' },
  customCategoryName: { type: String },
  thumbnail: { type: String, required: true },
  videoUrl: { type: String, required: true },
  duration: { type: String, required: true },
  level: { type: String, default: 'Intermediate' },
  instructor: { type: String, required: true },
  isPublished: { type: Boolean, default: true },

  validityType: { type: String, enum: ['lifetime', 'days'], default: 'lifetime' },
  validityDays: { type: Number, default: 0 },

  certificateEnabled: { type: Boolean, default: true },
}, { timestamps: true });

const Course: Model<ICourse> = mongoose.models.Course || mongoose.model<ICourse>('Course', CourseSchema);
export default Course;
