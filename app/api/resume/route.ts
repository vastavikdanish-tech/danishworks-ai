import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const MAX_RESUME_LENGTH = 20000;

export async function POST(req: Request) {
  try {
    if (!process.env.GOOGLE_API_KEY) {
      return Response.json(
        { reply: "GOOGLE_API_KEY missing hai. .env.local me add karo." },
        { status: 500 }
      );
    }

    const { fileName, resumeText } = await req.json();

    if (!fileName && !resumeText) {
      return Response.json(
        { reply: "Resume file name ya resume text required hai." },
        { status: 400 }
      );
    }

    const resumeContext =
      typeof resumeText === "string"
        ? resumeText.slice(0, MAX_RESUME_LENGTH)
        : "";

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are DanishWorks AI Resume Lab.

Analyze this resume for a student/freelancer/job seeker.

File name:
${fileName || "No file name"}

Resume text:
${resumeContext || "No resume text was pasted. Explain that filename-only review is limited and ask the user to paste resume text for a real ATS review."}

Return in a Hinglish-friendly practical style:
1. ATS score estimate out of 100
2. Top 5 problems
3. Missing keywords
4. Improved professional summary
5. Skills section improvement
6. Projects/experience improvement
7. 7-day resume improvement plan
8. One short honest note about limitations if resume text is missing`,
    });

    return Response.json({
      reply: response.text || "Resume analysis generate nahi ho paya.",
    });
  } catch (error) {
    console.error("Resume Error:", error);

    return Response.json(
      { reply: "Resume analysis failed. Gemini setup/API key check karo." },
      { status: 500 }
    );
  }
}
