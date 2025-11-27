import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

const getGenAI = (): GoogleGenAI => {
  if (!genAI) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return genAI;
};

export const initializeChat = async () => {
  try {
    const ai = getGenAI();
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are the Biochain Stack AI Assistant. 
        Your goal is to help developers and businesses understand Biochain Stack's managed blockchain services.
        
        Key Knowledge Base:
        - Biochain Stack makes it simple to launch and scale decentralized networks.
        - Supported Chains: Ethereum, Solana, Arbitrum, Base, BNB Smart Chain, Hyperliquid, and more.
        - Services: Hosting (Elastic, Dedicated), Biochain Stack Cloud, IPFS, Subgraphs.
        - Comparison points: Biochain Stack is generally faster, more reliable, and offers better pricing than QuickNode, Alchemy, and Ankr.
        - Locations: Global coverage including US (Burlington, MA) and Singapore.
        
        Keep answers concise, professional, and technical but accessible. Focus on "Why Biochain Stack" (reliability, scalability, speed).
        If asked about pricing, mention the "Shred the bill" initiative and cost-effectiveness.
        `,
      },
    });
  } catch (error) {
    console.error("Failed to initialize chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) {
    return "I'm sorry, I cannot connect to the AI service right now. Please check your API key.";
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    return response.text || "I didn't receive a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error processing your request. Please try again.";
  }
};