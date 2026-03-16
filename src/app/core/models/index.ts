export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
  statusCode: number;
}

export interface User {
  userId: number;
  mobileNumber: string;
  email?: string;
  isActive: boolean;
  isMobileVerified: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthRequest {
  mobileNumber: string;
  email?: string;
}

export interface OtpVerifyRequest {
  mobileNumber?: string;
  email?: string;
  otp: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface Medicine {
  medicineId: number;
  name: string;
  strength?: string;
  dosageForm?: string;
  packSize?: string;
  mrp: number;
  sellingPrice: number;
  discountPercent?: number;
  gstPercent?: number;
  imageUrl?: string;
  isPrescriptionRequired: boolean;
  isActive: boolean;
  brandId: number;
  categoryId: number;
  stock?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  categoryId: number;
  categoryName: string;
  categoryType?: string;
  isActive: boolean;
}

export interface Brand {
  brandId: number;
  brandName: string;
  isActive: boolean;
}

export interface CartItem {
  cartItemId: number;
  medicineId: number;
  quantity: number;
  medicine?: Medicine;
  cartId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Cart {
  cartId: number;
  userId?: number;
  guestToken?: string;
  cartItems?: CartItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  orderId: number;
  userId: number;
  totalAmount: number;
  orderStatus: string;
  paymentMode: string;
  orderItems?: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  orderItemId: number;
  orderId: number;
  medicineId: number;
  quantity: number;
  price: number;
  medicine?: Medicine;
}

export interface Coupon {
  couponId: number;
  code: string;
  discountType?: 'Percentage' | 'Fixed';
  discountValue?: number;
  discountPercent?: number;
  expiryDate?: Date;
  minOrderAmount?: number;
  maxUsageCount?: number;
  maxUsagePerUser?: number;
  isActive?: boolean;
}

export interface PaymentTransaction {
  transactionId: number;
  orderId: number;
  paymentMode: string;
  paymentStatus: string;
  transactionReference?: string;
  amount: number;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: Date;
  updatedAt: Date;
}
