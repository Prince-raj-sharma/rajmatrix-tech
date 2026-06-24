import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  type: 'course' | 'pdf';
  itemId: mongoose.Types.ObjectId;
  itemTitle: string;
  amount: number;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;

  paymentMethod: 'razorpay' | 'manual';
  status: 'created' | 'paid' | 'failed' | 'pending_verification' | 'rejected';

  // Manual payment fields
  utr?: string;
  screenshotUrl?: string; // Cloudinary URL
  remarks?: string;

  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['course', 'pdf'], required: true },
  itemId: { type: Schema.Types.ObjectId, required: true },
  itemTitle: { type: String, required: true },
  amount: { type: Number, required: true },
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  razorpaySignature: { type: String },

  paymentMethod: { type: String, enum: ['razorpay', 'manual'], default: 'razorpay' },
  status: { type: String, enum: ['created', 'paid', 'failed', 'pending_verification', 'rejected'], default: 'created' },

  utr: { type: String },
  screenshotUrl: { type: String },
  remarks: { type: String },
}, { timestamps: true });

const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
export default Order;
