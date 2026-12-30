import { API_URL } from "@/lib/site";

type Job = { slug: string; title: string; location: string; employment: string | null };

async function getJobs(): Promise<Job[]> {
  try {
    const res = await fetch(`${API_URL}/web/jobs`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8_000),
    });
    const jobs: unknown = res.ok ? await res.json() : [];
    return Array.isArray(jobs) ? jobs : [];
  } catch {
    return [];
  }
}

const isInternship = (job: Job) => /\bintern/i.test(`${job.title} ${job.employment ?? ""}`);

export async function Openings() {
  const jobs = await getJobs();
  const internships = jobs.filter(isInternship);
  const shown = internships.length ? internships : jobs;

  return (
    <div className="openings">
      <p>
        {internships.length
          ? "Open internships"
          : jobs.length
            ? "No internships are open right now. These other roles are."
            : "No roles are listed right now."}
      </p>
      <ul>
        {shown.map((job) => (
          <li key={job.slug}>
            <a href={`https://ezway.in/careers/${encodeURIComponent(job.slug)}`}>{job.title}</a>
            <span>{[job.employment, job.location].filter(Boolean).join(", ")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
