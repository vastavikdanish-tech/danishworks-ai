"use client";

import { KeyboardEvent, ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  GraduationCap,
  Rocket,
  Upload,
  Trash2,
  Sparkles,
  Send,
  Code2,
  Search,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  Heart,
  Share2,
  FileText,
  Moon,
  Sun,
  X,
  ClipboardCheck,
  Target,
  ListChecks,
  NotebookPen,
  Trophy,
  Flame,
  TrendingUp,
  Globe2,
  Brain,
  Zap,
} from "lucide-react";

type ChatItem = { role: "user" | "ai"; text: string };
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
type Application = Job & { status: string; note: string };
type PortfolioLinks = {
  github: string;
  linkedin: string;
  portfolio: string;
  dreamRole: string;
};

const aiTools = [
  "AI Resume Reviewer",
  "AI Interview Coach",
  "AI Cover Letter Generator",
  "AI LinkedIn Headline Generator",
  "AI Skill Gap Analysis",
  "AI Career Roadmap Generator",
  "AI Salary Estimator",
  "Roast My Resume Mode",
];

const dailyGoals = [
  "Save 3 matching jobs",
  "Analyze 1 job with AI Match",
  "Write or improve 1 cover letter",
  "Practice 3 interview answers",
];

const linkedinTools = [
  "LinkedIn About Section Generator",
  "LinkedIn Post Generator",
  "Connection Request Generator",
  "Recruiter Message Generator",
  "LinkedIn Profile Score",
];

const freelanceTools = [
  "Fiverr Guide",
  "Upwork Guide",
  "Proposal Generator",
  "Client Message Generator",
  "Pricing Suggestion Tool",
];

const learningTools = [
  "Recommended Courses",
  "YouTube Learning Suggestions",
  "Weekly Learning Plan",
  "What Should I Learn Next?",
  "Dream Career Planner",
];

const careerOsTools = [
  "What Should I Do Next?",
  "Opportunity Radar",
  "AI Career Predictor",
  "Personal Opportunity Score",
  "30-Day Hiring Challenge",
  "Career Health Score",
];

const seedJobs: Job[] = [
  {
    id: "frontend-intern",
    title: "Frontend Developer Intern",
    company: "Remote Career Labs",
    location: "Remote",
    remote: true,
    type: "Internship",
    url: "https://www.google.com/search?q=frontend+developer+internship+remote",
    tags: ["React", "Next.js", "Tailwind"],
    description: "Beginner-friendly frontend internship for React and Next.js learners.",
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
    description: "Entry-level React role focused on UI development and product features.",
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
    description: "Freelance opportunity for portfolio websites, landing pages, and small business sites.",
  },
];

export default function Home() {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<ChatItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [resumeLoading, setResumeLoading] = useState(false);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobs, setJobs] = useState<Job[]>(seedJobs);
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobQuery, setJobQuery] = useState("react");
  const [jobType, setJobType] = useState("All");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [cvName, setCvName] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [portfolioLinks, setPortfolioLinks] = useState<PortfolioLinks>({
    github: "",
    linkedin: "",
    portfolio: "",
    dreamRole: "",
  });
  const [activePanel, setActivePanel] = useState<"feed" | "saved" | "apps" | "resume" | "profile">("feed");
  const [lightMode, setLightMode] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        setHistory(JSON.parse(localStorage.getItem("dw-chat") || "[]"));
        setSavedJobs(JSON.parse(localStorage.getItem("dw-saved") || "[]"));
        setApplications(JSON.parse(localStorage.getItem("dw-apps") || "[]"));
        setResumeText(localStorage.getItem("dw-resume-text") || "");
        setCvName(localStorage.getItem("dw-resume-name") || "");
        setPortfolioLinks(JSON.parse(localStorage.getItem("dw-portfolio") || '{"github":"","linkedin":"","portfolio":"","dreamRole":""}'));
      } finally {
        setStorageReady(true);
      }
    });
  }, []);

  useEffect(() => {
    if (storageReady) localStorage.setItem("dw-chat", JSON.stringify(history));
  }, [history, storageReady]);
  useEffect(() => {
    if (storageReady) localStorage.setItem("dw-saved", JSON.stringify(savedJobs));
  }, [savedJobs, storageReady]);
  useEffect(() => {
    if (storageReady) localStorage.setItem("dw-apps", JSON.stringify(applications));
  }, [applications, storageReady]);
  useEffect(() => {
    if (storageReady) localStorage.setItem("dw-resume-text", resumeText);
  }, [resumeText, storageReady]);
  useEffect(() => {
    if (storageReady) localStorage.setItem("dw-resume-name", cvName);
  }, [cvName, storageReady]);
  useEffect(() => {
    if (storageReady) localStorage.setItem("dw-portfolio", JSON.stringify(portfolioLinks));
  }, [portfolioLinks, storageReady]);

  const savedIds = useMemo(() => new Set(savedJobs.map((job) => job.id)), [savedJobs]);
  const interviewCount = useMemo(
    () => applications.filter((app) => app.status === "Interview").length,
    [applications]
  );
  const xp = savedJobs.length * 20 + applications.length * 50 + history.length * 5 + (resumeText ? 100 : 0);
  const careerLevel = Math.max(1, Math.floor(xp / 120) + 1);
  const skillScore = Math.min(99, 45 + savedJobs.length * 4 + applications.length * 7 + (resumeText ? 18 : 0));
  const matchAccuracy = Math.min(98, 58 + applications.length * 6 + savedJobs.length * 2);

  const sendPrompt = async (prompt: string) => {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt || loading) return;

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: cleanPrompt, cvName, resumeText }),
      });

      const data = await res.json();
      const aiReply = data.reply || "No response received.";

      setHistory((prev) => [
        ...prev,
        { role: "user", text: cleanPrompt },
        { role: "ai", text: aiReply },
      ]);
      setMessage("");
    } catch {
      setHistory((prev) => [
        ...prev,
        { role: "ai", text: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const loadJobs = useCallback(async (q = jobQuery, type = jobType, remote = remoteOnly) => {
    setJobsLoading(true);
    setActivePanel("feed");

    try {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (type !== "All") params.set("type", type);
      if (remote) params.set("remote", "true");

      const res = await fetch(`/api/jobs?${params.toString()}`);
      const data = await res.json();
      setJobs(data.jobs || []);
    } catch {
      setJobs([]);
    } finally {
      setJobsLoading(false);
    }
  }, [jobQuery, jobType, remoteOnly]);

  const toggleSave = (job: Job) => {
    setSavedJobs((prev) =>
      prev.some((item) => item.id === job.id)
        ? prev.filter((item) => item.id !== job.id)
        : [job, ...prev]
    );
  };

  const trackApplication = (job: Job) => {
    setApplications((prev) =>
      prev.some((item) => item.id === job.id)
        ? prev
        : [{ ...job, status: "Applied", note: "Follow up in 3 days" }, ...prev]
    );
  };

  const updateApplicationStatus = (id: string, status: string) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
  };

  const shareJob = async (job: Job) => {
    const text = `${job.title} at ${job.company} - ${job.url}`;
    if (navigator.share) await navigator.share({ title: job.title, text, url: job.url });
    else await navigator.clipboard.writeText(text);
  };

  const analyzeJob = (job: Job) => {
    sendPrompt(`Give a polished AI job match analysis for me.

My resume text:
${resumeText || "No resume text added yet."}

Job:
Title: ${job.title}
Company: ${job.company}
Location: ${job.location}
Type: ${job.type}
Remote: ${job.remote ? "Yes" : "No"}
Skills: ${job.tags.join(", ") || "Not listed"}
Description: ${job.description}

Return:
1. Match score out of 100
2. Why this job fits me
3. Missing skills
4. Resume keywords to add
5. 7-day preparation plan
6. Short application message`);
  };

  const runTool = (tool: string) => {
    const prompts: Record<string, string> = {
      "AI Resume Reviewer": `Review my resume. Resume name: "${cvName || "not uploaded yet"}". Resume text: ${resumeText || "No resume text added."} Give ATS score estimate, weak points, missing keywords, and improvements.`,
      "AI Interview Coach": "Start a mock interview. Ask one question at a time and wait for my answer.",
      "AI Cover Letter Generator": "Create a short powerful cover letter template for a beginner job application.",
      "AI LinkedIn Headline Generator": "Generate 10 strong LinkedIn headlines for a student/freelancer/job seeker.",
      "AI Skill Gap Analysis": "Analyze my skill gap for getting a good tech job and give a 30-day plan.",
      "AI Career Roadmap Generator": "Create a 90-day career roadmap for me with weekly goals.",
      "AI Salary Estimator": "Estimate beginner salary ranges for web development roles and explain what affects salary.",
      "Roast My Resume Mode": `Roast my resume but keep it useful and improvement-focused. Resume text: ${resumeText || "No resume text added."}`,
      "LinkedIn About Section Generator": "Write a strong LinkedIn About section for me as a student/freelancer/job seeker.",
      "LinkedIn Post Generator": "Create 5 LinkedIn launch posts for DanishWorks AI style career growth and job search.",
      "Connection Request Generator": "Write 5 polite LinkedIn connection request messages for recruiters, founders, and mentors.",
      "Recruiter Message Generator": "Write short recruiter outreach messages for internships, jobs, and freelance work.",
      "LinkedIn Profile Score": `Score my LinkedIn/profile strength using these links: ${JSON.stringify(portfolioLinks)}. Tell me fixes.`,
      "Fiverr Guide": "Create a beginner Fiverr setup guide with gig ideas, titles, tags, pricing, and first-client plan.",
      "Upwork Guide": "Create a beginner Upwork setup guide with profile, proposals, niche, and first 7 days plan.",
      "Proposal Generator": "Write a winning freelance proposal template for a web development/design project.",
      "Client Message Generator": "Write cold outreach messages for freelance clients on LinkedIn, email, and WhatsApp.",
      "Pricing Suggestion Tool": "Suggest beginner freelance pricing packages for websites, portfolios, landing pages, and bug fixes.",
      "Recommended Courses": "Recommend free courses for my career growth with a weekly study plan.",
      "YouTube Learning Suggestions": "Suggest YouTube learning topics and search phrases for web development, AI, and freelancing.",
      "Weekly Learning Plan": "Create a weekly learning plan with daily tasks, projects, and revision.",
      "What Should I Learn Next?": `Based on my resume and goals, tell me what I should learn next. Dream role: ${portfolioLinks.dreamRole || "not set"}.`,
      "Dream Career Planner": `Create a path from my current level to my dream role: ${portfolioLinks.dreamRole || "not set"}.`,
      "What Should I Do Next?": `Act as my daily AI career copilot. Based on saved jobs: ${savedJobs.length}, applications: ${applications.length}, interviews: ${interviewCount}, resume added: ${Boolean(resumeText)}, dream role: ${portfolioLinks.dreamRole || "not set"}, tell me the single best next action and a 3-step plan for today.`,
      "Opportunity Radar": `Find the best opportunity direction for me from jobs, internships, freelancing, scholarships, and portfolio projects. Use my resume: ${resumeText || "No resume text added"}.`,
      "AI Career Predictor": "Predict my likely career path for the next 12 months and what could speed it up.",
      "Personal Opportunity Score": `Estimate how likely I am to get hired today. Use saved jobs ${savedJobs.length}, applications ${applications.length}, resume presence ${Boolean(resumeText)}, and give fixes.`,
      "30-Day Hiring Challenge": "Create a 30-day hiring challenge with daily tasks until first job, internship, or freelance client.",
      "Career Health Score": `Calculate my career health score using resume, applications, saved jobs, skills, and portfolio links: ${JSON.stringify(portfolioLinks)}.`,
    };

    sendPrompt(prompts[tool]);
  };

  const analyzeResume = async () => {
    if (!resumeText.trim() && !cvName) return;
    setResumeLoading(true);

    try {
      const res = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: cvName, resumeText }),
      });
      const data = await res.json();
      setHistory((prev) => [
        ...prev,
        { role: "user", text: `Analyze my resume${cvName ? ` (${cvName})` : ""}.` },
        { role: "ai", text: data.reply || "Resume analysis could not be generated." },
      ]);
    } catch {
      setHistory((prev) => [
        ...prev,
        { role: "ai", text: "Resume analysis failed. Please try again." },
      ]);
    } finally {
      setResumeLoading(false);
    }
  };

  const clearAll = () => {
    setHistory([]);
    setMessage("");
    localStorage.removeItem("dw-chat");
  };

  const uploadResume = async (file?: File) => {
    if (!file) return;
    setCvName(file.name);
    setActivePanel("resume");

    if (file.type.startsWith("text/") || file.name.endsWith(".txt")) {
      setResumeText(await file.text());
      setMessage(`I uploaded my resume text file "${file.name}". Analyze it for ATS score and improvements.`);
      return;
    }

    setMessage(
      `I uploaded my resume file "${file.name}". I will paste the resume text in the Resume Lab for a stronger ATS analysis.`
    );
  };

  const onEnter = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendPrompt(message);
    }
  };

  return (
    <main className={`min-h-screen overflow-hidden ${lightMode ? "bg-slate-100 text-slate-950" : "bg-[#03080d] text-white"}`}>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_32%),radial-gradient(circle_at_top_right,rgba(248,113,113,0.18),transparent_30%),linear-gradient(135deg,#06141b_0%,#020407_45%,#07101f_100%)]" />

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-6">
        <header className="rounded-[28px] border border-white/10 bg-white/[0.08] px-5 py-8 text-center shadow-2xl backdrop-blur-2xl">
          <div className="flex justify-end">
            <button
              onClick={() => setLightMode((prev) => !prev)}
              className="rounded-full border border-white/15 bg-black/20 p-3"
              aria-label="Toggle theme"
            >
              {lightMode ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>

          <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
            <ShieldCheck size={16} />
            Complete AI Career Copilot
          </div>

          <h1 className="text-5xl font-black text-cyan-200 drop-shadow-[0_0_28px_rgba(34,211,238,0.55)] md:text-7xl">
            DanishWorks AI
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-300">
            Jobs, internships, resume analysis, interview prep, roadmaps, saved opportunities, and application tracking.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Category icon={<Briefcase size={20} />} label="Jobs" onClick={() => loadJobs("developer", "All", false)} />
            <Category icon={<Rocket size={20} />} label="Internships" onClick={() => loadJobs("intern", "Internship", false)} />
            <Category icon={<Code2 size={20} />} label="Freelancing" onClick={() => loadJobs("freelance", "Freelance", true)} />
            <Category icon={<GraduationCap size={20} />} label="Scholarships" onClick={() => sendPrompt("Find scholarships, free courses, certifications, and competitions for students.")} />
          </div>
        </header>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_410px]">
          <div className="space-y-5">
            <section className="rounded-[28px] border border-white/10 bg-slate-950/70 p-5 shadow-2xl backdrop-blur-2xl">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={onEnter}
                placeholder="Ask anything about career, jobs, resume, freelancing, interview, scholarships..."
                className="h-40 w-full resize-none rounded-2xl border border-cyan-300/20 bg-black/35 p-5 text-base text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/60"
              />

              {cvName && <p className="mt-3 text-sm text-cyan-200">Uploaded resume: <b>{cvName}</b></p>}

              <div className="mt-5 flex flex-wrap gap-3">
                <ActionButton onClick={() => sendPrompt(message)} icon={<Send size={18} />} label={loading ? "Thinking..." : "Ask AI"} />
                <button onClick={clearAll} className="flex items-center gap-2 rounded-2xl bg-red-500 px-5 py-3 font-black text-white">
                  <Trash2 size={18} /> Clear
                </button>
                <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx,.txt" className="hidden" onChange={(e) => uploadResume(e.target.files?.[0])} />
                <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-black text-black">
                  <Upload size={18} /> Upload Resume
                </button>
                <button onClick={() => runTool("What Should I Do Next?")} className="flex items-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 font-black text-black">
                  <Zap size={18} /> Next Action
                </button>
              </div>
            </section>

            <section className="grid gap-3 md:grid-cols-5">
              <DashboardCard icon={<Trophy />} label="Career Level" value={careerLevel} />
              <DashboardCard icon={<Flame />} label="XP" value={xp} />
              <DashboardCard icon={<ClipboardCheck />} label="Interviews" value={interviewCount} />
              <DashboardCard icon={<Brain />} label="Skill Score" value={`${skillScore}%`} />
              <DashboardCard icon={<TrendingUp />} label="Match" value={`${matchAccuracy}%`} />
            </section>

            <section className="grid gap-3 md:grid-cols-2">
              {aiTools.map((tool) => (
                <button
                  key={tool}
                  onClick={() => runTool(tool)}
                  className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-left font-bold backdrop-blur-xl transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                >
                  <Sparkles className="mb-3 text-cyan-300" size={20} />
                  {tool}
                </button>
              ))}
            </section>

            <ToolSection title="LinkedIn Tools" icon={<Globe2 />} tools={linkedinTools} runTool={runTool} />
            <ToolSection title="Freelancing Tools" icon={<Briefcase />} tools={freelanceTools} runTool={runTool} />
            <ToolSection title="AI Learning" icon={<GraduationCap />} tools={learningTools} runTool={runTool} />
            <ToolSection title="Career OS" icon={<Sparkles />} tools={careerOsTools} runTool={runTool} />

            <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-2xl">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-black">
                <Target className="text-cyan-300" /> Daily Opportunity Challenge
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {dailyGoals.map((goal, index) => (
                  <button
                    key={goal}
                    onClick={() => sendPrompt(`Help me complete this career task today: ${goal}`)}
                    className="rounded-2xl border border-white/10 bg-black/25 p-4 text-left text-sm font-bold transition hover:border-cyan-300/40"
                  >
                    <span className="mr-2 text-cyan-200">0{index + 1}</span>
                    {goal}
                  </button>
                ))}
              </div>
            </section>

            {history.length > 0 && (
              <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-2xl">
                <h2 className="mb-4 text-xl font-black">Career Chat</h2>
                <div className="space-y-3">
                  {history.map((item, index) => (
                    <div
                      key={index}
                      className={`rounded-2xl border p-4 ${item.role === "user" ? "ml-auto max-w-3xl border-cyan-300/20 bg-cyan-300/10" : "mr-auto max-w-3xl border-white/10 bg-black/35"}`}
                    >
                      <p className="mb-1 text-xs font-bold uppercase text-slate-400">{item.role === "user" ? "You" : "DanishWorks AI"}</p>
                      <p className="whitespace-pre-wrap text-slate-100">{item.text}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-5">
            <section className="rounded-[28px] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-2xl">
              <div className="mb-4 grid grid-cols-5 gap-2">
                <PanelTab active={activePanel === "feed"} onClick={() => setActivePanel("feed")} icon={<Search size={16} />} label="Feed" />
                <PanelTab active={activePanel === "saved"} onClick={() => setActivePanel("saved")} icon={<Heart size={16} />} label="Saved" />
                <PanelTab active={activePanel === "apps"} onClick={() => setActivePanel("apps")} icon={<ClipboardCheck size={16} />} label="Apps" />
                <PanelTab active={activePanel === "resume"} onClick={() => setActivePanel("resume")} icon={<FileText size={16} />} label="Resume" />
                <PanelTab active={activePanel === "profile"} onClick={() => setActivePanel("profile")} icon={<Globe2 size={16} />} label="Profile" />
              </div>

              {activePanel === "feed" && (
                <OpportunityFeed
                  jobs={jobs}
                  jobsLoading={jobsLoading}
                  jobQuery={jobQuery}
                  jobType={jobType}
                  remoteOnly={remoteOnly}
                  savedIds={savedIds}
                  setJobQuery={setJobQuery}
                  setJobType={setJobType}
                  setRemoteOnly={setRemoteOnly}
                  loadJobs={() => loadJobs()}
                  toggleSave={toggleSave}
                  analyzeJob={analyzeJob}
                  shareJob={shareJob}
                  trackApplication={trackApplication}
                  setSelectedJob={setSelectedJob}
                />
              )}

              {activePanel === "saved" && (
                <JobList
                  title="Saved Jobs"
                  empty="No saved jobs yet. Tap the heart on a job."
                  jobs={savedJobs}
                  savedIds={savedIds}
                  toggleSave={toggleSave}
                  analyzeJob={analyzeJob}
                  shareJob={shareJob}
                  trackApplication={trackApplication}
                  setSelectedJob={setSelectedJob}
                />
              )}

              {activePanel === "apps" && (
                <ApplicationTracker
                  applications={applications}
                  updateStatus={updateApplicationStatus}
                  analyzeJob={analyzeJob}
                />
              )}

              {activePanel === "resume" && (
                <ResumeLab
                  cvName={cvName}
                  resumeText={resumeText}
                  resumeLoading={resumeLoading}
                  setResumeText={setResumeText}
                  analyzeResume={analyzeResume}
                />
              )}

              {activePanel === "profile" && (
                <PortfolioLab
                  links={portfolioLinks}
                  setLinks={setPortfolioLinks}
                  runTool={runTool}
                />
              )}
            </section>

            <div className="grid grid-cols-2 gap-3">
              <Stats title="Saved" count={savedJobs.length} icon={<Heart />} />
              <Stats title="Applied" count={applications.length} icon={<ClipboardCheck />} />
              <Stats title="Interviews" count={interviewCount} icon={<Target />} />
              <Stats title="Level" count={careerLevel} icon={<Trophy />} />
            </div>
          </aside>
        </div>
      </section>

      {selectedJob && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5">
          <div className="max-w-2xl rounded-[28px] border border-white/10 bg-slate-950 p-6 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black">{selectedJob.title}</h2>
                <p className="mt-1 text-slate-300">{selectedJob.company} - {selectedJob.location}</p>
              </div>
              <button onClick={() => setSelectedJob(null)}><X /></button>
            </div>
            <p className="mt-5 text-slate-200">{selectedJob.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge>{selectedJob.type}</Badge>
              {selectedJob.remote && <Badge>Remote</Badge>}
              {selectedJob.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ActionButton onClick={() => analyzeJob(selectedJob)} icon={<Sparkles size={18} />} label="AI Match Score" />
              <a href={selectedJob.url} target="_blank" rel="noreferrer" className="rounded-2xl bg-white px-5 py-3 font-black text-black">Apply Now</a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function OpportunityFeed(props: {
  jobs: Job[];
  jobsLoading: boolean;
  jobQuery: string;
  jobType: string;
  remoteOnly: boolean;
  savedIds: Set<string>;
  setJobQuery: (value: string) => void;
  setJobType: (value: string) => void;
  setRemoteOnly: (value: boolean) => void;
  loadJobs: () => void;
  toggleSave: (job: Job) => void;
  analyzeJob: (job: Job) => void;
  shareJob: (job: Job) => void;
  trackApplication: (job: Job) => void;
  setSelectedJob: (job: Job) => void;
}) {
  return (
    <>
      <h2 className="mb-4 flex items-center gap-2 text-xl font-black"><Search className="text-cyan-300" /> Opportunity Feed</h2>
      <div className="grid gap-2">
        <input value={props.jobQuery} onChange={(e) => props.setJobQuery(e.target.value)} placeholder="react, python, intern..." className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none" />
        <select value={props.jobType} onChange={(e) => props.setJobType(e.target.value)} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none">
          {["All", "Full Time", "Part Time", "Internship", "Freelance"].map((type) => <option key={type}>{type}</option>)}
        </select>
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" checked={props.remoteOnly} onChange={(e) => props.setRemoteOnly(e.target.checked)} /> Remote only
        </label>
        <button onClick={props.loadJobs} className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-4 py-3 font-black text-black">
          <RefreshCw size={18} /> Search Jobs
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {props.jobsLoading && Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-32 animate-pulse rounded-2xl bg-white/10" />)}
        {!props.jobsLoading && props.jobs.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-black/25 p-5 text-center text-slate-300">
            No results found. Try react, developer, remote, or intern.
          </div>
        )}
        {props.jobs.map((job) => <JobCard key={job.id} job={job} {...props} />)}
      </div>
    </>
  );
}

function JobList(props: {
  title: string;
  empty: string;
  jobs: Job[];
  savedIds: Set<string>;
  toggleSave: (job: Job) => void;
  analyzeJob: (job: Job) => void;
  shareJob: (job: Job) => void;
  trackApplication: (job: Job) => void;
  setSelectedJob: (job: Job) => void;
}) {
  return (
    <>
      <h2 className="mb-4 flex items-center gap-2 text-xl font-black"><Heart className="text-cyan-300" /> {props.title}</h2>
      <div className="space-y-3">
        {props.jobs.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-black/25 p-5 text-center text-slate-300">{props.empty}</div>
        )}
        {props.jobs.map((job) => <JobCard key={job.id} job={job} {...props} />)}
      </div>
    </>
  );
}

function JobCard(props: {
  job: Job;
  savedIds: Set<string>;
  toggleSave: (job: Job) => void;
  analyzeJob: (job: Job) => void;
  shareJob: (job: Job) => void;
  trackApplication: (job: Job) => void;
  setSelectedJob: (job: Job) => void;
}) {
  const { job } = props;
  return (
    <article className="rounded-2xl border border-white/10 bg-black/30 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-black">{job.title}</h3>
          <p className="text-sm text-slate-300">{job.company} - {job.location}</p>
        </div>
        <button onClick={() => props.toggleSave(job)} className={props.savedIds.has(job.id) ? "text-pink-400" : "text-slate-400"} aria-label="Save job">
          <Heart fill={props.savedIds.has(job.id) ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Badge>{job.type}</Badge>
        {job.remote && <Badge>Remote</Badge>}
        {job.tags.slice(0, 2).map((tag) => <Badge key={tag}>{tag}</Badge>)}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={() => props.setSelectedJob(job)} className="rounded-xl border border-white/10 px-3 py-2 text-sm font-bold">Details</button>
        <button onClick={() => props.analyzeJob(job)} className="rounded-xl bg-cyan-400 px-3 py-2 text-sm font-black text-black">AI Match</button>
        <button onClick={() => props.shareJob(job)} className="rounded-xl border border-white/10 px-3 py-2 text-sm font-bold"><Share2 className="mx-auto" size={16} /></button>
        <a onClick={() => props.trackApplication(job)} href={job.url} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-xl bg-white px-3 py-2 text-sm font-black text-black">
          Apply <ExternalLink className="ml-1" size={14} />
        </a>
      </div>
    </article>
  );
}

function ApplicationTracker({
  applications,
  updateStatus,
  analyzeJob,
}: {
  applications: Application[];
  updateStatus: (id: string, status: string) => void;
  analyzeJob: (job: Job) => void;
}) {
  return (
    <>
      <h2 className="mb-4 flex items-center gap-2 text-xl font-black"><ListChecks className="text-cyan-300" /> Application Tracker</h2>
      <div className="space-y-3">
        {applications.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-black/25 p-5 text-center text-slate-300">
            No applications tracked yet. Click Apply on any job.
          </div>
        )}
        {applications.map((app) => (
          <article key={app.id} className="rounded-2xl border border-white/10 bg-black/30 p-4">
            <h3 className="font-black">{app.title}</h3>
            <p className="text-sm text-slate-300">{app.company}</p>
            <select
              value={app.status}
              onChange={(e) => updateStatus(app.id, e.target.value)}
              className="mt-3 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-white"
            >
              {["Saved", "Applied", "Interview", "Offer", "Rejected"].map((status) => <option key={status}>{status}</option>)}
            </select>
            <button onClick={() => analyzeJob(app)} className="mt-3 w-full rounded-xl bg-cyan-400 px-3 py-2 text-sm font-black text-black">
              Improve My Chances
            </button>
          </article>
        ))}
      </div>
    </>
  );
}

function ResumeLab({
  cvName,
  resumeText,
  resumeLoading,
  setResumeText,
  analyzeResume,
}: {
  cvName: string;
  resumeText: string;
  resumeLoading: boolean;
  setResumeText: (value: string) => void;
  analyzeResume: () => void;
}) {
  return (
    <>
      <h2 className="mb-4 flex items-center gap-2 text-xl font-black"><NotebookPen className="text-cyan-300" /> Resume Lab</h2>
      {cvName && <p className="mb-3 text-sm text-cyan-200">File: <b>{cvName}</b></p>}
      <textarea
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
        placeholder="Paste your resume text here for ATS score, keyword gaps, and improvement suggestions..."
        className="h-56 w-full resize-none rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-300/50"
      />
      <button
        onClick={analyzeResume}
        disabled={resumeLoading || (!resumeText.trim() && !cvName)}
        className="mt-3 w-full rounded-2xl bg-cyan-400 px-4 py-3 font-black text-black disabled:opacity-60"
      >
        {resumeLoading ? "Analyzing..." : "Analyze Resume"}
      </button>
      <p className="mt-3 text-xs text-slate-400">
        For best results, paste resume text. PDF/DOCX parsing can be added in the next advanced step.
      </p>
    </>
  );
}

function ToolSection({
  title,
  icon,
  tools,
  runTool,
}: {
  title: string;
  icon: ReactNode;
  tools: string[];
  runTool: (tool: string) => void;
}) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-2xl">
      <h2 className="mb-4 flex items-center gap-2 text-xl font-black">
        <span className="text-cyan-300">{icon}</span>
        {title}
      </h2>
      <div className="grid gap-3 md:grid-cols-2">
        {tools.map((tool) => (
          <button
            key={tool}
            onClick={() => runTool(tool)}
            className="rounded-2xl border border-white/10 bg-black/25 p-4 text-left text-sm font-bold transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
          >
            <Sparkles className="mb-3 text-cyan-300" size={18} />
            {tool}
          </button>
        ))}
      </div>
    </section>
  );
}

function PortfolioLab({
  links,
  setLinks,
  runTool,
}: {
  links: PortfolioLinks;
  setLinks: (links: PortfolioLinks) => void;
  runTool: (tool: string) => void;
}) {
  const update = (key: keyof PortfolioLinks, value: string) => {
    setLinks({ ...links, [key]: value });
  };

  return (
    <>
      <h2 className="mb-4 flex items-center gap-2 text-xl font-black">
        <Globe2 className="text-cyan-300" /> Portfolio Profile
      </h2>
      <div className="space-y-3">
        <ProfileInput icon={<Code2 size={16} />} value={links.github} placeholder="GitHub link" onChange={(value) => update("github", value)} />
        <ProfileInput icon={<Globe2 size={16} />} value={links.linkedin} placeholder="LinkedIn link" onChange={(value) => update("linkedin", value)} />
        <ProfileInput icon={<Globe2 size={16} />} value={links.portfolio} placeholder="Portfolio website link" onChange={(value) => update("portfolio", value)} />
        <ProfileInput icon={<Target size={16} />} value={links.dreamRole} placeholder="Dream role, e.g. Frontend Developer" onChange={(value) => update("dreamRole", value)} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={() => runTool("LinkedIn Profile Score")} className="rounded-xl bg-cyan-400 px-3 py-2 text-sm font-black text-black">
          Profile Score
        </button>
        <button onClick={() => runTool("Dream Career Planner")} className="rounded-xl border border-white/10 px-3 py-2 text-sm font-bold">
          Dream Plan
        </button>
      </div>
    </>
  );
}

function ProfileInput({
  icon,
  value,
  placeholder,
  onChange,
}: {
  icon: ReactNode;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-cyan-200">
      {icon}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
      />
    </label>
  );
}

function DashboardCard({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
      <div className="mb-2 text-cyan-300">{icon}</div>
      <p className="text-xs font-bold uppercase text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-black text-cyan-100">{value}</p>
    </div>
  );
}

function PanelTab({ active, icon, label, onClick }: { active: boolean; icon: ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-black ${active ? "bg-cyan-400 text-black" : "bg-black/25 text-slate-300"}`}
    >
      {icon}
      {label}
    </button>
  );
}

function Category({ icon, label, onClick }: { icon: ReactNode; label: string; onClick: () => void }) {
  return <button onClick={onClick} className="flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-300/15 px-6 py-3 font-bold text-cyan-100 transition hover:scale-105">{icon}{label}</button>;
}

function ActionButton({ icon, label, onClick }: { icon: ReactNode; label: string; onClick: () => void }) {
  return <button onClick={onClick} className="flex items-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 font-black text-black shadow-[0_0_24px_rgba(34,211,238,0.35)]">{icon}{label}</button>;
}

function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-100">{children}</span>;
}

function Stats({ title, count, icon }: { title: string; count: number; icon: ReactNode }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-2xl">
      <div className="mb-2 text-cyan-300">{icon}</div>
      <p className="text-sm text-slate-300">{title}</p>
      <p className="text-3xl font-black text-cyan-200">{count}</p>
    </div>
  );
}
