
export interface ContentIdea {
  title: string;
  description: string;
  type: 'post' | 'video';
}

export interface BeforeAfterMetric {
  metric: string;
  current: string;
  target: string;
  notes: string;
}

export interface PlatformAnalysis {
  platform: 'Instagram' | 'X' | 'TikTok';
  strengths: string[];
  weaknesses: string[];
  currentMistakes: string[];
  solutions: string[];
  suggestedBio: string;
  contentIdeas: ContentIdea[];
  beforeAfter: BeforeAfterMetric[];
}

export interface AnalysisReport {
  instagram: PlatformAnalysis;
  x: PlatformAnalysis;
  tiktok: PlatformAnalysis;
}
