export type Role = "user" | "admin";
export type RoomStatus = "active" | "inactive";
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";
export type PaymentProvider = "momo" | "vnpay" | "zalopay" | "stripe";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: Role;
  createdAt: string;
};

export type Room = {
  id: string;
  name: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  status: RoomStatus;
  createdAt: string;
  images: string[];
  amenities: string[];
};

export type Booking = {
  id: string;
  userId: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type Payment = {
  id: string;
  bookingId: string;
  provider: PaymentProvider;
  amount: number;
  status: PaymentStatus;
  transactionId: string;
  paidAt: string | null;
};
