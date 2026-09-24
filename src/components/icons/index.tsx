import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Stroke-based icon set.
 *
 * Icons are plain SVG rather than an icon dependency: the set stays tiny and
 * there is no extra runtime. Every icon inherits `currentColor` and is
 * decorative (`aria-hidden`) - the surrounding text must carry the meaning.
 */

function base(props: IconProps): IconProps {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
    ...props,
  };
}

/* -- Navigation and controls ------------------------------------------------ */

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

/** Person with an arrow: "switch to the other side of the marketplace". */
export function UserSwitchIcon(props: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.9167 14.0833C11.5316 14.0938 11.1728 14.1077 10.8342 14.1243C6.825 14.3208 3.55785 17.6645 3.25 21.6668" stroke="#E03A00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M11.9168 10.8334C14.3101 10.8334 16.2502 8.89331 16.2502 6.50008C16.2502 4.10685 14.3101 2.16675 11.9168 2.16675C9.5236 2.16675 7.5835 4.10685 7.5835 6.50008C7.5835 8.89331 9.5236 10.8334 11.9168 10.8334Z" stroke="#E03A00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M18.9583 22.2083C16.5651 22.2083 14.625 20.2681 14.625 17.8749M18.4167 14.0833C20.8099 14.0833 22.75 16.0234 22.75 18.4166M18.4167 15.7083V12.4583L16.7917 14.0833L18.4167 15.7083ZM18.9583 20.5833V23.8333L20.5833 22.2083L18.9583 20.5833Z" stroke="#E03A00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

/** Filled play triangle. */
export function PlayIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: "currentColor", stroke: "none" })}>
      <path d="M8.5 5.4a.75.75 0 0 1 1.14-.64l9.25 5.6a.75.75 0 0 1 0 1.28l-9.25 5.6A.75.75 0 0 1 8.5 17.6V5.4Z" />
    </svg>
  );
}

export function CheckSquareIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <path d="m8.5 12.2 2.4 2.4 4.6-5" />
    </svg>
  );
}

export function AlertCircleIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" />
      <path d="M12 16h.01" />
    </svg>
  );
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
    </svg>
  );
}

/** Verification rosette, used beside the tutor rating. */
export function BadgeCheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.2l2 1.5 2.5-.3.9 2.3 2.2 1.2-.6 2.5.6 2.5-2.2 1.2-.9 2.3-2.5-.3-2 1.5-2-1.5-2.5.3-.9-2.3L4.4 14.9l.6-2.5-.6-2.5 2.2-1.2.9-2.3 2.5.3 2-1.5Z" />
      <path d="m8.9 12.3 2.2 2.2 4-4.6" />
    </svg>
  );
}

/* -- Subject icons ---------------------------------------------------------- */

export function CalculatorIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4.5" y="3" width="15" height="18" rx="3" />
      <path d="M8.5 7.5h7" />
      <path d="M9 12h.01" />
      <path d="M12 12h.01" />
      <path d="M15 12h.01" />
      <path d="M9 16.5h.01" />
      <path d="M12 16.5h.01" />
      <path d="M15 16.5h.01" />
    </svg>
  );
}

export function FlaskIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9.5 3h5" />
      <path d="M10.5 3v5.4L6 16.4a2.8 2.8 0 0 0 2.5 4.1h7a2.8 2.8 0 0 0 2.5-4.1L13.5 8.4V3" />
      <path d="M8 14.5h8" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.3 2.4 3.6 5.3 3.6 8.5s-1.3 6.1-3.6 8.5c-2.3-2.4-3.6-5.3-3.6-8.5S9.7 5.9 12 3.5Z" />
    </svg>
  );
}

export function ClipboardCheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="4" width="14" height="17" rx="3" />
      <path d="M9.5 4V3.5A1.5 1.5 0 0 1 11 2h2a1.5 1.5 0 0 1 1.5 1.5V4" />
      <path d="m9.5 13 2 2 3.5-4.2" />
    </svg>
  );
}

export function CodeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m9 7.5-4.5 4.5L9 16.5" />
      <path d="m15 7.5 4.5 4.5L15 16.5" />
    </svg>
  );
}

/* -- Social ----------------------------------------------------------------- */

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: "currentColor", stroke: "none" })}>
      <path d="M13.5 21v-7.2h2.5l.5-3h-3V9c0-.9.3-1.5 1.6-1.5h1.5V4.8c-.5-.1-1.4-.2-2.4-.2-2.4 0-4 1.4-4 4v2.2H7.5v3h2.7V21h3.3Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M16.9 7.1h.01" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: "currentColor", stroke: "none" })}>
      <path d="M17.5 3h2.9l-6.4 7.3L21.5 21h-5.9l-4.3-5.6L6.3 21H3.4l6.8-7.8L2.9 3h6l3.9 5.1L17.5 3Zm-1 16.2h1.6L7.6 4.7H5.9l10.6 14.5Z" />
    </svg>
  );
}