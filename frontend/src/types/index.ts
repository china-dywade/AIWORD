export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  cefrLevel: CEFRLevel;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  speechSpeed: 'slow' | 'normal' | 'fast';
  accent: 'us' | 'uk' | 'au';
  hintLevel: 'none' | 'minimal' | 'normal' | 'detailed';
  dailyGoal: number;
  notifications: boolean;
}

export interface Word {
  id: string;
  text: string;
  partOfSpeech: string;
  phonetic: string;
  frequency: number;
  level: CEFRLevel;
  definitions: Definition[];
  examples: Example[];
  audioUrl?: string;
  imageUrl?: string;
}

export interface Definition {
  id: string;
  meaning: string;
  chinese: string;
  partOfSpeech: string;
}

export interface Example {
  id: string;
  sentence: string;
  chinese: string;
  difficulty: number;
  register: 'formal' | 'informal' | 'academic' | 'daily';
}

export interface PracticeRecord {
  id: string;
  userId: string;
  wordId: string;
  practiceType: PracticeType;
  score: number;
  duration: number;
  mistakes: string[];
  createdAt: Date;
}

export interface PronunciationScore {
  id: string;
  userId: string;
  wordId: string;
  overallScore: number;
  phonemeScores: PhonemeScore[];
  feedback: string[];
  audioUrl: string;
  createdAt: Date;
}

export interface PhonemeScore {
  phoneme: string;
  score: number;
  issues: string[];
}

export interface SrsSchedule {
  id: string;
  userId: string;
  wordId: string;
  easeFactor: number;
  repetitions: number;
  interval: number;
  nextReview: Date;
  lastReviewed?: Date;
}

export interface ChatMessage {
  id: string;
  userId: string;
  wordId?: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  context?: ChatContext;
  createdAt: Date;
}

export interface ChatContext {
  currentWord?: string;
  practiceType?: PracticeType;
  recentMistakes?: string[];
  userLevel?: CEFRLevel;
}

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type PracticeType = 'listening' | 'speaking' | 'reading' | 'writing';
export type WordRelationship = 'synonym' | 'antonym' | 'related' | 'collocation';