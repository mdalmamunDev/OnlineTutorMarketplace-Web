export type StudentBookingFilter = "upcoming" | "past" | "cancelled";

export type StudentBookingTone = "confirmed" | "pending" | "completed" | "cancelled";

export interface StudentBooking {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  dateTime: string;
  status: string;
  tone: StudentBookingTone;
  action?: "join" | "book";
}

export const STUDENT_BOOKING_FILTERS: readonly { id: StudentBookingFilter; label: string }[] = [
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past" },
  { id: "cancelled", label: "Cancelled" },
];

export const STUDENT_BOOKINGS: Record<StudentBookingFilter, readonly StudentBooking[]> = {
  upcoming: [
    {
      id: "sarah-sat-math",
      title: "Sarah Williams — SAT Math Preparation",
      image: "/images/tutors/sarah-williams.jpg",
      imageAlt: "Sarah Williams",
      imagePosition: "75% 30%",
      dateTime: "Today · 5:00 PM · Online",
      status: "Confirmed",
      tone: "confirmed",
      action: "join",
    },
    {
      id: "priya-calculus",
      title: "Priya Sharma — Calculus Fundamentals",
      image: "/images/tutors/priya-sharma.jpg",
      imageAlt: "Priya Sharma",
      imagePosition: "35% 30%",
      dateTime: "Wed, Aug 19 · 4:00 PM · Online",
      status: "Confirmed",
      tone: "confirmed",
    },
    {
      id: "abc-group-prep",
      title: "ABC International School — SAT & IELTS Group Prep",
      image: "/images/test-centers/abc-school.jpg",
      imageAlt: "ABC International School",
      imagePosition: "50% 55%",
      dateTime: "Fri, Aug 21 · 3:00 PM · In-person",
      status: "Pending Confirmation",
      tone: "pending",
    },
  ],
  past: [
    { id: "past-01", title: "Sarah Williams — Algebra & Functions", image: "/images/tutors/sarah-williams.jpg", imageAlt: "Sarah Williams", dateTime: "Aug 12 · 4:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-02", title: "Priya Sharma — Calculus Fundamentals", image: "/images/tutors/priya-sharma.jpg", imageAlt: "Priya Sharma", dateTime: "Aug 08 · 2:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-03", title: "Sarah Williams — SAT Math Preparation", image: "/images/tutors/sarah-williams.jpg", imageAlt: "Sarah Williams", dateTime: "Jul 29 · 11:00 AM · Online", status: "Completed", tone: "completed" },
    { id: "past-04", title: "David Chen — Physics", image: "/images/tutors/david-chen.jpg", imageAlt: "David Chen", dateTime: "Jul 24 · 5:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-05", title: "Priya Sharma — Trigonometry", image: "/images/tutors/priya-sharma.jpg", imageAlt: "Priya Sharma", dateTime: "Jul 18 · 3:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-06", title: "Sarah Williams — Algebra & Functions", image: "/images/tutors/sarah-williams.jpg", imageAlt: "Sarah Williams", dateTime: "Jul 11 · 4:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-07", title: "Michael Johnson — Chemistry", image: "/images/tutors/michael-johnson.jpg", imageAlt: "Michael Johnson", dateTime: "Jul 03 · 1:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-08", title: "Priya Sharma — Calculus Fundamentals", image: "/images/tutors/priya-sharma.jpg", imageAlt: "Priya Sharma", dateTime: "Jun 26 · 4:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-09", title: "David Chen — Physics", image: "/images/tutors/david-chen.jpg", imageAlt: "David Chen", dateTime: "Jun 19 · 3:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-10", title: "Sarah Williams — SAT Math Preparation", image: "/images/tutors/sarah-williams.jpg", imageAlt: "Sarah Williams", dateTime: "Jun 12 · 5:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-11", title: "Michael Johnson — Chemistry", image: "/images/tutors/michael-johnson.jpg", imageAlt: "Michael Johnson", dateTime: "Jun 05 · 2:00 PM · Online", status: "Completed", tone: "completed" },
    { id: "past-12", title: "Priya Sharma — Trigonometry", image: "/images/tutors/priya-sharma.jpg", imageAlt: "Priya Sharma", dateTime: "May 29 · 4:00 PM · Online", status: "Completed", tone: "completed" },
  ],
  cancelled: [
    { id: "cancelled-01", title: "Sarah Williams — SAT Math Preparation", image: "/images/tutors/sarah-williams.jpg", imageAlt: "Sarah Williams", dateTime: "Aug 05 · 5:00 PM · Online", status: "Cancelled", tone: "cancelled", action: "book" },
  ],
};
