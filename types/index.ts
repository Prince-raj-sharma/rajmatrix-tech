// User Types
export interface User {
  _id: string;
  name: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
  createdAt: Date;
}

// Course Types
export interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  videoUrl?: string; // Cloudinary video URL
  duration: string;
  level: string;
  instructor: string;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// PDF Types
export interface PDF {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  fileUrl: string; // Cloudinary secure URL
  thumbnail: string;
  pages: number;
  isPublished: boolean;
  createdAt: Date;
}

// Order Types
export interface Order {
  _id: string;
  userId: string;
  type: 'course' | 'pdf';
  itemId: string;
  itemTitle: string;
  amount: number;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  status: 'created' | 'paid' | 'failed';
  createdAt: Date;
}

// Progress Types
export interface Progress {
  _id: string;
  userId: string;
  courseId: string;
  completedLessons: number;
  totalLessons: number;
  percentage: number;
  lastAccessed: Date;
  completed: boolean;
}

// JWT Payload
export interface JWTPayload {
  userId: string;
  email: string;
  role: 'user' | 'admin';
  iat?: number;
  exp?: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
