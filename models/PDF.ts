import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPDF extends Document {
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  fileUrl: string; // Cloudinary secure PDF URL
  thumbnail: string;
  pages: number;
  isPublished: boolean;
  createdAt: Date;
}

const PDFSchema = new Schema<IPDF>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  fileUrl: { type: String, required: true },
  thumbnail: { type: String, default: '' },
  pages: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true },
}, { timestamps: true });

const PDF: Model<IPDF> = mongoose.models.PDF || mongoose.model<IPDF>('PDF', PDFSchema);

export default PDF;
