import { GoogleGenAI } from "@google/genai";
import { AcademicData } from "../types";

export async function generateAcademicInsights(data: AcademicData) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  
  const prompt = `
    As an academic advisor, analyze the following student performance data and provide:
    1. A summary of overall performance.
    2. Specific subjects that need improvement (declining trends or below target).
    3. Actionable advice for the student.
    4. A brief encouraging closing statement.

    Data:
    ${JSON.stringify(data, null, 2)}

    Return the response in JSON format with the following structure:
    {
      "summary": "string",
      "improvementAreas": [
        { "subject": "string", "reason": "string", "advice": "string" }
      ],
      "overallAdvice": "string",
      "closing": "string"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error generating insights:", error);
    return null;
  }
}
