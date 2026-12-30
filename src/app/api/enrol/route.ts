import { isIP } from "node:net";
import { COURSES, PASS_SIZE, PASS_PRICE, COURSE_PRICE } from "@/lib/courses";
import { API_URL } from "@/lib/site";

const MAX_BODY_CHARS = 10_000;

const fail = (status: number, error: string) => Response.json({ error }, { status });
const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

/** Saves an enrolment request in the backend. Reports success only when it was stored. */
export async function POST(request: Request) {
  // JSON only: another site's page cannot send it without a preflight we never grant.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return fail(415, "Unsupported request.");
  }
  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return fail(413, "That message is too long.");

  let input: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error();
    input = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "Unsupported request.");
  }

  const name = text(input.name, 100);
  const email = text(input.email, 200);
  const phone = text(input.phone, 20);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^[+0-9 -]{10,16}$/.test(phone)) {
    return fail(400, "Check your name, email and phone number.");
  }

  const buildathon = input.topic === "buildathon";
  const asked = Array.isArray(input.courses) ? input.courses : [];
  const courseIds = COURSES.map((c) => c.id).filter((id) => asked.includes(id));
  if (!buildathon && (courseIds.length === 0 || courseIds.length > PASS_SIZE)) {
    return fail(400, "Pick between one and five courses.");
  }

  const college = text(input.college, 200);
  const note = text(input.note, 1000);
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = process.env.WEBSITE_PROXY_SECRET;
  // Vercel sets x-real-ip itself; a visitor cannot choose it.
  const ip = request.headers.get("x-real-ip") ?? "";
  if (secret && isIP(ip)) {
    headers["x-ezway-proxy-secret"] = secret;
    headers["x-ezway-visitor-ip"] = ip;
  }

  try {
    const res = await fetch(`${API_URL}/web/academy/enroll`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name,
        email,
        phone,
        courseIds: buildathon ? [] : courseIds,
        bundleType: buildathon
          ? "buildathon_updates"
          : courseIds.length === PASS_SIZE
            ? `5_course_bundle_${PASS_PRICE}`
            : `single_course_${COURSE_PRICE}_x${courseIds.length}`,
        paymentMethod: "Not paid yet",
        note: [college && `College: ${college}`, note].filter(Boolean).join(" | "),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    const saved = res.ok ? await res.json() : null;
    if (!saved?.registrationId) return fail(502, "Your request wasn't saved.");
    return Response.json({ reference: saved.registrationId });
  } catch {
    return fail(502, "Couldn't reach the server.");
  }
}
