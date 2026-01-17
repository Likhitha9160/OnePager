
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeProcessingResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function processResume(
  input: { base64?: string; mimeType?: string; text?: string },
  instructions: string,
  targetJobTitle: string
): Promise<ResumeProcessingResult> {
  const model = 'gemini-3-pro-preview';

  const systemInstruction = `
    You are an Executive Resume Architect. Transform the provided resume into a High-Impact Presentation (PPT) and a Masked Document.

    PHASE 1: PPT MAPPING
    Create exactly 6 professional slides:
    1. Executive Profile: High-level summary of value proposition.
    2. Core Tech Stack: Categorized skills (Language, Tools, Cloud, etc).
    3. Experience Highlights: Quantified achievements using X-Y-Z formula.
    4. Strategic Projects: Technical problem-solving and outcomes.
    5. Leadership & Domain: Soft skills and deep industry expertise.
    6. Credentials: Education & Certifications.

    PHASE 2: MASKING FOR PRIVACY
    Generate a "maskedContent" section where:
    - Candidate name is REPLACED with "CONFIDENTIAL CANDIDATE".
    - Personal contact info (Phone, Email, Address) is COMPLETELY REMOVED.
    - Specific Company names are REPLACED with generic industry descriptors (e.g., "Global Tier-1 Tech Firm" instead of "Google").
    - Experience details remain high-quality but anonymized.

    PHASE 3: OPTIMIZATION
    - Tailor specifically for: ${targetJobTitle}.
    - Apply user instructions: ${instructions}.
  `;

  // Create parts based on input type
  const parts: any[] = [];
  if (input.base64 && input.mimeType) {
    parts.push({
      inlineData: {
        data: input.base64.split(',')[1],
        mimeType: input.mimeType,
      },
    });
  } else if (input.text) {
    parts.push({ text: `RESUME TEXT CONTENT:\n${input.text}` });
  }

  parts.push({ text: `Optimize this resume for the role of ${targetJobTitle}. User requests: ${instructions}` });

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts }],
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          metadata: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              jobTitle: { type: Type.STRING },
              experienceYears: { type: Type.STRING },
              skillsCount: { type: Type.NUMBER },
            },
            required: ["name", "jobTitle", "experienceYears", "skillsCount"]
          },
          slides: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "bullets"]
            }
          },
          maskedContent: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              experience: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    role: { type: Type.STRING },
                    companyType: { type: Type.STRING },
                    highlights: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ["role", "companyType", "highlights"]
                }
              }
            },
            required: ["summary", "experience"]
          }
        },
        required: ["metadata", "slides", "maskedContent"]
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("AI response empty");
  return JSON.parse(text) as ResumeProcessingResult;
}
