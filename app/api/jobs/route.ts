type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  type: string;
  url: string;
  tags: string[];
  description: string;
};

type ArbeitnowJob = {
  slug?: string;
  title?: string;
  company_name?: string;
  location?: string;
  remote?: boolean;
  job_types?: string[];
  url?: string;
  tags?: string[];
  description?: string;
};

const fallbackJobs: Job[] = [
  {
    id: "frontend-intern",
    title: "Frontend Developer Intern",
    company: "Remote Career Labs",
    location: "Remote",
    remote: true,
    type: "Internship",
    url: "https://www.google.com/search?q=frontend+developer+internship+remote",
    tags: ["React", "Next.js", "Tailwind"],
    description:
      "Beginner-friendly frontend internship for React and Next.js learners.",
  },
  {
    id: "junior-react",
    title: "Junior React Developer",
    company: "Startup Hiring Network",
    location: "Remote / Hybrid",
    remote: true,
    type: "Full Time",
    url: "https://www.google.com/search?q=junior+react+developer+remote+job",
    tags: ["React", "JavaScript", "Git"],
    description:
      "Entry-level React role focused on UI development and product features.",
  },
  {
    id: "freelance-web",
    title: "Freelance Website Builder",
    company: "Client Projects",
    location: "Remote",
    remote: true,
    type: "Freelance",
    url: "https://www.google.com/search?q=freelance+website+developer+jobs",
    tags: ["HTML", "CSS", "React"],
    description:
      "Freelance opportunity for portfolio websites, landing pages, and small business sites.",
  },
];

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q")?.toLowerCase().trim() || "";
    const type = searchParams.get("type") || "All";
    const remote = searchParams.get("remote") === "true";

    const res = await fetch("https://www.arbeitnow.com/api/job-board-api", {
      next: { revalidate: 1800 },
    });

    let jobs: Job[] = fallbackJobs;

    if (res.ok) {
      const data = await res.json();
      const apiJobs: ArbeitnowJob[] = Array.isArray(data.data) ? data.data : [];

      jobs = apiJobs.slice(0, 60).map((job) => ({
        id: job.slug || job.url || job.title || crypto.randomUUID(),
        title: job.title || "Untitled role",
        company: job.company_name || "Unknown company",
        location: job.location || "Not specified",
        remote: Boolean(job.remote),
        type: String(job.job_types?.[0] || "Full Time"),
        url: job.url || "https://www.arbeitnow.com/",
        tags: job.tags || [],
        description:
          job.description?.replace(/<[^>]*>/g, "").slice(0, 280) ||
          "Open career opportunity. Review details and apply from the official link.",
      }));
    }

    const filtered = jobs.filter((job) => {
      const text =
        `${job.title} ${job.company} ${job.location} ${job.type} ${job.tags.join(
          " "
        )}`.toLowerCase();

      if (q && !text.includes(q)) return false;
      if (remote && !job.remote) return false;
      if (type !== "All" && !text.includes(type.toLowerCase())) return false;

      return true;
    });

    return Response.json({
      jobs: filtered.length ? filtered.slice(0, 24) : fallbackJobs,
    });
  } catch {
    return Response.json({ jobs: fallbackJobs });
  }
}
