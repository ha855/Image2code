
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export async function convertImageToCode(base64Image: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Act as an expert frontend engineer. I am providing you with an image of a UI component or webpage.
    Your task is to convert this image into clean, modern, and responsive code.
    
    Guidelines:
    1. Use HTML5 and modern CSS3.
    2. Use Tailwind CSS classes for styling (this is preferred).
    3. Include necessary JavaScript for basic interactivity (like buttons or toggles) shown in the design.
    4. Ensure the output is a single complete file-like structure or clear sections.
    5. The code must be semantic and accessible.
    6. Return ONLY the code in a markdown block. No conversational text.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            { text: prompt },
            { 
              inlineData: { 
                mimeType: 'image/png', 
                data: base64Image.split(',')[1] 
              } 
            }
          ]
        }
      ],
      config: {
        temperature: 0.1,
        topP: 0.95,
      }
    });

    return response.text || "Failed to generate code.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("API request failed. Please check your network or API key.");
  }
}
