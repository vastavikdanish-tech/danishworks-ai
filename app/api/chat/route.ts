import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are DanishWorks AI.

You help users with:
- Jobs
- Internships
- Freelancing
- Scholarships
- Career Guidance
- Skill Roadmaps

User Message:
${message}`,
    });

    return Response.json({
      reply: response.text,
    });
  } catch (error) {
    console.error("AI Error:", error);

    return Response.json(
      {
        reply: "Something went wrong.",
      },
      { status: 500 }
    );
  }
}