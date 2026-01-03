
export interface UserStats {
  streak: number;
  challengesSolved: number;
  uplinkSync: number; // percentage
  lastLogin: string;
}

export interface UserProfile {
  name: string;
  language: string;
  skills: string;
  role: string;
  sector: 'Web' | 'AI' | 'Cyber' | 'Custom';
  stats: UserStats;
}

export interface RoadmapNode {
  id: number;
  title: string;
  description: string;
  subTopics: string[];
  proTips: string[];
  successMatrix: string;
  status: 'locked' | 'active' | 'completed';
}

export interface IDEFile {
  id: string;
  name: string;
  content: string;
  language: string;
}

export interface NewsArticle {
  title: string;
  snippet: string;
  url: string;
  source: string;
}

export interface JobOpportunity {
  id: string;
  company: string;
  position: string;
  location: string;
  experience: string;
  description: string;
  matchScore: number;
  eligibilityReason: string;
  applyUrl: string;
}

export interface SimulationResult {
  output: string;
  logs: string[];
  isSuccess: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface RecommendedVideo {
  title: string;
  url: string;
  description: string;
  type: 'video' | 'pdf' | 'course';
}

export interface DSAProblem {
  title: string;
  description: string;
  constraints: string;
  starterCode: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}
