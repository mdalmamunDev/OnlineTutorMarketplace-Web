import { FiMail, FiMapPin, FiMessageCircle } from "react-icons/fi";
import { appConfig } from "@/config";
import type { ContactChannel } from "../types";

/**
 * The three contact channels from `docs/contuct-us.svg`.
 *
 * The mockup references `support@eduverse.com`; we substitute
 * `appConfig.supportEmail` (`support@ontimetutor.com`) as documented.
 */
export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    title: "Email Us",
    detail: appConfig.supportEmail,
    href: `mailto:${appConfig.supportEmail}`,
    Icon: FiMail,
  },
  {
    title: "Live Chat",
    detail: "Mon–Fri, 9am–6pm",
    Icon: FiMessageCircle,
  },
  {
    title: "Headquarters",
    detail: "Lagos, Nigeria",
    Icon: FiMapPin,
  },
];
