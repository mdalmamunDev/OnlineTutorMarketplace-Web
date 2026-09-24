import type { TestCenter, TestCenterHours } from "../types";

/**
 * Static directory data behind `/test-centers` and `/test-centers/[slug]`.
 *
 * The three visible center records and ABC's profile content are transcribed
 * from the two supplied mockups. Replace this module with the center API when
 * available.
 */
const STANDARD_HOURS: readonly TestCenterHours[] = [
  { day: "Monday", hours: "8:00 AM - 6:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 6:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 6:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 6:00 PM" },
  { day: "Friday", hours: "8:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 2:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

/** Testing days used in the "Available Exams" strip. */
const testingDays = [
  { day: "Monday", hours: "8:00 AM - 5:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 5:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 5:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 5:00 PM" },
  { day: "Friday", hours: "8:00 AM - 5:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 1:00 PM" },
  { day: "Sunday", hours: "Closed" },
] as const satisfies readonly TestCenterHours[];

export const TEST_CENTERS: readonly TestCenter[] = [
  {
    slug: "abc-test-center",
    name: "ABC Test Center",
    city: "Lagos",
    country: "Nigeria",
    verified: true,
    address: "22 Allen Avenue, Ikeja, Lagos, Nigeria",
    phone: "+234 802 345 6789",
    email: "info@abctestcenter.com",
    website: "www.abctestcenter.com",
    description:
      "ABC Test Center is an officially authorized testing site in Lagos, offering computer-based and paper-based exams across a range of international standardized tests. Our facility is equipped with protected testing rooms and quiet study areas.",
    supportedExams: ["SAT", "IELTS", "TOEFL", "GRE"],
    hours: testingDays,
    facilities: [
      "Computer-based testing",
      "Paper-based testing",
      "Proctored rooms",
      "Quiet study area",
      "Parking",
    ],
    mapImage: "/images/test-centers/lagos-map.jpg",
    reviewCount: 89,
    reviews: [
      {
        author: "Chidi E.",
        rating: 5,
        body: "Very organized exam day, staff were helpful and the room was quiet and comfortable.",
      },
      {
        author: "Aisha M.",
        rating: 4,
        body: "Good facility, just arrive early since check-in can take a bit of time.",
      },
    ],
    heroImage: "/images/test-centers/abc-school.jpg",
    crestImage: "/images/test-centers/abc-crest.jpg",
    mapQuery: "ABC Test Center, 22 Allen Avenue, Ikeja, Lagos, Nigeria",
  },
  {
    slug: "prime-exam-center",
    name: "Prime Exam Center",
    city: "Nairobi",
    country: "Kenya",
    verified: true,
    address: "Moi Avenue, Nairobi, Kenya",
    phone: "+254 700 555 019",
    email: "hello@primeexamcenter.co.ke",
    website: "www.primeexamcenter.co.ke",
    description:
      "A calm, centrally located examination venue with secure testing rooms, reliable internet access and helpful check-in staff for internationally recognized exams.",
    supportedExams: ["SAT", "ACT", "IELTS"],
    hours: STANDARD_HOURS,
    facilities: ["Computer-based testing", "Paper-based testing", "Quiet study area"],
    mapImage: "/images/test-centers/center-map.jpg",
    reviewCount: 61,
    reviews: [
      {
        author: "Njeri K.",
        rating: 5,
        body: "The staff guided me through registration quickly and the testing area was quiet.",
      },
    ],
    heroImage: "/images/test-centers/abc-school.jpg",
    crestImage: "/images/test-centers/abc-crest.jpg",
    mapQuery: "Prime Exam Center, Nairobi, Kenya",
  },
  {
    slug: "global-test-prep-institute",
    name: "Global Test Prep Institute",
    city: "Dhaka",
    country: "Bangladesh",
    verified: true,
    affiliation: "School + Test Center",
    address: "Road 11, Banani, Dhaka, Bangladesh",
    phone: "+880 2 555 019 33",
    email: "centers@globaltestprep.com",
    website: "www.globaltestprep.com",
    description:
      "A modern school-based testing center supporting international admissions and English-language examinations, with dedicated rooms for computer and paper exams.",
    supportedExams: ["SAT", "ACT", "IELTS", "TOEFL"],
    hours: STANDARD_HOURS,
    facilities: ["Computer-based testing", "Paper-based testing", "Proctored rooms", "Parking"],
    mapImage: "/images/test-centers/center-map.jpg",
    reviewCount: 104,
    reviews: [
      {
        author: "Farhan R.",
        rating: 5,
        body: "A smooth check-in and a well-prepared room. The staff answered every question patiently.",
      },
    ],
    heroImage: "/images/test-centers/abc-school.jpg",
    crestImage: "/images/test-centers/abc-crest.jpg",
    mapQuery: "Global Test Prep Institute, Banani, Dhaka, Bangladesh",
  },
];

/** Looks a center up by slug. Returns `undefined` so callers can 404. */
export function getTestCenter(slug: string): TestCenter | undefined {
  return TEST_CENTERS.find((center) => center.slug === slug);
}

/** Every slug `generateStaticParams` should prerender. */
export function getTestCenterSlugs(): string[] {
  return TEST_CENTERS.map((center) => center.slug);
}
