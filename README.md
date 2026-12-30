# Forlok Academy website

Course, buildathon and internship site for Forlok Academy, a product of Forlok Technologies. Next.js App Router, plain CSS.

```bash
npm install
npm run dev   # http://localhost:3006
```

- Courses and prices: `src/lib/courses.ts`. Keep the `id` values, the backend uses them.
- Domain, contact address and API: `src/lib/site.ts` (or the variables in `.env.example`)
- Enrolment requests go through `src/app/api/enrol/route.ts` to the eZway backend (`POST /web/academy/enroll`) and are saved as contact messages. **Submitting the form locally creates a real request in production** unless `API_URL` points elsewhere.
- No payment is taken on the site. The coordinator collects the fee.
- Openings come from `GET /web/jobs`, refreshed hourly.
