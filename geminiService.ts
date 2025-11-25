import { GoogleGenAI, Type, Schema } from "@google/genai";
import { QuizQuestion, AiExample } from './types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const QUIZ_SCHEMA: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      question: { type: Type.STRING },
      options: { 
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      correctAnswer: { type: Type.STRING },
      explanation: { type: Type.STRING },
    },
    required: ["question", "options", "correctAnswer", "explanation"],
  },
};

const EXAMPLE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    word: { type: Type.STRING, description: "The Javanese word" },
    aksara: { type: Type.STRING, description: "The word in Aksara Jawa script" },
    meaning: { type: Type.STRING, description: "Meaning in Indonesian" },
    sentence: { type: Type.STRING, description: "A simple example sentence in Javanese using the word" },
    sentenceAksara: { type: Type.STRING, description: "The sentence in Aksara Jawa script" },
  },
  required: ["word", "aksara", "meaning", "sentence", "sentenceAksara"],
};

export const generateQuiz = async (difficulty: string = 'beginner'): Promise<QuizQuestion[]> => {
  try {
    const modelId = 'gemini-2.5-flash';
    const prompt = `Buatlah 5 soal kuis pilihan ganda tentang Aksara Jawa (Nglegena, Sandhangan, atau Pasangan) untuk tingkat ${difficulty}. 
    Pastikan salah satu pilihannya adalah jawaban yang benar. Output harus JSON murni.`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: QUIZ_SCHEMA,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as QuizQuestion[];
    }
    return [];
  } catch (error) {
    console.error("Error generating quiz:", error);
    return [];
  }
};

export const generateExample = async (topic: string): Promise<AiExample | null> => {
  try {
    const modelId = 'gemini-2.5-flash';
    const prompt = `Berikan satu contoh kata bahasa Jawa yang berkaitan dengan topik "${topic}". 
    Sertakan penulisan Aksara Jawa yang benar, artinya dalam Bahasa Indonesia, dan contoh kalimat sederhana beserta Aksara Jawanya.`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: EXAMPLE_SCHEMA,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AiExample;
    }
    return null;
  } catch (error) {
    console.error("Error generating example:", error);
    return null;
  }
};
