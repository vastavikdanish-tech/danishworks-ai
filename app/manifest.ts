import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DanishWorks AI",
    short_name: "DanishWorks",
    description: "AI-powered career copilot for jobs, resumes, interviews, and opportunity tracking.",
    start_url: "/",
    display: "standalone",
    background_color: "#03080d",
    theme_color: "#22d3ee",
  };
}
