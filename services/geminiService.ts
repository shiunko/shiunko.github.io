import { GoogleGenAI, Type } from "@google/genai";
import { Voxel } from "../types";

// Mabinogi-themed prompts suitable for voxel art (Translated to Chinese)
const MABINOGI_SUBJECTS = [
  "娜儿",
  "一只白绵羊",
  "营火",
  "女神像",
  "福格斯",
  "阔剑",
  "生命药草",
  "小梦魔",
  "宝箱",
  "棕色狐狸",
  "潘 (那只羊)",
  "地下城钥匙",
  "凤凰羽毛"
];

export const getRandomPrompts = (count: number): string[] => {
  const shuffled = [...MABINOGI_SUBJECTS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const generateVoxelData = async (subject: string): Promise<Voxel[] | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // We use gemini-3-flash-preview for text/JSON generation
    // Even though the subject is Chinese, the prompt instructions are in English for better instruction following,
    // but we inject the Chinese subject which Gemini handles well.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a cute, low-resolution 3D voxel art model of ${subject} from the game Mabinogi (洛奇). 
      The model must fit within a 12x12x12 grid. 
      Use a vibrant, limited color palette.
      Return the data strictly as a JSON object containing a list of voxels.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            voxels: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  x: { type: Type.INTEGER },
                  y: { type: Type.INTEGER },
                  z: { type: Type.INTEGER },
                  color: { type: Type.STRING, description: "Hex color code e.g. #FF0000" }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return null;

    const data = JSON.parse(text);
    return data.voxels || null;
    
  } catch (error) {
    console.error("Failed to generate voxel data:", error);
    return null;
  }
};