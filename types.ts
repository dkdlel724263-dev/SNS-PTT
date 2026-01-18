
export enum PrivacyType {
  RISKY = 'R',
  SAFE = 'S'
}

export interface Choice {
  text: string;
  score: number;
}

export interface Question {
  id: string;
  text: string;
  choices: Choice[];
}

export interface Part {
  id: number;
  title: string;
  description: string;
  questions: Question[];
}

export interface ResultContent {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  tips: { [key: number]: string };
  imageUrl: string;
}

export type State = 'landing' | 'quiz' | 'result';
