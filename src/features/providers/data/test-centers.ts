import type { ProviderProfile } from "../types";
import { CENTER_HOURS, TESTING_DAYS } from "./hours";

/**
 * The `/test-centers` records, transcribed from the supplied mockups.
 *
 * The comp reuses one campus shot and one crest across the directory, so all
 * three centers point at the same pair until real photography lands.
 */
const HERO = "/images/test-centers/abc-school.jpg";
const CREST = "/images/test-centers/abc-crest.jpg";

export const TEST_CENTERS: readonly ProviderProfile[] = [
  {
    userId: 5,
    kind: "test-center",
    name: "ABC Test Center",
    city: "Lagos",
    country: "Nigeria",
    verified: true,
    badge: "Authorized Test Center",
    address: "22 Allen Avenue, Ikeja, Lagos, Nigeria",
    phone: "+234 802 345 6789",
    email: "info@abctestcenter.com",
    website: "www.abctestcenter.com",
    description:
      "ABC Test Center is an officially authorized testing site in Lagos, offering computer-based and paper-based exams across a range of international standardized tests. Our facility is equipped with protected testing rooms and quiet study areas.",
    rating: 4.8,
    reviewCount: 89,
    introVideo: null,
    admissionInfo: "",
    programs: [],
    tutoringServices: [],
    offerings: {
      title: "Available Exams",
      items: ["SAT", "IELTS", "TOEFL", "GRE"],
    },
    facilities: [
      "Computer-based testing",
      "Paper-based testing",
      "Proctored rooms",
      "Quiet study area",
      "Parking",
    ],
    facts: [
      ["Center type", "Authorized test center"],
      ["Affiliation", "Independent"],
      ["Testing days", "Monday to Saturday"],
    ],
    hours: TESTING_DAYS,
    mapImage: "/images/test-centers/lagos-map.jpg",
    mapQuery: "ABC Test Center, 22 Allen Avenue, Ikeja, Lagos, Nigeria",
    heroImage: HERO,
    crestImage: CREST,
    tone: "from-[#efe6dd] via-[#f2d9c9] to-[#f4efe7]",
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
  },
  {
    userId: 6,
    kind: "test-center",
    name: "Prime Exam Center",
    city: "Nairobi",
    country: "Kenya",
    verified: true,
    badge: "Authorized Test Center",
    address: "Moi Avenue, Nairobi, Kenya",
    phone: "+254 700 555 019",
    email: "hello@primeexamcenter.co.ke",
    website: "www.primeexamcenter.co.ke",
    description:
      "A calm, centrally located examination venue with secure testing rooms, reliable internet access and helpful check-in staff for internationally recognized exams.",
    rating: 4.7,
    reviewCount: 61,
    introVideo: null,
    admissionInfo: "",
    programs: [],
    tutoringServices: [],
    offerings: {
      title: "Available Exams",
      items: ["SAT", "ACT", "IELTS"],
    },
    facilities: ["Computer-based testing", "Paper-based testing", "Quiet study area"],
    facts: [
      ["Center type", "Authorized test center"],
      ["Affiliation", "Independent"],
      ["Testing days", "Monday to Saturday"],
    ],
    hours: CENTER_HOURS,
    mapImage: "/images/test-centers/center-map.jpg",
    mapQuery: "Prime Exam Center, Nairobi, Kenya",
    heroImage: HERO,
    crestImage: CREST,
    tone: "from-[#dfe5f8] via-[#edf1ff] to-[#f5e8d9]",
    reviews: [
      {
        author: "Njeri K.",
        rating: 5,
        body: "The staff guided me through registration quickly and the testing area was quiet.",
      },
    ],
  },
  {
    userId: 7,
    kind: "test-center",
    name: "Global Test Prep Institute",
    city: "Dhaka",
    country: "Bangladesh",
    verified: true,
    badge: "School + Test Center",
    address: "Road 11, Banani, Dhaka, Bangladesh",
    phone: "+880 2 555 019 33",
    email: "centers@globaltestprep.com",
    website: "www.globaltestprep.com",
    description:
      "A modern school-based testing center supporting international admissions and English-language examinations, with dedicated rooms for computer and paper exams.",
    rating: 4.9,
    reviewCount: 104,
    introVideo: null,
    admissionInfo: "",
    programs: [],
    tutoringServices: [],
    offerings: {
      title: "Available Exams",
      items: ["SAT", "ACT", "IELTS", "TOEFL"],
    },
    facilities: ["Computer-based testing", "Paper-based testing", "Proctored rooms", "Parking"],
    facts: [
      ["Center type", "Authorized test center"],
      ["Affiliation", "School + Test Center"],
      ["Testing days", "Monday to Saturday"],
    ],
    hours: CENTER_HOURS,
    mapImage: "/images/test-centers/center-map.jpg",
    mapQuery: "Global Test Prep Institute, Banani, Dhaka, Bangladesh",
    heroImage: HERO,
    crestImage: CREST,
    tone: "from-[#dfeee6] via-[#edf7f3] to-[#f5e7d9]",
    reviews: [
      {
        author: "Farhan R.",
        rating: 5,
        body: "A smooth check-in and a well-prepared room. The staff answered every question patiently.",
      },
    ],
  },
];
