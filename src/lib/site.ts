export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://academy.forloktechnologies.in";
export const SITE_NAME = "Forlok Academy";
export const DESCRIPTION =
  "Hands-on 30-day courses in Python, C, C++, machine learning, generative AI, IoT and prompt engineering. Finish with a working project, mentor reviews and a certificate.";

export const PARENT_NAME = "Forlok Technologies Private Limited";
export const PARENT_URL = "https://www.forloktechnologies.in";

/** Shared group inbox until the Academy has its own address. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@ezway.in";

/** Server-side only: where enrolments are stored and openings are read. */
export const API_URL = process.env.API_URL || "https://api.ezway.in/api/v1";

export const NAV = [
  { href: "/#courses", label: "Courses" },
  { href: "/#buildathon", label: "Buildathon" },
  { href: "/#internships", label: "Internships" },
] as const;
