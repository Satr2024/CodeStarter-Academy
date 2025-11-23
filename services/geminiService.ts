import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  // NOTE: In a real production app, never expose API keys on the client side.
  // This is for demonstration purposes as requested by the prompt structure using process.env.
  // Ideally, this call goes to a backend proxy.
  const apiKey = process.env.API_KEY || ''; 
  if (!apiKey) {
      console.warn("API Key missing. AI features will not work.");
      return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const askAiTutor = async (code: string, problem: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "L'assistant IA n'est pas configuré (Clé API manquante).";

  try {
    const prompt = `
      Tu es un tuteur de programmation bienveillant pour des grands débutants sur CodeStarter Academy.
      L'utilisateur apprend le code et est bloqué.
      
      Code de l'utilisateur:
      \`\`\`
      ${code}
      \`\`\`
      
      Problème ou question de l'utilisateur: "${problem}"
      
      Réponds en français, très simplement, sans jargon complexe. Donne un indice ou une explication courte, n'écris pas tout le code à sa place sauf si c'est vraiment nécessaire. Sois encourageant.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Désolé, je n'ai pas pu analyser le code pour le moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Une erreur est survenue avec l'assistant. Vérifiez votre connexion.";
  }
};