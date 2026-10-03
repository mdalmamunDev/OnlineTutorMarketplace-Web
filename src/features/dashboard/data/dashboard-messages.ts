export type ChatMessage =
  | {
      id: string;
      kind: "text";
      sender: "incoming" | "outgoing";
      body: string;
      time?: string;
    }
  | {
      id: string;
      kind: "service";
      title: string;
      detail: string;
      actionLabel: string;
    }
  | {
      id: string;
      kind: "file";
      sender: "incoming" | "outgoing";
      fileName: string;
      /** Human-readable size, e.g. `"248 KB"`. */
      fileSize: string;
      /** Object URL (local attach) or remote URL the chip opens. */
      fileUrl: string;
      time?: string;
    };

export interface MessageConversation {
  id: string;
  name: string;
  preview: string;
  time: string;
  avatar: string;
  avatarAlt: string;
  avatarPosition?: string;
  subtitle: string;
  online: boolean;
  messages: readonly ChatMessage[];
}

/** Static inbox used until the messaging API is connected. */
export const MESSAGE_CONVERSATIONS: readonly MessageConversation[] = [
  {
    id: "sarah-williams",
    name: "Sarah Williams",
    preview: "Sounds good, see you at 5!",
    time: "2m",
    avatar: "/images/tutors/sarah-williams.jpg",
    avatarAlt: "Sarah Williams",
    avatarPosition: "75% 30%",
    subtitle: "Mathematics, SAT Tutor · Usually replies in 2 hrs",
    online: true,
    messages: [
      {
        id: "sarah-1",
        kind: "text",
        sender: "outgoing",
        body: "Hi Sarah, do you offer SAT Math prep for someone starting from a $50 baseline?",
        time: "12:02 PM",
      },
      {
        id: "sarah-2",
        kind: "text",
        sender: "incoming",
        body: "Hi John! Yes, I specialize in exactly that. I usually start with a diagnostic session to see where you're at, then build a custom plan.",
      },
      {
        id: "sarah-3",
        kind: "service",
        title: "SAT Math Preparation",
        detail: "$30/hr · Online",
        actionLabel: "Book",
      },
      {
        id: "sarah-4",
        kind: "text",
        sender: "outgoing",
        body: "That sounds perfect, let's do it!",
        time: "12:06 PM",
      },
    ],
  },
  {
    id: "abc-international-school",
    name: "ABC International School",
    preview: "Thanks for reaching out — happy to help.",
    time: "1h",
    avatar: "/images/schools/school-1.png",
    avatarAlt: "ABC International School",
    avatarPosition: "50% 50%",
    subtitle: "Admissions Team · Usually replies in 1 hr",
    online: false,
    messages: [
      {
        id: "school-1",
        kind: "text",
        sender: "incoming",
        body: "Hi John, thanks for reaching out. We would be happy to help with your test preparation.",
      },
      {
        id: "school-2",
        kind: "text",
        sender: "outgoing",
        body: "Thank you. Please send me the next steps and available dates.",
        time: "11:34 AM",
      },
    ],
  },
  {
    id: "abc-test-center",
    name: "ABC Test Center",
    preview: "You can book your SAT slot anytime this month.",
    time: "3h",
    avatar: "/images/test-centers/abc-school.jpg",
    avatarAlt: "ABC Test Center",
    avatarPosition: "50% 55%",
    subtitle: "Student Services · Usually replies in 3 hrs",
    online: false,
    messages: [
      {
        id: "center-1",
        kind: "text",
        sender: "incoming",
        body: "You can book your SAT slot anytime this month. Would you like help choosing a date?",
      },
    ],
  },
  {
    id: "michael-johnson",
    name: "Michael Johnson",
    preview: "Let's start with a diagnostic test.",
    time: "1d",
    avatar: "/images/tutors/michael-johnson.jpg",
    avatarAlt: "Michael Johnson",
    avatarPosition: "50% 30%",
    subtitle: "Chemistry Tutor · Usually replies in 1 day",
    online: false,
    messages: [
      {
        id: "michael-1",
        kind: "text",
        sender: "incoming",
        body: "Hi John! Let's start with a diagnostic test so we can identify the topics you need to review.",
      },
      {
        id: "michael-2",
        kind: "text",
        sender: "outgoing",
        body: "That sounds good. Please send it over when you can.",
        time: "Yesterday",
      },
    ],
  },
];
