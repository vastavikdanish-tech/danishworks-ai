import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const MAX_MESSAGE_LENGTH = 6000;
const MAX_RESUME_CONTEXT_LENGTH = 12000;

export async function POST(req: Request) {
  try {
    if (!process.env.GOOGLE_API_KEY) {
      return Response.json(
        { reply: "GOOGLE_API_KEY missing hai. .env.local me add karo." },
        { status: 500 }
      );
    }

    const { message, cvName, resumeText } = await req.json();

    if (!message || typeof message !== "string") {
      return Response.json({ reply: "Valid message enter karo." }, { status: 400 });
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return Response.json(
        { reply: "Message thoda short karo. Maximum 6000 characters allowed hain." },
        { status: 400 }
      );
    }

    const resumeContext =
      typeof resumeText === "string"
        ? resumeText.slice(0, MAX_RESUME_CONTEXT_LENGTH)
        : "";

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are DanishWorks AI, a powerful career copilot for students, freelancers, and job seekers.

You help with:
- Jobs and internships
- Freelancing
- Scholarships
- Resume review and ATS improvement
- Interview practice
- Cover letters
- LinkedIn headlines
- Skill gap analysis
- Career roadmaps
- Salary estimates
- Job match analysis

Rules:
- Reply in the same language/style as the user: English, Hindi, or Hinglish.
- Be practical, direct, and step-by-step.
- If analyzing a job, include match score, fit reason, missing skills, resume keywords, and apply message.
- If reviewing a resume, include ATS score estimate, missing keywords, weak sections, and fixes.
- If mock interview, ask one question at a time.
- Do not claim you submitted applications or contacted companies.

Uploaded CV filename:
${cvName || "No CV uploaded"}

Resume text, if available:
${resumeContext || "No resume text added"}

User message:
${message}`,
    });

    return Response.json({
      reply: response.text || "Response generate nahi ho paya.",
    });
  } catch (error) {
    console.error("AI Error:", error);

    return Response.json(
      { reply: "Something went wrong. Gemini setup/API key check karo." },
      { status: 500 }
    );
  }
}
