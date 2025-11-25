export interface AksaraChar {
  char: string;
  name: string;
  transcription: string;
  description?: string;
  pasangan?: string;
  type?: 'nglegena' | 'sandhangan' | 'swara';
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface AiExample {
  word: string;
  aksara: string;
  meaning: string;
  sentence: string;
  sentenceAksara: string;
}
