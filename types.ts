
export enum ScenarioId {
  DEMOCRATIZED = 'scenario-1',
  CONSUMER_ORIENTED = 'scenario-2',
  LAISSEZ_FAIRE = 'scenario-3',
  AUTONOMOUS = 'scenario-4'
}

export interface ScenarioData {
  id: ScenarioId;
  title: string;
  titleEn: string;
  description: string;
  intentionality: 'Extensive' | 'Limited';
  adaptation: 'Extensive' | 'Limited';
  keyThemes: string[];
  roleOfLibraries: string;
  teachingAndEducation: string;
  learning: string;
  culturalHeritage: string;
  color: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
