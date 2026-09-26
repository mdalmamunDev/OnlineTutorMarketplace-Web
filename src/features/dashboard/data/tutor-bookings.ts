export type TutorBookingFilter = "all" | "pending" | "confirmed" | "completed";
export type TutorBookingTone = "pending" | "confirmed" | "completed" | "cancelled";

export interface TutorBooking {
  id: string;
  student: string;
  subject: string;
  image: string;
  dateTime: string;
  status: string;
  tone: TutorBookingTone;
  action?: "accept" | "message";
}

export const TUTOR_BOOKING_FILTERS: readonly { id: TutorBookingFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "confirmed", label: "Confirmed" },
  { id: "completed", label: "Completed" },
];

export const TUTOR_BOOKINGS: readonly TutorBooking[] = [
  { id: "amara-calculus", student: "Amara O.", subject: "Calculus Fundamentals", image: "/images/home/avatar-student.jpg", dateTime: "Tue, Aug 18 · 4:00 PM · Online", status: "Pending", tone: "pending", action: "accept" },
  { id: "david-sat", student: "David K.", subject: "SAT Math Preparation", image: "/images/home/avatar-student.jpg", dateTime: "Today · 6:00 PM · Online", status: "Confirmed", tone: "confirmed", action: "message" },
  { id: "john-sat", student: "John D.", subject: "SAT Math Preparation", image: "/images/home/avatar-student.jpg", dateTime: "Today · 5:00 PM · Online", status: "Confirmed", tone: "confirmed", action: "message" },
  { id: "fatima-physics", student: "Fatima A.", subject: "AP Physics Review", image: "/images/home/avatar-student.jpg", dateTime: "Aug 12 · 3:00 PM · Online", status: "Completed", tone: "completed" },
];