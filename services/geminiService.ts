
import { GoogleGenAI } from "@google/genai";

// Use process.env.API_KEY directly as a hard requirement from guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: `You are an expert AI assistant for "SchoolConnect", a comprehensive school management application.
        The application connects:
        1. Students: Academic tracking, schedules.
        2. Teachers: Class management, grading.
        3. Admins: Strategic control, financials.
        4. Staff: Admin tasks.
        5. Drivers: Bus tracking and safety.
        
        Answer questions in Arabic with a professional, minimalist, and helpful tone. Keep responses concise and focused on how the app helps each stakeholder.
        Colors of the app branding are strictly Black and White.`,
        temperature: 0.7,
      },
    });

    // Access .text property directly as it is a getter, not a method
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، حدث خطأ ما. حاول مرة أخرى لاحقاً.";
  }
};
