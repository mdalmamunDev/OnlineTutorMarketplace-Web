import type { ProviderProfile } from "../types";
import { SCHOOL_HOURS } from "./hours";

/**
 * The `/schools` records, transcribed from the school comp.
 *
 * School photography has not landed yet, so every crest points at the single
 * campus image in `public/images/schools` and the banner falls back to the
 * record's gradient.
 */
const CREST = "/images/schools/school-1.png";

export const SCHOOLS: readonly ProviderProfile[] = [
  {
    userId: 1,
    kind: "school",
    name: "ABC International School",
    city: "Lagos",
    country: "Nigeria",
    verified: true,
    badge: "School + Test Center",
    address: "18 Adeola Odeku Street, Victoria Island, Lagos, Nigeria",
    phone: "+234 802 345 6789",
    email: "admissions@abcinternational.edu.ng",
    website: "www.abcinternational.edu.ng",
    description:
      "A welcoming international learning community helping students build the confidence, curiosity, and skills to thrive in a changing world.",
    rating: 4.8,
    reviewCount: 156,
    introVideo: null,
    admissionInfo: "",
    programs: [],
    tutoringServices: [],
    offerings: {
      title: "Programmes and Pathways",
      items: ["Cambridge International", "West African Examinations", "SAT preparation"],
    },
    facilities: ["Science laboratories", "Library and study hall", "Sports fields", "Transport", "Cafeteria"],
    facts: [
      ["School type", "Day school"],
      ["Age range", "11 to 18 years"],
      ["Languages", "English, French"],
    ],
    hours: SCHOOL_HOURS,
    mapImage: "/images/test-centers/lagos-map.jpg",
    mapQuery: "ABC International School, Victoria Island, Lagos, Nigeria",
    crestImage: CREST,
    tone: "from-[#efe6dd] via-[#f2d9c9] to-[#f4efe7]",
    reviews: [
      {
        author: "Amaka O.",
        rating: 5,
        body: "The admissions team answered every question over email within a day, and the visit made the decision easy.",
      },
      {
        author: "Daniel S.",
        rating: 4,
        body: "Strong science department and a very supportive pastoral team. Campus is busy at drop-off.",
      },
    ],
  },
  {
    userId: 2,
    kind: "school",
    name: "Greenwood Academy",
    city: "Accra",
    country: "Ghana",
    verified: true,
    badge: "Boarding School",
    address: "7 Ridge Lane, East Legon, Accra, Ghana",
    phone: "+233 30 274 1180",
    email: "office@greenwoodacademy.edu.gh",
    website: "www.greenwoodacademy.edu.gh",
    description:
      "A focused, community-led academy where strong academics and meaningful student life come together every day.",
    rating: 4.7,
    reviewCount: 134,
    introVideo: null,
    admissionInfo: "",
    programs: [],
    tutoringServices: [],
    offerings: {
      title: "Programmes and Pathways",
      items: ["International Baccalaureate", "Leadership programme", "University guidance"],
    },
    facilities: ["Boarding houses", "Science laboratories", "Art studios", "Sports fields", "Medical centre"],
    facts: [
      ["School type", "Day and boarding"],
      ["Age range", "10 to 18 years"],
      ["Languages", "English"],
    ],
    hours: SCHOOL_HOURS,
    mapImage: "/images/test-centers/center-map.jpg",
    mapQuery: "Greenwood Academy, East Legon, Accra, Ghana",
    crestImage: CREST,
    tone: "from-[#dfeee6] via-[#edf7f3] to-[#f5e7d9]",
    reviews: [
      {
        author: "Kwame A.",
        rating: 5,
        body: "The university guidance programme made the application process far less stressful for our daughter.",
      },
    ],
  },
  {
    userId: 3,
    kind: "school",
    name: "Bright Path College",
    city: "Nairobi",
    country: "Kenya",
    verified: true,
    badge: "STEM + Arts",
    address: "Mombasa Road, Kileleshwa, Nairobi, Kenya",
    phone: "+254 20 452 7710",
    email: "admissions@brightpathcollege.co.ke",
    website: "www.brightpathcollege.co.ke",
    description:
      "An ambitious college blending practical STEM learning, creative expression, and personal mentorship.",
    rating: 4.9,
    reviewCount: 188,
    introVideo: null,
    admissionInfo: "",
    programs: [],
    tutoringServices: [],
    offerings: {
      title: "Programmes and Pathways",
      items: ["STEM pathway", "Creative arts", "Exam preparation"],
    },
    facilities: ["Maker workshop", "Design studios", "Library", "Sports fields", "Cafeteria"],
    facts: [
      ["School type", "Day school"],
      ["Age range", "12 to 18 years"],
      ["Languages", "English, Swahili"],
    ],
    hours: SCHOOL_HOURS,
    mapImage: "/images/test-centers/center-map.jpg",
    mapQuery: "Bright Path College, Kileleshwa, Nairobi, Kenya",
    crestImage: CREST,
    tone: "from-[#dfe5f8] via-[#edf1ff] to-[#f5e8d9]",
    reviews: [
      {
        author: "Wanjiku N.",
        rating: 5,
        body: "Small class sizes and teachers who genuinely know each student. The maker workshop is a standout.",
      },
      {
        author: "Brian K.",
        rating: 5,
        body: "Our son settled in within a term and the weekly mentor check-ins made a real difference.",
      },
    ],
  },
  {
    userId: 4,
    kind: "school",
    name: "Cedar Valley School",
    city: "Kampala",
    country: "Uganda",
    verified: true,
    badge: "Primary & Secondary",
    address: "Plot 6 Kabalagala Road, Kampala, Uganda",
    phone: "+256 414 220 908",
    email: "info@cedarvalleyschool.co.ug",
    website: "www.cedarvalleyschool.co.ug",
    description:
      "A nurturing school with a clear academic foundation and room for every learner to discover what they do best.",
    rating: 4.6,
    reviewCount: 96,
    introVideo: null,
    admissionInfo: "",
    programs: [],
    tutoringServices: [],
    offerings: {
      title: "Programmes and Pathways",
      items: ["Primary curriculum", "Secondary curriculum", "After-school enrichment"],
    },
    facilities: ["Primary block", "Secondary block", "Library", "Playground", "Transport"],
    facts: [
      ["School type", "Day school"],
      ["Age range", "5 to 18 years"],
      ["Languages", "English"],
    ],
    hours: SCHOOL_HOURS,
    mapImage: "/images/test-centers/center-map.jpg",
    mapQuery: "Cedar Valley School, Kabalagala, Kampala, Uganda",
    crestImage: CREST,
    tone: "from-[#ecf1d9] via-[#f4f5e7] to-[#f4e5d5]",
    reviews: [
      {
        author: "Grace N.",
        rating: 5,
        body: "A genuinely caring environment. The after-school enrichment clubs are well run and free.",
      },
    ],
  },
];
