import { Booking, BookingStatus, Payment, PaymentProvider, Room, User } from "@/lib/types";
import { nightsBetween } from "@/lib/utils";

const now = new Date().toISOString();

const store = globalThis as typeof globalThis & {
  homeStayStore?: {
    users: User[];
    rooms: Room[];
    bookings: Booking[];
    payments: Payment[];
  };
};

export const db =
  store.homeStayStore ??
  (store.homeStayStore = {
    users: [
      {
        id: "u_demo",
        name: "Nguyen An",
        email: "user@example.com",
        phone: "0909000001",
        passwordHash: "demo_hash",
        role: "user",
        createdAt: now
      },
      {
        id: "u_admin",
        name: "Admin",
        email: "admin@example.com",
        phone: "0909000002",
        passwordHash: "demo_hash",
        role: "admin",
        createdAt: now
      }
    ],
    rooms: [
      {
        id: "riverside-suite",
        name: "Riverside Suite",
        description: "Phong huong song, ban cong rieng, phu hop cap doi hoac gia dinh nho.",
        pricePerNight: 1250000,
        maxGuests: 3,
        status: "active",
        createdAt: now,
        images: [
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
        ],
        amenities: ["Ban cong", "Bep nho", "Wifi", "May lanh"]
      },
      {
        id: "garden-bungalow",
        name: "Garden Bungalow",
        description: "Bungalow tach biet trong vuon, yen tinh, co san ngoai troi.",
        pricePerNight: 980000,
        maxGuests: 2,
        status: "active",
        createdAt: now,
        images: [
          "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
        ],
        amenities: ["San vuon", "BBQ", "Wifi", "Xe dap"]
      },
      {
        id: "family-loft",
        name: "Family Loft",
        description: "Can loft rong cho nhom ban hoac gia dinh, gan khu an uong dia phuong.",
        pricePerNight: 1680000,
        maxGuests: 5,
        status: "active",
        createdAt: now,
        images: [
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=80"
        ],
        amenities: ["2 giuong", "May giat", "Bep day du", "Dau xe"]
      }
    ],
    bookings: [
      {
        id: "b_seed",
        userId: "u_demo",
        roomId: "riverside-suite",
        checkIn: "2026-07-20",
        checkOut: "2026-07-23",
        guests: 2,
        totalAmount: 3750000,
        status: "confirmed",
        paymentStatus: "paid",
        createdAt: now
      }
    ],
    payments: [
      {
        id: "p_seed",
        bookingId: "b_seed",
        provider: "vnpay",
        amount: 3750000,
        status: "paid",
        transactionId: "VNPAY-SEED-001",
        paidAt: now
      }
    ]
  });

export function getActiveRooms(filters?: { checkIn?: string; checkOut?: string; guests?: number }) {
  return db.rooms.filter((room) => {
    if (room.status !== "active") return false;
    if (filters?.guests && room.maxGuests < filters.guests) return false;
    if (filters?.checkIn && filters?.checkOut) return isRoomAvailable(room.id, filters.checkIn, filters.checkOut);
    return true;
  });
}

export function getRoom(id: string) {
  return db.rooms.find((room) => room.id === id);
}

export function findOverlappingBookings(roomId: string, newCheckIn: string, newCheckOut: string) {
  return db.bookings.filter(
    (booking) =>
      booking.roomId === roomId &&
      ["pending", "confirmed"].includes(booking.status) &&
      booking.checkIn < newCheckOut &&
      booking.checkOut > newCheckIn
  );
}

export function isRoomAvailable(roomId: string, checkIn: string, checkOut: string) {
  return findOverlappingBookings(roomId, checkIn, checkOut).length === 0;
}

export function createBooking(input: { roomId: string; checkIn: string; checkOut: string; guests: number; userId?: string }) {
  const room = getRoom(input.roomId);
  if (!room) throw new Error("ROOM_NOT_FOUND");
  if (room.status !== "active") throw new Error("ROOM_INACTIVE");
  if (input.guests > room.maxGuests) throw new Error("TOO_MANY_GUESTS");
  if (nightsBetween(input.checkIn, input.checkOut) < 1) throw new Error("INVALID_DATES");
  if (!isRoomAvailable(input.roomId, input.checkIn, input.checkOut)) throw new Error("ROOM_NOT_AVAILABLE");

  const booking: Booking = {
    id: `b_${Date.now()}`,
    userId: input.userId ?? "u_demo",
    roomId: input.roomId,
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    guests: input.guests,
    totalAmount: nightsBetween(input.checkIn, input.checkOut) * room.pricePerNight,
    status: "pending",
    paymentStatus: "unpaid",
    createdAt: new Date().toISOString()
  };

  db.bookings.unshift(booking);
  return booking;
}

export function updateBookingStatus(bookingId: string, status: BookingStatus) {
  const booking = db.bookings.find((item) => item.id === bookingId);
  if (!booking) throw new Error("BOOKING_NOT_FOUND");
  booking.status = status;
  if (status === "confirmed") booking.paymentStatus = "paid";
  if (status === "cancelled") booking.paymentStatus = booking.paymentStatus === "paid" ? "refunded" : "unpaid";
  return booking;
}

export function createPayment(input: { bookingId: string; provider: PaymentProvider }) {
  const booking = db.bookings.find((item) => item.id === input.bookingId);
  if (!booking) throw new Error("BOOKING_NOT_FOUND");

  const payment: Payment = {
    id: `p_${Date.now()}`,
    bookingId: booking.id,
    provider: input.provider,
    amount: booking.totalAmount,
    status: "unpaid",
    transactionId: `${input.provider.toUpperCase()}-${Date.now()}`,
    paidAt: null
  };
  db.payments.unshift(payment);
  return {
    payment,
    paymentUrl: `/payment?bookingId=${booking.id}&provider=${input.provider}`
  };
}

export function markPaymentPaid(bookingId: string, transactionId?: string) {
  const booking = db.bookings.find((item) => item.id === bookingId);
  if (!booking) throw new Error("BOOKING_NOT_FOUND");
  const payment = db.payments.find((item) => item.bookingId === bookingId);
  if (payment) {
    payment.status = "paid";
    payment.transactionId = transactionId ?? payment.transactionId;
    payment.paidAt = new Date().toISOString();
  }
  booking.status = "confirmed";
  booking.paymentStatus = "paid";
  return { booking, payment };
}
